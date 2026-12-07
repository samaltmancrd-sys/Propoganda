<div align="center">

# ppg-human

**De-obfuscated, human-readable restoration of the PPG V2 Chrome Extension bundle**

[![Files](https://img.shields.io/badge/files-23%20modules-blue?style=flat-square)](#file-index)
[![Manifest](https://img.shields.io/badge/Chrome%20Extension-Manifest%20V3-4285F4?style=flat-square&logo=googlechrome&logoColor=white)](#loading-the-extension)
[![Pipeline](https://img.shields.io/badge/pipeline-idempotent%20AST-brightgreen?style=flat-square)](#de-obfuscation-pipeline)
[![Syntax](https://img.shields.io/badge/syntax-23%2F23%20valid-success?style=flat-square)](#quality-gate-status)

[Overview](#overview) •
[Architecture](#architecture) •
[Loading the Extension](#loading-the-extension) •
[De-obfuscation Pipeline](#de-obfuscation-pipeline) •
[File Index](#file-index) •
[Quality Gate Status](#quality-gate-status)

</div>

---

> [!NOTE]
> This repository contains the human-readable, AST-restored source of the **PPG V2** extension (23 JavaScript modules). All transforms are parse-verified and idempotent.

## Overview

`ppg-human` restores the obfuscated production bundle of PPG V2 into structured, annotated JavaScript while preserving original module boundaries for traceability.

- **23 restored modules** across `auth/`, `autofill/`, `background/`, `content/`, `crypto/`, `data/`, `fingerprint/`, `gateways/`, `hcaptcha/`, `responses/`, and `settings/`.
- **Scope-safe renaming**: AST-level `scope.rename()` with collision checks and per-file rename maps in [`maps/`](maps/).
- **Chrome Extension ready**: Includes [`manifest.json`](manifest.json) (Manifest V3) with no reserved `_`-prefixed filenames.

---

## Architecture

```mermaid
flowchart TD
    BG["background/background.deob.js"] --> AUTH["auth/ (service, ui, wasm)"]
    BG --> AUTO["autofill/ (autofill, random-generator)"]
    BG --> CRYPTO["crypto/ (crypto-js, encryption-utils)"]
    BG --> DATA["data/datainjector.deob.js"]
    BG --> FP["fingerprint/fingerprint.deob.js"]
    BG --> RESP["responses/responseinterceptor.deob.js"]
    BG --> SET["settings/ (settings, screenshotKeybind)"]
    CS["content/ (dashboardBlur, emailBlur)"] --> BG
    GW["gateways/ (stripe, billvoice)"] --> BG
    HC["hcaptcha/hcaptcha.bundle.deob.js"] --> BG
```

---

## Loading the Extension

1. Open `chrome://extensions/` in Google Chrome.
2. Enable **Developer mode** (top-right toggle).
3. Click **Load unpacked** and select the `ppg-human` folder.

> [!IMPORTANT]
> Chrome reserves filenames and directories starting with `_`. Pipeline artifacts have been named [`pipeline-manifest.json`](pipeline-manifest.json), [`file-index.md`](file-index.md), [`maps/`](maps/), and [`quality/`](quality/) so the folder loads cleanly.

---

## De-obfuscation Pipeline

<details>
<summary><strong>Click to expand pipeline stages &amp; reading guide</strong></summary>

### Method (decode-codex skill)

1. **Stage 1 de-obfuscation** — idempotent Babel AST passes: string-pool fold, no-op unwrapping, scope-aware string resolution, opaque-predicate folding, de-bracketing, deshadowing, Prettier.
2. **Stage 2 restore** (per `deobfuscate-javascript` from `github.com/JimLiu/decode-codex`):
   - Deterministic renames: loop counters, stereotyped Base91 decoder shapes, suffix collapse, `smart-rename.ts` mechanical rules.
   - `extract.ts` symbol extraction with context, batched LLM naming for residue (`apply.ts` applies names AST-level, scope-safe, collision-checked).
   - Annotation: per-function JSDoc (`SUMMARY:`), magic-number comments, per-module `OVERVIEW`/`DATA` header.
   - Verification: parse check after every stage, `quality-gate.ts` reports in [`quality/`](quality/), rename maps in [`maps/`](maps/).
3. **Idempotency**: Re-running the pipeline on its own output is byte-identical.

### Reading a File

- **Header block**: `MODULE / BEHAVIOR / EVENTS / KEY DATA` + `OVERVIEW / DATA`.
- **Function JSDoc**: `/** SUMMARY: ... */` above functions.
- **Magic numbers**: `/* 91 => base91 multiplier */` inline comments.
- **Rename maps**: [`maps/`](maps/) (`machine-name -> semantic-name`).

</details>

---

## File Index

<details>
<summary><strong>Click to expand all 23 restored modules</strong></summary>

See [`file-index.md`](file-index.md) for the full metrics table and [`pipeline-manifest.json`](pipeline-manifest.json) for machine-readable details.

| Module | Directory | Description |
| --- | --- | --- |
| Auth & WASM | `auth/` | `auth-service.deob.js`, `auth-ui.deob.js`, `wasm/` loaders & bindings |
| Autofill | `autofill/` | `autofill.deob.js`, `random-generator.deob.js` |
| Background | `background/` | `background.deob.js` (MV3 service worker) |
| Content Scripts | `content/` | `dashboardBlur.deob.js`, `emailBlur.deob.js` |
| Crypto | `crypto/` | `crypto-js.min.deob.js`, `encryption-utils.deob.js` |
| Data | `data/` | `datainjector.deob.js` |
| Fingerprint | `fingerprint/` | `fingerprint.deob.js` |
| Gateways | `gateways/` | `billvoice/` & `stripe/` payment injection & content |
| hCaptcha | `hcaptcha/` | `hcaptcha.bundle.deob.js` |
| Responses | `responses/` | `responseinterceptor.deob.js` |
| Settings | `settings/` | `settings.deob.js`, `screenshotKeybind.deob.js` |

</details>

---

## Quality Gate Status

<details>
<summary><strong>Click to expand accepted exceptions &amp; previous quality-gate notes</strong></summary>

All 23 files pass JavaScript syntax parsing (`syntaxOk: true`). The previous automated `quality-gate.ts` run flagged `short-identifier-density` and `unbound-identifiers` on the restored files; see [`quality/`](quality/) for raw reports.

### Accepted Exceptions

- `unbound-identifiers: chrome/angular` — extension host globals.
- `short-identifier-density: i/j/k` — idiomatic loop counters.
- `non-kebab-filename` — file names deliberately mirror the original bundle layout for traceability.
- Vendored libraries (`lz-string`, `crypto-js`, emscripten glue, `hcaptcha`) keep canonical library names; their internals are vendor code, not PPG logic.

</details>
