# PPG V2 Human-Readable Recovery — Research & Plan

## 1. Research: how companies do this

Reverse-engineering an obfuscated production JavaScript bundle into genuinely
human-readable source is a solved problem with a well-documented workflow. The
findings below come from public tooling and practitioner write-ups.

### 1.1 The professional pipeline (JSimplifier, restringer, webcrack, synchrony)

Industry tools converge on the same staged model:

1. **Structural normalisation first** — unwrap string pools, decode encoded
   literals, fold constant expressions, remove dead branches, de-bracket
   computed member access, un-minify layout (Prettier). All AST-level, all
   mechanical, all verifiable. *(Our passes 1–7 did exactly this.)*
2. **Library fingerprinting** — identify embedded third-party code
   (lz-string, crypto-js, emscripten glue, hcaptcha) and restore **canonical
   upstream names** instead of inventing new ones.
3. **Semantic renaming** — every remaining machine name gets a name derived
   from *evidence*: string literals it touches, DOM ids, `chrome.*` API calls,
   event names, object keys it builds, network endpoints.
4. **Annotation** — file headers, section banners, function-level JSDoc,
   explanation of magic numbers, so a reader can understand the *logic*, not
   just the tokens.

### 1.2 LLM-assisted renaming — HumanifyJS (the reference implementation)

[jehna/humanify](https://github.com/jehna/humanify) is the standard open-source
tool for step 3. Its design decisions, taken from the author's own write-up
(HN #41390033) and source:

- **The LLM never edits code.** It only *suggests names*. All changes are
  applied at AST level (oxc/Babel) with scope-aware renaming, so hallucination
  cannot break the program.
- **One identifier per decision, small context windows** (default 500 chars
  around each occurrence) to keep each prompt cheap and focused.
- **Reserved-word and collision-aware safe naming** — a suggestion is
  normalised to a valid identifier and de-collided against existing bindings.
- Renames preserve all references and lexical scoping by construction.

This is also what professional RE teams do manually at smaller scale: read the
function, describe it, then name it — with the actual code edit performed by
tooling, never by hand.

### 1.3 Academic / statistical line

Work like *Recovering clear, natural identifiers from obfuscated JS names*
(semanticscholar 53da3749) treats renaming as machine translation over a
learned corpus. The practical takeaway is the same: name from *usage context*,
verify mechanically. The 0xdevalias notes on semantic identifier recovery
emphasise AST-based grouping of related variables before naming.

### 1.4 What our 7-pass output was still missing (measured)

The mechanical passes fixed structure but the code remained machine-named:

| Problem | Measured state |
| --- | --- |
| Machine names left | **27,976 bindings** across 23 files need semantic names (e.g. `o4xxgs`, `HIqRnnd`, `_BhLn`) |
| Generic placeholder names | heuristic pass produced misleading `cell_2`, `arg_5`, `input_10`, `lengthMap_2` chains |
| Comma-sequenced statements | `((a = 1), (b = 2));` blocks everywhere hide control flow |
| Zero function documentation | no JSDoc, no explanation of what any function is for |
| Magic numbers | `8191`, `88`, `91`, `0x4000`, `15`, `6` unexplained |
| No file-level narrative | header lists APIs but does not explain the logic |

## 2. Plan (passes 10–13, on top of the existing 7)

Following the researched methodology, with every transform AST-level,
parse-checked after each stage, and idempotent (re-running yields byte-identical
output):

### Pass 10 — structure for humans
Split comma-sequenced expression statements `((a=1),(b=2));` into separate
statements where semantics are preserved (statement position only; sequences in
`return`, `for(;;)` and value positions stay). This exposes each step of the
logic as its own line.

### Pass 11 — rule-based semantic rename (free, deterministic)
- Loop counters declared/incremented in the same `for` header → `i`, `j`, `k`.
- Known vendored shapes: lz-string internals get upstream canonical names.
- Anything already meaningful stays untouched.

### Pass 12 — LLM-assisted semantic rename (HumanifyJS method, z-ai GLM engine)
- Collect every binding still needing a name; for each, build a compact
  context: declaration line + up to 2 usage lines + enclosing signature.
- Batch ~45 identifiers per LLM call, 6 concurrent workers, JSON-strict
  responses, retry on invalid output.
- Suggestions are validated as JS identifiers and **de-collided per scope**
  before `scope.rename()` applies them — the LLM only names, Babel only edits.
- Every applied rename is cached to `cache/<file>.json`; a re-run replays the
  cache, keeping the pass deterministic and idempotent.

### Pass 13 — annotation
- **Function JSDoc**: one LLM pass batches 8–10 function bodies per call and
  returns a 1–3 sentence description of what each does; inserted as
  `/** … */` leading comments. Skipped if a comment already exists (idempotent).
- **File OVERVIEW**: a final LLM call per file writes a plain-English
  narrative (what the module does, its main functions, its data) merged into
  the existing header block.
- **Magic numbers**: each non-trivial numeric literal gets a short explanation
  comment at its first significant occurrence (base91 constants, LZ-string bit
  blocks, crypto round counts, timing values).

### Verification discipline (unchanged)
- Parse check after every stage of every file.
- Final re-run of the whole humanize stage on its own output must be
  byte-identical (idempotency proof, same method as passes 1–7).
- Vendored bundles (crypto-js, hcaptcha, emscripten glue) get canonical-name
  treatment and annotated sections; first-party modules get full treatment.

### Deliverable
`download/ppg-human.zip` — 23 human-readable sources, per-file rename maps
(`.map.json`), per-file reports, the research/plan document, and an updated
README.
