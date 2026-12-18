const { expect } = require('chai');
const { execFile } = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const run = require('node:util').promisify(execFile);

describe('fetch-openapi CLI', () => {
  let dir;
  let server;

  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fetch-openapi-'));
  });

  afterEach(() => {
    server.close();
    fs.rmSync(dir, { recursive: true });
  });

  async function generate(status, body) {
    server = http.createServer((req, res) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(body);
    });
    server.listen(0, '127.0.0.1');
    await require('node:events').once(server, 'listening');
    return run(process.execPath, [
      require.resolve('../bin/fetch-openapi'),
      '--api-doc-url',
      'http://127.0.0.1:' + server.address().port,
      '--output-file-path',
      path.join(dir, 'sdk.js'),
    ]);
  }

  it('generates an SDK from a remote JSON document', async () => {
    const doc = require('./fixtures/basic-usage/input.json');
    await generate(200, JSON.stringify(doc));
    expect(fs.readFileSync(path.join(dir, 'sdk.js'), 'utf8')).to.equal(
      require('../')(doc, { preset: 'node' })
    );
  });

  it('rejects unsuccessful responses without writing an SDK', async () => {
    await require('node:assert').rejects(
      generate(404, '{}'),
      /Bad status code/
    );
    expect(fs.existsSync(path.join(dir, 'sdk.js'))).to.equal(false);
  });
});
