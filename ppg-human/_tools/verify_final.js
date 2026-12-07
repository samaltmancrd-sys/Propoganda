'use strict';
// Full verification of the final humanize round:
//  1. parse check every output file
//  2. idempotency: re-run humanize3 on EVERY file's own output, byte-compare
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = process.argv[2] || '/home/z/my-project/work/human4';
const LABELS = JSON.parse(fs.readFileSync('/home/z/my-project/scripts/ppg/labels.json', 'utf8')).labels;
const VENDORED = new Set(['auth/wasm/pkg/auth_wasm', 'crypto/crypto-js.min', 'hcaptcha/hcaptcha.bundle']);
const rels = Object.keys(LABELS).sort();

const idemDir = '/tmp/human-idem';
fs.rmSync(idemDir, { recursive: true, force: true });

let parseOk = 0,
  idemOk = 0;
const results = {};
for (const rel of rels) {
  const f = path.join(ROOT, rel + '.deob.js');
  try {
    execFileSync(
      'node',
      ['-e', `const {parse}=require('/home/z/my-project/scripts/ppg/h3lib.js');parse(require('fs').readFileSync('${f}','utf8'));`],
      { env: { ...process.env, NODE_PATH: '/home/z/my-project/node_modules' }, encoding: 'utf8', timeout: 300000 }
    );
    parseOk++;
    results[rel] = { parse: 'ok' };
  } catch (e) {
    results[rel] = { parse: 'FAIL: ' + String(e.message).slice(0, 150) };
    console.log('PARSE FAIL', rel);
    continue;
  }
  const out = path.join(idemDir, rel.replace(/\//g, '__') + '.js');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const args = ['scripts/ppg/humanize3.js', f, out];
  if (VENDORED.has(rel)) args.push('--vendored');
  try {
    execFileSync('node', args, {
      cwd: '/home/z/my-project',
      env: { ...process.env, NODE_PATH: '/home/z/my-project/node_modules' },
      timeout: 1800000,
      maxBuffer: 64 * 1024 * 1024,
    });
    const same = fs.readFileSync(f).equals(fs.readFileSync(out));
    results[rel].idempotent = same;
    if (same) idemOk++;
    else console.log('IDEM DIFF', rel);
  } catch (e) {
    results[rel].idempotent = 'rerun failed: ' + String(e.message).slice(0, 150);
    console.log('IDEM FAIL', rel);
  }
  console.log('checked', rel, JSON.stringify(results[rel]));
}
fs.writeFileSync(path.join(ROOT, '_verify.json'), JSON.stringify({ parseOk: parseOk + '/' + rels.length, idempotent: idemOk + '/' + rels.length, results }, null, 1));
console.log(`\nparse: ${parseOk}/${rels.length} | idempotent(byte-identical): ${idemOk}/${rels.length}`);
