'use strict';
const fs = require('fs');
const parser = require('@babel/parser');
const work = '/home/z/my-project/work';
const dir = fs.readdirSync(work).find((d) => fs.statSync(work + '/' + d).isDirectory());
const src = fs.readFileSync(work + '/' + dir + '/analysis/deobf/crypto/encryption-utils.deob.js', 'utf8');
const out = [];
for (const st of ['unambiguous', 'script']) {
  try { parser.parse(src, { sourceType: st, allowReturnOutsideFunction: true }); out.push(st + ': PARSES CLEAN'); }
  catch (e) { out.push(st + ': ' + (e.loc ? e.loc.line + ':' + e.loc.column : '?') + ' ' + e.message.slice(0, 130)); }
}
// also with the beautifier-relevant flags deep3 used
try { parser.parse(src, { sourceType: 'unambiguous', allowReturnOutsideFunction: true, errorRecovery: false }); } catch (e) { out.push('u2: ' + e.message.slice(0, 130)); }
fs.writeFileSync('/tmp/eu_parse.txt', out.join('\n'));
console.log('done');
