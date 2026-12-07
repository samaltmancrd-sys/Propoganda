'use strict';
// Merge accumulated rename provenance into the final map files:
//   work/human3/*.deob.map.json  (humanize3-applied renames, 18,695 entries)
//   work/human2/cache/*.cache.json (LLM-assisted rename round, 341 entries)
// -> work/human4/<rel>.deob.map.json (seed for the final packaging)
const fs = require('fs');
const path = require('path');

const LABELS = JSON.parse(fs.readFileSync('/home/z/my-project/scripts/ppg/labels.json', 'utf8')).labels;
const H3 = '/home/z/my-project/work/human3';
const H2CACHE = '/home/z/my-project/work/human2/cache';
const H4 = '/home/z/my-project/work/human4';

let totEntries = 0,
  totFromLLM = 0;
const summary = {};
for (const rel of Object.keys(LABELS).sort()) {
  const renames = {};
  let fromLLM = 0;
  // 1. humanize3 accumulated maps
  const h3map = path.join(H3, rel + '.deob.map.json');
  if (fs.existsSync(h3map)) {
    try {
      const j = JSON.parse(fs.readFileSync(h3map, 'utf8'));
      Object.assign(renames, j.renames || {});
    } catch (e) {
      void e;
    }
  }
  // 2. human2 LLM caches: keys are 'start:name' -> newName
  const base = rel.split('/').pop();
  const cache = path.join(H2CACHE, base + '.cache.json');
  if (fs.existsSync(cache)) {
    try {
      const j = JSON.parse(fs.readFileSync(cache, 'utf8'));
      const r = (j && j.rename) || {};
      for (const [k, v] of Object.entries(r)) {
        const name = k.split(':').pop();
        const key = name + ' @' + k.split(':')[0];
        if (!renames[key]) {
          renames[key] = v;
          fromLLM++;
        }
      }
    } catch (e) {
      void e;
    }
  }
  totEntries += Object.keys(renames).length;
  totFromLLM += fromLLM;
  const out = path.join(H4, rel + '.deob.map.json');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(
    out,
    JSON.stringify(
      {
        file: rel,
        description: 'machine/obfuscated name -> human-readable name (provenance: humanize3 evidence renaming + LLM-assisted round)',
        renames,
      },
      null,
      1
    )
  );
  summary[rel] = { entries: Object.keys(renames).length, fromLLM };
  console.log(rel, Object.keys(renames).length, '(llm:' + fromLLM + ')');
}
console.log('TOTAL merged map entries:', totEntries, '(llm-derived:', totFromLLM + ')');
fs.writeFileSync('/tmp/map_merge.json', JSON.stringify({ total: totEntries, fromLLM: totFromLLM, perFile: summary }, null, 1));
