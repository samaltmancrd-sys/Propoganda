'use strict';
// Batch humanize v4: refinement round on top of human3 output.
// Patches: collectAnnotatable now annotates EVERY sizable function (IIFE
// callees, array-element fns, ternary/sequence assignments were missed by v3),
// which closes the remaining doc-score gap. Maps accumulate (never clobber).
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const IN = '/home/z/my-project/work/human3';
const OUTROOT = '/home/z/my-project/work/human4';
const REPORTS = OUTROOT + '/reports';

const LABELS = JSON.parse(fs.readFileSync('/home/z/my-project/scripts/ppg/labels.json', 'utf8')).labels;
const VENDORED = new Set(['auth/wasm/pkg/auth_wasm', 'crypto/crypto-js.min', 'hcaptcha/hcaptcha.bundle']);

const rels = Object.keys(LABELS).sort();
fs.mkdirSync(OUTROOT, { recursive: true });
fs.mkdirSync(REPORTS, { recursive: true });

const status = {};
for (const rel of rels) {
  const inFile = path.join(IN, rel + '.deob.js');
  if (!fs.existsSync(inFile)) {
    status[rel] = { error: 'no input found' };
    continue;
  }
  const outFile = path.join(OUTROOT, rel + '.deob.js');
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  const reportFile = path.join(REPORTS, rel.replace(/\//g, '__') + '.json');
  const args = ['scripts/ppg/humanize3.js', inFile, outFile, '--label', LABELS[rel], '--report', reportFile];
  if (VENDORED.has(rel)) args.push('--vendored');
  const t0 = Date.now();
  try {
    const out = execFileSync('node', args, {
      cwd: '/home/z/my-project',
      env: { ...process.env, NODE_PATH: '/home/z/my-project/node_modules' },
      timeout: 1800000,
      maxBuffer: 64 * 1024 * 1024,
      encoding: 'utf8',
    });
    const last = out.trim().split('\n').pop();
    status[rel] = { ok: true, summary: last, ms: Date.now() - t0 };
    console.log('OK  ' + rel + ' ' + last);
  } catch (e) {
    status[rel] = { ok: false, error: String(e.message).slice(0, 500), ms: Date.now() - t0 };
    console.log('ERR ' + rel + ' ' + String(e.message).slice(0, 200));
  }
  fs.writeFileSync(OUTROOT + '/status.json', JSON.stringify(status, null, 1));
}
const ok = Object.values(status).filter((s) => s.ok).length;
console.log(`\ndone: ${ok}/${rels.length} files humanized`);
