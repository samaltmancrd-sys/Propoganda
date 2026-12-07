'use strict';
// Stage 2 (Binding Resolution) accounting:
//   detected  = distinct machine-style bindings (+labels) in the Stage-2 input
//               (work/out = 7-pass pipeline output)
//   remaining = distinct machine-style bindings still present in the final
//               humanized output (work/human4)
//   resolved  = detected - remaining  (each was renamed to a human name)
// Also totals the accumulated .map.json rename entries.
const fs = require('fs');
const path = require('path');
const { parse, needsName, traverse } = require('./h3lib.js');

const IN = '/home/z/my-project/work/out';
const FIN = '/home/z/my-project/work/human4';
const LABELS = JSON.parse(fs.readFileSync('/home/z/my-project/scripts/ppg/labels.json', 'utf8')).labels;

function machineBindings(file) {
  const code = fs.readFileSync(file, 'utf8');
  const ast = parse(code);
  const seen = new Set();
  let bindings = 0,
    refs = 0,
    labels = 0;
  traverse(ast, {
    Scope(p) {
      if (!p.scope) return;
      for (const [name, b] of Object.entries(p.scope.bindings)) {
        const key = b.scope.uid + ':' + name;
        if (seen.has(key)) continue;
        seen.add(key);
        if (b.kind === 'module') continue;
        if (needsName(name)) {
          bindings++;
          refs += Math.max(1, b.referencePaths.length);
        }
      }
    },
    LabeledStatement(p) {
      if (p.node.label && needsName(p.node.label.name)) labels++;
    },
  });
  return { bindings, refs, labels };
}

const rows = [];
for (const rel of Object.keys(LABELS).sort()) {
  const inp = path.join(IN, rel + '.deob.js');
  const fin = path.join(FIN, rel + '.deob.js');
  if (!fs.existsSync(inp) || !fs.existsSync(fin)) {
    rows.push({ rel, error: 'missing file' });
    continue;
  }
  const a = machineBindings(inp);
  const b = machineBindings(fin);
  const mapEntries = (() => {
    const mf = path.join(FIN, rel + '.deob.map.json');
    try {
      const j = JSON.parse(fs.readFileSync(mf, 'utf8'));
      return Object.keys(j.renames || {}).length;
    } catch (e) {
      return 0;
    }
  })();
  const detected = a.bindings + a.labels;
  const remaining = b.bindings + b.labels;
  rows.push({ rel, detected, remaining, resolved: detected - remaining, refsIn: a.refs, mapEntries });
}
let det = 0,
  rem = 0,
  maps = 0,
  refsIn = 0;
for (const r of rows) {
  if (r.error) continue;
  det += r.detected;
  rem += r.remaining;
  maps += r.mapEntries;
  refsIn += r.refsIn;
}
const pct = det ? ((100 * (det - rem)) / det).toFixed(1) : '0';
console.log('rel | detected | remaining | resolved | mapEntries');
for (const r of rows) console.log(`${r.rel} | ${r.detected} | ${r.remaining} | ${r.resolved} | ${r.mapEntries}`);
console.log(`\nTOTAL detected machine bindings: ${det}`);
console.log(`TOTAL remaining machine bindings: ${rem}`);
console.log(`TOTAL resolved: ${det - rem} (${pct}%)`);
console.log(`TOTAL .map.json rename entries: ${maps}`);
console.log(`machine-name references in Stage-2 input: ${refsIn}`);
fs.writeFileSync('/tmp/stage2.json', JSON.stringify({ generatedAt: new Date().toISOString(), detected: det, remaining: rem, resolved: det - rem, percent: Number(pct), mapEntries: maps, refsIn, perFile: rows }, null, 1));
