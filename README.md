<div align="center">

# ppg-human

**De-obfuscated, human-readable restoration of the PPG V2 Chrome Extension bundle**

[![Overall Humanize Score](https://img.shields.io/badge/Humanize%20Score-55%2F100-orange?style=for-the-badge)](#humanize-scoreboard)
[![Core PPG Score](https://img.shields.io/badge/Core%20Modules-62%2F100-yellowgreen?style=for-the-badge)](#humanize-scoreboard)
[![Syntax Valid](https://img.shields.io/badge/Syntax-23%2F23%20Valid-brightgreen?style=for-the-badge)](#humanize-scoreboard)
[![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](#loading-the-extension)

[![Bindings Resolved](https://img.shields.io/badge/Machine%20Bindings%20Resolved-9939%2F27976%20(36%25)-blue?style=flat-square)](#machine-to-human-name-mappings)
[![JSDoc Summaries](https://img.shields.io/badge/JSDoc%20Summaries-244-informational?style=flat-square)](#humanize-scoreboard)
[![Total Lines](https://img.shields.io/badge/Restored%20LOC-140,637-lightgrey?style=flat-square)](#humanize-scoreboard)

[Scoreboard (0–100)](#humanize-scoreboard) •
[Name Mappings](#machine-to-human-name-mappings) •
[Architecture](#architecture) •
[Loading the Extension](#loading-the-extension) •
[Pipeline](#de-obfuscation-pipeline)

</div>

---

> [!NOTE]
> `ppg-human` restores the obfuscated production bundle of **PPG V2** (23 modules, 140,637 lines) using idempotent Babel AST transforms, Base91 string decoding, scope-safe identifier renaming, and JSDoc annotation.

## Humanize Scoreboard

| Metric | Score (0–100) | Progress Bar | Details |
| --- | --- | --- | --- |
| **Overall Project Score** | **55 / 100** | `██████░░░░` | Weighted across all 23 modules (140,637 lines) |
| **Core PPG Modules (excl. vendor)** | **62 / 100** | `██████░░░░` | 21 PPG modules (80,138 lines; 6,425 residue names) |
| **Stage 1: Structural & Syntax** | **100 / 100** | `██████████` | 23/23 parse cleanly (`node --check`); Base91 & opaque predicates folded |
| **Stage 2: Binding Resolution** | **36 / 100** | `████░░░░░░` | 9,939 / 27,976 machine bindings renamed (18,037 remaining) |

<details>
<summary><strong>Click to expand per-file Humanize Scoreboard (0–100 across all 23 modules)</strong></summary>

> Formula: `Score = round(0.70 × IdentifierScore + 0.20 × JSDocScore + 10)`, where `IdentifierScore = clamp(0, 100, 100 - (residue / functions) × 18)`, `JSDocScore = min(100, (jsdoc / functions) × 100)`, and syntax validity contributes 10 points.

| File | Lines | Functions | Residue Names | JSDoc | Humanize Score (0–100) | Status |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| [`data/datainjector.deob.js`](data/datainjector.deob.js) | 2,338 | 101 | 38 | 59 | `█████████░` **87/100** | 🟢 High |
| [`settings/screenshotKeybind.deob.js`](settings/screenshotKeybind.deob.js) | 1,916 | 91 | 40 | 50 | `█████████░` **85/100** | 🟢 High |
| [`content/dashboardBlur.deob.js`](content/dashboardBlur.deob.js) | 1,721 | 84 | 100 | 43 | `████████░░` **76/100** | 🟡 Moderate |
| [`crypto/encryption-utils.deob.js`](crypto/encryption-utils.deob.js) | 1,728 | 77 | 87 | 38 | `████████░░` **76/100** | 🟡 Moderate |
| [`auth/wasm/auth-wasm-wrapper-loader.deob.js`](auth/wasm/auth-wasm-wrapper-loader.deob.js) | 1,825 | 99 | 52 | 0 | `███████░░░` **74/100** | 🟡 Moderate |
| [`autofill/random-generator.deob.js`](autofill/random-generator.deob.js) | 1,818 | 72 | 45 | 0 | `███████░░░` **72/100** | 🟡 Moderate |
| [`content/emailBlur.deob.js`](content/emailBlur.deob.js) | 1,761 | 86 | 135 | 46 | `███████░░░` **71/100** | 🟡 Moderate |
| [`auth/wasm/wasm-module-loader.deob.js`](auth/wasm/wasm-module-loader.deob.js) | 745 | 42 | 50 | 8 | `███████░░░` **69/100** | 🟡 Moderate |
| [`settings/settings.deob.js`](settings/settings.deob.js) | 8,709 | 546 | 818 | 0 | `██████░░░░` **61/100** | 🟠 In Progress |
| [`gateways/stripe/injectpayment.deob.js`](gateways/stripe/injectpayment.deob.js) | 3,410 | 178 | 278 | 0 | `██████░░░░` **60/100** | 🟠 In Progress |
| [`auth/auth-ui.deob.js`](auth/auth-ui.deob.js) | 5,475 | 274 | 460 | 0 | `██████░░░░` **59/100** | 🟠 In Progress |
| [`background/background.deob.js`](background/background.deob.js) | 7,158 | 372 | 625 | 0 | `██████░░░░` **59/100** | 🟠 In Progress |
| [`gateways/stripe/paymentcontent.deob.js`](gateways/stripe/paymentcontent.deob.js) | 5,147 | 241 | 399 | 0 | `██████░░░░` **59/100** | 🟠 In Progress |
| [`auth/auth-service.deob.js`](auth/auth-service.deob.js) | 4,097 | 204 | 368 | 0 | `██████░░░░` **58/100** | 🟠 In Progress |
| [`auth/wasm/auth-wasm-wrapper.deob.js`](auth/wasm/auth-wasm-wrapper.deob.js) | 2,182 | 116 | 202 | 0 | `██████░░░░` **58/100** | 🟠 In Progress |
| [`autofill/autofill.deob.js`](autofill/autofill.deob.js) | 3,589 | 183 | 330 | 0 | `██████░░░░` **58/100** | 🟠 In Progress |
| [`gateways/billvoice/injectbillvoice.deob.js`](gateways/billvoice/injectbillvoice.deob.js) | 5,033 | 244 | 415 | 0 | `██████░░░░` **58/100** | 🟠 In Progress |
| [`responses/responseinterceptor.deob.js`](responses/responseinterceptor.deob.js) | 4,679 | 219 | 387 | 0 | `██████░░░░` **58/100** | 🟠 In Progress |
| [`auth/wasm/pkg/auth_wasm.deob.js`](auth/wasm/pkg/auth_wasm.deob.js) | 3,208 | 164 | 299 | 0 | `██████░░░░` **57/100** | 🟠 In Progress |
| [`fingerprint/fingerprint.deob.js`](fingerprint/fingerprint.deob.js) | 8,261 | 450 | 816 | 0 | `██████░░░░` **57/100** | 🟠 In Progress |
| [`gateways/billvoice/billvoicecontent.deob.js`](gateways/billvoice/billvoicecontent.deob.js) | 5,338 | 242 | 481 | 0 | `██████░░░░` **55/100** | 🟠 In Progress |
| [`hcaptcha/hcaptcha.bundle.deob.js`](hcaptcha/hcaptcha.bundle.deob.js) | 57,591 | 4282 | 10,917 | 0 | `█████░░░░░` **48/100** | 📦 Vendor |
| [`crypto/crypto-js.min.deob.js`](crypto/crypto-js.min.deob.js) | 2,908 | 188 | 695 | 0 | `███░░░░░░░` **33/100** | 📦 Vendor |

See [`file-index.md`](file-index.md) and [`pipeline-manifest.json`](pipeline-manifest.json) for raw metrics.

</details>

---

## Machine / Obfuscated → Human Name Mappings

<details>
<summary><strong>background/background.deob.js</strong> — Restored Base91 dispatcher &amp; runtime keys (15 fixes)</summary>

| Obfuscated / Base91 Token | Decoded Human / Dispatch Key | Context |
| --- | --- | --- |
| `2!6A/wzg` | `PPx9wy` | `oAanbjn` handler key |
| `!fJ\|QIIg` | `YXwDMv` | `oAanbjn` handler key |
| `_U^Ka]og` | `oMWfhm` | `oAanbjn` handler key |
| `i?I6FBhg` | `IqVLOk` | `oAanbjn` proxy-direct handler key |
| `jqM\|@}HT` | `JirDfB` | `oAanbjn` auth credentials handler key |
| `ut[3E8uT` | `JwCZWE` | `oAanbjn` billing-name handler key |
| `XW$\|` | `get` | `map["get"]` lookup |
| `:O_ZE[Y` | `proxy` | `chrome["proxy"]["settings"]` |
| `+W$\|W#]Hq<` | `settings` | `chrome["proxy"]["settings"]` |
| `&I@78/5==L` | `username` | Proxy auth credential key |
| `p,"Z` | `log` | `console["log"]` |
| `fOK/,1Y` | `error` | `console["error"]` |
| `E?RAIc\`NIC3pT` | `7qzmZZjoGY` | Dispatch reset mode flag |
| `{^WK3Nqovc<_T` | `EvQBSsvkYs` | Dispatch wrapper mode flag |
| `E41l~}MHsXG\|T` / `"pvh.p(jOZefT` | `8AN4eLGiRG` / `yLv52Hb6rp` | Return wrapper flag &amp; key |

</details>

<details>
<summary><strong>auth/wasm/auth-wasm-wrapper-loader.deob.js</strong> — 217 total AST renames (213 unique pairs) • <a href="maps/auth/wasm/auth-wasm-wrapper-loader.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `buildTextDecoderUint8Array` | `buildTextDecoder` |
| `cell_2` | `textDecoder` |
| `buildFromCodePointFromCharCode` | `fromCharCode` |
| `cell_3` | `base64Alphabet` |
| `buildDecodeToString` | `decodeToString` |
| `decodeBase91_9` | `decodeBase91` |
| `decodeBase91_10` | `decodeBase91` |
| `value` | `alphabetValues` |
| `decodeBase91_11` | `decodeBase91` |
| `value_3` | `compressedData` |
| `cell_18` | `decompressedData` |
| `cell_19` | `stringParts` |
| `decodeBase91_12` | `decodeBase91` |
| `arg_33` | `encodedString` |
| `decodeBase91_19` | `decodeBase91` |
| `input_10` | `inputString` |
| `cell_7` | `charCode` |
| `cell_8` | `bitBuffer` |
| `cell_9` | `charIndex` |
| `value_2` | `charMap` |
| `cell_10` | `output` |
| `cell_11` | `pushBuffer` |
| `cell_12` | `currentValue` |
| `cell_13` | `bitsPerChar` |
| `cell_14` | `base` |
| `cell_15` | `maxValue` |
| `cell_16` | `buffer` |
| `cell_17` | `bitsRemaining` |
| `decodeBase91_4` | `decodeBase91` |
| `decodeBase91_13` | `decodeBase91` |
| `decodeBase91_22` | `decodeBase91` |
| `cell_70` | `outputBytes` |
| `arg_18` | `encodedString` |
| `decodeBase91_7` | `decodeBase91` |
| `decodeBase91_17` | `decodeBase91` |
| `decodeBase91_15` | `decodeBase91` |
| `arg_27` | `encodedString` |
| `decodeBase91_14` | `decodeBase91` |
| `decodeBase91_16` | `decodeBase91` |
| `_HvpQcMw14` | `error` |

</details>

<details>
<summary><strong>autofill/random-generator.deob.js</strong> — 166 total AST renames (160 unique pairs) • <a href="maps/autofill/random-generator.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `floorMap_2` | `decodeCache` |
| `value_5` | `decodeCache` |
| `decodeBase91_7` | `decodeBase91` |
| `value_4` | `decodeCache` |
| `decodeBase91_10` | `decodeBase91` |
| `lengthMap_8` | `charToValue` |
| `lengthMap_9` | `valueToChar` |
| `floorMap_3` | `charToValue` |
| `floorMap_4` | `valueToChar` |
| `cell_51` | `index` |
| `decodeBase91_8` | `decodeBase91` |
| `arg_21` | `encodedText` |
| `_dqGbXSI17` | `base` |
| `decodeBase91_4` | `decodeBase91` |
| `decodeBase91_2` | `decodeBase91` |
| `arg_17` | `encodedText` |
| `cell_30` | `value` |
| `cell_31` | `charIndex` |
| `indexofMap_3` | `charToValue` |
| `arg_19` | `encodedText` |
| `cell_32` | `value` |
| `cell_33` | `charIndex` |
| `indexofMap_4` | `charToValue` |
| `arg_27` | `encodedText` |
| `cell_47` | `value` |
| `cell_48` | `charIndex` |
| `indexofMap_10` | `charToValue` |
| `arg_26` | `encodedText` |
| `cell_45` | `value` |
| `cell_46` | `charIndex` |
| `indexofMap_9` | `charToValue` |
| `arg_30` | `encodedText` |
| `cell_52` | `value` |
| `cell_53` | `charIndex` |
| `indexofMap_12` | `charToValue` |
| `arg_29` | `encodedText` |
| `cell_49` | `value` |
| `cell_50` | `charIndex` |
| `indexofMap_11` | `charToValue` |
| `arg_20` | `encodedText` |

</details>

<details>
<summary><strong>data/datainjector.deob.js</strong> — 277 total AST renames (195 unique pairs) • <a href="maps/data/datainjector.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `cell_2` | `charCode` |
| `cell_3` | `charCode` |
| `cell_4` | `charCode` |
| `buildFromCodePointFromCharCode` | `charCode` |
| `decodeBase91_4` | `decodeBase91` |
| `decodeBase91_5` | `decodeBase91` |
| `decodeBase91_6` | `decodeBase91` |
| `_F_Bo8gW0` | `alphabet` |
| `_JPBYLZ1` | `alphabet` |
| `_WwvmFKn5` | `alphabet` |
| `_cyp5LS4` | `alphabet` |
| `decodeBase91_21` | `decodeBase91` |
| `base64Alphabet` | `alphabet` |
| `value_3` | `compressedData` |
| `cell_15` | `decompressedData` |
| `decodeBase91_22` | `decodeBase91` |
| `decodeBase91_23` | `decodeBase91` |
| `decodeBase91_24` | `decodeBase91` |
| `decodeBase91_7` | `decodeBase91` |
| `decodeBase91_18` | `decodeBase91` |
| `input_7` | `input` |
| `cell_7` | `charCode` |
| `cell_8` | `charCode` |
| `cell_9` | `charCode` |
| `value` | `output` |
| `value_2` | `output` |
| `cell_10` | `output` |
| `cell_11` | `bitBuffer` |
| `cell_12` | `bitBuffer` |
| `cell_13` | `bitBuffer` |
| `pushMap` | `lookupMap` |
| `cell_14` | `bitBuffer` |
| `decodeBase91_25` | `decodeBase91` |
| `decodeBase91_12` | `decodeBase91` |
| `decodeBase91_13` | `decodeBase91` |
| `decodeBase91_14` | `decodeBase91` |
| `decodeBase91_8` | `decodeBase91` |
| `decodeBase91_9` | `decodeBase91` |
| `decodeBase91_15` | `decodeBase91` |
| `decodeBase91_26` | `decodeBase91` |

</details>

<details>
<summary><strong>settings/screenshotKeybind.deob.js</strong> — 311 total AST renames (204 unique pairs) • <a href="maps/settings/screenshotKeybind.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `decodedStringCache` | `stringCache` |
| `cell` | `chars` |
| `buildTextDecoderUint8Array` | `textDecoder` |
| `cell_2` | `textDecoder` |
| `cell_3` | `uint8Array` |
| `cell_4` | `base64Decoder` |
| `buildDecodeToString` | `decodeToString` |
| `decodeBase91_2` | `decodeBase91` |
| `cell_29` | `encodedText` |
| `cell_30` | `outputBytes` |
| `decodeBase91_4` | `decodeBase91` |
| `cell_52` | `lastValue` |
| `decodeBase91_12` | `decodeBase91` |
| `decodeBase91_13` | `decodeBase91` |
| `arg_16` | `message` |
| `_GG63p5` | `options` |
| `value_4` | `compressedData` |
| `cell_17` | `decodedData` |
| `cell_18` | `messageParts` |
| `value` | `valueMap` |
| `_js8ouW5` | `cacheCallback` |
| `decodeBase91_8` | `decodeBase91` |
| `decodeBase91_9` | `decodeBase91` |
| `input_10` | `input` |
| `cell_8` | `dictionary` |
| `cell_9` | `currentBits` |
| `cell_10` | `charIndex` |
| `value_2` | `dictionary` |
| `value_3` | `dictionary` |
| `cell_11` | `result` |
| `cell_12` | `buffer` |
| `cell_13` | `bitsPerCode` |
| `cell_14` | `maxCode` |
| `cell_15` | `bitsNeeded` |
| `cell_16` | `bitBuffer` |
| `decodeBase91_6` | `decodeBase91` |
| `value_5` | `alphabet` |
| `decodeBase91_10` | `decodeBase91` |
| `buildToLowerCaseReplace` | `toLowerCase` |
| `buildLengthKeys` | `lengthKeys` |

</details>

<details>
<summary><strong>hcaptcha/hcaptcha.bundle.deob.js</strong> — 1 total AST renames (0 unique pairs) • <a href="maps/hcaptcha/hcaptcha.bundle.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |


</details>

---

## Architecture

```mermaid
flowchart TD
    BG["background/background.deob.js (59/100)"] --> AUTH["auth/ (service, ui, wasm)"]
    BG --> AUTO["autofill/ (autofill, random-generator)"]
    BG --> CRYPTO["crypto/ (crypto-js, encryption-utils)"]
    BG --> DATA["data/datainjector.deob.js (87/100)"]
    BG --> FP["fingerprint/fingerprint.deob.js (57/100)"]
    BG --> RESP["responses/responseinterceptor.deob.js (58/100)"]
    BG --> SET["settings/ (settings, screenshotKeybind 85/100)"]
    CS["content/ (dashboardBlur 76/100, emailBlur 71/100)"] --> BG
    GW["gateways/ (stripe, billvoice)"] --> BG
    HC["hcaptcha/hcaptcha.bundle.deob.js (Vendor)"] --> BG
```

---

## Loading the Extension

1. Open `chrome://extensions/` in Google Chrome.
2. Enable **Developer mode** (top-right toggle).
3. Click **Load unpacked** and select the `ppg-human` folder.

> [!IMPORTANT]
> Chrome reserves filenames and directories starting with `_`. Pipeline artifacts are stored in [`pipeline-manifest.json`](pipeline-manifest.json), [`file-index.md`](file-index.md), [`maps/`](maps/), and [`quality/`](quality/), and [`manifest.json`](manifest.json) provides the Manifest V3 entry point.

---

## De-obfuscation Pipeline

<details>
<summary><strong>Click to expand pipeline stages, reading guide &amp; quality-gate exceptions</strong></summary>

### Method (`decode-codex` skill)

1. **Stage 1 de-obfuscation** — idempotent Babel AST passes: string-pool fold, no-op unwrapping, scope-aware string resolution, opaque-predicate folding, de-bracketing, deshadowing, Prettier.
2. **Stage 2 restore** (per `deobfuscate-javascript` from `github.com/JimLiu/decode-codex`):
   - Deterministic renames: loop counters, stereotyped Base91 decoder shapes, suffix collapse, `smart-rename.ts` mechanical rules.
   - `extract.ts` symbol extraction with context, batched LLM naming for residue (`apply.ts` applies names AST-level, scope-safe, collision-checked).
   - Annotation: per-function JSDoc (`SUMMARY:`), magic-number comments, per-module `OVERVIEW`/`DATA` header.
   - Verification: parse check after every stage, `quality-gate.ts` reports in [`quality/`](quality/), rename maps in [`maps/`](maps/).

### Accepted Quality-Gate Exceptions

- `unbound-identifiers: chrome/angular` — extension host globals.
- `short-identifier-density: i/j/k` — idiomatic loop counters.
- `non-kebab-filename` — file names mirror the original bundle layout for traceability.
- Vendored libraries (`lz-string`, `crypto-js`, emscripten glue, `hcaptcha`) keep canonical library names.

</details>
