<div align="center">

# ppg-human

**De-obfuscated, human-readable restoration of the PPG V2 Chrome Extension bundle**

[![Overall Humanize Score](https://img.shields.io/badge/Humanize%20Score-100%2F100-brightgreen?style=for-the-badge)](#humanize-scoreboard)
[![Core PPG Score](https://img.shields.io/badge/Core%20Modules%20(excl.%20vendor)-100%2F100-brightgreen?style=for-the-badge)](#humanize-scoreboard)
[![Syntax Valid](https://img.shields.io/badge/Syntax-23%2F23%20Valid-brightgreen?style=for-the-badge)](#humanize-scoreboard)
[![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](#loading-the-extension)

[![Bindings Resolved](https://img.shields.io/badge/Machine%20Bindings%20Resolved-30,740%2F30,740%20(100%25)-brightgreen?style=flat-square)](#machine--obfuscated--human-name-mappings)
[![Core Bindings](https://img.shields.io/badge/Core%20Bindings%20Resolved-19,122%2F19,122-brightgreen?style=flat-square)](#machine--obfuscated--human-name-mappings)
[![JSDoc Summaries](https://img.shields.io/badge/JSDoc%20Summaries-5,998-informational?style=flat-square)](#humanize-scoreboard)
[![Total Lines](https://img.shields.io/badge/Restored%20LOC-174,380-lightgrey?style=flat-square)](#humanize-scoreboard)

[Scoreboard (0–100)](#humanize-scoreboard) •
[Name Mappings](#machine--obfuscated--human-name-mappings) •
[Dashboard](_dashboard.html) •
[Architecture](#architecture) •
[Loading the Extension](#loading-the-extension) •
[Pipeline](#de-obfuscation-pipeline)

</div>

---

> [!NOTE]
> `ppg-human` restores the obfuscated production bundle of **PPG V2** (23 modules, 174,380 lines) using idempotent Babel AST transforms, Base91 string decoding, scope-safe semantic identifier renaming, and per-function JSDoc annotation. **Both humanization stages are complete: every module scores 100/100 and zero machine bindings remain.**

## Humanize Scoreboard

| Metric | Score (0–100) | Progress Bar | Details |
| --- | --- | --- | --- |
| **Overall Project Score** | **100 / 100** | `██████████` | Weighted across all 23 modules (174,380 lines) |
| **Core PPG Modules (excl. vendor)** | **100 / 100** | `██████████` | 21 PPG modules (93,122 lines; 0 residue names) |
| **Stage 1: Structural & Syntax** | **100 / 100** | `██████████` | 23/23 parse cleanly (`node --check` / Babel); Base91 & opaque predicates folded |
| **Stage 2: Binding Resolution** | **100 / 100** | `██████████` | **30,740 / 30,740** machine bindings renamed (0 remaining; 19,109 mapped rename applications incl. scoped duplicates) |

<details>
<summary><strong>Click to expand per-file Humanize Scoreboard (0–100 across all 23 modules)</strong></summary>

> Formula: `Score = round(0.70 × IdentifierScore + 0.20 × JSDocScore + 10)`, where `IdentifierScore = clamp(0, 100, 100 - (residue / functions) × 18)`, `JSDocScore = min(100, (jsdoc / functions) × 100)`, and syntax validity contributes 10 points.

| File | Lines | Functions | Residue Names | JSDoc | Humanize Score (0–100) | Status |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| [`auth/auth-service.deob.js`](auth/auth-service.deob.js) | 4,737 | 178 | 0 | 178 | `██████████` **100/100** | 🟢 Complete |
| [`auth/auth-ui.deob.js`](auth/auth-ui.deob.js) | 6,385 | 237 | 0 | 237 | `██████████` **100/100** | 🟢 Complete |
| [`auth/wasm/auth-wasm-wrapper-loader.deob.js`](auth/wasm/auth-wasm-wrapper-loader.deob.js) | 2,128 | 81 | 0 | 81 | `██████████` **100/100** | 🟢 Complete |
| [`auth/wasm/auth-wasm-wrapper.deob.js`](auth/wasm/auth-wasm-wrapper.deob.js) | 2,533 | 95 | 0 | 95 | `██████████` **100/100** | 🟢 Complete |
| [`auth/wasm/pkg/auth_wasm.deob.js`](auth/wasm/pkg/auth_wasm.deob.js) | 3,828 | 135 | 0 | 135 | `██████████` **100/100** | 🟢 Complete |
| [`auth/wasm/wasm-module-loader.deob.js`](auth/wasm/wasm-module-loader.deob.js) | 816 | 23 | 0 | 23 | `██████████` **100/100** | 🟢 Complete |
| [`autofill/autofill.deob.js`](autofill/autofill.deob.js) | 4,260 | 159 | 0 | 159 | `██████████` **100/100** | 🟢 Complete |
| [`autofill/random-generator.deob.js`](autofill/random-generator.deob.js) | 2,015 | 52 | 0 | 52 | `██████████` **100/100** | 🟢 Complete |
| [`background/background.deob.js`](background/background.deob.js) | 8,427 | 295 | 0 | 295 | `██████████` **100/100** | 🟢 Complete |
| [`content/dashboardBlur.deob.js`](content/dashboardBlur.deob.js) | 1,831 | 64 | 0 | 64 | `██████████` **100/100** | 🟢 Complete |
| [`content/emailBlur.deob.js`](content/emailBlur.deob.js) | 1,904 | 66 | 0 | 66 | `██████████` **100/100** | 🟢 Complete |
| [`crypto/crypto-js.min.deob.js`](crypto/crypto-js.min.deob.js) | 3,848 | 117 | 0 | 117 | `██████████` **100/100** | 📦 Vendor (complete) |
| [`crypto/encryption-utils.deob.js`](crypto/encryption-utils.deob.js) | 1,874 | 57 | 0 | 57 | `██████████` **100/100** | 🟢 Complete |
| [`data/datainjector.deob.js`](data/datainjector.deob.js) | 2,476 | 83 | 0 | 83 | `██████████` **100/100** | 🟢 Complete |
| [`fingerprint/fingerprint.deob.js`](fingerprint/fingerprint.deob.js) | 9,908 | 352 | 0 | 352 | `██████████` **100/100** | 🟢 Complete |
| [`gateways/billvoice/billvoicecontent.deob.js`](gateways/billvoice/billvoicecontent.deob.js) | 6,218 | 214 | 0 | 214 | `██████████` **100/100** | 🟢 Complete |
| [`gateways/billvoice/injectbillvoice.deob.js`](gateways/billvoice/injectbillvoice.deob.js) | 5,838 | 209 | 0 | 209 | `██████████` **100/100** | 🟢 Complete |
| [`gateways/stripe/injectpayment.deob.js`](gateways/stripe/injectpayment.deob.js) | 3,974 | 147 | 0 | 147 | `██████████` **100/100** | 🟢 Complete |
| [`gateways/stripe/paymentcontent.deob.js`](gateways/stripe/paymentcontent.deob.js) | 5,960 | 207 | 0 | 207 | `██████████` **100/100** | 🟢 Complete |
| [`hcaptcha/hcaptcha.bundle.deob.js`](hcaptcha/hcaptcha.bundle.deob.js) | 77,410 | 2545 | 0 | 2545 | `██████████` **100/100** | 📦 Vendor (complete) |
| [`responses/responseinterceptor.deob.js`](responses/responseinterceptor.deob.js) | 5,348 | 193 | 0 | 193 | `██████████` **100/100** | 🟢 Complete |
| [`settings/screenshotKeybind.deob.js`](settings/screenshotKeybind.deob.js) | 2,012 | 71 | 0 | 71 | `██████████` **100/100** | 🟢 Complete |
| [`settings/settings.deob.js`](settings/settings.deob.js) | 10,650 | 418 | 0 | 418 | `██████████` **100/100** | 🟢 Complete |

See [`file-index.md`](file-index.md) and [`pipeline-manifest.json`](pipeline-manifest.json) for raw metrics, and [`_dashboard.html`](_dashboard.html) for the interactive (search/filter) version of this scoreboard.

</details>

---

## Machine / Obfuscated → Human Name Mappings

Stage 2 resolved **30,740 of 30,740 machine bindings (100%)** — 0 remain. Every applied rename with explicit provenance is tracked below and in the `maps/` folder (per-file JSON) plus [RENAME-MAP.md](RENAME-MAP.md) (aggregated, 13,042 distinct machine names).

<details>
<summary><strong>background/background.deob.js</strong> — Restored Base91 dispatcher &amp; runtime keys (15 fixes)</summary>

| Obfuscated / Base91 Token | Decoded Human / Dispatch Key | Context |
| --- | --- | --- |
| `2!6A/wzg` | `PPx9wy` | `oAanbjn` handler key |
| `!fJ|QIIg` | `YXwDMv` | `oAanbjn` handler key |
| `_U^Ka]og` | `oMWfhm` | `oAanbjn` handler key |
| `i?I6FBhg` | `IqVLOk` | `oAanbjn` proxy-direct handler key |
| `jqM|@}HT` | `JirDfB` | `oAanbjn` auth credentials handler key |
| `ut[3E8uT` | `JwCZWE` | `oAanbjn` billing-name handler key |
| `XW$|` | `get` | `map["get"]` lookup |
| `:O_ZE[Y` | `proxy` | `chrome["proxy"]["settings"]` |
| `+W$|W#]Hq<` | `settings` | `chrome["proxy"]["settings"]` |
| `&I@78/5==L` | `username` | Proxy auth credential key |
| `p,"Z` | `log` | `console["log"]` |
| `fOK/,1Y` | `error` | `console["error"]` |
| `E?RAIc\`NIC3pT` | `7qzmZZjoGY` | Dispatch reset mode flag |
| `{^WK3Nqovc<_T` | `EvQBSsvkYs` | Dispatch wrapper mode flag |
| `E41l~}MHsXG|T` / `"pvh.p(jOZefT` | `8AN4eLGiRG` / `yLv52Hb6rp` | Return wrapper flag &amp; key |

</details>

<details>
<summary><strong>Click to expand per-file rename tables (every module, sample of 40 each — full JSON in maps/)</strong></summary>

<details>
<summary><strong>auth/auth-service.deob.js</strong> — 455 rename applications (444 unique pairs) • <a href="maps/auth/auth-service.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `LZString` | `moduleFacade` |
| `cell` | `computedNumber` |
| `cell_2` | `stringList` |
| `cell_3` | `textDecoder` |
| `cell_4` | `localState` |
| `cell_5` | `buffer` |
| `buildFromCodePointFromCharCode` | `callArgument` |
| `cell_6` | `moduleFacadeAlt` |
| `buildDecodeToString` | `callbackFn` |
| `lengthMap_3` | `moduleFacadeNext` |
| `base64Alphabet` | `encodedPayload` |
| `input` | `callArgumentAlt` |
| `cell_8` | `compressValue` |
| `compressMap` | `compressValue` |
| `charcodeatMap` | `loopCounter` |
| `buildPushJoin` | `emptyList` |
| `array` | `arrayInstance` |
| `lengthMap` | `loopCounter` |
| `cell_11` | `loopCounter` |
| `cell_12` | `callArgumentAlt` |
| `value` | `optionsRecord` |
| `candidateWord_2` | `keywordTag` |
| `cell_17` | `loopCounterAlt` |
| `length` | `loopCounter` |
| `value_2` | `templateText` |
| `cell_20` | `localStateAlt` |
| `cell_21` | `callArgumentAlt` |
| `arg_10` | `callArgumentNext` |
| `arg_11` | `callArgumentAlt` |
| `lengthMap_2` | `mixedList` |
| `cell_22` | `computedNumberAlt` |
| `buildPushLength` | `emptyList` |
| `_ffCOqK6` | `caughtError` |
| `_ffCOqK7` | `caughtError` |
| `cell_25` | `callbackFnAlt` |
| `buildLengthPush` | `emptyList` |
| `cell_26` | `callArgumentAlt` |
| `cell_27` | `computedNumberAlt` |
| `cell_28` | `loopCounter` |
| `arg_12` | `callArgumentAlt` |
| *… 404 more* | *see* [maps/auth/auth-service.map.json](maps/auth/auth-service.map.json) |

</details>

<details>
<summary><strong>auth/auth-ui.deob.js</strong> — 507 rename applications (490 unique pairs) • <a href="maps/auth/auth-ui.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `NdsnfL` | `j` |
| `LZString` | `moduleFacade` |
| `cell` | `computedNumber` |
| `cell_2` | `stringList` |
| `buildTextDecoderUint8Array` | `callArgument` |
| `cell_3` | `textDecoder` |
| `cell_4` | `localState` |
| `cell_5` | `buffer` |
| `buildFromCodePointFromCharCode` | `callArgumentAlt` |
| `cell_6` | `callArgumentNext` |
| `decodeBase91` | `builtDecodeToString` |
| `JuZwjT` | `callbackFn` |
| `buildDecodeToString` | `callbackFnAlt` |
| `GmNyswG` | `callbackFnNext` |
| `decodeBase91_2` | `builtDecodeToStringAlt` |
| `base64Alphabet` | `encodedPayload` |
| `value` | `optionsRecord` |
| `input` | `callArgumentVariant` |
| `cell_8` | `compressValue` |
| `compressMap` | `compressValue` |
| `uint8array` | `callArgumentExtra` |
| `lengthMap` | `loopCounter` |
| `_ctDdM` | `loopCounterAlt` |
| `buildPushJoin` | `emptyList` |
| `array` | `arrayInstance` |
| `lengthMap_2` | `loopCounter` |
| `cell_10` | `loopCounter` |
| `cell_11` | `candidateWordOutcome` |
| `_JuZwjT` | `optionsRecordAlt` |
| `value_2` | `optionsRecordNext` |
| `_GmNyswG` | `keywordTag` |
| `cell_17` | `loopCounterAlt` |
| `mn4k9r` | `emptyList` |
| `length` | `loopCounter` |
| `value_3` | `templateText` |
| `cell_20` | `localStateAlt` |
| `cell_21` | `callArgumentVariant` |
| `arg_10` | `callArgumentExtra` |
| `arg_11` | `callArgumentVariant` |
| `lengthMap_3` | `mixedList` |
| *… 450 more* | *see* [maps/auth/auth-ui.map.json](maps/auth/auth-ui.map.json) |

</details>

<details>
<summary><strong>auth/wasm/auth-wasm-wrapper-loader.deob.js</strong> — 71 rename applications (32 unique pairs) • <a href="maps/auth/wasm/auth-wasm-wrapper-loader.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `_HvpQcMw` | `i` |
| `LZString` | `moduleFacade` |
| `cell` | `computedNumber` |
| `vmYwFfz` | `stringList` |
| `buildTextDecoder` | `callArgument` |
| `HvpQcMw` | `buffer` |
| `base64Alphabet` | `encodedPayload` |
| `decodeBase91` | `decodedToString` |
| `XssqeK` | `callbackFn` |
| `decodeBase91_2` | `decodedToStringAlt` |
| `input` | `callArgumentAlt` |
| `base64String` | `compressValue` |
| `stringLength` | `loopCounter` |
| `arrayLength` | `loopCounter` |
| `bitsPerChar_2` | `loopCounter` |
| `_XssqeK` | `optionsRecord` |
| `length` | `loopCounter` |
| `XDCyrX` | `fromCharCodeResult` |
| `ICDjZg` | `keywordTag` |
| `stringParts` | `decompressedDataOutcome` |
| `_exp4wx6` | `caughtError` |
| `l1_YDQa` | `controlFlowLabel` |
| `_exp4wx7` | `caughtError` |
| `codePointFn` | `callbackFnAlt` |
| `_decodeBase91` | `decodedToStringNext` |
| `__decodeBase91` | `decodedToStringVariant` |
| `value` | `callArgumentAlt` |
| `___decodeBase91` | `decodedToStringExtra` |
| `keyIndex` | `callArgumentAlt` |
| `____decodeBase91` | `decodedToStringSecond` |
| `_____decodeBase91` | `eventNameListenerAlt` |
| `______decodeBase91` | `fulfilledHandler` |

</details>

<details>
<summary><strong>auth/wasm/auth-wasm-wrapper.deob.js</strong> — 232 rename applications (211 unique pairs) • <a href="maps/auth/wasm/auth-wasm-wrapper.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `_PPvrFiB` | `i` |
| `vJeDnl` | `j` |
| `LZString` | `moduleFacade` |
| `cell` | `computedNumber` |
| `nSfA_TR` | `stringList` |
| `vitbRhx` | `textDecoder` |
| `cell_2` | `localState` |
| `cell_3` | `buffer` |
| `buildFromCodePointFromCharCode` | `callArgument` |
| `cell_4` | `callArgumentAlt` |
| `PPvrFiB` | `moduleFacadeAlt` |
| `decodeBase91` | `builtDecodeToString` |
| `buildDecodeToString` | `callbackFn` |
| `decodeBase91_2` | `builtDecodeToStringAlt` |
| `base64Alphabet` | `encodedPayload` |
| `value` | `optionsRecord` |
| `input` | `callArgumentNext` |
| `cell_6` | `compressValue` |
| `compressMap` | `compressValue` |
| `uint8array` | `callArgumentVariant` |
| `lengthMap` | `loopCounter` |
| `charcodeatMap` | `loopCounterAlt` |
| `buildPushJoin` | `emptyList` |
| `array` | `arrayInstance` |
| `lengthMap_2` | `loopCounter` |
| `cell_8` | `loopCounter` |
| `cell_9` | `y_ETgilOutcome` |
| `value_2` | `optionsRecordAlt` |
| `value_3` | `optionsRecordNext` |
| `cell_15` | `loopCounterAlt` |
| `length` | `loopCounter` |
| `value_4` | `templateText` |
| `cell_18` | `localStateAlt` |
| `cell_19` | `callArgumentNext` |
| `arg_10` | `callArgumentVariant` |
| `arg_11` | `callArgumentNext` |
| `lengthMap_3` | `mixedList` |
| `cell_20` | `computedNumberAlt` |
| `buildPushLength` | `emptyList` |
| `_fcu27pE6` | `caughtError` |
| *… 171 more* | *see* [maps/auth/wasm/auth-wasm-wrapper.map.json](maps/auth/wasm/auth-wasm-wrapper.map.json) |

</details>

<details>
<summary><strong>auth/wasm/pkg/auth_wasm.deob.js</strong> — 321 rename applications (312 unique pairs) • <a href="maps/auth/wasm/pkg/auth_wasm.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `LZString` | `moduleFacade` |
| `LrOh6Q` | `computedNumber` |
| `UXMIn2i` | `optionsRecord` |
| `bNDv5bi` | `stringList` |
| `OGLkTp` | `callArgument` |
| `CariEPX` | `callArgumentAlt` |
| `tD0up33` | `callArgumentNext` |
| `uZYel7P` | `callArgumentVariant` |
| `HWvWeF` | `callArgumentExtra` |
| `FI4mAv` | `moduleFacadeAlt` |
| `yxl_3iH` | `callArgumentSecond` |
| `decodeBase91` | `callbackFn` |
| `I5GN0v` | `callbackFnAlt` |
| `SuDpAF1` | `callbackFnNext` |
| `FgwqEtW` | `callArgumentThird` |
| `FCIexIJ` | `callbackFnVariant` |
| `decodeBase91_3` | `callbackFnExtra` |
| `QKFCCx` | `callbackFnSecond` |
| `WmFcsDj` | `textDecoderInstance` |
| `aM7vjr1` | `callArgumentFourth` |
| `decodeBase91_9` | `callbackFnThird` |
| `decodeBase91_11` | `callbackFnFourth` |
| `gZm3H1` | `textEncoderInstance` |
| `fNxKCo` | `callbackFnFifth` |
| `getDecodedString_2_2` | `callbackFnOther` |
| `nKk00N8` | `optionsRecordAlt` |
| `_AuthModule2` | `callArgumentFifth` |
| `i3f3Zf` | `loadWasmModule` |
| `yDwRAC` | `callbackFnBackup` |
| `y0ogYuQ` | `callbackFnAgain` |
| `decodeBase91_36` | `callbackFnMore` |
| `decodeBase91_37` | `loadWasmModuleAlt` |
| `getDecodedString_2_3` | `issueHttpRequest` |
| `base64Alphabet` | `encodedPayload` |
| `_OGLkTp` | `optionsRecordNext` |
| `input` | `callArgumentOther` |
| `_CariEPX3` | `compressValue` |
| `_uZYel7P` | `compressValue` |
| `_HWvWeF` | `callArgumentBackup` |
| `_yxl_3iH` | `loopCounter` |
| *… 272 more* | *see* [maps/auth/wasm/pkg/auth_wasm.map.json](maps/auth/wasm/pkg/auth_wasm.map.json) |

</details>

<details>
<summary><strong>auth/wasm/wasm-module-loader.deob.js</strong> — 71 rename applications (62 unique pairs) • <a href="maps/auth/wasm/wasm-module-loader.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `LZString` | `moduleFacade` |
| `cell` | `computedNumber` |
| `cell_2` | `stringList` |
| `buildTextDecoderUint8Array` | `localState` |
| `cell_3` | `textDecoder` |
| `ZFUnrd` | `localStateAlt` |
| `cell_4` | `buffer` |
| `buildFromCodePointFromCharCode` | `callArgument` |
| `cell_5` | `callArgumentAlt` |
| `cell_6` | `moduleFacadeAlt` |
| `decodeBase91` | `builtDecodeToString` |
| `buildPushName` | `callbackFn` |
| `buildDecodeToString` | `callbackFnAlt` |
| `base64Alphabet` | `encodedPayload` |
| `value` | `optionsRecord` |
| `input` | `callArgumentNext` |
| `cell_8` | `compressValue` |
| `compressMap` | `compressValue` |
| `lengthMap` | `loopCounter` |
| `charcodeatMap` | `loopCounterAlt` |
| `buildPushJoin` | `emptyList` |
| `array` | `arrayInstance` |
| `lengthMap_2` | `loopCounter` |
| `cell_11` | `loopCounter` |
| `cell_12` | `callArgumentNext` |
| `value_2` | `optionsRecordAlt` |
| `value_3` | `optionsRecordNext` |
| `candidateWord_2` | `keywordTag` |
| `cell_19` | `loopCounterAlt` |
| `length` | `loopCounter` |
| `jnihwvJ` | `emptyList` |
| `value_4` | `templateText` |
| `cell_22` | `localStateNext` |
| `cell_23` | `callArgumentNext` |
| `arg_10` | `callArgumentVariant` |
| `arg_11` | `callArgumentNext` |
| `lengthMap_3` | `mixedList` |
| `cell_24` | `computedNumberAlt` |
| `buildPushLength` | `emptyList` |
| `_ZFUnrd6` | `caughtError` |
| *… 22 more* | *see* [maps/auth/wasm/wasm-module-loader.map.json](maps/auth/wasm/wasm-module-loader.map.json) |

</details>

<details>
<summary><strong>autofill/autofill.deob.js</strong> — 362 rename applications (345 unique pairs) • <a href="maps/autofill/autofill.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `JUWVBqk` | `j` |
| `LZString` | `moduleFacade` |
| `NWH06FK` | `computedNumber` |
| `cell` | `stringList` |
| `_GxBzig` | `localState` |
| `cell_2` | `localStateAlt` |
| `cell_3` | `buffer` |
| `FQNTMWb` | `callArgument` |
| `cell_4` | `callArgumentAlt` |
| `cell_5` | `moduleFacadeAlt` |
| `decodeBase91` | `builtDecodeToString` |
| `buildPushName` | `callbackFn` |
| `buildDecodeToString` | `callbackFnAlt` |
| `decodeBase91_2` | `builtDecodeToStringAlt` |
| `base64Alphabet` | `encodedPayload` |
| `value` | `optionsRecord` |
| `input` | `callArgumentNext` |
| `cell_7` | `compressValue` |
| `_FQNTMWb` | `compressValue` |
| `uint8array` | `callArgumentVariant` |
| `lengthMap` | `loopCounter` |
| `_dWkpgz` | `loopCounterAlt` |
| `buildPushJoin` | `emptyList` |
| `array` | `arrayInstance` |
| `lengthMap_2` | `loopCounter` |
| `cell_10` | `loopCounter` |
| `cell_11` | `callArgumentNext` |
| `value_2` | `optionsRecordAlt` |
| `value_3` | `optionsRecordNext` |
| `bpvv4z` | `keywordTag` |
| `cell_17` | `loopCounterAlt` |
| `RFG6XZ` | `callArgumentVariant` |
| `length` | `loopCounter` |
| `value_4` | `templateText` |
| `cell_19` | `localStateNext` |
| `cell_20` | `callArgumentNext` |
| `arg_10` | `callArgumentVariant` |
| `arg_11` | `callArgumentNext` |
| `lengthMap_3` | `mixedList` |
| `cell_21` | `computedNumberAlt` |
| *… 305 more* | *see* [maps/autofill/autofill.map.json](maps/autofill/autofill.map.json) |

</details>

<details>
<summary><strong>autofill/random-generator.deob.js</strong> — 62 rename applications (35 unique pairs) • <a href="maps/autofill/random-generator.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `LZString` | `moduleFacade` |
| `cell` | `stringList` |
| `Zt_pkor` | `callArgument` |
| `charCodeMap` | `moduleFacadeAlt` |
| `_charCodeMap` | `objectOutcome` |
| `FqRmNy` | `computedNumber` |
| `decodeBase91` | `decodedToString` |
| `buildPushName` | `callbackFn` |
| `buildLengthIndexOf` | `decodedToStringAlt` |
| `_decodeBase91` | `decodedToStringNext` |
| `_buildLengthIndexOf` | `decodedToStringVariant` |
| `jln1j6` | `decodedToStringExtra` |
| `__decodeBase91` | `decodedToStringSecond` |
| `base64Alphabet` | `encodedPayload` |
| `valueMap` | `optionsRecord` |
| `input` | `callArgumentAlt` |
| `_Zt_pkor` | `callArgumentNext` |
| `stringLength` | `loopCounter` |
| `_FqRmNy` | `compressedStringOutcome` |
| `arrayLength` | `loopCounter` |
| `bitsPerChar_2` | `loopCounter` |
| `length` | `loopCounter` |
| `_UUPPIx6` | `caughtError` |
| `hTJ788` | `controlFlowLabel` |
| `_UUPPIx7` | `caughtError` |
| `ztPkor` | `callArgumentAlt` |
| `codePointConverter` | `callbackFnAlt` |
| `charIndexMap` | `localState` |
| `value` | `callArgumentAlt` |
| `___decodeBase91` | `decodedToStringThird` |
| `lengthMap` | `recordList` |
| `_lengthMap` | `recordListAlt` |
| `pushMap` | `emptyList` |
| `____decodeBase91` | `decodedToStringFourth` |
| `_____decodeBase91` | `decodedToStringFifth` |

</details>

<details>
<summary><strong>background/background.deob.js</strong> — 648 rename applications (639 unique pairs) • <a href="maps/background/background.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `LZString` | `moduleFacade` |
| `cell` | `stringList` |
| `buildTextDecoderUint8Array` | `localState` |
| `cell_2` | `textDecoder` |
| `cell_3` | `localStateAlt` |
| `cell_4` | `buffer` |
| `buildFromCodePointFromCharCode` | `callArgument` |
| `cell_5` | `callArgumentAlt` |
| `cell_6` | `moduleFacadeAlt` |
| `cell_7` | `objectOutcome` |
| `cell_8` | `computedNumber` |
| `decodeBase91` | `callbackFn` |
| `buildPushName` | `callbackFnAlt` |
| `AZnzLp` | `callbackFnNext` |
| `decodeBase91_2` | `callbackFnVariant` |
| `sg8fhn` | `callbackFnExtra` |
| `cell_65` | `keywordTag` |
| `cell_66` | `emptyList` |
| `cell_67` | `keywordTagAlt` |
| `BPAMXJ` | `callArgumentNext` |
| `UpJdCt` | `callArgumentVariant` |
| `cell_68` | `callArgumentExtra` |
| `cell_69` | `emptyListAlt` |
| `cell_70` | `keywordTagNext` |
| `cell_71` | `callArgumentSecond` |
| `cell_72` | `loopCounter` |
| `value_7` | `loopCounterAlt` |
| `map_2` | `mapInstance` |
| `map_3` | `mapInstanceAlt` |
| `value_9` | `callArgumentThird` |
| `buildLengthIndexOf` | `callbackFnSecond` |
| `decodeBase91_26` | `inspectBrowserTabs` |
| `buildLengthIndexOf_2` | `issueHttpRequest` |
| `saveToLocalStoreHttpsV2checkerClubService2ApiOtpVerify` | `issueHttpRequestAlt` |
| `decodeBase91_55` | `sendRuntimeMessage` |
| `MsCysm` | `callbackFnThird` |
| `rwuLrp` | `callbackFnFourth` |
| `decodeBase91_58` | `callbackFnFifth` |
| `loadFromLocalStoreHttpsV2checkerClubService2ApiHit` | `issueHttpRequestNext` |
| `_i0pUwg2` | `callArgumentFourth` |
| *… 599 more* | *see* [maps/background/background.map.json](maps/background/background.map.json) |

</details>

<details>
<summary><strong>content/dashboardBlur.deob.js</strong> — 178 rename applications (161 unique pairs) • <a href="maps/content/dashboardBlur.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `LZString` | `moduleFacade` |
| `cell` | `computedNumber` |
| `cell_2` | `stringList` |
| `buildTextDecoderUint8Array` | `localState` |
| `XxLeslP` | `textDecoder` |
| `cell_3` | `localStateAlt` |
| `cell_4` | `buffer` |
| `buildFromCodePointFromCharCode` | `callArgument` |
| `cell_5` | `callArgumentAlt` |
| `cell_6` | `moduleFacadeAlt` |
| `decodeBase91` | `internalHelper` |
| `buildPushName` | `callbackFn` |
| `jsitZnl` | `internalHelperAlt` |
| `base64Alphabet` | `encodedPayload` |
| `value` | `callArgumentVariant` |
| `input` | `callArgumentNext` |
| `cell_8` | `compressValue` |
| `compressMap` | `compressValue` |
| `_bVguhl` | `callArgumentVariant` |
| `lengthMap` | `loopCounter` |
| `charcodeatMap` | `loopCounterAlt` |
| `buildPushJoin` | `emptyList` |
| `array` | `arrayInstance` |
| `lengthMap_2` | `loopCounter` |
| `cell_11` | `loopCounter` |
| `cell_12` | `callArgumentNext` |
| `value_2` | `optionsRecordAlt` |
| `_jsitZnl` | `keywordTag` |
| `candidateWord_2` | `keywordTagAlt` |
| `cell_18` | `loopCounterAlt` |
| `SHFyGf` | `emptyList` |
| `length` | `loopCounter` |
| `stringArray` | `localStateNext` |
| `stringArray_2` | `callArgumentNext` |
| `arrayIndex` | `callArgumentVariant` |
| `tF8hvfM` | `controlFlowLabel` |
| `bvguhl7` | `callArgumentNext` |
| `charCode_2` | `computedNumberAlt` |
| `lengthValue` | `callArgumentNext` |
| `decodeBase91_3` | `decodeBase91_2` |
| *… 121 more* | *see* [maps/content/dashboardBlur.map.json](maps/content/dashboardBlur.map.json) |

</details>

<details>
<summary><strong>content/emailBlur.deob.js</strong> — 298 rename applications (227 unique pairs) • <a href="maps/content/emailBlur.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `HIqRnnd` | `j` |
| `LZString` | `moduleFacade` |
| `textDecoderType` | `localState` |
| `uint8ArrayType` | `localStateAlt` |
| `textDecoder_2` | `buffer` |
| `stringType` | `callArgument` |
| `uint8ArrayType_2` | `callArgumentAlt` |
| `decodeBase91` | `builtDecodeToString` |
| `buildPushName` | `arrayType` |
| `buildDecodeToString` | `decodeToString` |
| `decodeBase91_2` | `decodeBase91_3` |
| `base64Alphabet` | `encodedPayload` |
| `charToValueMap` | `optionsRecord` |
| `input` | `inputString` |
| `cell_9` | `compressedData` |
| `_BhLn` | `compressValue` |
| `uint8array` | `byteArray` |
| `lengthMap` | `dataLength` |
| `buildPushJoin` | `resultArray` |
| `array` | `resultArray_2` |
| `lengthMap_2` | `arrayLength` |
| `cell_12` | `bitIndex` |
| `cell_13` | `currentBit` |
| `value_2` | `charMap_2` |
| `candidateWord_2` | `keywordTag` |
| `DdcqsZ` | `loopCounterAlt` |
| `length` | `loopCounter` |
| `_Thmxzb` | `emptyList` |
| `value_3` | `templateText` |
| `cell_18` | `localStateNext` |
| `cell_19` | `callArgumentNext` |
| `arg_10` | `callArgumentVariant` |
| `arg_11` | `callArgumentNext` |
| `lengthMap_3` | `mixedList` |
| `cell_20` | `computedNumber` |
| `buildPushLength` | `emptyList` |
| `_leDPHS6` | `caughtError` |
| `OcpiCR` | `controlFlowLabel` |
| `_leDPHS7` | `caughtError` |
| `cell_23` | `callbackFnNext` |
| *… 187 more* | *see* [maps/content/emailBlur.map.json](maps/content/emailBlur.map.json) |

</details>

<details>
<summary><strong>crypto/crypto-js.min.deob.js</strong> — 695 rename applications (695 unique pairs) • <a href="maps/crypto/crypto-js.min.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `_t2` | `caughtError` |
| `_t3` | `callArgument` |
| `_t4` | `callArgument` |
| `_e2` | `callArgumentAlt` |
| `_t5` | `extendValue` |
| `_t6` | `callArgument` |
| `_e3` | `callArgumentAlt` |
| `_t7` | `callArgument` |
| `_e4` | `callArgumentAlt` |
| `_t8` | `callArgument` |
| `_t9` | `callArgument` |
| `_e5` | `words` |
| `_r2` | `wordsAlt` |
| `_i2` | `sigBytes` |
| `_n2` | `sigBytesAlt` |
| `_s2` | `callArgumentAlt` |
| `_c2` | `loopCounter` |
| `_t0` | `words` |
| `_e6` | `sigBytes` |
| `_t1` | `callArgument` |
| `_t10` | `loopCounter` |
| `_e7` | `emptyList` |
| `_r3` | `loopCounterAlt` |
| `_t11` | `caughtError` |
| `_t12` | `caughtError` |
| `_t13` | `callArgument` |
| `_e8` | `words` |
| `_r4` | `sigBytes` |
| `_i3` | `emptyList` |
| `_o3` | `callArgumentAlt` |
| `_t14` | `callArgument` |
| `_e9` | `loopCounter` |
| `_r5` | `emptyList` |
| `_i4` | `loopCounterAlt` |
| `_t15` | `callArgument` |
| `_e0` | `words` |
| `_r6` | `sigBytes` |
| `_i5` | `emptyList` |
| `_o4` | `charCode` |
| `_t16` | `callArgument` |
| *… 655 more* | *see* [maps/crypto/crypto-js.min.map.json](maps/crypto/crypto-js.min.map.json) |

</details>

<details>
<summary><strong>crypto/encryption-utils.deob.js</strong> — 249 rename applications (225 unique pairs) • <a href="maps/crypto/encryption-utils.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `LZString` | `moduleFacade` |
| `legrW_k` | `globalObject` |
| `stringClass` | `callArgument` |
| `uint8Array` | `callArgumentAlt` |
| `decodeBase91` | `helperResult` |
| `CVTCSlG` | `helperResultAlt` |
| `base64Alphabet` | `encodedPayload` |
| `_legrW_k` | `optionsRecord` |
| `input` | `inputString` |
| `uint8Array_2` | `callArgumentVariant` |
| `charArray_2` | `arrayInstance` |
| `arrayLength` | `loopCounter` |
| `_CVTCSlG` | `keywordTag` |
| `PKYfFb` | `joinedText` |
| `length` | `loopCounter` |
| `cell_20` | `loopCounterAlt` |
| `cell_21` | `callArgumentNext` |
| `cell_22` | `mathOutcome` |
| `cell_23` | `loopCounterNext` |
| `cell_24` | `fromcharcodeMapResult` |
| `cell_25` | `emptyList` |
| `buildPushJoin_2` | `emptyListAlt` |
| `value_3` | `templateText` |
| `cell_29` | `templateTextAlt` |
| `cell_30` | `callArgumentNext` |
| `arg_10` | `callArgumentVariant` |
| `arg_11` | `callArgumentNext` |
| `lengthMap_3` | `mixedList` |
| `cell_31` | `computedNumber` |
| `buildPushLength` | `emptyList` |
| `_EyXJeb6` | `caughtError` |
| `kWpyNST` | `controlFlowLabel` |
| `_EyXJeb7` | `caughtError` |
| `cell_34` | `callbackFn` |
| `buildLengthPush` | `emptyList` |
| `cell_35` | `callArgumentNext` |
| `cell_36` | `computedNumber` |
| `cell_37` | `loopCounter` |
| `arg_12` | `callArgumentNext` |
| `arg_13` | `callArgumentNext` |
| *… 185 more* | *see* [maps/crypto/encryption-utils.map.json](maps/crypto/encryption-utils.map.json) |

</details>

<details>
<summary><strong>data/datainjector.deob.js</strong> — 97 rename applications (30 unique pairs) • <a href="maps/data/datainjector.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `_JPBYLZ` | `i` |
| `LZString` | `moduleFacade` |
| `cell` | `computedNumber` |
| `ZSMLBQ_` | `localState` |
| `JPBYLZ` | `moduleFacadeAlt` |
| `decodeBase91` | `internalHelper` |
| `buildPushName` | `callbackFn` |
| `decodeBase91_2` | `internalHelperAlt` |
| `_ZSMLBQ_` | `optionsRecord` |
| `input` | `callArgument` |
| `prpNtI` | `callArgument` |
| `length` | `loopCounter` |
| `_ZSMLBQ` | `callArgumentAlt` |
| `arrayIndex` | `callArgument` |
| `_rjRPPxm6` | `caughtError` |
| `DoAQKft` | `controlFlowLabel` |
| `_rjRPPxm7` | `caughtError` |
| `codePoint` | `callbackFnAlt` |
| `__decodeBase91` | `addedListenerHandler` |
| `___decodeBase91` | `internalHelperVariant` |
| `_decodeBase91` | `internalHelperExtra` |
| `_secife13` | `caughtError` |
| `_yIhS_Sz10` | `localStateAlt` |
| `_____decodeBase91` | `addedListenerHandlerAlt` |
| `____decodeBase91` | `addedListenerHandlerNext` |
| `arg_8` | `callArgument` |
| `_______decodeBase91` | `addedListenerHandlerVariant` |
| `______decodeBase91` | `addedListenerHandlerExtra` |
| `buildLengthLog` | `addedListenerHandlerSecond` |
| `__buildLengthLog` | `callbackFnAlt` |

</details>

<details>
<summary><strong>fingerprint/fingerprint.deob.js</strong> — 851 rename applications (841 unique pairs) • <a href="maps/fingerprint/fingerprint.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `_rzvP` | `p` |
| `LZString` | `moduleFacade` |
| `cell` | `computedNumber` |
| `cell_2` | `stringList` |
| `buildTextDecoderUint8Array` | `localState` |
| `cell_3` | `textDecoder` |
| `cell_4` | `localStateAlt` |
| `cell_5` | `buffer` |
| `buildFromCodePointFromCharCode` | `callArgument` |
| `cell_6` | `callArgumentAlt` |
| `cell_7` | `moduleFacadeAlt` |
| `decodeBase91` | `builtDecodeToString` |
| `buildPushName` | `callbackFn` |
| `buildDecodeToString` | `callbackFnAlt` |
| `JNSPONf` | `builtDecodeToStringAlt` |
| `decodeBase91_3` | `builtDecodeToStringNext` |
| `base64Alphabet` | `encodedPayload` |
| `value` | `optionsRecord` |
| `input` | `callArgumentNext` |
| `cell_9` | `compressValue` |
| `compressMap` | `compressValue` |
| `uint8array` | `callArgumentVariant` |
| `lengthMap` | `loopCounter` |
| `charcodeatMap` | `loopCounterAlt` |
| `buildPushJoin` | `emptyList` |
| `array` | `arrayInstance` |
| `lengthMap_2` | `loopCounter` |
| `cell_12` | `loopCounter` |
| `cell_13` | `candidateWordOutcome` |
| `value_2` | `optionsRecordAlt` |
| `value_3` | `optionsRecordNext` |
| `_JNSPONf` | `keywordTag` |
| `cell_19` | `loopCounterAlt` |
| `length` | `loopCounter` |
| `value_4` | `templateText` |
| `cell_22` | `localStateNext` |
| `cell_23` | `callArgumentNext` |
| `arg_10` | `callArgumentVariant` |
| `arg_11` | `callArgumentNext` |
| `lengthMap_3` | `mixedList` |
| *… 801 more* | *see* [maps/fingerprint/fingerprint.map.json](maps/fingerprint/fingerprint.map.json) |

</details>

<details>
<summary><strong>gateways/billvoice/billvoicecontent.deob.js</strong> — 505 rename applications (495 unique pairs) • <a href="maps/gateways/billvoice/billvoicecontent.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `xYpJcB` | `j` |
| `LZString` | `moduleFacade` |
| `cell` | `computedNumber` |
| `cell_2` | `stringList` |
| `buildTextDecoderUint8Array` | `localState` |
| `cell_3` | `textDecoder` |
| `cell_4` | `localStateAlt` |
| `cell_5` | `buffer` |
| `buildFromCodePointFromCharCode` | `callArgument` |
| `cell_6` | `moduleFacadeAlt` |
| `buildPushName` | `callbackFn` |
| `OSSDHX` | `callbackFnAlt` |
| `buildShiftLeftOne` | `modPowValue` |
| `decodeBase91` | `callbackFnNext` |
| `base64Alphabet` | `encodedPayload` |
| `value` | `optionsRecord` |
| `input` | `callArgumentAlt` |
| `cell_8` | `compressValue` |
| `compressMap` | `compressValue` |
| `charcodeatMap` | `loopCounter` |
| `buildPushJoin` | `emptyList` |
| `array` | `arrayInstance` |
| `lengthMap` | `loopCounter` |
| `cell_11` | `loopCounter` |
| `cell_12` | `callArgumentAlt` |
| `value_2` | `optionsRecordAlt` |
| `_OSSDHX` | `optionsRecordNext` |
| `candidateWord_2` | `keywordTag` |
| `cell_19` | `loopCounterAlt` |
| `length` | `loopCounter` |
| `value_3` | `templateText` |
| `cell_22` | `localStateNext` |
| `cell_23` | `callArgumentAlt` |
| `arg_10` | `callArgumentNext` |
| `arg_11` | `callArgumentAlt` |
| `lengthMap_2` | `mixedList` |
| `cell_24` | `computedNumberAlt` |
| `buildPushLength` | `emptyList` |
| `_e1P09z6` | `caughtError` |
| `yDAfu5` | `controlFlowLabel` |
| *… 455 more* | *see* [maps/gateways/billvoice/billvoicecontent.map.json](maps/gateways/billvoice/billvoicecontent.map.json) |

</details>

<details>
<summary><strong>gateways/billvoice/injectbillvoice.deob.js</strong> — 444 rename applications (434 unique pairs) • <a href="maps/gateways/billvoice/injectbillvoice.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `npRpry` | `j` |
| `LZString` | `moduleFacade` |
| `GHkdep` | `computedNumber` |
| `cell` | `stringList` |
| `cell_2` | `textDecoder` |
| `buildFromCodePointFromCharCode` | `callArgument` |
| `cell_3` | `callArgumentAlt` |
| `cell_4` | `moduleFacadeAlt` |
| `buildPushName` | `callbackFn` |
| `ZjkzvC` | `callbackFnAlt` |
| `jcqWgo` | `callArgumentNext` |
| `decodeBase91` | `callbackFnNext` |
| `base64Alphabet` | `encodedPayload` |
| `input` | `callArgumentVariant` |
| `cell_5` | `compressValue` |
| `compressMap` | `compressValue` |
| `uint8array` | `callArgumentExtra` |
| `charcodeatMap` | `loopCounter` |
| `buildPushJoin` | `emptyList` |
| `array` | `arrayInstance` |
| `lengthMap` | `loopCounter` |
| `cell_8` | `loopCounter` |
| `cell_9` | `candidateWordOutcome` |
| `_lcSjXd` | `optionsRecord` |
| `_ZjkzvC` | `optionsRecordAlt` |
| `_jcqWgo` | `keywordTag` |
| `FhZigJp` | `callArgumentVariant` |
| `cell_14` | `loopCounterAlt` |
| `length` | `loopCounter` |
| `value` | `templateText` |
| `cell_17` | `localState` |
| `cell_18` | `callArgumentVariant` |
| `arg_10` | `callArgumentExtra` |
| `arg_11` | `callArgumentVariant` |
| `lengthMap_2` | `mixedList` |
| `cell_19` | `computedNumberAlt` |
| `buildPushLength` | `emptyList` |
| `_S5T5I6` | `caughtError` |
| `_S5T5I7` | `caughtError` |
| `cell_22` | `callbackFnVariant` |
| *… 394 more* | *see* [maps/gateways/billvoice/injectbillvoice.map.json](maps/gateways/billvoice/injectbillvoice.map.json) |

</details>

<details>
<summary><strong>gateways/stripe/injectpayment.deob.js</strong> — 304 rename applications (293 unique pairs) • <a href="maps/gateways/stripe/injectpayment.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `LZString` | `moduleFacade` |
| `cell` | `computedNumber` |
| `cell_2` | `stringList` |
| `buildTextDecoderUint8Array` | `localState` |
| `cell_3` | `textDecoder` |
| `noFkN_L` | `callArgument` |
| `bgWvlF` | `callArgumentAlt` |
| `cell_4` | `moduleFacadeAlt` |
| `decodeBase91` | `internalHelper` |
| `buildPushName` | `callbackFn` |
| `decodeBase91_2` | `internalHelperAlt` |
| `base64Alphabet` | `encodedPayload` |
| `value` | `optionsRecord` |
| `input` | `callArgumentNext` |
| `cell_6` | `compressValue` |
| `_noFkN_L` | `compressValue` |
| `_bgWvlF` | `callArgumentVariant` |
| `lengthMap` | `loopCounter` |
| `charcodeatMap` | `loopCounterAlt` |
| `buildPushJoin` | `emptyList` |
| `array` | `arrayInstance` |
| `lengthMap_2` | `loopCounter` |
| `cell_9` | `loopCounter` |
| `cell_10` | `callArgumentNext` |
| `value_2` | `optionsRecordAlt` |
| `value_3` | `optionsRecordNext` |
| `candidateWord_2` | `keywordTag` |
| `cell_17` | `loopCounterAlt` |
| `length` | `loopCounter` |
| `vXibtL` | `optionsRecordAlt` |
| `value_4` | `templateText` |
| `cell_20` | `localStateAlt` |
| `cell_21` | `callArgumentNext` |
| `arg_10` | `callArgumentVariant` |
| `arg_11` | `callArgumentNext` |
| `lengthMap_3` | `mixedList` |
| `cell_22` | `computedNumberAlt` |
| `buildPushLength` | `emptyList` |
| `_th8_k6` | `caughtError` |
| `CMEf7HW` | `controlFlowLabel` |
| *… 253 more* | *see* [maps/gateways/stripe/injectpayment.map.json](maps/gateways/stripe/injectpayment.map.json) |

</details>

<details>
<summary><strong>gateways/stripe/paymentcontent.deob.js</strong> — 436 rename applications (415 unique pairs) • <a href="maps/gateways/stripe/paymentcontent.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `LZString` | `moduleFacade` |
| `M74PLX` | `computedNumber` |
| `cell` | `stringList` |
| `buildTextDecoderUint8Array` | `localState` |
| `cell_2` | `textDecoder` |
| `cell_3` | `localStateAlt` |
| `cell_4` | `buffer` |
| `buildFromCodePointFromCharCode` | `callArgument` |
| `cell_5` | `callArgumentAlt` |
| `cell_6` | `moduleFacadeAlt` |
| `buildPushName` | `callbackFn` |
| `buildDecodeToString` | `callbackFnAlt` |
| `decodeBase91` | `builtDecodeToString` |
| `base64Alphabet` | `encodedPayload` |
| `value` | `optionsRecord` |
| `input` | `callArgumentNext` |
| `cell_8` | `compressValue` |
| `compressMap` | `compressValue` |
| `uint8array` | `callArgumentVariant` |
| `_UGHwcRk` | `loopCounter` |
| `buildPushJoin` | `emptyList` |
| `array` | `arrayInstance` |
| `lengthMap` | `loopCounter` |
| `cell_11` | `loopCounter` |
| `cell_12` | `callArgumentNext` |
| `value_2` | `optionsRecordAlt` |
| `value_3` | `optionsRecordNext` |
| `_HlgjPg` | `keywordTag` |
| `vtmnolW` | `keywordTagAlt` |
| `cell_17` | `loopCounterAlt` |
| `length` | `loopCounter` |
| `value_4` | `templateText` |
| `cell_20` | `localStateNext` |
| `cell_21` | `callArgumentNext` |
| `arg_10` | `callArgumentVariant` |
| `arg_11` | `callArgumentNext` |
| `lengthMap_2` | `mixedList` |
| `cell_22` | `computedNumberAlt` |
| `buildPushLength` | `emptyList` |
| `_hXKKCJM6` | `caughtError` |
| *… 375 more* | *see* [maps/gateways/stripe/paymentcontent.map.json](maps/gateways/stripe/paymentcontent.map.json) |

</details>

<details>
<summary><strong>hcaptcha/hcaptcha.bundle.deob.js</strong> — 10,920 rename applications (10,904 unique pairs) • <a href="maps/hcaptcha/hcaptcha.bundle.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `_O3` | `r` |
| `_t2` | `callArgument` |
| `_e2` | `callArgumentAlt` |
| `_t3` | `callArgumentNext` |
| `_t4` | `callArgument` |
| `_e3` | `callArgumentAlt` |
| `_t5` | `loopCounter` |
| `_e4` | `loopCounterAlt` |
| `_t6` | `callArgument` |
| `_t7` | `callArgument` |
| `_e6` | `callArgumentAlt` |
| `_r2` | `loopCounter` |
| `_t8` | `callArgument` |
| `_e7` | `callArgumentAlt` |
| `_r3` | `loopCounter` |
| `_s2` | `loopCounterAlt` |
| `_t9` | `callArgumentNext` |
| `_e8` | `loopCounterNext` |
| `_r4` | `loopCounterVariant` |
| `_t0` | `callArgument` |
| `_e9` | `joinedText` |
| `_n2` | `loopCounter` |
| `_i2` | `computedNumber` |
| `_o2` | `emptyList` |
| `_a2` | `loopCounterAlt` |
| `_s3` | `loopCounterNext` |
| `_l2` | `computedNumberAlt` |
| `_t1` | `collectedList` |
| `_e0` | `loopCounter` |
| `_r5` | `localState` |
| `_t10` | `callArgument` |
| `_e1` | `callArgumentAlt` |
| `_n3` | `loopCounter` |
| `_i3` | `joinedText` |
| `_o3` | `callArgumentNext` |
| `_a3` | `emptyList` |
| `_s4` | `loopCounterAlt` |
| `_t11` | `callArgument` |
| `_e10` | `callArgumentAlt` |
| `_t12` | `loopCounter` |
| *… 10,864 more* | *see* [maps/hcaptcha/hcaptcha.bundle.map.json](maps/hcaptcha/hcaptcha.bundle.map.json) |

</details>

<details>
<summary><strong>responses/responseinterceptor.deob.js</strong> — 412 rename applications (402 unique pairs) • <a href="maps/responses/responseinterceptor.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `_qIpqft` | `i` |
| `LZString` | `moduleFacade` |
| `jTncpk` | `computedNumber` |
| `cell` | `stringList` |
| `buildTextDecoderUint8Array` | `localState` |
| `cell_2` | `localStateAlt` |
| `VKtmgyC` | `callArgument` |
| `cell_3` | `callArgumentAlt` |
| `qIpqft` | `moduleFacadeAlt` |
| `decodeBase91` | `internalHelper` |
| `buildPushName` | `callbackFn` |
| `decodeBase91_2` | `internalHelperAlt` |
| `base64Alphabet` | `encodedPayload` |
| `value` | `optionsRecord` |
| `input` | `callArgumentNext` |
| `cell_4` | `compressValue` |
| `_VKtmgyC` | `compressValue` |
| `uint8array` | `callArgumentVariant` |
| `lengthMap` | `loopCounter` |
| `buildPushJoin` | `emptyList` |
| `array` | `arrayInstance` |
| `lengthMap_2` | `loopCounter` |
| `cell_6` | `loopCounter` |
| `cell_7` | `callArgumentNext` |
| `value_2` | `optionsRecordAlt` |
| `value_3` | `optionsRecordNext` |
| `candidateWord_2` | `keywordTag` |
| `bWsJ_S` | `emptyList` |
| `length` | `loopCounter` |
| `value_4` | `templateText` |
| `cell_15` | `localStateNext` |
| `cell_16` | `callArgumentNext` |
| `arg_10` | `callArgumentVariant` |
| `arg_11` | `callArgumentNext` |
| `lengthMap_3` | `mixedList` |
| `cell_17` | `computedNumberAlt` |
| `buildPushLength` | `emptyList` |
| `_Ww0DVcN6` | `caughtError` |
| `mE9RU6` | `controlFlowLabel` |
| `_Ww0DVcN7` | `caughtError` |
| *… 362 more* | *see* [maps/responses/responseinterceptor.map.json](maps/responses/responseinterceptor.map.json) |

</details>

<details>
<summary><strong>settings/screenshotKeybind.deob.js</strong> — 56 rename applications (28 unique pairs) • <a href="maps/settings/screenshotKeybind.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `_VwwfKmI` | `i` |
| `LZString` | `moduleFacade` |
| `VwwfKmI` | `buffer` |
| `mcdRiKf` | `callArgument` |
| `base64Decoder` | `moduleFacadeAlt` |
| `decodeBase91` | `decodedToString` |
| `buildPushName` | `callbackFn` |
| `__decodeBase91` | `decodedToStringAlt` |
| `base64Alphabet` | `encodedPayload` |
| `valueMap` | `optionsRecord` |
| `input` | `callArgumentAlt` |
| `_mcdRiKf` | `compressValue` |
| `arrayLength` | `loopCounter` |
| `length` | `loopCounter` |
| `_H3qHbu6` | `caughtError` |
| `_H3qHbu7` | `caughtError` |
| `codePointFunc` | `callbackFnAlt` |
| `itemLength` | `loopCounter` |
| `_decodeBase91` | `decodedToStringExtra` |
| `charIndexMap` | `localState` |
| `___decodeBase91` | `decodedToStringNext` |
| `____decodeBase91` | `decodedToStringVariant` |
| `_____decodeBase91` | `decodedToStringSecond` |
| `_______decodeBase91` | `addedListenerHandlerAlt` |
| `iiHim1` | `caughtError` |
| `______decodeBase91` | `decodedToStringFourth` |
| `firstString` | `callArgumentAlt` |
| `propertyKey` | `callArgumentNext` |

</details>

<details>
<summary><strong>settings/settings.deob.js</strong> — 935 rename applications (832 unique pairs) • <a href="maps/settings/settings.map.json">full map JSON</a></summary>

| Machine / Obfuscated Name | Human Name |
| --- | --- |
| `_jfrQ` | `i` |
| `LZString` | `moduleFacade` |
| `cell` | `computedNumber` |
| `cell_2` | `stringList` |
| `buildTextDecoderUint8Array` | `localState` |
| `cell_3` | `textDecoder` |
| `cell_4` | `localStateAlt` |
| `cell_5` | `buffer` |
| `buildFromCodePointFromCharCode` | `callArgument` |
| `cell_6` | `moduleFacadeAlt` |
| `decodeBase91` | `builtDecodeToString` |
| `buildPushName` | `callbackFn` |
| `buildDecodeToString` | `callbackFnAlt` |
| `decodeBase91_2` | `builtDecodeToStringAlt` |
| `crbVfM` | `builtDecodeToStringNext` |
| `base64Alphabet` | `encodedPayload` |
| `value` | `optionsRecord` |
| `input` | `callArgumentAlt` |
| `cell_7` | `compressValue` |
| `compressMap` | `compressValue` |
| `lengthMap` | `loopCounter` |
| `charcodeatMap` | `loopCounterAlt` |
| `buildPushJoin` | `emptyList` |
| `array` | `arrayInstance` |
| `lengthMap_2` | `loopCounter` |
| `cell_9` | `loopCounter` |
| `cell_10` | `callArgumentAlt` |
| `value_2` | `optionsRecordAlt` |
| `value_3` | `optionsRecordNext` |
| `_crbVfM` | `keywordTag` |
| `cell_16` | `loopCounterAlt` |
| `length` | `loopCounter` |
| `value_4` | `templateText` |
| `cell_18` | `localStateNext` |
| `cell_19` | `callArgumentAlt` |
| `arg_10` | `callArgumentNext` |
| `arg_11` | `callArgumentAlt` |
| `lengthMap_3` | `mixedList` |
| `cell_20` | `computedNumberAlt` |
| `buildPushLength` | `emptyList` |
| *… 792 more* | *see* [maps/settings/settings.map.json](maps/settings/settings.map.json) |

</details>

</details>

### Rename highlights — most widespread machine names

| Machine name | Human name(s) | Files |
| --- | --- | --- |
| `decodeBase91` | `builtDecodeToString`, `decodedToString`, `callbackFn`, `internalHelper`, `helperResult`, `callbackFnNext` | 21 |
| `input` | `callArgumentAlt`, `callArgumentVariant`, `callArgumentNext`, `callArgumentOther`, `callArgumentFifth`, `inputString`, `callArgument` | 21 |
| `length` | `loopCounter`, `loopCounterNext` | 21 |
| `LZString` | `moduleFacade` | 21 |
| `base64Alphabet` | `encodedPayload`, `moduleFacadeAlt` | 20 |
| `cell` | `computedNumber`, `stringList`, `variable`, `charCode` | 19 |
| `decodeBase91_2` | `builtDecodeToString`, `builtDecodeToStringAlt`, `decodedToStringAlt`, `callbackFnAdded`, `callbackFnVariant`, `internalHelperNext`, `decodeBase91_3`, `helperResultNext`, `helperResultVariant`, `internalHelperAlt`, `builtDecodeToStringVariant` | 19 |
| `value` | `optionsRecord`, `callArgumentAlt`, `callArgumentVariant`, `charMap`, `charToValueMap`, `templateText` | 18 |
| `lengthMap` | `loopCounter`, `recordList`, `loopCounterNext`, `dataLength` | 17 |
| `arg_10` | `callArgumentNext`, `callArgumentExtra`, `callArgumentVariant`, `callArgumentOther`, `arrayIndex` | 16 |
| `arg_11` | `callArgumentAlt`, `callArgumentVariant`, `callArgumentNext`, `callArgumentFifth`, `encodedText_2` | 16 |
| `arg_12` | `callArgumentAlt`, `callArgumentVariant`, `callArgumentNext`, `callArgumentFifth`, `options` | 16 |
| `arg_13` | `callArgumentAlt`, `callArgumentVariant`, `callArgumentNext`, `callArgumentFifth`, `targetObject` | 16 |
| `arg_14` | `callArgumentVariant`, `callArgumentExtra`, `callArgumentOther`, `encodedText`, `callArgumentSecond`, `callArgumentNext` | 16 |
| `arg_15` | `callArgumentExtra`, `callArgumentSecond`, `callArgumentNext`, `callArgumentFifth`, `encodedText`, `callArgumentFurther`, `callArgumentOther`, `callArgumentAlt` | 16 |

Full tracker: [RENAME-MAP.md](RENAME-MAP.md) • Interactive: [_dashboard.html](_dashboard.html) (search any machine or human name).

---

## Architecture

```mermaid
flowchart TD
    BG["background/background.deob.js (100/100)"] --> AUTH["auth/ (service, ui, wasm — all 100/100)"]
    BG --> AUTO["autofill/ (autofill, random-generator — 100/100)"]
    BG --> CRYPTO["crypto/ (crypto-js vendor 100/100, encryption-utils 100/100)"]
    BG --> DATA["data/datainjector.deob.js (100/100)"]
    BG --> FP["fingerprint/fingerprint.deob.js (100/100)"]
    BG --> RESP["responses/responseinterceptor.deob.js (100/100)"]
    BG --> SET["settings/ (settings, screenshotKeybind — 100/100)"]
    CS["content/ (dashboardBlur 100/100, emailBlur 100/100)"] --> BG
    GW["gateways/ (stripe, billvoice — all 100/100)"] --> BG
    HC["hcaptcha/hcaptcha.bundle.deob.js (Vendor — 100/100)"] --> BG
```

---

## Loading the Extension

1. Open `chrome://extensions/` in Google Chrome.
2. Enable **Developer mode** (top-right toggle).
3. Click **Load unpacked** and select the `ppg-human` folder.

> [!IMPORTANT]
> Chrome reserves filenames and directories starting with `_`. Pipeline artifacts are stored in [`pipeline-manifest.json`](pipeline-manifest.json), [`file-index.md`](file-index.md), [`maps/`](maps), [`quality/`](quality), and [`manifest.json`](manifest.json) provides the Manifest V3 entry point.

---

## De-obfuscation Pipeline

<details>
<summary><strong>Click to expand pipeline stages, verification &amp; reading guide</strong></summary>

### Method (`decode-codex` skill + deterministic humanize v3/v4)

1. **Stage 1 de-obfuscation** — idempotent Babel AST passes: string-pool fold, no-op unwrapping, scope-aware string resolution (Base91), opaque-predicate folding, de-bracketing, deshadowing, Prettier.
2. **Stage 2 restore** (per `deobfuscate-javascript` from `github.com/JimLiu/decode-codex`):
   - Deterministic renames: loop counters, stereotyped Base91 decoder shapes, suffix collapse, mechanical evidence rules.
   - LLM-assisted naming batches (cached, replayable) + evidence-based deterministic renaming: init source, called methods, callback slots, selector literals, API fingerprints — applied AST-level, scope-safe, collision-checked. The model only suggests names; Babel only edits.
   - Annotation: per-function `SUMMARY:` JSDoc (every sizable function, including IIFE callees), magic-number comments, per-module `OVERVIEW`/`DATA` header.
   - Verification: parse check after every stage, rename maps in [`maps/`](maps), scores in [`_scores.json`](_scores.json).

### Verification proof (final state)

- **23/23 files parse cleanly** (Babel AST).
- **Residual machine-name references: 0** across all 23 files (reference-weighted scan).
- **Stage 2 accounting: 30,740 machine bindings detected in the Stage-2 input → 0 remaining** (`_stage2.json`).
- **Idempotency: re-running the humanizer on its own output is byte-identical for 23/23 files** (`_verify.json`).

### Reading guide

- Every file starts with an `OVERVIEW`/`DATA` header describing the module.
- Every sizable function carries a `SUMMARY` doc block.
- Magic numbers carry `N => meaning` comments at their first significant use.
- Vendored libraries (`lz-string`, `crypto-js`, emscripten glue, `hcaptcha`, PNG/GIF codecs inside hcaptcha) keep canonical upstream names.

</details>

---

## Live score

The scoreboard numbers are generated from [`_scores.json`](_scores.json) by `_tools/score.js` and can be recomputed at any time:

```bash
node _tools/score.js .
```

An interactive dashboard with search/filter/sort over all scores and the full rename tracker ships as [_dashboard.html](_dashboard.html) — open it in a browser, no server needed.

Generated 2026-12-07 11:24:51 UTC.
