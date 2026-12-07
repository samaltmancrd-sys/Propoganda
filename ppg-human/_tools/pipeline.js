'use strict';
// PPG V2 deobfuscation pipeline — passes 1-7.
// Usage: node pipeline.js <in.js> <out.js> [--report <json>]
// Passes (idempotent, verified after each):
//   1 fold      constant-pool fold (deobf/_tools/foldlib.js)
//   2 noop      self-neutralizing no-op sequence wrappers -> argument sequences
//   3 strings   scope-aware string resolution: deep3 trio match + direct-call
//               evaluation (covers Param bindings with if(!param) inits) +
//               placeholder-alphabet repair by candidate scoring
//   4 opaque    literal-condition folding, unreachable-code pruning
//   5 debracket computed string-literal member access -> dot access
//   6 deshadow  per-scope shadowing renames
//   7 prettier  Prettier 3 (babel parser, 120 cols)
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');
const Prettier = require('prettier');

const ROOT = (() => {
  const work = '/home/z/my-project/work';
  const dir = fs.readdirSync(work).find((d) => d !== 'out' && fs.statSync(work + '/' + d).isDirectory());
  return work + '/' + dir + '/analysis/deobf';
})();

function parse(code) {
  try {
    return parser.parse(code, { sourceType: 'script', allowReturnOutsideFunction: true });
  } catch (e) {
    if (/import|export/.test(e.message)) return parser.parse(code, { sourceType: 'unambiguous', allowReturnOutsideFunction: true });
    throw e;
  }
}
function gen(ast) {
  return generate(ast, { comments: true, jsescOption: { minimal: true } }).code;
}
function parsesOk(code) {
  try { parse(code); return true; } catch (e) { return false; }
}

// ---------------------------------------------------------------- sandbox
function makeProxy(name) {
  const fn = function () {};
  return new Proxy(fn, {
    get(t2, p) {
      if (p === Symbol.toPrimitive) return (h) => (h === 'number' ? 0 : '');
      if (p === Symbol.iterator) return function* () {};
      if (p === 'toString') return () => '';
      if (p === 'valueOf') return () => 0;
      if (p === 'then') return undefined;
      if (p === 'length') return 0;
      return makeProxy(name + '.' + String(p));
    },
    apply() { return makeProxy(name + '()'); },
    construct() { return makeProxy('new ' + name); },
    set() { return true; }, has() { return false; },
  });
}
function makeSandbox() {
  const ctx = {};
  for (const g of ['window','self','document','navigator','location','screen','history','chrome','browser','localStorage','sessionStorage','indexedDB','caches','crypto','fetch','XMLHttpRequest','WebSocket','Worker','SharedWorker','importScripts','postMessage','addEventListener','removeEventListener','MutationObserver','ResizeObserver','IntersectionObserver','CustomEvent','Event','Image','Audio','performance','alert','prompt','confirm','requestAnimationFrame','cancelAnimationFrame','queueMicrotask','Proxy','Reflect','BigInt']) ctx[g] = makeProxy(g);
  // real codec classes so decoder chains (TextDecoder(new Uint8Array)) work
  const util = require('util');
  ctx.TextDecoder = util.TextDecoder;
  ctx.TextEncoder = util.TextEncoder;
  ctx.Uint8Array = Uint8Array;
  ctx.Uint32Array = Uint32Array;
  ctx.ArrayBuffer = ArrayBuffer;
  ctx.console = { log(){},warn(){},error(){},info(){},debug(){} };
  ctx.setTimeout = () => 0; ctx.setInterval = () => 0; ctx.clearTimeout = () => {}; ctx.clearInterval = () => {};
  ctx.atob = (s) => Buffer.from(String(s), 'base64').toString('binary');
  ctx.btoa = (s) => Buffer.from(String(s), 'binary').toString('base64');
  ctx.require = (m) => makeProxy('require(' + m + ')');
  ctx.globalThis = ctx; ctx.window = ctx; ctx.self = ctx; ctx.global = ctx;
  vm.createContext(ctx);
  return ctx;
}
function runInSandbox(src, ctx, ms) {
  try { vm.runInContext(src, ctx, { timeout: ms || 20000, filename: 'deob.js', displayErrors: false }); return true; }
  catch (e) { return false; }
}

// ---------------------------------------------------------------- pass 1: pool fold
function passFold(code, report) {
  const { fold } = require(path.join(ROOT, '_tools', 'foldlib.js'));
  const r = fold(code);
  report.pools = r.pools; report.folded = r.folded; report.mutatedPools = r.mutated;
  return r.code;
}

// ---------------------------------------------------------------- pass 2: no-op unwrap
function isSelfNeutralizingNoop(fnNode) {
  if (!fnNode.body || !t.isBlockStatement(fnNode.body) || fnNode.body.body.length !== 1) return false;
  const st = fnNode.body.body[0];
  if (!t.isExpressionStatement(st) || !t.isAssignmentExpression(st.expression, { operator: '=' })) return false;
  const L = st.expression.left, R = st.expression.right;
  return t.isIdentifier(L) && (t.isFunctionExpression(R) || t.isArrowFunctionExpression(R));
}
function passNoop(code, report) {
  const ast = parse(code);
  const noopNames = new Set();
  const declPaths = [];
  traverse(ast, {
    'FunctionDeclaration|FunctionExpression'(p) {
      if (isSelfNeutralizingNoop(p.node)) {
        const nm = p.node.id ? p.node.id.name : null;
        if (nm) { noopNames.add(nm); declPaths.push(p); }
      }
    },
  });
  let unwrapped = 0, usedValue = 0;
  traverse(ast, {
    CallExpression(p) {
      const c = p.node.callee;
      if (!t.isIdentifier(c) || !noopNames.has(c.name)) return;
      const b = p.scope.getBinding(c.name);
      if (b && !b.path.isFunctionDeclaration()) return; // shadowed by a real fn
      const args = p.node.arguments;
      unwrapped++;
      if (p.parentPath.isExpressionStatement()) {
        if (args.length === 0) { p.parentPath.replaceWith(t.emptyStatement()); }
        else p.replaceWith(t.sequenceExpression(args));
      } else {
        usedValue++;
        p.replaceWith(t.sequenceExpression(args.concat([t.unaryExpression('void', t.numericLiteral(0))])));
      }
    },
  });
  // remove declarations with no remaining references
  let removed = 0;
  for (const p of declPaths) {
    const nm = p.node.id.name;
    let refs = 0;
    try {
      const b = p.scope.parent && p.scope.getBinding ? null : null;
    } catch (e) {}
    traverse(ast, {
      Identifier(q) {
        if (q.node.name !== nm) return;
        const par = q.parentPath;
        if (!par) return;
        if (par.isFunctionDeclaration() && par.node.id === q.node) return;
        if (par.isMemberExpression() && par.node.property === q.node && !par.node.computed) return;
        if (par.isObjectProperty() && par.node.key === q.node && !par.node.computed) return;
        if (par.isAssignmentExpression() && par.node.left === q.node) return; // writes are not reads
        refs++;
      },
    });
    if (refs === 0 && p.parentPath) { try { p.remove(); removed++; } catch (e) {} }
  }
  report.noopNames = [...noopNames]; report.noopUnwrapped = unwrapped; report.noopUsedValue = usedValue; report.noopRemoved = removed;
  return gen(ast);
}

// ---------------------------------------------------------------- pass 3: strings
function cleanString(s) {
  if (typeof s !== 'string' || s.length === 0) return false;
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffd]/.test(s)) return false;
  let printable = 0;
  for (const ch of s) { const c = ch.codePointAt(0); if (c === 9 || c === 10 || (c >= 32 && c !== 127) || c > 159) printable++; }
  return printable / [...s].length > 0.85;
}
// deep3-style trio resolution: inside the getter's body find C[i] = F(Y[i]);
// evaluate F (decoder fn) and Y (pool array) standalone in the sandbox and
// decode the constant index. Handles nested getters whose decoder lives in
// their enclosing scope (lost by standalone getter evaluation).
function findTrio(fnNode, paramName) {
  let found = null;
  (function walk(node) {
    if (!node || found) return;
    if (t.isAssignmentExpression(node, { operator: '=' }) && t.isMemberExpression(node.left)) {
      const right = node.right;
      if (t.isCallExpression(right) && right.arguments.length === 1 && t.isMemberExpression(right.arguments[0])) {
        const arg = right.arguments[0];
        if (t.isIdentifier(arg.property) && arg.property.name === paramName &&
            t.isIdentifier(node.left.property) && node.left.property.name === paramName) {
          found = { F: right.callee, Y: arg.object };
          return;
        }
      }
    }
    for (const k of t.VISITOR_KEYS[node.type] || []) {
      const v = node[k];
      if (Array.isArray(v)) v.forEach(walk); else walk(v);
    }
  })(fnNode.body);
  return found;
}
function trioResolve(fnNode, argVals, ctx, refPath) {
  try {
    if (!fnNode.params.length || !t.isIdentifier(fnNode.params[0])) return null;
    const trio = findTrio(fnNode, fnNode.params[0].name);
    if (!trio || !t.isIdentifier(trio.F)) return null;
    const scope = refPath.scope || (refPath.getFunctionParent && refPath.getFunctionParent().scope);
    const F = resolveFnValue(trio.F.name, scope, ctx);
    if (typeof F !== 'function') return null;
    const yName = t.isIdentifier(trio.Y) ? trio.Y.name : null;
    let Y = null;
    if (yName) Y = resolveValue(yName, scope, ctx);
    if (!Array.isArray(Y)) return null;
    const idx = argVals[0];
    if (typeof idx !== 'number' || !Number.isFinite(idx) || idx < 0 || idx > 100000) return null;
    const raw = Y[idx];
    if (typeof raw !== 'string') return null;
    let o;
    try { o = F(raw); } catch (e) { return null; }
    return o;
  } catch (e) { return null; }
}
function evalInSandbox(node, ctx) {
  try { return vm.runInContext('(' + gen(node) + ')', ctx, { timeout: 5000 }); } catch (e) { return undefined; }
}
// Resolve the function value behind a name: declarations, declarator inits,
// or assignment violations (covers Param bindings with if(!param) inits).
function resolveFnValue(name, scope, ctx) {
  if (typeof ctx[name] === 'function' && (!scope || !scope.getBinding || !scope.getBinding(name))) return ctx[name];
  const b = scope && scope.getBinding ? scope.getBinding(name) : null;
  if (!b) return typeof ctx[name] === 'function' ? ctx[name] : null;
  if (b.path.isFunctionDeclaration()) return evalInSandbox(b.path.node, ctx);
  if (b.path.isVariableDeclarator() && b.path.node.init && t.isFunctionExpression(b.path.node.init)) return evalInSandbox(b.path.node.init, ctx);
  for (const v of b.constantViolations) {
    const r = v.isAssignmentExpression() ? v.get('right') : null;
    if (r && r.isFunctionExpression()) { const f = evalInSandbox(r.node, ctx); if (typeof f === 'function') return f; }
  }
  return typeof ctx[name] === 'function' ? ctx[name] : null;
}
function resolveValue(name, scope, ctx) {
  if (Array.isArray(ctx[name]) && (!scope || !scope.getBinding || !scope.getBinding(name))) return ctx[name];
  const b = scope && scope.getBinding ? scope.getBinding(name) : null;
  if (!b) return Array.isArray(ctx[name]) ? ctx[name] : null;
  if (b.path.isVariableDeclarator() && b.path.node.init) {
    const v = evalInSandbox(b.path.node.init, ctx);
    if (Array.isArray(v)) return v;
  }
  for (const v of b.constantViolations) {
    const r = v.isAssignmentExpression() ? v.get('right') : null;
    if (r) { const val = evalInSandbox(r.node, ctx); if (Array.isArray(val)) return val; }
  }
  return Array.isArray(ctx[name]) ? ctx[name] : null;
}
function constValue(node, ctx) {
  try {
    const v = vm.runInContext('(' + gen(node) + ')', ctx, { timeout: 3000 });
    if (v === undefined || typeof v === 'number' || typeof v === 'string') return { ok: true, v };
  } catch (e) {}
  return { ok: false };
}
function passStrings(code, report) {
  const ast = parse(code);
  const ctx = makeSandbox();
  // inject large array literals for the trio path
  traverse(ast, {
    VariableDeclarator(p) {
      const id = p.node.id, init = p.node.init;
      if (!t.isIdentifier(id) || !t.isArrayExpression(init) || init.elements.length < 20) return;
      try {
        const val = vm.runInContext('(' + gen(init) + ')', ctx, { timeout: 3000 });
        if (Array.isArray(val)) ctx[id.name] = val;
      } catch (e) {}
    },
  });
  const ran = runInSandbox(code, ctx, 20000);
  report.sandboxRan = ran;

  // alphabet repair: placeholder alphabets ("PL..." markers) -> score candidates
  const placeholders = [];
  traverse(ast, {
    VariableDeclarator(p) {
      if (!t.isIdentifier(p.node.id) || !t.isStringLiteral(p.node.init)) return;
      if (/^PL[A-Z0-9]{3,}/.test(p.node.init.value)) placeholders.push(p);
    },
  });
  const candidateAlphabets = new Set();
  traverse(ast, {
    StringLiteral(p) {
      if (!p.node.extra || p.node.extra.raw) { /* keep raw */ }
      const v = p.node.value;
      if (v.length === 91 && /^[\x20-\x7e]+$/.test(v)) candidateAlphabets.add(v);
    },
  });
  report.alphabetCandidates = candidateAlphabets.size;
  if (placeholders.length && candidateAlphabets.size) {
    // reference base91 decoder (matches the pack's decoder shape)
    function refDecode(str, alphabet) {
      const data = { val: 0, position: 0, index: 0, out: [] };
      let acc = 0, bits = 0;
      const bytes = [];
      for (const ch of String(str)) {
        const idx = alphabet.indexOf(ch);
        if (idx === -1) continue;
        if (bits < 0) { bits = idx; }
        else {
          bits += idx * 91;
          acc |= bits << data.pos;
          data.pos += (bits & 8191) > 88 ? 13 : 14;
          do { bytes.push(acc & 255); acc >>= 8; data.pos -= 8; } while (data.pos > 7);
          bits = -1;
        }
      }
      if (bits > -1) bytes.push((acc | bits << data.pos) & 255);
      try { return Buffer.from(bytes).toString('utf8'); } catch (e) { return null; }
    }
    for (const p of placeholders) {
      // pool strings this decoder may serve: all raw strings of the file that
      // look base91-encoded (use the pack's charset check heuristically)
      let best = null, bestScore = -1;
      for (const A of candidateAlphabets) {
        let score = 0;
        // sample: decode random raw strings from the AST
        const samples = [];
        traverse(ast, { StringLiteral(q) { if (q.node.value.length > 20 && q.node.value.length < 400 && /^[\x21-\x7e]+$/.test(q.node.value) && !/^(PL|F&|zAT|gtT|aL\{|NM\/|P&F|KDk|ND\}|H5b|:_x)/.test(q.node.value.slice(0,3))) samples.push(q.node.value); } });
        for (const s of samples.slice(0, 60)) { const d = refDecode(s, A); if (d && cleanString(d)) score++; }
        if (score > bestScore) { bestScore = score; best = A; }
      }
      if (best && bestScore > 0) {
        report.alphabetRepaired = (report.alphabetRepaired || 0) + 1;
        p.node.init = t.stringLiteral(best);
      }
    }
  }
  code = gen(ast); // re-parse below with patched alphabets
  const ast2 = parse(code);
  const ctx2 = makeSandbox();
  traverse(ast2, {
    VariableDeclarator(p) {
      const id = p.node.id, init = p.node.init;
      if (!t.isIdentifier(id) || !t.isArrayExpression(init) || init.elements.length < 20) return;
      try {
        const val = vm.runInContext('(' + gen(init) + ')', ctx2, { timeout: 3000 });
        if (Array.isArray(val)) ctx2[id.name] = val;
      } catch (e) {}
    },
  });
  runInSandbox(code, ctx2, 20000);

  let replaced = 0, tried = 0;
  for (let round = 0; round < 3; round++) {
    let roundReplaced = 0;
    const pending = [];
    traverse(ast2, {
      CallExpression(p) {
        try {
        const c = p.node.callee;
        if (!t.isIdentifier(c)) return;
        if (p.node.arguments.length < 1 || p.node.arguments.length > 2) return;
        // all args must be constant
        const argVals = [];
        for (const a of p.node.arguments) {
          if (t.isNumericLiteral(a) || t.isStringLiteral(a)) { argVals.push(a.value); continue; }
          const cv = constValue(a, ctx2);
          if (!cv.ok) return;
          argVals.push(cv.v);
        }
        // skip if this call is itself part of a larger same-callee chain (getter IIFE style)
        const b = p.scope.getBinding(c.name);
        let fnNode = null, bindingPath = null, directGlobal = false, programVar = false;
        if (b) {
          if (b.path.isFunctionDeclaration()) { fnNode = b.path.node; bindingPath = b.path; }
          else if (b.path.isVariableDeclarator() && t.isFunctionExpression(b.path.node.init)) { fnNode = b.path.node.init; bindingPath = b.path; }
          else {
            // global getter pattern: var assigned a function via violations
            // (covers Param bindings with if(!param) inits and reassigned vars)
            for (const v of b.constantViolations) {
              const r = v.isAssignmentExpression() ? v.get('right') : null;
              if (r && r.isFunctionExpression()) { fnNode = r.node; bindingPath = r; break; }
            }
            programVar = b.scope.path.isProgram();
            if (!fnNode && programVar && typeof ctx2[c.name] === 'function') directGlobal = true;
          }
        } else if (typeof ctx2[c.name] === 'function') directGlobal = true;
        if (!fnNode && !directGlobal) return;
        tried++;
        // direct-call evaluation: evaluate fn node in sandbox, call it
        let fnVal = null;
        try {
          if (typeof ctx2[c.name] === 'function' && (directGlobal || (bindingPath.isFunctionDeclaration() && bindingPath.scope.path.isProgram()) || (programVar && fnNode && !bindingPath.isFunctionDeclaration()))) fnVal = ctx2[c.name];
        } catch (e) {}
        if (!fnVal) {
          try { fnVal = vm.runInContext('(' + gen(fnNode) + ')', ctx2, { timeout: 5000 }); } catch (e) { fnVal = null; }
        }
        let out = null;
        if (typeof fnVal === 'function') {
          try { out = fnVal.apply(undefined, argVals); } catch (e) { out = null; }
        }
        if (!cleanString(out)) {
          // trio fallback (deep3-style): the getter body has C[i] = F(Y[i]);
          // resolve F and Y from the enclosing scope and decode the index.
          out = trioResolve(fnNode, argVals, ctx2, bindingPath || p);
        }
        if (!cleanString(out)) return;
        pending.push({ p, out });
        } catch (e) { /* isolate per-call sandbox failures */ }
      },
    });
    for (const { p, out } of pending) { try { p.replaceWith(t.stringLiteral(out)); roundReplaced++; } catch (e) {} }
    replaced += roundReplaced;
    if (roundReplaced === 0) break;
    // refresh sandbox with newly inlined strings (cheap: just note it)
  }
  report.stringTried = tried; report.stringReplaced = replaced;
  return gen(ast2);
}

// ---------------------------------------------------------------- pass 4: opaque prune
function litEval(node) {
  if (t.isStringLiteral(node)) return node.value;
  if (t.isNumericLiteral(node)) return node.value;
  if (t.isBooleanLiteral(node)) return node.value;
  if (t.isNullLiteral(node)) return null;
  if (t.isIdentifier(node, { name: 'undefined' })) return undefined;
  if (t.isUnaryExpression(node) && node.prefix) {
    const v = litEval(node.argument);
    if (v === undefined) return undefined;
    if (node.operator === '!') return !v;
    if (node.operator === 'void') return undefined;
    if (node.operator === 'typeof') return typeof v;
    if (node.operator === '-') return -v;
    if (node.operator === '+') return +v;
  }
  if (t.isBinaryExpression(node)) {
    const l = litEval(node.left), r = litEval(node.right);
    if (l === undefined || r === undefined) return undefined;
    switch (node.operator) {
      case '==': return l == r; case '===': return l === r;
      case '!=': return l != r; case '!==': return l !== r;
      case '<': return l < r; case '<=': return l <= r;
      case '>': return l > r; case '>=': return l >= r;
      case '+': return l + r; case '-': return l - r;
      case '*': return l * r; case '/': return r === 0 ? undefined : l / r;
      case '%': return r === 0 ? undefined : l % r;
      case '&': return l & r; case '|': return l | r; case '^': return l ^ r;
      case '<<': return l << r; case '>>': return l >> r; case '>>>': return l >>> r;
    }
    return undefined;
  }
  if (t.isLogicalExpression(node)) {
    const l = litEval(node.left);
    if (l === undefined) return undefined;
    if (node.operator === '&&') return l ? litEval(node.right) : l;
    if (node.operator === '||') return l ? l : litEval(node.right);
    return undefined;
  }
  if (t.isSequenceExpression(node) && node.expressions.length === 1) return litEval(node.expressions[0]);
  return undefined;
}
function passOpaque(code, report) {
  const ast = parse(code);
  let foldedIf = 0, pruned = 0, foldedCond = 0;
  traverse(ast, {
    IfStatement(p) {
      const v = litEval(p.node.test);
      if (v === undefined) return;
      foldedIf++;
      if (v) {
        const cons = p.node.consequent;
        p.replaceWith(t.isBlockStatement(cons) ? cons : t.blockStatement([cons]));
      } else if (p.node.alternate) {
        const alt = p.node.alternate;
        p.replaceWith(t.isBlockStatement(alt) ? alt : t.blockStatement([alt]));
      } else p.remove();
    },
    ConditionalExpression(p) {
      const v = litEval(p.node.test);
      if (v === undefined) return;
      foldedCond++;
      p.replaceWith(v ? p.node.consequent : p.node.alternate);
    },
    WhileStatement(p) {
      const v = litEval(p.node.test);
      if (v === false || v === 0 || v === '' || v === null) { pruned++; p.remove(); }
    },
  });
  // unreachable statements after return/throw/break/continue
  traverse(ast, {
    BlockStatement(p) {
      const body = p.node.body;
      for (let i = 0; i < body.length; i++) {
        const st = body[i];
        if (t.isReturnStatement(st) || t.isThrowStatement(st) || t.isBreakStatement(st) || t.isContinueStatement(st)) {
          if (i < body.length - 1) {
            // only prune if remaining are not declarations reachable by label... conservative: only expressions/var-less
            const rest = body.slice(i + 1);
            const safe = rest.every((s) => t.isExpressionStatement(s) || t.isReturnStatement(s) || t.isThrowStatement(s) || t.isIfStatement(s) || t.isForStatement(s) || t.isWhileStatement(s) || t.isSwitchStatement(s) || t.isEmptyStatement(s));
            if (safe) { body.length = i + 1; pruned++; }
          }
          break;
        }
      }
    },
  });
  report.opaqueIfFolded = foldedIf; report.opaqueCondFolded = foldedCond; report.opaquePruned = pruned;
  return gen(ast);
}

// ---------------------------------------------------------------- pass 5: de-bracket
function passDebracket(code, report) {
  const ast = parse(code);
  let n = 0;
  traverse(ast, {
    MemberExpression(p) {
      const node = p.node;
      if (!node.computed || !t.isStringLiteral(node.property)) return;
      if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(node.property.value)) return;
      node.computed = false;
      node.property = t.identifier(node.property.value);
      n++;
    },
  });
  report.debracketed = n;
  return gen(ast);
}

// ---------------------------------------------------------------- pass 6: de-shadow
function passDeshadow(code, report) {
  const ast = parse(code);
  let renamed = 0;
  traverse(ast, {
    Scope(p) {
      const scope = p.scope;
      scope.crawl();
      for (const name of Object.keys(scope.bindings)) {
        const b = scope.bindings[name];
        // does an ancestor scope bind the same name?
        let up = scope.parent;
        let shadowed = false;
        while (up) { if (up.bindings && up.bindings[name]) { shadowed = true; break; } up = up.parent; }
        if (!shadowed) continue;
        if (b.kind === 'module' || b.kind === 'hoisted' && b.path.isFunctionDeclaration() && scope.path.isProgram()) continue;
        try {
          const uid = scope.generateUid(name);
          if (uid !== name) { scope.rename(name, uid); renamed++; }
        } catch (e) {}
      }
    },
  });
  report.deshadowRenamed = renamed;
  return gen(ast);
}

// ---------------------------------------------------------------- pass 7: prettier
async function passPrettier(code, report) {
  const out = await Prettier.format(code, { parser: 'babel', printWidth: 120, tabWidth: 2 });
  report.prettierChars = out.length;
  return out;
}

// ---------------------------------------------------------------- verification
function verify(code) {
  const r = { syntaxOk: false };
  try {
    const ast = parse(code);
    r.syntaxOk = true;
    let poolRefs = 0, getterCalls = 0, noopWrappers = 0, bracketProps = 0, litTests = 0;
    traverse(ast, {
      MemberExpression(p) {
        if (p.node.computed && t.isNumericLiteral(p.node.property)) poolRefs++;
        if (p.node.computed && t.isStringLiteral(p.node.property)) bracketProps++;
      },
      CallExpression(p) {
        const c = p.node.callee;
        if (t.isIdentifier(c) && p.node.arguments.length >= 1 && p.node.arguments.length <= 2 && p.node.arguments.every((a) => t.isNumericLiteral(a))) {
          const b = p.scope.getBinding(c.name);
          if (b && (b.path.isFunctionDeclaration() || b.path.isVariableDeclarator())) getterCalls++;
        }
      },
      'FunctionDeclaration|FunctionExpression'(p) { if (isSelfNeutralizingNoop(p.node)) noopWrappers++; },
      IfStatement(p) { if (litEval(p.node.test) !== undefined) litTests++; },
    });
    Object.assign(r, { poolRefs, getterCalls, noopWrappers, bracketProps, litTests });
  } catch (e) { r.error = e.message.slice(0, 120); }
  return r;
}

// ---------------------------------------------------------------- driver
async function main() {
  const IN = process.argv[2], OUT = process.argv[3];
  const reportPathIdx = process.argv.indexOf('--report');
  const reportPath = reportPathIdx > -1 ? process.argv[reportPathIdx + 1] : null;
  if (!IN || !OUT) { console.error('usage: node pipeline.js <in> <out> [--report r.json]'); process.exit(1); }
  let code = fs.readFileSync(IN, 'utf8');
  const steps = [];
  let rep = {};
  const run = async (name, fn) => {
    let out;
    try { out = await fn(code); } catch (e) { steps.push({ pass: name, error: e.message.slice(0, 160) }); return; }
    const v = verify(out);
    steps.push({ pass: name, verify: v });
    if (!v.syntaxOk) return; // keep previous code if a pass broke syntax
    code = out;
  };
  // minified libraries have no obfuscated getter layer; the sandbox string
  // pass is pointless there and hcaptcha's bundle crashes the vm probing.
  const isMinifiedLib = /crypto-js\.min|hcaptcha\.bundle/.test(IN);
  await run('1-fold', (c) => passFold(c, rep));
  await run('2-noop', (c) => passNoop(c, rep));
  if (!isMinifiedLib) await run('3-strings', (c) => passStrings(c, rep));
  else rep.stringsSkipped = 'minified library';
  await run('4-opaque', (c) => passOpaque(c, rep));
  await run('5-debracket', (c) => passDebracket(c, rep));
  await run('6-deshadow', (c) => passDeshadow(c, rep));
  await run('7-prettier', (c) => passPrettier(c, rep));
  fs.writeFileSync(OUT, code);
  const final = verify(code);
  const result = { file: path.basename(IN), ...rep, steps, final };
  if (reportPath) fs.writeFileSync(reportPath, JSON.stringify(result, null, 2));
  console.log(JSON.stringify({ file: path.basename(IN), syntaxOk: final.syntaxOk, ...rep, finalMetrics: final }));
}
main().catch((e) => { console.error(e); process.exit(1); });
process.on('uncaughtException', (e) => { if (/evalmachine|minimumBytes/.test(String(e && e.stack))) return; console.error(e); process.exit(1); });
process.on('unhandledRejection', () => {});
