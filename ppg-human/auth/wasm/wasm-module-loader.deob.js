// Restored from scripts/auth/wasm/wasm-module-loader.js (PPG V2 extension bundle)
/**
 * OVERVIEW  : This module provides helper functions for loading and decoding WebAssembly (WASM) modules, specifically focusing on base91-encoded strings. It includes functions to decode base91-encoded data into text, cache decoded strings for efficiency, and handle global object detection for cross-browser compatibility. These utilities are designed to support browser extensions by enabling seamless loading and processing of WASM modules encoded in base91.
 * DATA      : The module primarily handles base91-encoded strings, decoding them into text and caching the results for performance optimization.
 */
/*
 *
 * MODULE    : WASM module loader helpers
 * SOURCE    : recovered from obfuscated bundle (7-pass pipeline + humanize pass)
 * BEHAVIOR  : no direct chrome.* usage
 *
 */
var moduleFacade,
  computedNumber,
  decodedStringCache,
  stringList,
  localState,
  textDecoder,
  localStateAlt,
  buffer,
  callArgument,
  callArgumentAlt,
  moduleFacadeAlt;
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
     * SUMMARY: Gets a character's index in a custom alphabet.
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
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentNext). Returns computed values.
       */
      compressToBase64: function (callArgumentNext) {
        var compressValue;
        if (null == callArgumentNext) return "";
        /* 6 => LZ77 compression level */
        compressValue = lzApi._compress(callArgumentNext, 6, function (charCode) {
          return encodedPayload.charAt(charCode);
        });
        /* 4 => Base64 padding length */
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
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentNext). Returns computed values.
       */
      decompressFromBase64: function (callArgumentNext) {
        /* 32 => LZ77 decompression window */
        return null == callArgumentNext
          ? ""
          : "" == callArgumentNext
            ? null
            : lzApi._decompress(callArgumentNext.length, 32, function (index) {
                return getBaseValue(encodedPayload, callArgumentNext.charAt(index));
              });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentNext). Returns computed values.
       */
      compressToUTF16: function (callArgumentNext) {
        /* 15 => LZ77 compression level */
        return null == callArgumentNext
          ? ""
          : lzApi._compress(callArgumentNext, 15, function (charCode) {
              return fromCharCode(charCode + 32);
            }) + " ";
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentNext). Returns computed values.
       */
      decompressFromUTF16: function (callArgumentNext) {
        /* 16384 => decompression window size */
        return null == callArgumentNext
          ? ""
          : "" == callArgumentNext
            ? null
            : lzApi._decompress(callArgumentNext.length, 0x4000, function (index) {
                return callArgumentNext.charCodeAt(index) - 32;
              });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentNext). Returns a result.
       */
      compressToUint8Array: function (callArgumentNext) {
        for (
          var compressValue = lzApi.compress(callArgumentNext),
            _ciqWeI = new Uint8Array(2 * compressValue.length),
            i = 0,
            loopCounter = compressValue.length;
          i < loopCounter;
          i++
        ) {
          var loopCounterAlt = compressValue.charCodeAt(i);
          /* 8 => high byte mask */
          _ciqWeI[2 * i] = loopCounterAlt >>> 8;
          /* 256 => byte mask */
          _ciqWeI[2 * i + 1] = loopCounterAlt % 256;
        }
        return _ciqWeI;
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentNext). Returns computed values.
       */
      decompressFromUint8Array: function (callArgumentNext) {
        var emptyList;
        if (null == callArgumentNext) return lzApi.decompress(callArgumentNext);
        for (
          var arrayInstance = new Array(callArgumentNext.length / 2), i = 0, loopCounter = arrayInstance.length;
          i < loopCounter;
          i++
        )
          arrayInstance[i] = 256 * callArgumentNext[2 * i] + callArgumentNext[2 * i + 1];
        emptyList = [];
        return (
          arrayInstance.forEach(function (index) {
            emptyList.push(fromCharCode(index));
          }),
          lzApi.decompress(emptyList.join(""))
        );
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentNext). Returns computed values.
       */
      compressToEncodedURIComponent: function (callArgumentNext) {
        return null == callArgumentNext
          ? ""
          : lzApi._compress(callArgumentNext, 6, function (charCode) {
              return uriSafeAlphabet.charAt(charCode);
            });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentNext). Returns computed values.
       */
      decompressFromEncodedURIComponent: function (callArgumentNext) {
        return null == callArgumentNext
          ? ""
          : "" == callArgumentNext
            ? null
            : ((callArgumentNext = callArgumentNext.replace(/ /g, "+")),
              lzApi._decompress(callArgumentNext.length, 32, function (index) {
                return getBaseValue(uriSafeAlphabet, callArgumentNext.charAt(index));
              }));
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentNext). Returns computed values.
       */
      compress: function (callArgumentNext) {
        /* 16 => LZ77 compression level */
        return lzApi._compress(callArgumentNext, 16, function (charCode) {
          return fromCharCode(charCode);
        });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes 3 arguments (uncompressed, bitsPerChar, getCharFromInt). Returns a result.
       */
      _compress: function (uncompressed, bitsPerChar, getCharFromInt) {
        if (null == uncompressed) return "";
        var loopCounter,
          callArgumentNext,
          i,
          optionsRecordAlt = {},
          optionsRecordNext = {},
          candidateWord = "",
          currentWord = "",
          keywordTag = "",
          enlargeIn = 2,
          j = 3,
          loopCounterAlt = 2,
          outputData = [],
          bitBuffer = 0,
          bitPosition = 0;
        for (i = 0; i < uncompressed.length; i += 1)
          if (
            ((candidateWord = uncompressed.charAt(i)),
            Object.prototype.hasOwnProperty.call(optionsRecordAlt, candidateWord) ||
              ((optionsRecordAlt[candidateWord] = j++), (optionsRecordNext[candidateWord] = !0)),
            (currentWord = keywordTag + candidateWord),
            Object.prototype.hasOwnProperty.call(optionsRecordAlt, currentWord))
          )
            keywordTag = currentWord;
          else {
            if (Object.prototype.hasOwnProperty.call(optionsRecordNext, keywordTag)) {
              if (keywordTag.charCodeAt(0) < 256) {
                for (loopCounter = 0; loopCounter < loopCounterAlt; loopCounter++) {
                  bitBuffer <<= 1;
                  bitPosition == bitsPerChar - 1
                    ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : bitPosition++;
                }
                for (callArgumentNext = keywordTag.charCodeAt(0), loopCounter = 0; loopCounter < 8; loopCounter++) {
                  bitBuffer = (bitBuffer << 1) | (1 & callArgumentNext);
                  bitPosition == bitsPerChar - 1
                    ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : bitPosition++;
                  callArgumentNext >>= 1;
                }
              } else {
                for (callArgumentNext = 1, loopCounter = 0; loopCounter < loopCounterAlt; loopCounter++) {
                  bitBuffer = (bitBuffer << 1) | callArgumentNext;
                  bitPosition == bitsPerChar - 1
                    ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : bitPosition++;
                  callArgumentNext = 0;
                }
                for (callArgumentNext = keywordTag.charCodeAt(0), loopCounter = 0; loopCounter < 16; loopCounter++) {
                  bitBuffer = (bitBuffer << 1) | (1 & callArgumentNext);
                  bitPosition == bitsPerChar - 1
                    ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : bitPosition++;
                  callArgumentNext >>= 1;
                }
              }
              0 == --enlargeIn && ((enlargeIn = Math.pow(2, loopCounterAlt)), loopCounterAlt++);
              delete optionsRecordNext[keywordTag];
            } else
              for (
                callArgumentNext = optionsRecordAlt[keywordTag], loopCounter = 0;
                loopCounter < loopCounterAlt;
                loopCounter++
              ) {
                bitBuffer = (bitBuffer << 1) | (1 & callArgumentNext);
                bitPosition == bitsPerChar - 1
                  ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : bitPosition++;
                callArgumentNext >>= 1;
              }
            0 == --enlargeIn && ((enlargeIn = Math.pow(2, loopCounterAlt)), loopCounterAlt++);
            optionsRecordAlt[currentWord] = j++;
            keywordTag = String(candidateWord);
          }
        if ("" !== keywordTag) {
          if (Object.prototype.hasOwnProperty.call(optionsRecordNext, keywordTag)) {
            if (keywordTag.charCodeAt(0) < 256) {
              for (loopCounter = 0; loopCounter < loopCounterAlt; loopCounter++) {
                bitBuffer <<= 1;
                bitPosition == bitsPerChar - 1
                  ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : bitPosition++;
              }
              for (callArgumentNext = keywordTag.charCodeAt(0), loopCounter = 0; loopCounter < 8; loopCounter++) {
                bitBuffer = (bitBuffer << 1) | (1 & callArgumentNext);
                bitPosition == bitsPerChar - 1
                  ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : bitPosition++;
                callArgumentNext >>= 1;
              }
            } else {
              for (callArgumentNext = 1, loopCounter = 0; loopCounter < loopCounterAlt; loopCounter++) {
                bitBuffer = (bitBuffer << 1) | callArgumentNext;
                bitPosition == bitsPerChar - 1
                  ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : bitPosition++;
                callArgumentNext = 0;
              }
              for (callArgumentNext = keywordTag.charCodeAt(0), loopCounter = 0; loopCounter < 16; loopCounter++) {
                bitBuffer = (bitBuffer << 1) | (1 & callArgumentNext);
                bitPosition == bitsPerChar - 1
                  ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : bitPosition++;
                callArgumentNext >>= 1;
              }
            }
            0 == --enlargeIn && ((enlargeIn = Math.pow(2, loopCounterAlt)), loopCounterAlt++);
            delete optionsRecordNext[keywordTag];
          } else
            for (
              callArgumentNext = optionsRecordAlt[keywordTag], loopCounter = 0;
              loopCounter < loopCounterAlt;
              loopCounter++
            ) {
              bitBuffer = (bitBuffer << 1) | (1 & callArgumentNext);
              bitPosition == bitsPerChar - 1
                ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                : bitPosition++;
              callArgumentNext >>= 1;
            }
          0 == --enlargeIn && ((enlargeIn = Math.pow(2, loopCounterAlt)), loopCounterAlt++);
        }
        for (callArgumentNext = 2, loopCounter = 0; loopCounter < loopCounterAlt; loopCounter++) {
          bitBuffer = (bitBuffer << 1) | (1 & callArgumentNext);
          bitPosition == bitsPerChar - 1
            ? ((bitPosition = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
            : bitPosition++;
          callArgumentNext >>= 1;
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
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentNext). Returns computed values.
       */
      decompress: function (callArgumentNext) {
        /* 32768 => decompression window size */
        return null == callArgumentNext
          ? ""
          : "" == callArgumentNext
            ? null
            : lzApi._decompress(callArgumentNext.length, 0x8000, function (index) {
                return callArgumentNext.charCodeAt(index);
              });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes 3 arguments (loopCounter, resetValue, getNextValue). Returns a result.
       */
      _decompress: function (loopCounter, resetValue, getNextValue) {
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
          emptyList = [],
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
        for (contextDictionary[3] = c, w = c, emptyList.push(c); ;) {
          if (context.index > loopCounter) return "";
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
              return emptyList.join("");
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
          emptyList.push(contextEntry);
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
computedNumber = void 0x0;
(
  /*
   * SUMMARY: Runs a block of module logic. Returns computed values.
   */
  function () {
    var templateText =
        '\u15E1\u6C29\u416C\u0680\u4B30\u5823\u7031\u408A\u0250\u0B40\u23A1\u5E26\u2822\u26F0\u4076\u01A4\u03E8\u0470\u0940\u0964\u0106\xA4(\u01C0\u0A00\u01A0\u04A0\u07A0\u31A0\u02A0\u33D2V\u038C\x8EL&\u5AA8\u0219\u2822\u2822\u4442\u2427\u5021\u48E0\u0134\u2027\u202B\u57EA\u4023\u4620\u1EE0\u17E0\u1C7E\u357F>\u084E\u3D4C\u2C21\u78D44\u474E\u2153\u5EB2\u422C\u3022\u7020\u5C21\u36CA\u38A0\u1522\u23E0\u202D\u54E0z\u0880\u41C4\u1820\u1EA0\u15AC\u222D\u4026\u4860<\xA6\u443C\u4039\u152E\u1C73\u6800\u0353\u71D1\u46E0\u4472\u63A0\u1AB3\u0521\u7100\u0158\u45AD\u149C\u6A3C\u64E0\u0FE5\u4321\u50A0\u0378\u3433\u56A4\u7423\u3365\u312B\u2734\u5690\u022A\u1A72\u2D08\u3E6A\u3A31\u1169\u32B3\u6050\u0333\u1185\u646B\u4C4E\u405B\u592C!\u1A7C\u1B2F\u27C0\u6220\u06DD\u2D04\u3941\u6A53\u2956\u2060\u1B3B\u68A6\u151E\u3338\u45E0\u40B8\u7CD1\u4814\u482C\u1B20\u0864\u5AF5\u7620\u0B71\u27E8\u3836\u1EBE\u6022\u7820\u7620\u0C60\u64C2\u64AC\u506A\u0473\u1AE8\u30E8\u0A2A\u4C36\u0B25\u1560\u010A\u2120\u060D\u1680\u6C9F$\u24B8\u40E3\u08A5\u4472\u3507\u39E0\u0542\u2C20\u5562#\u3053\u683E\u3DB8\u6023\u75D0\u2093\u2CED\u113A\u034C\u4F70\u254D\u61A0\u0DE7\u6122\u3068\u29A8\u7370\u167C\u1EE7\u7AB1\u10E9\u0A2C\u4151\u2A73$\u6562\u26AE\u1040\u03B6\u6518\u445B\u5DA6\u0114\u212C\u08F4\u5B70\u14BB\u04BC\u5AF0\u475E\u08E8t\u6251\u0E4D\u4241\u1874\u1665\xA0\u3146\u06E8\u4090\u7F94\u12F2\u48E4\u3024\u4BAC\u2A75\u2872\u5663\u094D\u0A3A\u56A9\u3421\u1CE0\u31A6\u0440\u0C4C\u1721\u10B7\u64E5\u1739\u5573\u5091\u1046\u3A26\u103B\u1FE0\u02B0\u0A15\u525D\u4A0C\u2134\u475F\u47E7\u1082\u792E\u24D3\u308C\u04C6\u22E6\u2CFE\u66BE\u4CF4\u513C\u12E2\u1208\u2D2F\u55FA\u2122\u3D02\u2622\u3C78\u2628\u71AA\u3160\u1892\u0165\u6898\u25C8\u438A\u1824\u4CDA\u1C6A\u5C45\u1EA3\u018F\u3925\u6869\u1046\u240C\u3223\u4882\u34C7\u0948\u182A\u211E\u01A9\u6146\u0C2F\u1040\u16AE\u1058\u3BC6\u31D0\u2967\u0974\u1B27\u14AD\u3D23\u01F1\u3624\u60CA\u24EE\u3887\u3BCF\u70B6\u0D0C\u2832\u3923\u0C64\u3369\u0518\u06A3\u485C\u236C\u4085\u23A6\u18CA\u34CF\u5588\u0D02\u604B\u3A2A\u2864\u1321\u305C\u176C\u64AD\u23AC\u6895\u3E24\u0840\u39BC\u1480\u1822\u3D70\u366B\u2341\u3E23\u5480\u1285\u2975\u0A0E\u39FB\u0C89\u1851\u0607\u784C\u094C\u28CA\u18A3\u30D8\u22AD\u40B3\u1C63\u54EC\u3521\u716A\u1429\u1083\u0F2E\u3898\u2CA4\u5946\u3DAA\u41F8\u472B\u413C\u5766\u61E8\u0EC3\u30B3\u1061\u1530\u0263\u55F0\u1FE4\u35AA\u254C\u4118\u25C0\u3114\u39E3V\u01A0\u0A80\u16A7\u58EC\u386C\u3141\u042C\u285C\u34C4\u5949\u24AE\u2054\u2445\u6125\u3928\u2087\u12E1\u59B0\u1727\u797F\u07AE\u2130\u2D63\u55B9\u2621\u6087\u0A62\u111E\u3ECC$\u0DAB\u11B0\u24E4\u3544\u3E26\u60B8\u0420\u38E4\u212E\u7544\u22A9\u0548\u1EAC\u1895\u3EC1\u5170\u25C1\u01BA\u1FE2\u014C\u40E6\u120C\u24A6\u60C0\u25C9\u40B8\u2546K\u10A4\u0860\u06E1\u1449\u34C6\u6144\u10AB\u28A1\u392F\u4144\u106C\xE4\u2F61\u2D8A\u1BEB\u513C\u2D24\u0539\u3E2A\u5054\u22C3\u4832\u0C69\u20AD\u1B24\u1BA6\u2B41\u30A1\u0A0A\u6B46\u04B3\u3179\u12E8\u21EE\u0C84\u4DC5\u12B8\u41EE\u05AC\u1854\u05A1\u5087\u362C\u406F\u104A\u28E0\u0E6F\u5514\u1C6A\u2918\u0A0F\u12B3\u0F23\u0C80\u3FAF\u54E0\u2962\u0130\u3DA2\u3D79\u3369\u25F1\u6623\u61C5\u27CC\u71FB\u22C6\u35E8\u2D6A\u2892\u3BC2\u3CE0\u3BC8\u55E8\u1A63\u0979\u23A6\u6150\u31A0\u3748\u01A8\u3D48\u2A26\u614D\u212A\u6482\u2125\u6080\u3D2A\u2A04\u0827\u09AC\u35226\u7DE2\u2548\u0301\u5840\u0B2B\u4118\u47A4\u24D4\u372C\u1826\u142D\u41FD\u1B27\u0935\u22A3\u3080\u176C\xC0\u1EE3\u0990\u2A2C\u71BC\u3364\u616A\u279A\u40EC\u1064\u75E8\u33AB\u1069\u05A1\u14C0\u3368\u402C\u33A4\u6054\u296F\u7024\u12EC\u6588\u3BC6\u79EE\u0A60\u31AC\u3EC5\u509C\u16A9\u1087\u2D2A\u6130\u2B44\u24E4\u1284\u4C58\u1324\u4DAA\u30E7\u6204\u3B80\u305A\u4F98\u55B7\u0123\u10A0\u5234\u0280\u1564\u6486\u274A\u7227\u608F\u01E1\u1833\u0146\u0FE1\u4434\u02E8\u19A4\u205E\u0254\u13E6\u6049\u0201\u7429\u411E\u1EE0\u6337\u22B0\u3221\u2999\u0396\u452D\u14E1\u0961\u0A28\u6984\u1EE0\u2B55\u02E8\u04C3\u7082\u4584\u5927\u5066\u4C20\u5D28\u2128\u1DC8\u522A\u206A\u0E64\u6066\u4330\u52A0\u7315\u0989\u7821\u113C\u0621\u3842\u5208\u0824\u2A81\u42A0\u5422\u1069\u06E1\u14A4\u2113\u4F62\u2D2C\u2098\u3904\u2A69\u0364\u65EE\u403A\u04D0\u6030\u40B8\u0640\u4CB2\u629E\u3D66\u608A\u0490\u7165\u502E\u0C21\u722C}\u0381\u2A59\u626C\u33A5\u207A\u43A8\u10AE\u4042\u0A71\u342D\u40B6\u1A71\u5E2Cj\u2122\u635B\u2460\u4A26\u6086\u6380\u0241\u1208\u1111\u4030\u2284\u34B2\u7B34\u08D0\u38A1\u5106\u2F42\u663C\u711E\u0FA3\u1A30\u2352\u08A7\u1C33\u6398\u6A20\u1853\u4B70\u46B1\u2045\xE2\u3244\u6160\u3D23\u183D\u2488\u7765\u78B6\u4811\u6A67\u11C8\u18C0\u4F49\u2098\u2CA7\u207C\u019E\u76E1\u14F8\u0553\u1238\u5139\u1DF2\u5C4A\u010A\u0A63\u6840\u24B8\u2D2C\u303F\u2899\u7634\u5054\u0BA0\u4952\u03DE\u2A24\u203B\u02C8\u1D63\u703E\u02E0\u5D2A\u5130\u1261\u3460\u40B2\u01A3\u7070\u7320\u19E7\u784C\u0B41\u14AF\u71EE\u19E2\u6836\u41A8\u25C0\u086C\u0400\u7A2D\u405C\u08C1\u123E\u411E\u0460\u6049\u22DC\u5B25\u202E\u02C8\u7942\xA4\u0120\u5D39\u1D02\u0C98\u4428\u0262\u3B86\u0433\u62A0\u25AB\u40E6\u0CF1\u52A7\u455A\u0D19\u55B0\u22FA\u11C7\u2068\u2688\u602C\u2880\u0570\u713A\u404B\u0981\u5E36\u4172\u52E4\u2041\u05B0\u49A7\u50AA\u0431\u3140\u40F2\u0741\u4444\u0B56\u2626\u343C\u4460\u61A6\u5E9A\u0FC8\u33B1\u6148\u0541\u0D55\u4687\u0DA5\u1445\u4648\u38A5\u28AB\u4148\u092D\u703C\u4362\u702E\u20D0\u2221\u6A8C\u01D0\u3122\u186C\xB1\u6729\u3135\u17D8\u3C50\u6104\u11A1\u4E77\u4B45\u7F2C\u4176\u1180\u4B21\u134D\x83\u505D\u024B\u0E65\u106E\u0280\u25A4\u60CA\u5571\u4525\u5550\u08F2\u4A39\u43A8\u4E62\u746C\u4650\u52A3\u0C86\u0E60\u15A4\u2041\u4C21\u6243\u43BC\u3F298\u6660\u73AB\u2049\u0440\u063F\u6071\u1162\u5455\u032C\u2D25\u3CFD\u63A8\u73A9\u04B3\u0640\u163E\u604C\u1820\u4955\u03BC\u2A22\u2C2D\u0490\u6AA8\u5026\u0739\u3DD9\u5054\u0E41\u5D6E\u2028\u2361\u1269\u4620\u04AC\u70C5\u0631\u0ABE\u60A4\u1D20\u635A\u02F0\u30E2\u5438\u60D0\u042A\u64D1\u2900\u27A9\u5C1C\u3046\u1044\u10BE\u06A7\u1066\u2254\u73A5\u7518\u07C1\u30D2\u0914\u0906\u1C4B\u106D\u24E7\u1039\u67B4\u0323\u1CAF\u4F40\u40AC\xE0\u10C9\u252C\u23CA\u0C87\u5039\u60CC\u1622\u3CE3\u0960\u196B\u51F5\u39B3\u3056\u4190\u1326\u5A2E\u0170\u332C\u705C\u0571\u4E39i\u0A20\u0C2B\u5A48\u0D01\u0832\u2548\u522B\u3082\u0201\u3533\u1058\xE1\u0D56\u0260\u342E\u323B\u02F0\u76ECu\u0D4A\u762E\u102C\u03E0\u602F\u0190\u4B24\u2A7C\u01A8\u236C\u30BF\u23C8\u3AA1\u106F\u18E3\u7C24\u021C\u1EA1\u0B94\u0320\u0F25\u5026\u0431\u7C25\u1A26\u4620\u5842\u605A\u2223\u0855\u4B80\u1264\u089C\u08E9\u14A4\u01B0\u1D22\u5D9D\u580A\u11C0\u242D\u040A\u24E3\u1CEE\u03E9\u4D3C\u4178\u4832\u2937\u23A2\u74C38\u6C60\u37A0\u30E5\u0E91\u1F69\u61B9\u1F22\u1C2C\u3303\u0336\u349B\u0453\u19C8\u6423\xD1\u2544\xAD\u0E90\u7826\u58D0\u1FE3\u2269\u44B8\u4667\u7830\u0989\u2A27\u4CA1\u1321\u0243\u2898\u3BC1\u442B\u06E0\u73A2\u603A\u0200\u0335\u74CA\u0B60\u6043\u4378\u5062\u085E\u0440\u20AE\u4059\u0811\u723C\u70A4\u1173\u5D21\u43C3\u1197\u3584\u01A8\u3281\u06AA\u074C\u7033\u020C\u08F3\u482D\u40F9\u3BC1\u647A\u05B0\u19EB\u10F8\u0431\u3AF8\u604C\u0770\u7220\u6076\u04C1\u6A4D\u0553\u5A29\u20B4\u4F80\u61D1\u494A\xE2\u2930\u402C\u25C3\u3086\u2144\u73AC\u18F3\u03F1\u7435\u01AA\u18F3\u303E\u4358\u233E\u3465\u218C\u6026\u60C4\u05C0\u70E7\u2718\u0FDA\u1026\u410A\u3367\u2169\u44B0\u1B22\u606B\u0570\u3C32\u103D\u2272\u4A5D\u22C0\u3340\u6899\u05C0\u7424\u04D5\u0359\u0B95\u1544\u1897\u1A25\u4240\u3925\u4D58\u4280\u6429\u4029\u0861\u7223\u40AD\u1343\u37CE\xA0\u19CB\u0B2F\u0474\u52A3\u5037\u1CF0\u4B28\u68C0\u0B60\u583E\u41B8\u2A64\u282B\u02F0\u199B\u1D91\u0180\u32C7\u41FB\u0952\u2622\u2174\u09DB\u7048\u0280\u18E1\u7108\u082A\u430B\u6083\u11E3\u1026\u4146\u23A1\u317A\u1968\u20A7\u510E\u4BA0\u6020\u3064\u1CA3\u3D2E\u2124\u3E22\u7094\u6690\u2AA9\u24B4\u43C8\u5D31\u0210\u0762\u5D20\u0AC0\u3D20\u406A\u22A0\u2E21\u2D14\u0F1B\u5835\u48DA\u0F62\u1055\u01DC\u0EC0\u4072\u4474\u46A3\u551A\u2121\u7491\u5146\u0221\u6250\xCA \u11E4\u3233\u0873\u51C6\u7579\u34B6\u4B70\u656E\u120C\u049F\u459D\u40A0\u0D83\u6EC1\xBF\u49A8\u4040\u0308\u1031\xAD\u0223\u183F\u3E40\u0580\u4021\u014E\u0824\u1116\u0920\u4C1F\u2900\u0396\u0284\u63F4\u0299\u3041\u72A0\u0824\u6018\u0730\u2C79\u41B5\u41CF\u3002\u0160\u1972\u2983\u78A0\u112F\u3107\u751F\u381B\u4827\u1115\u04A3\u301A\u1032\u7890\u0460\u2421\u0FF2`\u0FD0\u0262\u1022\u3E6F\u719F\u1322\u1038\x91\u02A0"\u688C\u0420  ',
      localStateNext,
      callArgumentNext;
    localStateNext = moduleFacade.decompressFromUTF16(templateText);
    callArgumentNext = localStateNext.split("|");
    computedNumber = function (callArgumentVariant) {
      return callArgumentNext[callArgumentVariant];
    };
  }
)();
/*
 * SUMMARY: Decodes base91-encoded strings into text.
 */
function builtDecodeToString(callArgumentNext) {
  var base91Alphabet = 'au8#KCVHzJ.4]InB*D~YRU7qPhv/w&mt`!rL:5{+|;WG?pgO6Ay}M3@_cl$(i>d^So2T%91Xs"Ef)ex0bNQ<Fj,=[kZ',
    encodedText,
    encodedLength,
    outputBytes,
    bitAcc,
    bitCount,
    lastValue,
    charIndex;
  encodedText = "" + (callArgumentNext || "");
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
      /* 91 => Base91 multiplier */
      lastValue += indexofMap * 91;
      bitAcc |= lastValue << bitCount;
      /* 14 => bit increment high */
      /* 13 => bit increment low */
      /* 88 => bit length threshold */
      /* 8191 => bit length threshold */
      bitCount += (lastValue & 8191) > 88 ? 13 : 14;
      /* 7 => bit shift count */
      do {
        /* 255 => byte mask */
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
  return callbackFnAlt(outputBytes);
}
/*
 * SUMMARY: Caches and returns a decoded base91 string.
 */
function getDecodedString(decodeFn) {
  if (typeof decodedStringCache[decodeFn] === "undefined") {
    return (decodedStringCache[decodeFn] = builtDecodeToString(stringList[decodeFn]));
  }
  return decodedStringCache[decodeFn];
}
// ── init block: data: "?V)Ee6/LiD", "6rYsV,|P0~J}9s~wqiit!>`M" ──
decodedStringCache = {};
stringList = [
  "~`+J%07g^]jlj:D|8ldw$i.$XSpw<8SWrr$}ge3u",
  "bV1Mq{S$q$jCOQIRngB@,y0HxcPsb6IRqv4`I",
  "v&|A0{rmoJR}k:Rr&J#Ck)LloiSw?(t&95BJ~9Vm}]~9qn]",
  "?V)Ee6/LiD",
  ".]SV8do}G4?H<ny/BB>E(}y$GROnD:tm?t*m<x[Mh$i(ji^5snqKepa",
  "h&Vt^00H3SqDu",
  "6rYsV,|P0~J}9s~wqiit!>`M/R%UtQoPDX1KWLOO^3FEO$+~",
  "5}+Mf<,rPDOHQhr~Bi)ek)mSV$1L&sn",
  "cXrftxygZRJ>,hx|_p^wH3:~+S50t8",
  "{Gy/z6=lFY!R](#DY`{tb:sPeda!QhA|",
  "Et4`GAa",
  "*B1HO1S$`~*0L#bvC~M3wbuYy@/R:XaG}XQ&rbn8#",
  "^w.syeg$iDw6L8!~poZ`$i,]/o=7FLOv=(f`&b+Y(D",
  "!]tAv|BIN^n%lK>L9t_)Q9Wb[$04ePcw",
  ']B*VWczzM@>"rn+PB`V)AA%~U$lLR<oD_qY&7ja',
  "Lvam_+;HYiXg}Q]{owjX6fbg?D",
  "2Vr}YN[MH",
  ";qu/cia",
  "_V*@N_bV}S=Tsstq",
  "MVvfn:g8",
  ",w1_*:imy^nqV5v:~`KeI_9uDi$LBymW4^y&?1tY9Y",
  "kwJxUjo;H",
  "`}>HC:4h~@8m[Br~#&/&O}~PRIUt^$JtMJBM}^^u",
  'io}.+"b|H',
  "hi(30_^updN3tymW/i`}C3!YYYobh:ztOdjwL@,ri4eEPs,;.q5t?@zMlRi",
  "^qgKrA9;>~9^mC2P&XH)h<a",
  '{ig"yA{]I25UG8y|%@9XL>CHGcT"x8',
  'P|TC;@Z|.n"7=nc;',
  '"DP!#gGuBiN~w#85P%<eye`M3I$(P#lrJLM&.yG^Wdy4h6xvq|t"Eya',
  "bcz}MfKzUI9BT15Pg]<37l}&%S(eT1(DidJV[MtOXS%iNKn+JA8",
  "StQz}fy|0ipK=1:PFr#",
  "Q6ewXi_I03/o5sd&*l>Ks:/H_$&o&K?+n|0)Z{$~g^I$I*c;#].f>$4u",
  '/qysQ{q&](l4_$FwN(A@JN?S"oj^*(GYu|P!pfa',
  "2r^wUjw]!^Ks8y`qNt%.Q<5f620A0v~roVeE,{}&3@C%8N(W",
  "?lVH>sLI=I=uhs!t8@1t0p}O2Yy9]6x|xd<3[<;IgUgKU6~|I^FEoFM$*~eNu",
  "m%1wl^ZbH_L/AikLS%iE$1.$GDXe^<z~Z6C)Xy+YC$9~kbyw~@<C",
  "p%7M,9*PwUux8vbrl6S@geL&s$;6`XO/+%U)V_e&wn5Pu",
  'so6@f_MgZdTc(nkWpoz@6cpYCS6(usSqTp#e6}IY=S?)"hm:Ol@Ai+F]YJ',
  ")Vw.?@r~j$&oqn5{r@XJ|AS]2J",
  "mrgK8F~$A2NzmC",
  '7%(3VrqYWn|"B#R/]E_)L(y|f4SUkPK{jR<e]y.~c$jTzsCh((uf/|6|2l]0a',
  ")oK&*:/;2i#O`OU|2}|AqX1g4d~s3*2~cD*V@Q`P}Sb3](Z:`r8",
  "A]+)])9qbJY5dhU/t5HJ~9N02i>Ud5n",
  "oJF&ZMgM0z;HG8",
  '"R<Cp5h;Jd;"C*m:F}@MDdhOLY',
  "OV@_$F:$yiR54ntDQn<zO1!ODikeB{5t<6LE,y+u",
  'fq;@t"`8i3uf$1:{VGG&g5q;V.(LvCGv!]Wf&',
  "uK{wb__fTl6(w/g|3q7KhM|8)4@9)X3/K^S}6%l;i(SMvC`Wf5v`nEE$Wd@",
  "LGg)5>x~7I;#A*LDUEy/E69IgB",
  "F6LsNN,gN^+H48",
  "L%>HTs{]{$*fMK[7oVCH#,MMrBBsfv.",
  'sV|Asi<;"DowbX}/^5P"#_"luBT448Eh]|PVHik&4DBD48/wHq@H>+W8',
  "!%xM5|0;k$.sNNwmt#N}]_5H0c1~e6uD",
  "HlJ@*<Rgwo23jb2P4&Z`zE(O`lvoTQvWH^Fv/lu3c$%1**WhMa",
  's5l}a_Sm}iy"/n"+fVPm?@ZPyi/_:<:~"6#',
  "gl(32EabUIgKT{:{Ar<zC9!;~lSh=v*|3]5.Iy%gu@h}<8lwlJ!/ndVSc$}",
  "]|$zUXi8y^nVTQmm^|+wV_Rg>z",
  "LB1)~d$g:I9~[BaqQ}*VEdou4damkKArGVpt(}1P5I@~z#iW$dT&7",
  "O@HJ83cmRY",
  'odzmZ"hf]dU6s(|two8',
  "d([A90zMr]t)T1Sm.AwH&(7PAJ#Qu",
  "9pl`WL[rfR.%a",
  ";vC_wXHhQ^J5<v1{F68",
  "H^5)|bbVOUafB#H556I_CN,P,S7on5Tm`%reSsuLJRn/r5aW8l5H",
  'u~6"Aeej?z;#K+o596Zzl}4h<Yg)`/y+,+&._+Bhz_"u85g|Mq~f`@a',
  "Wq^J6^=;G4V%*/YrEDS@Y",
  "eqH)BE|g/d3bx1o:$JjyK_|m9YlKJFr~:#UEh)vm>zjeu",
  "o5)y!b8mV",
  "8K%y/<B3K",
  '|V`"!xyg?4"bEntmIG&tp%.~=I:2>iEv2p!@`|@Mm^|',
  "6VPx!LH;Jd9wBvZwAGIEs_xMHRq0`6RwPi5K",
  "@V,K~9n$e3OLt{VPnX8",
  "E(Jf~{D&z.q00#A+)(Y&l1X&u^dKtQT~#EJf~",
  "cvr/`(~z{S*mhsJtfnM&h",
  "+]W/U9}O*l)~_$85~^tKi$Wm#l}){hB",
  '%q8s}+gmA~""`<+hLi9K',
  "nX>MM1)]~iW_u",
  '"c{)r|Km#]Wb+18D/5"}n{<H3@(Lr5r:Mp)y%3n$z.)KNiwm',
  "1Rzmhj@,g~gM&K^W",
  "Ml5.hMh3[D52.CTP)Vdt}Au3n2bAI*cL>n8`?Q+IK",
  "7%FHb<!;m^(nb#@|CiWf*M:$oiH/kiO/pl;@U9N}4dOAu",
  "1ttAXrs]o]u!QAV~)}qK`L2V+I&)t8shxa",
  '!rumG5y$"oc121I+K2]edFw]}JbAkKAr',
  "XJ)C=lAHYS/HRX/DS}FE$rC9M@L9C:4Ydd0AWc:PB2R9TBJ+Ot%3h",
  "W]|J[(.M>4]q56]R`}v&u:9HTir9WvA|f%kz`(a",
  "7q)Eyg_q,I",
  ".G0KGb!fLJF`9P!5jV8s<p[,LlqdeK[78E8",
  'uK/`8dtL<i0^FB"{:lD@g%%mJD>ew/]Y1d<EL(0Hg~L/iBhrja',
  ',+7t(07PD]]mc#]vlq7Kt"~,$dz#S#DR.l|fq(fjdc$',
  "s6^@!(H=Znb1q8){Ulm)H_N9G(f&Ci4YZ3IEzd_u",
  "#L^A@go}7S}2(njw&oewDX=u",
  "Qht)nl9u0])Bw#",
  "rr=we_?m:YM(8N<;:]qAB)<u",
  "qo}3/XGLaJrPC6~rVi&Emx6StB|dc<4+>w]eC:g~}S!t{h4",
  "#v|mT_Bu",
  'rlKEi})~(cH$(1hw4Ac";LMg4n%1b:pY)V`A2inMolC8]<;hIv9vq(JYD]%hu',
  "TW%E1dIOZo>M=nqLZcu",
  '_@7!A+rP3SRV^$lq/G!f&"n:u@jEn5%mH`8',
  ']GgHEi`]JR)uKX"h6lDf;50uH$c4s<%{WEcAh|EM;d*s+OK{Ma',
  ")%&_^r68B~K0RO{hW5aV7)4I1Yp91h`q6Xr&]",
  "CXetgbMm$4,l[LG{n~^J",
  '<"5Eey!&~lfEB/.t*`]E4,V~t]`(08',
  "NrmK]EHfg2<1Bv]",
  "<n2}b)N}ri0K*(/;{du",
  "BBgt(eR8.o4%=v,|mu",
  "PCYih(Sy",
  ";GKZZ%3",
  "SEem_O}VReZfyTR",
  "XqF3/",
  'Q#%e5"a',
  "%}MeGba",
  ':}MeGbR%@SB}Is!:Coq"r@z|]oK%~>R|F:sJ}QgmP.',
]; // ── function: data: "return this" ──
/*
 * SUMMARY: Finds the global object for the current environment.
 */
function callbackFn() {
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
    emptyList,
    i;
  computedNumberAlt = void 0x0;
  emptyList = [];
  try {
    computedNumberAlt = Object;
    emptyList.push("".__proto__.constructor.name);
  } catch (caughtError) {}
  controlFlowLabel: for (i = 0; i < mixedList.length; i++)
    try {
      var j;
      computedNumberAlt = mixedList[i]();
      for (j = 0; j < emptyList.length; j++)
        if (typeof computedNumberAlt[emptyList[j]] === "undefined") continue controlFlowLabel;
      return computedNumberAlt;
    } catch (caughtError) {}
  return computedNumberAlt || this;
}
localState = callbackFn() || {};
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
    /* 128 => UTF-8 start byte */
    var ciqwei0 = new callArgumentAlt(0x80),
      callbackFnNext,
      emptyList;
    callbackFnNext = callArgument.fromCodePoint || callArgument.fromCharCode;
    emptyList = [];
    return (
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (items). Returns a result.
       */
      function (items) {
        var callArgumentNext, computedNumberAlt, loopCounter, i;
        computedNumberAlt = void 0x0;
        loopCounter = items.length;
        emptyList.length = 0;
        for (i = 0; i < loopCounter;) {
          computedNumberAlt = items[i++];
          /* 18 => UTF-8 3-byte mask */
          /* 239 => UTF-8 3-byte limit */
          /* 31 => UTF-8 2-byte mask */
          /* 223 => UTF-8 2-byte limit */
          /* 127 => ASCII character limit */
          /* 12 => UTF-8 continuation bits */
          /* 63 => UTF-8 continuation bits */
          computedNumberAlt <= 0x7f
            ? (callArgumentNext = computedNumberAlt)
            : computedNumberAlt <= 0xdf
              ? (callArgumentNext = ((computedNumberAlt & 31) << 6) | (items[i++] & 63))
              : computedNumberAlt <= 0xef
                ? (callArgumentNext = ((computedNumberAlt & 15) << 12) | ((items[i++] & 63) << 6) | (items[i++] & 63))
                : callArgument.fromCodePoint
                  ? (callArgumentNext =
                      ((computedNumberAlt & 7) << 18) |
                      ((items[i++] & 63) << 12) |
                      ((items[i++] & 63) << 6) |
                      (items[i++] & 63))
                  : ((callArgumentNext = 63), (i += 3));
          emptyList.push(ciqwei0[callArgumentNext] || (ciqwei0[callArgumentNext] = callbackFnNext(callArgumentNext)));
        }
        return emptyList.join("");
      }
    );
  })(); // ── function: data: "utf-8" ──
/*
 * SUMMARY: Converts decoded bytes into a UTF-8 string.
 */
function callbackFnAlt(callArgumentNext) {
  return typeof textDecoder !== "undefined" && textDecoder
    ? new textDecoder().decode(new localStateAlt(callArgumentNext))
    : typeof buffer !== "undefined" && buffer
      ? buffer.from(callArgumentNext).toString("utf-8")
      : moduleFacadeAlt(callArgumentNext);
}
// ── function: data: "value", "configurable" ──
/*
 * SUMMARY: Decodes base91-encoded strings into text.
 */
function VJ7DQE(callArgumentNext, callArgumentVariant = 1) {
  /*
   * SUMMARY: Decodes base91-encoded strings into text.
   */
  function builtDecodeToStringAlt(callArgumentExtra) {
    var base91Alphabet = '3=yKG>#[~:;_RudCnDtqYFXPI|Soz0VMZA8k}`Jl*!@EBU5?f/bp7$mcN,s21T+vjeg]&WH%6xOQrih^L(".9<a{w)4',
      encodedText,
      encodedLength,
      outputBytes,
      callArgumentSecond,
      loopCounter,
      lastValue,
      charIndex;
    encodedText = "" + (callArgumentExtra || "");
    encodedLength = encodedText.length;
    outputBytes = [];
    callArgumentSecond = 0;
    loopCounter = 0;
    lastValue = -1;
    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
      var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
      if (indexofMap === -1) continue;
      if (lastValue < 0) {
        lastValue = indexofMap;
      } else {
        lastValue += indexofMap * 91;
        callArgumentSecond |= lastValue << loopCounter;
        loopCounter += (lastValue & 8191) > 88 ? 13 : 14;
        do {
          outputBytes.push(callArgumentSecond & 255);
          callArgumentSecond >>= 8;
          loopCounter -= 8;
        } while (loopCounter > 7);
        lastValue = -1;
      }
    }
    if (lastValue > -1) {
      outputBytes.push((callArgumentSecond | (lastValue << loopCounter)) & 255);
    }
    return callbackFnAlt(outputBytes);
  }
  /*
   * SUMMARY: Caches and returns a decoded base91 string.
   */
  function getDecodedString(decodeFn) {
    if (typeof decodedStringCache[decodeFn] === "undefined") {
      return (decodedStringCache[decodeFn] = builtDecodeToStringAlt(stringList[decodeFn]));
    }
    return decodedStringCache[decodeFn];
  }
  Object.defineProperty(callArgumentNext, "length", {
    ["value"]: callArgumentVariant,
    ["configurable"]: !0x1,
  });
  return callArgumentNext;
}
// ── init block: data: "./auth-wasm-wrapper.js", "Error loading WASM wrapp" ──
import("./auth-wasm-wrapper.js")
  .then(() => {})
  .catch((callArgumentNext) => {
    console.error("Error loading WASM wrapper module:", callArgumentNext);
  });
