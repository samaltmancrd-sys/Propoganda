# ppg-human — PPG V2 extension, human-readable restore

This package is the de-obfuscated, human-readable restoration of the PPG V2
extension bundle (23 files, mirrors `scripts/` of the original extension).

## Method (industry workflow, decode-codex skill)

1. **Stage 1 deobfuscation** — idempotent Babel AST passes: string-pool fold,
   no-op unwrapping, scope-aware string resolution, opaque-predicate folding,
   de-bracketing, deshadowing, Prettier.
2. **Stage 2 restore** (per the `deobfuscate-javascript` skill from
   github.com/JimLiu/decode-codex):
   - deterministic renames: loop counters, stereotyped Base91 decoder shapes,
     suffix collapse, `smart-rename.ts` mechanical rules;
   - `extract.ts` symbol extraction with context, batched LLM naming for the
     residue (LLM suggests names only — `apply.ts` applies them AST-level,
     scope-safe, collision-checked);
   - annotation: per-function JSDoc (`SUMMARY:`), magic-number comments,
     per-module `OVERVIEW`/`DATA` header;
   - verification: parse check after every stage, `quality-gate.ts` reports in
     `_quality/`, rename maps in `_maps/`.
3. Re-running the pipeline on its own output is **byte-identical** (idempotent).

## Reading a file

- Header block: MODULE / BEHAVIOR / EVENTS / KEY DATA + OVERVIEW / DATA.
- `/** SUMMARY: ... */` above functions: what the function does.
- `/* 91 => base91 multiplier */` comments: magic-number explanations.
- `_maps/<file>.map.json`: machine-name -> semantic-name mapping.

## Accepted quality-gate exceptions

- `unbound-identifiers: chrome/angular` — extension host globals.
- `short-identifier-density: i/j/k` — idiomatic loop counters.
- `non-kebab-filename` — file names deliberately mirror the original bundle
  layout for traceability.
- Vendored libraries (lz-string, crypto-js, emscripten glue, hcaptcha) keep
  canonical library names; their internals are vendor code, not PPG logic.

## Docs

- `_table.md` — per-file index with residue/JSDoc metrics.
- `_manifest.json` — full machine-readable manifest.
- `_quality/` — raw quality-gate output per file.
# Propoganda
