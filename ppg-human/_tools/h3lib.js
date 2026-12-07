'use strict';
// Shared naming/parse helpers for the humanize pipeline (v3) and the scorer.
// Keeping these in ONE module guarantees the renamer never emits a name that
// the scorer would classify as machine-generated.
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;

function parse(code) {
  try {
    return parser.parse(code, { sourceType: 'script', allowReturnOutsideFunction: true, attachComment: true });
  } catch (e) {
    if (/import|export/.test(e.message))
      return parser.parse(code, { sourceType: 'unambiguous', allowReturnOutsideFunction: true, attachComment: true });
    throw e;
  }
}
function gen(node, comments = true) {
  return generate(node, { comments, jsescOption: { minimal: true } }).code;
}
function snippet(node, max = 170) {
  if (!node) return '';
  let s;
  try {
    s = gen(node, false);
  } catch (e) {
    return '';
  }
  s = s.replace(/\s+/g, ' ');
  return s.length > max ? s.slice(0, max) + '…' : s;
}
function validIdent(n) {
  return typeof n === 'string' && /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(n);
}

// ------------------------------------------------- "needs a real name" test
const PLACEHOLDER_BASES =
  /^(cell|arg|input|value|build|charcodeat|lengthMap|compressMap|pushMap|array|uint8array|result|ret|temp|tmp|item|obj|data|node|elem|entry|chunk|part|res|out|src|dst|fn|cb|info|detail|props|config|params|opts)(_[0-9]+)?$/;
const WORDY = /[A-Za-z]{3}/;
function isGibberish(name) {
  if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name)) return false;
  if (name.length <= 2) return false;
  if (PLACEHOLDER_BASES.test(name)) return true;
  if (/^_[A-Za-z]*[0-9]/.test(name)) return true; // _BhLn9
  if (/^_[A-Za-z0-9]{3,}$/.test(name) && /[_0-9]/.test(name.slice(1))) return true; // _Dszfomy
  const hasDigit = /[0-9]/.test(name);
  const mixedCase = /[A-Z]/.test(name) && /[a-z]/.test(name);
  if (hasDigit && mixedCase) return true; // o4xxgs, HIqRnnd, cell_2 leftovers
  if (/[a-z][A-Z]{2,}/.test(name)) return true; // leDPHS runs
  if (/^[A-Z][a-z]{3,}$/.test(name) && !WORDY.test(name.slice(1))) return true;
  // unpronounceable: mangled names are consonant soup (SxlQgL, _DCjrnz,
  // ZFUnrd) while real words keep a sane vowel ratio (y counts as a vowel)
  const letters = name.replace(/[^A-Za-z]/g, '').toLowerCase();
  if (letters.length >= 4) {
    const vowels = (letters.match(/[aeiouy]/g) || []).length;
    if (vowels === 0) return true;
    if (letters.length >= 5 && vowels / letters.length < 0.2) return true;
  }
  return false;
}
function isPlaceholder(name) {
  return PLACEHOLDER_BASES.test(name);
}
const MECH = new Set(
  (
    'push join charcodeat fromcodepoint length map build create make define property proto constructor call apply each slice shift pop concat replace match test exec trim split string text value array item key index code point name type object function return number boolean'
  ).split(' ')
);
function mechScore(name) {
  const segs = String(name)
    .replace(/([^A-Z])([A-Z])/g, '$1 $2')
    .replace(/[^A-Za-z]+/g, ' ')
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  return segs.filter((s) => MECH.has(s)).length;
}
// canonical names produced by our own deterministic passes — never re-flagged
const CANONICAL =
  /^(base91Alphabet|encodedText|encodedLength|outputBytes|bitBuffer|bitCount|lastValue|bitAcc|charIndex|getString|decodedStrings)(_[0-9]+)?$/;
function needsName(name) {
  if (CANONICAL.test(name)) return false;
  if (isGibberish(name) || isPlaceholder(name)) return true;
  if (mechScore(name) >= 2) return true;
  const m = /^(.+)_[0-9]+$/.exec(name);
  if (m && mechScore(m[1]) >= 1) return true;
  // mushed API names produced by earlier mechanical passes
  // (getelementbyidMap, queryselectorAllResult, addeventlistenerFn, ...)
  if (/(getelementbyid|getelementsby|queryselector|addeventlistener|removeeventlistener|createelement|setattribute|getattribute|classlist|innerhtml)/i.test(name)) return true;
  return false;
}

const API_MUSH = /(getelementbyid|getelementsby|queryselector|addeventlistener|removeeventlistener|createelement|setattribute|getattribute|classlist|innerhtml)/i;

// True when a SUMMARY doc comment sits immediately before `start` in the
// SOURCE TEXT (allowing only whitespace and IIFE opening parens between).
// Babel sometimes re-attaches such comments to a neighbouring node (e.g. as
// trailing of the previous statement) where node-based lookups miss them, so
// both the scorer and the annotator use this textual check as the fallback.
function summarizedBefore(code, comments, start) {
  if (!comments) return false;
  let i = start;
  while (i > 0) {
    const ch = code[i - 1];
    if (/\s/.test(ch) || ch === '(') {
      i--;
      continue;
    }
    break;
  }
  for (const c of comments) {
    if (c.end === i && c.value && c.value.includes('SUMMARY')) return true;
  }
  return false;
}
module.exports = { parse, gen, snippet, validIdent, PLACEHOLDER_BASES, isGibberish, isPlaceholder, MECH, mechScore, needsName, CANONICAL, API_MUSH, summarizedBefore, traverse };
