const fs = require('node:fs');
const path = require('node:path');

const reports = [];
for (const dir of fs.readdirSync('packages')) {
  const root = path.join('packages', dir);
  if (
    !require('../' + root + '/package.json').scripts.cover ||
    !fs.existsSync(path.join(root, 'test'))
  )
    continue;
  const report = fs.readFileSync(path.join(root, 'coverage/lcov.info'), 'utf8');
  reports.push(
    report.replace(
      /^SF:(.+)$/gm,
      (_, file) =>
        'SF:' + path.relative(process.cwd(), path.resolve(root, file))
    )
  );
}
fs.mkdirSync('coverage', { recursive: true });
fs.writeFileSync('coverage/lcov.info', reports.join('\n'));
