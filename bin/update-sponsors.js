// Run from the repository root with GH_TOKEN set to a token with sponsor access.
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');

async function publicSponsors() {
  if (!process.env.GH_TOKEN) throw new Error('Set GH_TOKEN first');
  const sponsors = [];
  let after = null;
  do {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + process.env.GH_TOKEN,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: `query ($after: String) {
          organization(login: "kogosoftwarellc") {
            sponsorshipsAsMaintainer(first: 100, after: $after, activeOnly: true) {
              pageInfo { hasNextPage endCursor }
              nodes {
                privacyLevel
                sponsorEntity {
                  ... on User { login name }
                  ... on Organization { login name }
                }
                tier { monthlyPriceInDollars }
              }
            }
          }
        }`,
        variables: { after },
      }),
    });
    if (!response.ok) throw new Error('GitHub returned ' + response.status);
    const { data, errors } = await response.json();
    if (errors) throw new Error(errors.map(e => e.message).join('\n'));
    const { nodes, pageInfo } = data.organization.sponsorshipsAsMaintainer;
    for (const { privacyLevel, sponsorEntity, tier } of nodes) {
      if (privacyLevel !== 'PUBLIC' || !sponsorEntity) continue;
      if (!tier) throw new Error('Missing sponsor tier for ' + sponsorEntity.login);
      sponsors.push({ ...sponsorEntity, amount: tier.monthlyPriceInDollars });
    }
    after = pageInfo.hasNextPage ? pageInfo.endCursor : null;
  } while (after);
  return sponsors.sort((a, b) => b.amount - a.amount || a.login.localeCompare(b.login));
}

function updateReadmes(sponsors) {
  const url = 'https://github.com/sponsors/kogosoftwarellc';
  const lines = sponsors.map(({ login, name }) => {
    const label = (name?.trim() || login).replace(/\s+/g, ' ')
      .replace(/[\\[\]<>*_&`]/g, c => '&#' + c.charCodeAt(0) + ';');
    return `* [${label}](https://github.com/${login})`;
  });
  const content = lines.length
    ? `[Become a sponsor](${url})\n\nThank you to our sponsors!\n\n${lines.join('\n')}`
    : `[Become our first sponsor](${url})`;
  const files = execFileSync('git', ['ls-files', '-z', '*README.md'], { encoding: 'utf8' });
  for (const file of files.split('\0').filter(Boolean)) {
    const original = fs.readFileSync(file, 'utf8');
    const block = /<!-- sponsors -->[\s\S]*?<!-- \/sponsors -->/;
    if (!block.test(original)) throw new Error('Missing sponsor section in ' + file);
    const updated = original.replace(block, () => `<!-- sponsors -->\n${content}\n<!-- /sponsors -->`);
    if (updated !== original) fs.writeFileSync(file, updated);
  }
}

publicSponsors().then(updateReadmes).catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
