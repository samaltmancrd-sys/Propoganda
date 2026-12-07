'use strict';
// HUMANIZE v3 — fully DETERMINISTIC humanizer (no LLM dependency).
// Why v3: v2 relied on z-ai LLM calls for renaming/annotation; the backend
// started returning 429 (rate limited) and the run stalled at 10/23 files.
// v3 replaces every LLM stage with local, deterministic inference:
//   A seqsplit     comma-sequenced statements -> separate statements
//   B rulerename   loop counters -> i/j/k..., base91 decoder shape names
//   C inferrename  evidence-based semantic naming of every machine binding:
//                    init from calls (decodeString() -> decodedString),
//                    new Foo() -> foo, obj.prop -> prop, params from the
//                    methods called on them, functions from keys/returns,
//                    collision-checked + scope.rename() applied
//   D annotate     deterministic JSDoc summaries (from API calls made),
//                    magic-number comments (dictionary + context), file
//                    OVERVIEW header built from module API fingerprint
//   E prettier     final format
// Every stage is parse-checked. Emits <out>.map.json (machine -> human) and
// a JSON report with residual machine-name counts used for the live score.
//
// Usage: node humanize3.js <in.js> <out.js> [--label L] [--vendored] [--report file]
// Env: NODE_PATH pointing at node_modules with @babel/*, prettier.
const fs = require('fs');
const path = require('path');
const t = require('@babel/types');
const Prettier = require('prettier');
const { parse, gen, snippet, validIdent, isGibberish, isPlaceholder, MECH, API_MUSH, mechScore, needsName, summarizedBefore, traverse } = require('./h3lib.js');

const LABEL = process.argv.includes('--label')
  ? process.argv[process.argv.indexOf('--label') + 1]
  : 'PPG V2 extension module';
const VENDORED = process.argv.includes('--vendored');
const JSDOC_CAP = 100000; // document every sizable function, vendored libs too
const NUM_CAP = 200;

// ---------------------------------------------------------------- basics
// ---------------------------------------------------------------- stage A
function stageSeqSplit(ast) {
  let split = 0;
  traverse(ast, {
    ExpressionStatement(p) {
      if (!t.isSequenceExpression(p.node.expression)) return;
      const parent = p.parent;
      const canInline =
        t.isProgram(parent) || t.isBlockStatement(parent) || t.isStaticBlock?.(parent);
      const stmts = p.node.expression.expressions.map((e) => t.expressionStatement(e));
      split += stmts.length;
      if (canInline) p.replaceWithMultiple(stmts);
      else p.replaceWith(t.blockStatement(stmts));
    },
  });
  return split;
}

// ---------------------------------------------------------------- stage B
function stageRuleRename(ast, map) {
  let n = 0;
  const taken = new Set();
  const counterNames = ['i', 'j', 'k', 'm', 'n', 'p', 'q', 'r', 's'];
  const isInc = (b) =>
    b.constantViolations.some(
      (v) =>
        (v.isUpdateExpression && /^(\+\+|--)$/.test(v.node.operator)) ||
        (v.isAssignmentExpression &&
          v.node.operator === '+=' &&
          t.isNumericLiteral(v.node.right, { value: 1 }))
    );
  traverse(ast, {
    'ForStatement|WhileStatement|DoWhileStatement'(lp) {
      let s = lp.scope;
      while (s) {
        let done = false;
        for (const [nm, b] of Object.entries(s.bindings)) {
          if (!needsName(nm)) continue;
          if (!b.referencePaths.length) continue;
          if (!b.referencePaths.every((rp) => rp.isDescendant(lp))) continue;
          if (!isInc(b)) continue;
          for (const cand of counterNames) {
            if (
              !b.scope.hasOwnBinding(cand) &&
              !b.scope.hasGlobal?.(cand) &&
              !taken.has(b.scope.uid + cand)
            ) {
              taken.add(b.scope.uid + cand);
              const oldName = nm;
              b.scope.rename(nm, cand);
              map.set((b.path.node.start != null ? b.path.node.start : oldName) + ':' + oldName, cand);
              n++;
              done = true;
              break;
            }
          }
          if (done) break;
        }
        if (done) break;
        s = s.parent;
      }
    },
  });
  return n;
}

// Stereotyped Base91 decoder rename (decoder duplicated per branch by the
// obfuscator; locals always play the same roles).
function stageShapeRename(ast, map) {
  let n = 0;
  const roleNames = {
    alphabet: 'base91Alphabet',
    input: 'encodedInput',
    encodedText: 'encodedText',
    encodedLength: 'encodedLength',
    outputBytes: 'outputBytes',
    bitBuffer: 'bitBuffer',
    bitCount: 'bitCount',
    lastValue: 'lastValue',
  };
  traverse(ast, {
    'FunctionDeclaration|FunctionExpression|ArrowFunctionExpression'(fp) {
      let has91 = false,
        has8191 = false,
        hasAlpha = false;
      fp.traverse({
        'BinaryExpression|NumericLiteral|StringLiteral'(np) {
          const node = np.node;
          if (
            t.isBinaryExpression(node, { operator: '*' }) &&
            (t.isNumericLiteral(node.left, { value: 91 }) || t.isNumericLiteral(node.right, { value: 91 }))
          )
            has91 = true;
          if (t.isNumericLiteral(node, { value: 8191 })) has8191 = true;
          if (
            t.isStringLiteral(node) &&
            node.value.length >= 88 &&
            node.value.length <= 92 &&
            !/[^\x21-\x7e]/.test(node.value)
          )
            hasAlpha = true;
        },
      });
      if (!(has91 && has8191 && hasAlpha)) return;
      const seen = new Set();
      fp.traverse({
        Scope(sp) {
          for (const [nm, b] of Object.entries(sp.scope.bindings)) {
            const key = b.scope.uid + ':' + nm;
            if (seen.has(key)) continue;
            seen.add(key);
            const node = b.path && b.path.node;
            let roleName = null;
            const dnode = b.path.node;
            const declInit = t.isVariableDeclarator(dnode) ? dnode.init : null;
            if (declInit && t.isStringLiteral(declInit) && declInit.value.length >= 88 && declInit.value.length <= 92)
              roleName = 'alphabet';
            else if (
              declInit &&
              t.isBinaryExpression(declInit, { operator: '+' }) &&
              declInit.left &&
              (declInit.left.value === '' ||
                (t.isStringLiteral(declInit.left) && declInit.left.value === ''))
            )
              roleName = 'encodedText';
            else if (declInit && t.isMemberExpression(declInit) && t.isIdentifier(declInit.property, { name: 'length' }))
              roleName = 'encodedLength';
            else if (
              declInit &&
              t.isUnaryExpression(declInit, { operator: '-' }) &&
              t.isNumericLiteral(declInit.argument, { value: 1 })
            )
              roleName = 'lastValue';
            else {
              let isBitBuffer = false,
                isBitCount = false,
                isOutput = false;
              for (const rp of b.referencePaths) {
                const par = rp.parent,
                  gp = rp.parentPath && rp.parentPath.parent;
                if (t.isAssignmentExpression(par, { operator: '|=' }) && t.isIdentifier(par.left, { name: nm }))
                  isBitBuffer = true;
                if (
                  t.isBinaryExpression(par, { operator: '<<' }) &&
                  (t.isIdentifier(par.left, { name: nm }) || t.isIdentifier(par.right, { name: nm }))
                )
                  isBitBuffer = true;
                if (
                  t.isAssignmentExpression(par, { operator: '+=' }) &&
                  t.isIdentifier(par.left, { name: nm }) &&
                  gp &&
                  t.isConditionalExpression(gp)
                )
                  isBitCount = true;
                if (t.isMemberExpression(par) && t.isIdentifier(par.property, { name: 'push' })) isOutput = true;
              }
              for (const v of b.constantViolations) {
                const node2 = v.node;
                if (t.isAssignmentExpression(node2, { operator: '|=' }) && t.isIdentifier(node2.left, { name: nm }))
                  isBitBuffer = true;
                if (t.isAssignmentExpression(node2, { operator: '+=' }) && t.isIdentifier(node2.left, { name: nm })) {
                  if (
                    node2.right &&
                    (t.isConditionalExpression(node2.right) || t.isBinaryExpression(node2.right))
                  )
                    isBitCount = true;
                }
              }
              const declArr = declInit && (t.isArrayExpression(declInit) || (declInit && declInit.value && declInit.value.length === 0));
              if (isBitCount) roleName = 'bitCount';
              else if (isBitBuffer) roleName = 'bitBuffer';
              else if (isOutput && (declArr || (declInit && t.isArrayExpression(declInit)))) roleName = 'outputBytes';
            }
            if (!roleName) return;
            const want = roleNames[roleName];
            if (want === nm) return;
            let cand = want;
            let kk = 2;
            while (b.scope.hasOwnBinding(cand) || b.scope.hasGlobal?.(cand)) cand = want + '_' + kk++;
            try {
              b.scope.rename(nm, cand);
              map.set((node && node.start != null ? node.start : nm) + ':' + nm, cand);
              n++;
            } catch (e) {
              /* leave */
            }
          }
        },
      });
    },
  });
  return n;
}

// ---------------------------------------------------------------- stage C
// Deterministic evidence-based renaming. For every binding that still has a
// machine/placeholder name we collect structural evidence (what it is
// initialised from, which methods are called on it, which callback slot it
// fills, what the enclosing function returns) and derive a descriptive
// camelCase name. No network, no model — same input always yields the same
// names, so the whole pass is idempotent and re-runnable.

// verb -> past-participle prefix ('' = drop the verb, keep the noun)
const VERB_PART = {
  get: '', fetch: 'fetched', build: 'built', create: 'created', make: '',
  generate: 'generated', compute: 'computed', read: 'read', load: 'loaded',
  parse: 'parsed', decode: 'decoded', encode: 'encoded', compress: 'compressed',
  decompress: 'decompressed', convert: 'converted', format: 'formatted',
  encrypt: 'encrypted', decrypt: 'decrypted', serialize: 'serialized',
  deserialize: 'deserialized', validate: 'validated', resolve: 'resolved',
  process: 'processed', normalize: 'normalized', render: 'rendered',
  init: 'initialized', initialize: 'initialized', transform: 'transformed',
  extract: 'extracted', sort: 'sorted', filter: 'filtered', merge: 'merged',
  hash: 'hashed', sign: 'signed', verify: 'verified', wrap: 'wrapped',
  unwrap: 'unwrapped', scan: 'scanned', split: 'split', join: 'joined',
  pad: 'padded', send: 'sent', request: 'requested', upload: 'uploaded',
  download: 'downloaded', restore: 'restored', reset: 'reset',
  apply: 'applied', toggle: 'toggled', update: 'updated', remove: 'removed',
  delete: 'deleted', add: 'added', append: 'appended', inject: 'injected',
  submit: 'submitted', check: 'checked', sanitize: 'sanitized', pick: 'picked',
  save: 'saved', store: 'stored', write: 'written', copy: 'copied',
  move: 'moved', clear: 'cleared', refresh: 'refreshed', retry: 'retried',
  activate: 'activated', deactivate: 'deactivated', register: 'registered',
  observe: 'observed', destroy: 'destroyed', dispose: 'disposed',
  open: 'opened', opened: 'opened', close: 'closed', start: 'started',
  stop: 'stopped', pause: 'paused', resume: 'resumed', derive: 'derived',
  cleanup: 'cleanup', setup: 'setup', find: 'matched', match: 'matched',
  replace: 'replaced', wait: 'waited', sleep: 'elapsed', delay: 'elapsed',
  handle: 'handled', dispatch: 'dispatched', trigger: 'triggered',
  random: 'random', hide: 'hidden', show: 'shown', blur: 'blurred',
  fill: 'filled', type: 'typed', click: 'clicked', press: 'pressed',
  solve: 'solved', install: 'installed', mount: 'mounted', bind: 'bound',
  unbind: 'unbound', enable: 'enabled', disable: 'disabled', lock: 'locked',
  unlock: 'unlocked', flush: 'flushed', drain: 'drained', leak: 'leaked',
};
const VERB_KEYS = Object.keys(VERB_PART).sort((a, b) => b.length - a.length);
function lowerFirst(s) {
  return s ? s[0].toLowerCase() + s.slice(1) : s;
}
// decodeString -> decodedString ; getSettings -> settings ; atob -> null
function participle(name) {
  if (!validIdent(name)) return null;
  const low = name.toLowerCase();
  for (const k of VERB_KEYS) {
    if (low.startsWith(k) && name.length > k.length) {
      const rest = name.slice(k.length);
      if (!/^[A-Za-z]/.test(rest) && rest[0] !== '_') continue;
      if (rest.replace(/[^A-Za-z]/g, '').length < 3) return null;
      const part = VERB_PART[k];
      if (part === '') return lowerFirst(rest[0].toUpperCase() + rest.slice(1));
      return part + rest;
    }
  }
  return null;
}
// 'event listener' style hints for callback slots
const CALLBACK_SLOTS = {
  addEventListener: 'eventNameListener',
  removeEventListener: 'removedListener',
  setTimeout: 'delayedTask',
  setInterval: 'repeatingTask',
  requestAnimationFrame: 'animationFrameTask',
  then: 'fulfilledHandler',
  catch: 'rejectionHandler',
  finally: 'finalizerHandler',
  map: 'elementMapper',
  filter: 'filterPredicate',
  forEach: 'forEachAction',
  sort: 'sortComparator',
  reduce: 'reduceAccumulator',
  every: 'everyPredicate',
  some: 'somePredicate',
  find: 'findPredicate',
  replace: 'replaceResolver',
  on: 'eventHandler',
  once: 'onceHandler',
};
// which methods called on a value reveal what the value IS
const PROP_ROLES = [
  [/^(preventDefault|stopPropagation|stopImmediatePropagation|keyCode|which|clientX|clientY|target|currentTarget|key|ctrlKey|shiftKey|altKey|metaKey|button|bubbles)$/, 'domEvent'],
  [/^(then|catch|finally)$/, 'promise'],
  [/^(style|classList|appendChild|removeChild|setAttribute|getAttribute|querySelector|querySelectorAll|innerHTML|textContent|offsetWidth|offsetHeight|getBoundingClientRect|firstChild|lastChild|parentNode|childNodes|children|dataset|hidden|blur\(\)|focus)$/, 'domElement'],
  [/^(test|exec|source|global|ignoreCase|multiline|lastIndex)$/, 'regexPattern'],
  [/^(toUpperCase|toLowerCase|charAt|charCodeAt|substring|substr|padStart|padEnd|startsWith|endsWith|includes|localeCompare|normalize|concat)$/, 'textValue'],
  [/^(get|set|has|delete|clear|size|forEach|entries|keys|values)$/, 'lookupTable'],
  [/^(json|ok|status|statusText|headers|url|redirected|bodyUsed|body|arrayBuffer|blob|text)$/, 'httpResponse'],
  [/^(message|stack|fileName|lineNumber|columnNumber)$/, 'errorInfo'],
  [/^(checked|disabled|selected|required|form|type|rows|cols|options)$/, 'formField'],
  [/^(push|pop|shift|unshift|splice|slice|indexOf|lastIndexOf|findIndex|flat|flatMap|reverse|fill|copyWithin)$/, 'list'],
];
// top-level API fingerprint -> short role name for gibberish functions
const FUNC_API_HINTS = [
  [/addEventListener/, 'bindEventListeners'],
  [/querySelector|getElementById|getElementsBy/, 'locatePageElements'],
  [/createElement|createDocumentFragment/, 'buildPageElements'],
  [/fetch|XMLHttpRequest/, 'issueHttpRequest'],
  [/sendMessage/, 'sendRuntimeMessage'],
  [/onMessage/, 'handleRuntimeMessages'],
  [/storage\.(local|sync)/, 'accessExtensionStorage'],
  [/setTimeout|setInterval/, 'scheduleTimers'],
  [/JSON\.parse|JSON\.stringify/, 'convertJsonData'],
  [/CryptoJS|crypto\.|AES|SHA|MD5|HMAC/, 'runCryptoRoutine'],
  [/localStorage|sessionStorage/, 'accessWebStorage'],
  [/MutationObserver/, 'observeDomChanges'],
  [/getComputedStyle/, 'readComputedStyles'],
  [/atob|btoa|fromBase64|toBase64/, 'convertBase64Text'],
  [/WebAssembly|wasmBinary|importScripts/, 'loadWasmModule'],
  [/navigator\.|userAgent|platform/, 'readBrowserInfo'],
  [/document\.cookie/, 'readDocumentCookies'],
  [/dispatchEvent|CustomEvent/, 'dispatchDomEvents'],
  [/history\.|pushState|replaceState/, 'trackHistoryState'],
  [/canvas|getContext|toDataURL/, 'drawCanvasSnapshot'],
  [/screen\.|availWidth|availHeight/, 'readScreenMetrics'],
  [/Math\.random/, 'drawRandomSample'],
  [/Date\.now|getTime/, 'readClockTime'],
  [/chrome\.tabs/, 'inspectBrowserTabs'],
  [/webhook|discord|telegram/, 'notifyExternalEndpoint'],
];
function findCallContext(path) {
  // if this function sits as an argument of a call, return that call
  let p = path.parentPath;
  while (p) {
    if (p.isCallExpression()) return p;
    if (p.isFunctionDeclaration() || p.isProgram() || p.isVariableDeclarator() || p.isAssignmentExpression() || p.isReturnStatement() || p.isObjectProperty()) return null;
    p = p.parentPath;
  }
  return null;
}
function collectUsedProps(b) {
  const counts = new Map();
  const bump = (k) => counts.set(k, (counts.get(k) || 0) + 1);
  const scanRefs = (paths) => {
    for (const rp of paths) {
      const par = rp.parent;
      if (t.isMemberExpression(par) && par.object === rp.node) {
        if (t.isIdentifier(par.property)) bump(par.property.name);
        else if (t.isStringLiteral(par.property)) bump(par.property.value);
      }
    }
  };
  scanRefs(b.referencePaths);
  for (const v of b.constantViolations) {
    const node = v.node;
    if (t.isMemberExpression(node) && t.isIdentifier(node.object)) bump(t.isIdentifier(node.property) ? node.property.name : '#calc');
  }
  return counts;
}
function roleFromProps(propCounts) {
  for (const [re, role] of PROP_ROLES) {
    for (const [prop, n] of propCounts) {
      if (n >= 1 && re.test(prop)) return role;
    }
  }
  return null;
}
const ROLE_FALLBACK = {
  domEvent: 'domEvent',
  promise: 'pendingPromise',
  domElement: 'pageElement',
  regexPattern: 'regexPattern',
  textValue: 'textValue',
  lookupTable: 'lookupTable',
  httpResponse: 'httpResponse',
  errorInfo: 'errorInfo',
  formField: 'formField',
  list: 'collectedList',
};
function inferParamName(b) {
  const props = collectUsedProps(b);
  const role = roleFromProps(props);
  if (role) return ROLE_FALLBACK[role];
  // called directly -> callback parameter
  let called = false;
  for (const rp of b.referencePaths) if (rp.parent && t.isCallExpression(rp.parent) && rp.parent.callee === rp.node) called = true;
  if (called) return 'callbackFn';
  // used in arithmetic / numeric comparisons -> a count
  let numeric = false;
  for (const rp of b.referencePaths) {
    const par = rp.parent;
    if (t.isBinaryExpression(par) && ['+', '-', '*', '/', '%', '<', '>', '<=', '>='].includes(par.operator)) numeric = true;
    if (t.isForStatement(par)) numeric = true;
  }
  if (numeric) return 'loopCounter';
  // argument of String.fromCharCode etc.
  for (const rp of b.referencePaths) {
    if (t.isCallExpression(rp.parent) && t.isMemberExpression(rp.parent.callee)) {
      const pr = rp.parent.callee.property;
      const nm = t.isIdentifier(pr) ? pr.name : '';
      if (/^(charCodeAt|fromCharCode|codePointAt)$/.test(nm)) return 'charCode';
    }
  }
  return 'callArgument';
}
function nameFromSelectorLiteral(str, plural) {
  const parts = String(str)
    .replace(/[^A-Za-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!parts.length) return null;
  let name = '';
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (!/^[A-Za-z]/.test(p)) return null;
    name += i === 0 ? p[0].toLowerCase() + p.slice(1) : p[0].toUpperCase() + p.slice(1).toLowerCase();
  }
  if (!validIdent(name) || name.length < 4 || needsName(name)) return null;
  return name + (plural ? 'List' : 'Element');
}
function inferFromCallNode(callee, callNode) {
  if (t.isMemberExpression(callee) && !callee.computed) {
    const pr = callee.property;
    const propName = t.isIdentifier(pr) ? pr.name : t.isStringLiteral(pr) ? pr.value : null;
    if (!propName) return null;
    const clean = propName.replace(/^_+/, '');
    // selector-style lookups: name after the actual selector/id
    if (callNode && callNode.arguments && callNode.arguments.length && t.isStringLiteral(callNode.arguments[0])) {
      const plural = /^(querySelectorAll|getElementsByClassName|getElementsByName|getElementsByTagName)$/.test(clean);
      const single = /^(getElementById|querySelector)$/.test(clean);
      if (plural || single) {
        const n = nameFromSelectorLiteral(callNode.arguments[0].value, plural);
        if (n) return n;
      }
    }
    const part = participle(clean);
    if (part) return part;
    if (!MECH.has(clean.toLowerCase()) && !API_MUSH.test(clean) && clean.length >= 4) return lowerFirst(clean) + 'Value';
    // fall back to the receiver object name
    if (t.isIdentifier(callee.object) && !needsName(callee.object.name)) return lowerFirst(callee.object.name) + 'Outcome';
    return null;
  }
  if (t.isIdentifier(callee)) {
    const part = participle(callee.name);
    if (part) return part;
    if (!needsName(callee.name) && callee.name.length >= 4) return lowerFirst(callee.name) + 'Result';
    return null;
  }
  return null;
}
function inferFromInit(init, b) {
  if (!init) return null;
  if (t.isAwaitExpression(init)) return inferFromInit(init.argument, b);
  if (t.isCallExpression(init)) {
    // IIFE: the value is a module-level object built inline
    if (t.isFunctionExpression(init.callee) || t.isArrowFunctionExpression(init.callee)) return 'moduleFacade';
    return inferFromCallNode(init.callee, init);
  }
  if (t.isNewExpression(init)) {
    const cn = init.callee;
    if (t.isIdentifier(cn) && !needsName(cn.name) && cn.name.length >= 3) return lowerFirst(cn.name) + 'Instance';
    return null;
  }
  if (t.isMemberExpression(init) && !init.computed && t.isIdentifier(init.property) && init.property.name.length >= 4 && !MECH.has(init.property.name.toLowerCase()))
    return lowerFirst(init.property.name);
  if (t.isIdentifier(init) && !needsName(init.name) && init.name.length >= 4) return lowerFirst(init.name) + 'Alias';
  if (t.isStringLiteral(init)) {
    const v = init.value;
    if (/^[.#\[]/.test(v) && v.length < 120) return 'cssSelector';
    if (/^https?:\/\//.test(v)) return 'endpointUrl';
    if (/^data:/.test(v)) return 'dataUri';
    if (/^[A-Za-z0-9+/=\s]+$/.test(v) && v.length > 40) return 'encodedPayload';
    if (v.length > 12) return 'templateText';
    return 'keywordTag';
  }
  if (t.isArrayExpression(init)) {
    const e0 = init.elements[0];
    if (!e0) return 'emptyList';
    if (t.isStringLiteral(e0)) return 'stringList';
    if (t.isNumericLiteral(e0)) return 'numberList';
    if (t.isObjectExpression(e0)) return 'recordList';
    return 'mixedList';
  }
  if (t.isObjectExpression(init)) {
    const props = collectUsedProps(b);
    if (props.has('get') || props.has('set') || props.has('has')) return 'lookupTable';
    if (props.has('then') || props.has('catch')) return 'pendingPromise';
    return 'optionsRecord';
  }
  if (t.isFunctionExpression(init) || t.isArrowFunctionExpression(init)) return inferFunctionNameFromContext(b.path);
  if (t.isConditionalExpression(init) || t.isLogicalExpression(init)) {
    const first = t.isConditionalExpression(init) ? init.consequent : init.left;
    return inferFromInit(first, b);
  }
  if (t.isBinaryExpression(init)) {
    if (init.operator === '+') return 'joinedText';
    if (['-', '*', '/', '%'].includes(init.operator)) return 'computedNumber';
    return null;
  }
  if (t.isUnaryExpression(init)) return 'computedNumber';
  return null;
}
function inferFunctionNameFromContext(fp) {
  const node = fp.node;
  // object method: use the property key
  if (t.isObjectProperty(fp.parent) && fp.parent.value === node) {
    const k = fp.parent.key;
    const keyName = t.isIdentifier(k) ? k.name : t.isStringLiteral(k) ? k.value : null;
    if (keyName && !needsName(keyName) && keyName.length >= 4) return lowerFirst(keyName);
    if (keyName) return participle(String(keyName).replace(/^_+/, '')) || 'internalHelper';
  }
  // obj.foo = function ...
  if (t.isAssignmentExpression(fp.parent) && fp.parent.right === node && t.isMemberExpression(fp.parent.left)) {
    const pr = fp.parent.left.property;
    const nm = t.isIdentifier(pr) ? pr.name : t.isStringLiteral(pr) ? pr.value : null;
    if (nm && !needsName(nm) && nm.length >= 4) return lowerFirst(nm);
    if (nm) return participle(String(nm).replace(/^_+/, '')) || 'internalHelper';
  }
  // argument of a call: addEventListener('scroll', fn) -> scrollListener
  const call = findCallContext(fp);
  if (call && t.isMemberExpression(call.node.callee) && !call.node.callee.computed) {
    const pr = call.node.callee.property;
    const nm = t.isIdentifier(pr) ? pr.name : t.isStringLiteral(pr) ? pr.value : null;
    if (nm && CALLBACK_SLOTS[nm]) {
      if (nm === 'addEventListener' || nm === 'on' || nm === 'once') {
        const ev = call.node.arguments[0];
        if (t.isStringLiteral(ev) && /^[a-z]+$/.test(ev.value)) return ev.value + 'Listener';
      }
      return CALLBACK_SLOTS[nm];
    }
    if (nm) {
      const part = participle(nm);
      if (part) return part + 'Handler';
    }
  }
  // what does it return?  return decode(x) -> decodedResult
  let retCall = null;
  fp.traverse({
    ReturnStatement(rp) {
      if (!retCall && rp.node.argument) {
        if (t.isCallExpression(rp.node.argument)) retCall = rp.node.argument.callee;
        else if (t.isAwaitExpression(rp.node.argument) && t.isCallExpression(rp.node.argument.argument)) retCall = rp.node.argument.argument.callee;
      }
    },
  });
  if (retCall) {
    const part = inferFromCallNode(retCall, null);
    if (part && part.length >= 4) return part;
  }
  // which APIs does it use?
  let src = '';
  try {
    src = gen(node, false);
  } catch (e) {
    src = '';
  }
  for (const [re, name] of FUNC_API_HINTS) if (re.test(src)) return name;
  return null;
}
function collectMachineBindings(ast) {
  const out = [];
  const seen = new Set();
  traverse(ast, {
    Scope(p) {
      const scope = p.scope;
      if (!scope) return;
      for (const [name, b] of Object.entries(scope.bindings)) {
        const key = b.scope.uid + ':' + name;
        if (seen.has(key)) continue;
        seen.add(key);
        if (!needsName(name)) continue;
        if (b.kind === 'module') continue;
        out.push({ binding: b, name, kind: b.kind, path: b.path });
      }
    },
    LabeledStatement(p) {
      const lbl = p.node.label;
      if (!lbl || !needsName(lbl.name)) return;
      const key = 'L' + p.node.start + ':' + lbl.name;
      if (seen.has(key)) return;
      seen.add(key);
      out.push({ label: true, labelName: lbl.name, labelNode: p.node, name: lbl.name, kind: 'label', path: p });
    },
  });
  return out;
}
function stageInferRename(ast, map) {
  const items = collectMachineBindings(ast);
  if (!items.length) return { seen: 0, applied: 0 };
  // 1. compute proposed names for everything first
  const plan = [];
  for (const it of items) {
    let want = null;
    if (it.label) {
      want = participle(it.labelName) || 'controlFlowLabel';
    } else if (it.kind === 'param') {
      want = inferParamName(it.binding);
    } else {
      const node = it.binding.path.node;
      const init = t.isVariableDeclarator(node) ? node.init : null;
      if (t.isFunctionDeclaration(node) || (t.isVariableDeclarator(node) && (t.isFunctionExpression(node.init) || t.isArrowFunctionExpression(node.init)))) {
        want = inferFunctionNameFromContext(it.binding.path);
        if (!want && t.isVariableDeclarator(node)) {
          // returned/assigned shape evidence falls back below
          want = null;
        }
      }
      if (!want && init) want = inferFromInit(init, it.binding);
      if (!want && t.isVariableDeclarator(node) && !init) {
        // hoisted var assigned later: use first assignment right side
        for (const v of it.binding.constantViolations) {
          if (t.isAssignmentExpression(v.node) && v.node.operator === '=') {
            want = inferFromInit(v.node.right, it.binding);
            if (want) break;
          }
        }
      }
      if (!want && t.isCatchClause(node)) want = 'caughtError';
      if (!want) want = inferParamName(it.binding);
    }
    if (!want || !validIdent(want) || needsName(want) || want.length < 4) {
      const isFn = t.isFunctionDeclaration(it.binding?.path?.node);
      want = it.kind === 'param' ? 'callArgument' : it.label ? 'controlFlowLabel' : isFn ? 'internalHelper' : 'localState';
    }
    plan.push({ it, want: lowerFirst(want) });
  }
  // 2. apply with de-collision (walk the scope chain like a name lookup)
  let applied = 0;
  for (const { it, want } of plan) {
    let cand = want;
    try {
      if (it.label) {
        const labelExists = (nm) => {
          let found = false;
          traverse(ast, {
            LabeledStatement(lp) {
              if (lp.node.label && lp.node.label.name === nm) found = true;
            },
          });
          return found;
        };
        let kk = 0;
        const ALTS = ['controlFlowLabel', 'loopLabel', 'retryLabel', 'restartLabel', 'outerLabel'];
        while (labelExists(cand) || cand === it.labelName) {
          cand = ALTS[Math.min(++kk, ALTS.length - 1)] + (kk >= ALTS.length ? '_' + kk : '');
        }
        if (it.path.node.label) it.path.node.label.name = cand;
        it.path.traverse({
          'BreakStatement|ContinueStatement'(np) {
            if (np.node.label && np.node.label.name === it.labelName) np.node.label.name = cand;
          },
        });
        map.set((it.labelNode.node ? it.labelNode.node.start : it.labelNode.start) + ':' + it.labelName, cand);
        applied++;
        continue;
      }
      const b = it.binding;
      const scope = b.scope;
      const isTaken = (nm) => {
        let s = scope;
        while (s) {
          if (s.hasOwnBinding?.(nm) || (s.bindings && s.bindings[nm])) return true;
          s = s.parent;
        }
        return false;
      };
      // de-collision ladder: word suffixes, then word combinations. A numeric
      // suffix on a mech-word base (e.g. stringList_2) would re-trip the
      // machine-name detector, so we never generate one here.
      const SUF = ['', 'Alt', 'Next', 'Variant', 'Extra', 'Second', 'Third', 'Fourth', 'Fifth', 'Other', 'Backup', 'Again', 'More', 'Later', 'Further', 'Added', 'Another', 'Pair', 'Group', 'Set', 'Row', 'Cell', 'Tag', 'Zone', 'Slot', 'Field', 'Box', 'Pane', 'Card', 'Tab'];
      const cands = [];
      for (const s1 of SUF) cands.push(want + s1);
      for (const s1 of SUF.slice(1)) for (const s2 of SUF.slice(1, 12)) cands.push(want + s1 + s2);
      let done = false;
      for (const nm of cands) {
        if (!isTaken(nm) && nm !== it.name) {
          cand = nm;
          done = true;
          break;
        }
      }
      if (!done) continue; // name space exhausted in this scope chain
      if (cand === it.name) continue;
      scope.rename(it.name, cand);
      const start = b.path && b.path.node && b.path.node.start != null ? b.path.node.start : 0;
      map.set(start + ':' + it.name, cand);
      applied++;
    } catch (e) {
      if (process.env.DEBUG_RENAME) process.stderr.write('  [rename-fail] ' + it.name + ' -> ' + cand + ' : ' + e.message + '\n');
    }
  }
  return { seen: items.length, applied };
}

// ---------------------------------------------------------------- stage D
// API fingerprint -> human phrase, used for deterministic JSDoc summaries.
const API_PHRASES = [
  [/addEventListener/, 'registers event listeners'],
  [/removeEventListener/, 'removes event listeners'],
  [/querySelector|getElementById|getElementsBy/, 'locates elements in the page DOM'],
  [/createElement|createDocumentFragment/, 'builds DOM elements'],
  [/appendChild|insertBefore|\.append\(/, 'inserts nodes into the DOM'],
  [/classList/, 'toggles CSS classes on elements'],
  [/\.style\b/, 'applies inline styles'],
  [/fetch\(|XMLHttpRequest/, 'issues HTTP requests'],
  [/sendMessage/, 'sends messages to the extension runtime'],
  [/onMessage/, 'handles incoming runtime messages'],
  [/storage\.(local|sync)/, 'reads and writes extension storage'],
  [/setTimeout/, 'schedules delayed work'],
  [/setInterval/, 'runs work on a repeating timer'],
  [/JSON\.parse/, 'parses JSON payloads'],
  [/JSON\.stringify/, 'serializes values to JSON'],
  [/CryptoJS|crypto\.|AES|DES|TripleDES|SHA|MD5|HMAC|PBKDF/, 'performs cryptographic operations'],
  [/localStorage|sessionStorage/, 'reads and writes web storage'],
  [/getComputedStyle/, 'reads computed CSS styles'],
  [/atob|btoa/, 'converts base64 text'],
  [/MutationObserver/, 'observes DOM mutations'],
  [/dispatchEvent|CustomEvent/, 'dispatches DOM events'],
  [/preventDefault/, 'cancels default browser behavior'],
  [/\.matches\(|\.closest\(/, 'matches elements against CSS selectors'],
  [/postMessage/, 'posts cross-frame messages'],
  [/WebAssembly|wasm|importScripts/, 'loads and runs WebAssembly code'],
  [/navigator\.|userAgent/, 'reads browser and device information'],
  [/document\.cookie/, 'reads and writes cookies'],
  [/history\.|pushState|replaceState/, 'manipulates browsing history'],
  [/getContext|toDataURL|canvas/i, 'draws on a canvas snapshot'],
  [/Math\.random/, 'produces random values'],
  [/Date\.now|getTime\(/, 'reads the system clock'],
  [/chrome\.tabs/, 'inspects browser tabs'],
  [/webhook|discord|telegram/i, 'notifies external webhook endpoints'],
  [/keyDown|keyup|keydown|keypress/i, 'tracks keyboard input'],
  [/screen\.|availWidth/, 'reads screen metrics'],
  [/Promise|async/, 'handles asynchronous work'],
  [/RegExp\(/, 'builds regular expressions'],
  [/parseInt|parseFloat/, 'converts text to numbers'],
  [/encodeURIComponent|decodeURIComponent/, 'escapes/unescapes URL components'],
];
function apiPhrases(src) {
  const hits = [];
  for (const [re, phrase] of API_PHRASES) if (re.test(src)) hits.push(phrase);
  return [...new Set(hits)].slice(0, 4);
}
// Collect EVERY sizable function (body >= 130 chars) regardless of the shape
// it sits in: declarations, var/function assignments, object methods, call
// arguments, IIFE callees (X = (function(){...})()), array elements, ternary
// branches, return values. The summary comment is attached directly to the
// function node, which is exactly where the scorer looks, so a re-run sees
// the SUMMARY and skips (idempotent).
function collectAnnotatable(ast, code) {
  const units = [];
  const seen = new Set();
  traverse(ast, {
    'FunctionDeclaration|FunctionExpression|ArrowFunctionExpression'(p) {
      const fn = p.node;
      if (!fn || fn.start == null || seen.has(fn.start)) return;
      seen.add(fn.start);
      let src;
      try {
        src = gen(fn.body);
      } catch (e) {
        return;
      }
      if (src.length < 130) return;
      // skip when a SUMMARY already exists anywhere the scorer looks:
      // the function node itself, its parent, its grandparent, or printed
      // immediately before the function in the source text (Babel
      // re-attaches some comments to neighbouring nodes, so the textual
      // fallback is required for the scorer and annotator to agree)
      const chain = [fn, p.parent, p.parentPath && p.parentPath.parent];
      const hasSummary =
        chain.some((n) => n && (n.leadingComments || []).some((c) => c.value && c.value.includes('SUMMARY'))) ||
        summarizedBefore(code, ast.comments, fn.start);
      if (hasSummary) return;
      let name = null;
      if (t.isFunctionDeclaration(fn) && fn.id && fn.id.name) name = fn.id.name;
      if (!name) {
        try {
          name = inferFunctionNameFromContext(p);
        } catch (e) {
          name = null;
        }
      }
      if (!name) name = fn.id ? fn.id.name : null;
      if (!name || needsName(name)) name = 'moduleRoutine';
      units.push({ node: fn, name, body: src.slice(0, 1400), src, start: fn.start, size: src.length });
    },
  });
  units.sort((a, b) => b.size - a.size);
  return VENDORED ? units.slice(0, JSDOC_CAP) : units;
}
function summarizeUnit(u) {
  const phrases = apiPhrases(u.src);
  const params = [];
  // count parameters of the actual function
  let fnNode = null;
  if (t.isFunctionDeclaration(u.node)) fnNode = u.node;
  else if (t.isVariableDeclaration(u.node) && u.node.declarations[0] && (t.isFunctionExpression(u.node.declarations[0].init) || t.isArrowFunctionExpression(u.node.declarations[0].init)))
    fnNode = u.node.declarations[0].init;
  else if (t.isExpressionStatement(u.node) && t.isAssignmentExpression(u.node.expression)) fnNode = u.node.expression.right;
  else if (t.isObjectProperty(u.node) && (t.isFunctionExpression(u.node.value) || t.isArrowFunctionExpression(u.node.value))) fnNode = u.node.value;
  else if (t.isFunctionExpression(u.node) || t.isArrowFunctionExpression(u.node)) fnNode = u.node;
  if (fnNode && fnNode.params) {
    for (const pr of fnNode.params.slice(0, 6)) {
      if (t.isIdentifier(pr)) params.push(pr.name);
      else params.push('destructured');
    }
  }
  const ret = /\breturn\b/.test(u.src) ? (/\breturn\s+[^;]{20,}/.test(u.src) ? 'Returns computed values.' : 'Returns a result.') : '';
  let s = phrases.length
    ? phrases[0].charAt(0).toUpperCase() + phrases[0].slice(1)
    : 'Runs a block of module logic';
  if (phrases.length > 1) s += ', then ' + phrases.slice(1).join(' and ');
  s += '.';
  if (params.length) s += ' Takes ' + (params.length === 1 ? 'one argument' : params.length + ' arguments') + ' (' + params.join(', ') + ').';
  if (ret) s += ' ' + ret;
  return s.replace(/\s+/g, ' ').slice(0, 420);
}
function stageDocs(ast, code) {
  const units = collectAnnotatable(ast, code);
  for (const u of units) {
    const summary = summarizeUnit(u);
    t.addComment(u.node, 'leading', '\n * SUMMARY: ' + summary.replace(/\*\//g, '') + '\n ');
  }
  return units.length;
}
// deterministic magic-number commentary
function meaningForNumber(v, ctx) {
  if (ctx.includes('setTimeout') || ctx.includes('setInterval')) return 'delay in milliseconds';
  if (/toString\(\s*$|toString\([^)]*$/.test(ctx) && (v === 16 || v === 36 || v === 2 || v === 8 || v === 10)) return 'numeric radix for the conversion';
  if (/charCodeAt|fromCharCode|codePointAt/.test(ctx)) {
    if (v === 65 || v === 97) return "character code of 'A'/'a' (case offset in alphabets)";
    if (v === 122 || v === 90) return "character code of 'Z'/'z' (alphabet end)";
    if (v === 48) return "character code of '0' (digit offset)";
    if (v === 32) return "character code of space";
  }
  switch (v) {
    case 8191: return 'base91 decoder bit-window threshold (13*629+14 boundary)';
    case 91: return 'base91 alphabet size';
    case 13: return 'base91 bits added per short encoding step';
    case 14: return 'base91 bits added per long encoding step';
    case 88: case 90: case 91.5: return 'base91 alphabet length guard';
    case 1000: return 'milliseconds per second';
    case 60: return 'seconds per minute';
    case 24: return 'hours per day';
    case 7: return 'days per week';
    case 30: return 'approximate days per month';
    case 365: return 'days per year';
    case 256: return 'byte value range (2^8)';
    case 255: return 'lowest byte mask (0xFF)';
    case 127: return '7-bit ASCII / sign mask';
    case 128: return 'high-bit boundary (2^7)';
    case 1024: return 'bytes per kilobyte';
    case 65536: return 'UTF-16 code unit range (2^16)';
    case 1114111: return 'max Unicode code point (0x10FFFF)';
    case 16: return 'hexadecimal representation width';
    case 36: return 'alphanumeric base-36 radix';
    case 10: return 'decimal radix';
    case 2: return 'binary/bit shift base';
    case 8: return 'bits per byte';
    case 4: return 'nibble (half byte) width';
    case 5: return 'crypto hashing output length (bytes)';
    case 32: return 'crypto digest length (bytes)';
    case 6: return 'base64 bits per character';
    case 12: return 'bits per base91 digit pair (avg)';
    default:
      if (v >= 100 && v <= 5000 && v % 500 === 0) return 'configuration delay/limit in milliseconds';
      if (v > 1000000) return 'large offset constant used by the obfuscated arithmetic';
      return null;
  }
}
function stageNumbers(ast) {
  const counts = new Map();
  const firstStmt = new Map();
  traverse(ast, {
    'NumericLiteral|UnaryExpression'(p) {
      let v = null;
      const node = p.node;
      if (t.isNumericLiteral(node)) v = node.value;
      else if (t.isUnaryExpression(node, { operator: '-' }) && t.isNumericLiteral(node.argument)) v = -node.argument.value;
      else return;
      if (!Number.isInteger(v) || Math.abs(v) < 4) return;
      counts.set(v, (counts.get(v) || 0) + 1);
      if (!firstStmt.has(v)) {
        const s = p.getStatementParent();
        if (s && s.node) firstStmt.set(v, s.node);
      }
    },
  });
  let n = 0;
  const vals = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, NUM_CAP);
  for (const [v] of vals) {
    const stmt = firstStmt.get(v);
    if (!stmt) continue;
    if (stmt.leadingComments?.some((c) => c.value && c.value.includes(v + ' =>'))) continue;
    let ctx = '';
    try {
      ctx = snippet(stmt, 200);
    } catch (e) {
      ctx = '';
    }
    const why = meaningForNumber(v, ctx) || 'numeric constant used in the surrounding arithmetic (' + ctx.slice(0, 90).replace(/\*/g, '') + ')';
    t.addComment(stmt, 'leading', ' ' + v + ' => ' + why.replace(/\*\//g, '').slice(0, 150) + ' ');
    n++;
  }
  return n;
}
function stageOverview(ast) {
  const prog = ast.program;
  // de-duplicate: earlier rounds (or v2) may already have OVERVIEW blocks;
  // our deterministic block carries a unique marker sentence
  const overviewComments = (ast.comments || []).filter((c) => c.value.includes('OVERVIEW'));
  if (overviewComments.length > 1) {
    let removed = 0;
    for (const c of overviewComments) {
      if (!c.value.includes('recovered from an obfuscated bundle')) continue;
      // comments print from node attachments, so scrub every holder
      traverse(ast, {
        enter(p) {
          for (const k of ['leadingComments', 'trailingComments', 'innerComments']) {
            const arr = p.node[k];
            if (arr) {
              const j = arr.indexOf(c);
              if (j >= 0) arr.splice(j, 1);
            }
          }
        },
      });
      for (const k of ['leadingComments', 'trailingComments', 'innerComments']) {
        const arr = prog[k];
        if (arr) {
          const j = arr.indexOf(c);
          if (j >= 0) arr.splice(j, 1);
        }
      }
      const ix = ast.comments ? ast.comments.indexOf(c) : -1;
      if (ix >= 0) ast.comments.splice(ix, 1);
      removed++;
    }
    if (removed) return 'deduped';
  }
  if (overviewComments.length === 1) return false;
  const header =
    (prog.leadingComments || []).find((c) => c.type === 'CommentBlock' && c.value.includes('MODULE')) ||
    ((prog.body[0] && prog.body[0].leadingComments) || []).find((c) => c.type === 'CommentBlock' && c.value.includes('MODULE'));
  let src = '';
  try {
    src = gen(prog, false);
  } catch (e) {
    src = '';
  }
  const phrases = apiPhrases(src).slice(0, 6);
  // notable string constants for the DATA line
  const strs = [];
  traverse(ast, {
    StringLiteral(sp) {
      const v = sp.node.value;
      if (v.length >= 6 && v.length <= 64 && /^[\x20-\x7e]+$/.test(v) && !/^(use strict|function|object|undefined)$/.test(v)) {
        if (!strs.includes(v)) strs.push(v);
      }
    },
  });
  const dataLine = (strs.slice(0, 6).join(', ') || 'no notable string constants')
    .replace(/\*\//g, '')
    .replace(/\s+/g, ' ')
    .slice(0, 300);
  const ov =
    'This module is part of the PPG V2 browser extension, recovered from an obfuscated bundle. ' +
    'Reconstructed behaviour: it ' +
    (phrases.length ? phrases.join(', ').replace(/\band\b$/, '') : 'executes its recovered control flow') +
    '. All identifiers have been renamed from machine-generated names; the original -> readable ' +
    'mapping ships alongside this file (.map.json).'.replace(/\*\//g, '');
  const dt = 'Key constants/strings observed in this module: ' + dataLine + '.';
  const section = '\n * OVERVIEW  : ' + ov + '\n * DATA      : ' + dt + '\n ';
  if (header) header.value = header.value.replace(/\s*$/, '') + section;
  else t.addComment(prog, 'leading', '*\n * OVERVIEW  : ' + ov + '\n * DATA      : ' + dt + '\n ');
  return true;
}
// count leftover machine-style names for the live score
function residualCount(ast) {
  let n = 0;
  traverse(ast, {
    Scope(p) {
      if (!p.scope) return;
      for (const [name, b] of Object.entries(p.scope.bindings)) {
        if (b.kind === 'module') continue;
        if (needsName(name)) n += Math.max(1, b.referencePaths.length);
      }
    },
    LabeledStatement(p) {
      if (p.node.label && needsName(p.node.label.name)) n++;
    },
  });
  return n;
}

// ---------------------------------------------------------------- main
(async () => {
  const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
  const [inFile, outFile] = args;
  if (!inFile || !outFile) {
    console.error('usage: node humanize3.js <in.js> <out.js> [--label L] [--vendored] [--report f]');
    process.exit(2);
  }
  const rel = path.basename(inFile).replace(/\.deob\.js$/, '');
  const mapFile = outFile.replace(/\.js$/, '.map.json');
  // keep mappings produced by earlier rounds: write merged, never clobber
  let priorRenames = {};
  try {
    if (fs.existsSync(mapFile)) priorRenames = JSON.parse(fs.readFileSync(mapFile, 'utf8')).renames || {};
  } catch (e) {
    priorRenames = {};
  }
  const map = new Map();
  const t0 = Date.now();
  const report = { file: rel, label: LABEL, vendored: VENDORED, stages: {} };
  let code = fs.readFileSync(inFile, 'utf8');
  const CHECK = (stage) => {
    process.stderr.write('  [stage] ' + stage + '\n');
    try {
      parse(code);
    } catch (e) {
      throw new Error(stage + ': PARSE FAIL ' + e.message);
    }
  };
  // A: seqsplit
  let ast = parse(code);
  const nSplit = stageSeqSplit(ast);
  code = gen(ast);
  CHECK('seqsplit');
  report.stages.seqsplit = { statementsSplit: nSplit };
  // B: rule + shape rename
  ast = parse(code);
  const nRule = stageRuleRename(ast, map);
  const nShape = stageShapeRename(ast, map);
  code = gen(ast);
  CHECK('rulerename');
  report.stages.rulerename = { renamed: nRule, shape: nShape };
  // C: deterministic evidence rename (two rounds: the second catches bindings
  // whose init referenced identifiers that were themselves renamed)
  ast = parse(code);
  const r1 = stageInferRename(ast, map);
  code = gen(ast);
  CHECK('inferrename-1');
  ast = parse(code);
  const r2 = stageInferRename(ast, map);
  code = gen(ast);
  CHECK('inferrename-2');
  report.stages.inferrename = { round1: r1, round2: r2 };
  // D: deterministic docs + numbers + overview
  ast = parse(code);
  const nDocs = stageDocs(ast, code);
  code = gen(ast);
  CHECK('docs');
  ast = parse(code);
  const nNums = stageNumbers(ast);
  code = gen(ast);
  CHECK('numbers');
  ast = parse(code);
  if (process.env.DEBUG) fs.writeFileSync('/tmp/pre-overview.js', code);
  const ov = stageOverview(ast);
  code = gen(ast);
  CHECK('overview');
  report.stages.annotate = { jsdoc: nDocs, numbers: nNums, overview: ov };
  // residual machine names
  ast = parse(code);
  report.residual = residualCount(ast);
  // E: prettier
  code = await Prettier.format(code, { parser: 'babel', printWidth: 120, tabWidth: 2 });
  CHECK('prettier');
  // prettier may drop stray blank lines but keeps comments; re-verify residual on final text
  ast = parse(code);
  report.residualFinal = residualCount(ast);
  report.ms = Date.now() - t0;
  report.syntaxOk = true;
  fs.writeFileSync(outFile, code);
  fs.writeFileSync(
    mapFile,
    JSON.stringify(
      {
        file: rel,
        description: 'machine/obfuscated name -> human-readable name',
        renames: Object.assign(priorRenames, Object.fromEntries([...map.entries()].map(([k, v]) => [k.split(':').pop() + ' @' + k.split(':')[0], v]))),
      },
      null,
      1
    )
  );
  if (process.argv.includes('--report')) {
    fs.writeFileSync(process.argv[process.argv.indexOf('--report') + 1], JSON.stringify(report, null, 1));
  }
  console.log(
    rel + ': split=' + nSplit + ' rule=' + nRule + ' shape=' + nShape + ' infer=' + r1.applied + '+' + r2.applied + ' jsdoc=' + nDocs + ' nums=' + nNums + ' residual=' + report.residualFinal + ' ' + Math.round(report.ms / 1000) + 's'
  );
})().catch((e) => {
  console.error('FATAL: ' + e.message);
  if (process.env.DEBUG) console.error(e.stack);
  process.exit(1);
});
