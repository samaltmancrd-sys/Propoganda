'use strict';
// Humanize scorer — computes a 0-100 readability score per file and overall.
// Weighted components:
//   names    (55%): reference-weighted share of bindings with human-quality
//                    names (same detector the renamer uses, so the two agree)
//   docs     (18%): share of sizable functions carrying a SUMMARY JSDoc block
//   header    (7%): file has an OVERVIEW header comment
//   numbers  (10%): magic numbers carrying an explanatory "N => ..." comment
//   comments (10%): comment density (capped at ~40% comment chars = 100)
// Writes work/human3/_scores.json — the single "live score" source consumed
// by README/dashboard generation. Re-run any time: node score.js
const fs = require('fs');
const path = require('path');
const { parse, needsName, traverse, gen, summarizedBefore } = require('./h3lib.js');

const ROOT = process.argv[2] ? require('path').resolve(process.argv[2]) : '/home/z/my-project/work/human3';
const OUT = path.join(ROOT, '_scores.json');
const LOOP_OK = new Set(['i', 'j', 'k', 'm', 'n', 'p', 'q', 'r', 's', 'x', 'y', 'z', 'id', 'ok']);

function scoreFile(file) {
  const code = fs.readFileSync(file, 'utf8');
  const ast = parse(code);
  const lines = code.split('\n').length;

  // --- names (reference-weighted) ---
  let humanRefs = 0,
    totalRefs = 0;
  const seen = new Set();
  traverse(ast, {
    Scope(p) {
      if (!p.scope) return;
      for (const [name, b] of Object.entries(p.scope.bindings)) {
        const key = b.scope.uid + ':' + name;
        if (seen.has(key)) continue;
        seen.add(key);
        if (b.kind === 'module') continue;
        const refs = Math.max(1, b.referencePaths.length);
        totalRefs += refs;
        const machine = LOOP_OK.has(name) ? false : needsName(name);
        if (!machine) humanRefs += refs;
      }
    },
  });
  const nameScore = totalRefs ? (100 * humanRefs) / totalRefs : 100;

  // --- docs: sizable functions with SUMMARY ---
  let fns = 0,
    documented = 0;
  const seenFn = new Set();
  traverse(ast, {
    'FunctionDeclaration|FunctionExpression|ArrowFunctionExpression'(p) {
      if (seenFn.has(p.node.start)) return;
      seenFn.add(p.node.start);
      let src = '';
      try {
        src = gen(p.node.body, false);
      } catch (e) {
        return;
      }
      if (src.length < 130) return;
      fns++;
      // a SUMMARY comment above an object-method attaches to the
      // ObjectProperty/VariableDeclaration parent, not the function node
      const lead = [
        ...(p.node.leadingComments || []),
        ...((p.parent && p.parent.leadingComments) || []),
        ...((p.parentPath && p.parentPath.parent && p.parentPath.parent.leadingComments) || []),
      ];
      if (
        lead.some((c) => (c.type === 'CommentBlock' || c.type === 'CommentLine') && c.value.includes('SUMMARY')) ||
        summarizedBefore(code, ast.comments, p.node.start)
      )
        documented++;
    },
  });
  const docScore = fns ? (100 * documented) / fns : 100;

  // --- header: an OVERVIEW block comment among the leading comments ---
  const firstCodeStart = ast.program.body.length && ast.program.body[0].start ? ast.program.body[0].start : Infinity;
  const header = (ast.comments || []).some((c) => c.value.includes('OVERVIEW') && c.start < firstCodeStart);
  const headerScore = header ? 100 : 0;

  // --- magic numbers annotated ---
  const counts = new Map();
  const firstStmt = new Map();
  traverse(ast, {
    'NumericLiteral|UnaryExpression'(p) {
      let v = null;
      const node = p.node;
      if (t_isNum(node)) v = node.value;
      else if (node.type === 'UnaryExpression' && node.operator === '-' && node.argument.type === 'NumericLiteral') v = -node.argument.value;
      else return;
      if (!Number.isInteger(v) || Math.abs(v) < 4) return;
      counts.set(v, (counts.get(v) || 0) + 1);
      if (!firstStmt.has(v)) {
        const s = p.getStatementParent();
        if (s && s.node) firstStmt.set(v, s.node);
      }
    },
  });
  const vals = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 60);
  let annotated = 0;
  for (const [v] of vals) {
    const stmt = firstStmt.get(v);
    if (!stmt) continue;
    if ((stmt.leadingComments || []).some((c) => c.value && c.value.includes(v + ' =>'))) annotated++;
  }
  const numberScore = vals.length ? (100 * annotated) / vals.length : 100;

  // --- comment density (all comments live on ast.comments in babel 8) ---
  let allCommentChars = 0;
  for (const c of ast.comments || []) allCommentChars += c.value.length;
  const codeChars = code.length;
  const commentScore = Math.min(100, (100 * allCommentChars) / Math.max(1, codeChars) * 250) / 2.5; // 40% density -> 100

  const total =
    0.55 * nameScore + 0.18 * docScore + 0.07 * headerScore + 0.1 * numberScore + 0.1 * Math.min(100, commentScore * 2.5);
  return {
    file: file.slice(ROOT.length + 1),
    lines,
    total: Math.round(total * 10) / 10,
    name: Math.round(nameScore * 10) / 10,
    doc: Math.round(docScore * 10) / 10,
    header: Math.round(headerScore),
    numbers: Math.round(numberScore * 10) / 10,
    comments: Math.round(Math.min(100, commentScore * 2.5) * 10) / 10,
    functionsSizable: fns,
    functionsDocumented: documented,
    bindingsRefs: totalRefs,
    machineRefs: totalRefs - humanRefs,
  };
}
function t_isNum(node) {
  return node.type === 'NumericLiteral';
}

const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = d + '/' + e.name;
    if (e.isDirectory()) {
      if (e.name === 'reports' || e.name === 'cache') continue;
      walk(p);
    } else if (e.name.endsWith('.deob.js')) files.push(p);
  }
})(ROOT);
files.sort();

const results = files.map(scoreFile);
const wsum = results.reduce((a, r) => a + r.lines, 0);
const overall = wsum ? results.reduce((a, r) => a + r.total * r.lines, 0) / wsum : 0;

// rename maps produced by the humanizer
const renamesTotal = (function countMaps() {
  let n = 0;
  (function walk2(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = d + '/' + e.name;
      if (e.isDirectory()) walk2(p);
      else if (e.name.endsWith('.map.json')) {
        try {
          const j = JSON.parse(fs.readFileSync(p, 'utf8'));
          n += Object.keys(j.renames || {}).length;
        } catch (err) {
          void err;
        }
      }
    }
  })(ROOT);
  return n;
})();

const payload = {
  generatedAt: new Date().toISOString(),
  metric: 'humanize readability score 0-100 (names 55%, docs 18%, header 7%, magic numbers 10%, comment density 10%)',
  files: results.length,
  lines: wsum,
  renamesApplied: renamesTotal,
  overall: Math.round(overall * 10) / 10,
  perFile: results,
};
fs.writeFileSync(OUT, JSON.stringify(payload, null, 1));
console.log('overall humanize score:', payload.overall + '%', '| files:', results.length, '| renames:', renamesTotal);
for (const r of results) console.log('  ' + String(r.total).padStart(5) + '%  ' + r.file);
