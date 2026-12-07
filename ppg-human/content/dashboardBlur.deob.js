// Restored from scripts/content/dashboardBlur.js (PPG V2 extension bundle)
/**
 * OVERVIEW  : This module is a browser content script that blurs sensitive widgets on dashboards to protect sensitive information. It decodes base91-encoded strings to identify and target specific elements for blurring, using caching to optimize performance. The script integrates into a browser extension to dynamically modify the appearance of web pages based on decoded content.
 * DATA      : The module primarily handles base91-encoded strings, which are decoded to identify sensitive dashboard elements for blurring.
 */
"use strict";

/*
 *
 * MODULE    : Content script - blur sensitive widgets on dashboards
 * SOURCE    : recovered from obfuscated bundle (7-pass pipeline + humanize pass)
 * BEHAVIOR  : chrome.storage.local.get, chrome.storage.local, chrome.storage, chrome.runtime.onMessage.addListener, chrome.runtime.onMessage, chrome.runtime
 * KEY DATA  : dashboardBlurEnabled, blur-settings-btn, blur-sensitive, settings.html, Blur Sensitive Information, PREPARE_FOR_SCREENSHOT, blurred, RESTORE_DASHBOARD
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
     * SUMMARY: Retrieves a character's numeric value from an alphabet map.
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
        /* 6 => base64 compression level */
        compressValue = lzApi._compress(callArgumentNext, 6, function (charCode) {
          return encodedPayload.charAt(charCode);
        });
        /* 4 => base64 padding length */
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
        /* 32 => base32 decompression */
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
        /* 15 => space compression level */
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
        /* 16384 => 16KB decompression buffer */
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
            callArgumentVariant = new Uint8Array(2 * compressValue.length),
            i = 0,
            loopCounter = compressValue.length;
          i < loopCounter;
          i++
        ) {
          var loopCounterAlt = compressValue.charCodeAt(i);
          /* 8 => right-shift 8 bits */
          callArgumentVariant[2 * i] = loopCounterAlt >>> 8;
          /* 256 => modulo 256 */
          callArgumentVariant[2 * i + 1] = loopCounterAlt % 256;
        }
        return callArgumentVariant;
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
        /* 16 => raw output compression */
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
          _HDE_mP = {},
          candidateWord = "",
          keywordTag = "",
          keywordTagAlt = "",
          enlargeIn = 2,
          j = 3,
          loopCounterAlt = 2,
          emptyList = [],
          bitBuffer = 0,
          bitCount = 0;
        for (i = 0; i < uncompressed.length; i += 1)
          if (
            ((candidateWord = uncompressed.charAt(i)),
            Object.prototype.hasOwnProperty.call(optionsRecordAlt, candidateWord) ||
              ((optionsRecordAlt[candidateWord] = j++), (_HDE_mP[candidateWord] = !0)),
            (keywordTag = keywordTagAlt + candidateWord),
            Object.prototype.hasOwnProperty.call(optionsRecordAlt, keywordTag))
          )
            keywordTagAlt = keywordTag;
          else {
            if (Object.prototype.hasOwnProperty.call(_HDE_mP, keywordTagAlt)) {
              if (keywordTagAlt.charCodeAt(0) < 256) {
                for (loopCounter = 0; loopCounter < loopCounterAlt; loopCounter++) {
                  bitBuffer <<= 1;
                  bitCount == bitsPerChar - 1
                    ? ((bitCount = 0), emptyList.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : bitCount++;
                }
                for (callArgumentNext = keywordTagAlt.charCodeAt(0), loopCounter = 0; loopCounter < 8; loopCounter++) {
                  bitBuffer = (bitBuffer << 1) | (1 & callArgumentNext);
                  bitCount == bitsPerChar - 1
                    ? ((bitCount = 0), emptyList.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : bitCount++;
                  callArgumentNext >>= 1;
                }
              } else {
                for (callArgumentNext = 1, loopCounter = 0; loopCounter < loopCounterAlt; loopCounter++) {
                  bitBuffer = (bitBuffer << 1) | callArgumentNext;
                  bitCount == bitsPerChar - 1
                    ? ((bitCount = 0), emptyList.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : bitCount++;
                  callArgumentNext = 0;
                }
                for (callArgumentNext = keywordTagAlt.charCodeAt(0), loopCounter = 0; loopCounter < 16; loopCounter++) {
                  bitBuffer = (bitBuffer << 1) | (1 & callArgumentNext);
                  bitCount == bitsPerChar - 1
                    ? ((bitCount = 0), emptyList.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : bitCount++;
                  callArgumentNext >>= 1;
                }
              }
              0 == --enlargeIn && ((enlargeIn = Math.pow(2, loopCounterAlt)), loopCounterAlt++);
              delete _HDE_mP[keywordTagAlt];
            } else
              for (
                callArgumentNext = optionsRecordAlt[keywordTagAlt], loopCounter = 0;
                loopCounter < loopCounterAlt;
                loopCounter++
              ) {
                bitBuffer = (bitBuffer << 1) | (1 & callArgumentNext);
                bitCount == bitsPerChar - 1
                  ? ((bitCount = 0), emptyList.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : bitCount++;
                callArgumentNext >>= 1;
              }
            0 == --enlargeIn && ((enlargeIn = Math.pow(2, loopCounterAlt)), loopCounterAlt++);
            optionsRecordAlt[keywordTag] = j++;
            keywordTagAlt = String(candidateWord);
          }
        if ("" !== keywordTagAlt) {
          if (Object.prototype.hasOwnProperty.call(_HDE_mP, keywordTagAlt)) {
            if (keywordTagAlt.charCodeAt(0) < 256) {
              for (loopCounter = 0; loopCounter < loopCounterAlt; loopCounter++) {
                bitBuffer <<= 1;
                bitCount == bitsPerChar - 1
                  ? ((bitCount = 0), emptyList.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : bitCount++;
              }
              for (callArgumentNext = keywordTagAlt.charCodeAt(0), loopCounter = 0; loopCounter < 8; loopCounter++) {
                bitBuffer = (bitBuffer << 1) | (1 & callArgumentNext);
                bitCount == bitsPerChar - 1
                  ? ((bitCount = 0), emptyList.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : bitCount++;
                callArgumentNext >>= 1;
              }
            } else {
              for (callArgumentNext = 1, loopCounter = 0; loopCounter < loopCounterAlt; loopCounter++) {
                bitBuffer = (bitBuffer << 1) | callArgumentNext;
                bitCount == bitsPerChar - 1
                  ? ((bitCount = 0), emptyList.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : bitCount++;
                callArgumentNext = 0;
              }
              for (callArgumentNext = keywordTagAlt.charCodeAt(0), loopCounter = 0; loopCounter < 16; loopCounter++) {
                bitBuffer = (bitBuffer << 1) | (1 & callArgumentNext);
                bitCount == bitsPerChar - 1
                  ? ((bitCount = 0), emptyList.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : bitCount++;
                callArgumentNext >>= 1;
              }
            }
            0 == --enlargeIn && ((enlargeIn = Math.pow(2, loopCounterAlt)), loopCounterAlt++);
            delete _HDE_mP[keywordTagAlt];
          } else
            for (
              callArgumentNext = optionsRecordAlt[keywordTagAlt], loopCounter = 0;
              loopCounter < loopCounterAlt;
              loopCounter++
            ) {
              bitBuffer = (bitBuffer << 1) | (1 & callArgumentNext);
              bitCount == bitsPerChar - 1
                ? ((bitCount = 0), emptyList.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                : bitCount++;
              callArgumentNext >>= 1;
            }
          0 == --enlargeIn && ((enlargeIn = Math.pow(2, loopCounterAlt)), loopCounterAlt++);
        }
        for (callArgumentNext = 2, loopCounter = 0; loopCounter < loopCounterAlt; loopCounter++) {
          bitBuffer = (bitBuffer << 1) | (1 & callArgumentNext);
          bitCount == bitsPerChar - 1
            ? ((bitCount = 0), emptyList.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
            : bitCount++;
          callArgumentNext >>= 1;
        }
        for (;;) {
          if (((bitBuffer <<= 1), bitCount == bitsPerChar - 1)) {
            emptyList.push(getCharFromInt(bitBuffer));
            break;
          }
          bitCount++;
        }
        return emptyList.join("");
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentNext). Returns computed values.
       */
      decompress: function (callArgumentNext) {
        /* 32768 => 32KB decompression buffer */
        return null == callArgumentNext
          ? ""
          : "" == callArgumentNext
            ? null
            : lzApi._decompress(callArgumentNext.length, 0x8000, function (index) {
                return callArgumentNext.charCodeAt(index);
              });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes 3 arguments (loopCounter, resetValue, getNextValue). Returns computed values.
       */
      _decompress: function (loopCounter, resetValue, getNextValue) {
        var i,
          w,
          bits,
          mask,
          maxpower,
          power,
          c,
          ayPwpK = [],
          contextEnlargeIn = 4,
          contextDictSize = 4,
          bqKtoU = 3,
          mE_UIEA = "",
          contextResult = [],
          context = {
            val: getNextValue(0),
            position: resetValue,
            index: 1,
          };
        for (i = 0; i < 3; i += 1) ayPwpK[i] = i;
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
        for (ayPwpK[3] = c, w = c, contextResult.push(c); ;) {
          if (context.index > loopCounter) return "";
          for (bits = 0, maxpower = Math.pow(2, bqKtoU), power = 1; power != maxpower;) {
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
                ayPwpK[contextDictSize++] = fromCharCode(bits);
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
                ayPwpK[contextDictSize++] = fromCharCode(bits);
                c = contextDictSize - 1;
                contextEnlargeIn--;
              }
              break;
            case 2:
              return contextResult.join("");
          }
          if ((0 == contextEnlargeIn && ((contextEnlargeIn = Math.pow(2, bqKtoU)), bqKtoU++), ayPwpK[c]))
            mE_UIEA = ayPwpK[c];
          else {
            if (c !== contextDictSize) return null;
            mE_UIEA = w + w.charAt(0);
          }
          contextResult.push(mE_UIEA);
          ayPwpK[contextDictSize++] = w + mE_UIEA.charAt(0);
          w = mE_UIEA;
          0 == --contextEnlargeIn && ((contextEnlargeIn = Math.pow(2, bqKtoU)), bqKtoU++);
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
    var compressedData =
        "\u15E1\u6C29\u416C\u0680\u4B30\u5823\u7057\u4A25\u303C\u202F\u01D4\u05F0\u0340\u0560\u3DD2\u0114\u0138\u05B0\x80\u1560\u0D268\u0338\xB6\u56E0\u3121\u223C\x8D\u0D4A\u7824\u51A2\u6320\u0C40\u0D00\u03E0\u0885\u4028\u2023\u2D40\u09A0\u017A\u4338\u18A0\u4520\u1620\u6B20\u3E48\x8C\x8E\u4498|\u316D\u2C26\u2825\u7388\u0241\u736F\u102A\u6029\u1020\u5BF0\u0820\u14E1\u70A0\u2952\u1838\u02E5\u7330\u02FB\u2609\u61AA\u1020\u2120\u1074\u6025\u7024\u7983\u6548\u6A76\u4420\xA0\u04A0\u0ECA\u344C\u6823\u1821\u6C20\u328D\u0420\u1CF9\u1620\u02C0\u0250\u1DE2\u1050\u0266\u17A0\u0D6B$\u7460\u7376\u6420\u0E20\u5F99\u26B4\u1ACF\u402F\u1020\u71C3\u5CBB\u7453\u3B4F\u03B5\u5CB0\u17A8\u5388\u0411\u3119\u2E82\u4D3E\u1AA0\u18BB\u38AF\u7454\u0741\u4421\u1A20\u3EC5#\u50B0\u5684\u456D\u53E9\u0156\u5AC2\u014C\u0E66\u1369\u1821\u5244\u3920\u43E3\u2820\u3758\u2620\u3820\u6A92'\u730B\u42D5\u2224\u4AE3\u107D\u18B8\u1592\u4C8F\u0AAF\u4430\u5AD7\u2D31\u038A\u2A8A\u22A7\u4023\u5CE0\u7FD2\u06C2\u78F8\u49C7\u4265\u5526\u3E49\u14F2\u4ABA\u072D\u4D71\u6069\u1CD0\u25B2\u6480\u1C21\u0101\u29AC\u3E43\"\u4900\u336A\u4024\u5182\u3EF1\u0726\u027B\u24AC+\u4385\u2330\u4332\u6C23\u7080\u38B1\u5D61\u2840\u5A41\u44F3\u3D6C\u26DB\u4D37\u7C20\u4742\u1B84\u34C9\u0297\u0F26\u4154\u3651\u116B\u58D5\u7F63\u0586\u61F8\u4D7D\u516E\u0AE8\u269F\u5CA4\u6981\u065B\u0E0F\u4769\u5122\u1035\u32F5\u7E9E\u2022\u1102\u26F5\u3D39\u1373\u0D1C\u648D\u0101\u4514\u1AB2\u3482\u5C9D\u3E68\u4370\u56BA\u0B83\u1F57\u4DE9\u2760\u02F4\u15D4\u0C42\u03B0\u41A0\u365B\u4E8F\u7820\u4E36\u5A37\u4154\u4D55\u0A20\u702D\u3B5E\u5EA6\u02C2\u7643\u1250\u3C3E\u0468\u6AE9\u1B29\u66CF\u1E75\u3371\u5543\u25F3\u7C83\u0A12\u2635\u41A1\u236A\u6460\u6C3E\u0463\u1084\u4F43\u014C\u0781\u7045\u4CE1\u503C\u048B\u262E\u0F02\u1D2Ec\u3420\u0745l\u176B\u58C0\u1F62\u51B0\u2D28\u1074\u2A41\u01FC\u206C\u0196\u0CEC\u4092\u2222\u014A\u1B2B\u597C\u3520\u7134\u2DE4\u35E2\u012C\u4921\u326E\u0930\u2A46\u1143\u22A0\u2040\u162E\u353D\u17AF\u6604\u0948\u051A/\u24B2\u3C5C\u4660\u0EDF\u1388\u2023\u41E5\u1433\u2808\u1A8C\u4811\u0A52\xF4\u5952\u5200\u2D52\u3288\u7D26\u4254\u033F\u2449\u662C\u6755\u11D2\u08E0\u6840\u1461\u405F\u4668\u783F\u22A1\u265F\u42D1\u6F53\u34C1\u4BC0\u2371\u7E31\u5278\u783C\u2171\u3533\u2460\u5D45\u2740\u7C44\u3145\u485F\u66F1\u7940\u27E9\u324B\u46F9\u66C7\x91\u7F29\u0445\u1F50\u2451\u0EDD\u0445\u7F4D\u67B0\u363F\u01B9\u4944\u64C8\u1BD9\u0279\u7223\u5321\u0C56\u4810\u0E36\u01E9\u4640\u1810\u445F\u62E9\u3221\u75C0\u6029\u1145\u0A52\u73C1\u5B5B\u4371\u0471\u5620\u57BE\u0481\u1547\u29A1\u5A52\u2309\u66B6\u0460\u5026\u02D0\u07C5\u04C9\u542A\u65C8\u584E\u6038\u24B8\u0550\u4459\u06C8\u6C32\u6180\u5948\u6E7C\u3C20\u6661\u374D\u6241\u66B6\u2F51\u7437\u21E5\u412C\u618D\u373F\u0308\u6C4D\u61E9\u3445\u0425\u7950\u2409\u0A42\u0125\u722E\u15F8\u5D41\u1751\u3551\u4140\u2058\u0D91\u02B1\u6E50\u032D\u4442\u20BD\u405C\u0E52\u07C1\u7098\u2389\u0151\u2971\u4040\u1450\u6E9F\u4755\u522B\u30A1\u1F59\u5331\u3742\u4755\u414D\u01D1\u490D\u27B6\u3826\u66C1\u0143\u0380\u6C40\u2308\u562E\u0141\u742A\u45C1\u1A40\u4728\u302A\u6429\u7F24\u0278\u14D8\u24C8\u2C43\u579A\u2D2E\u2756\u5D20\u64AD\u0634\u0471\u016C\xF3\u1442\u4308\u5929\u03D1\u2654\u03C5\u154B\u4144\u5E31\u5100\u6850\u0145\u1331\u0461\u1424\u0424\u5D2E\u2241\u0535\u0DC0\u586E\u1361\u66B1\u5398\u0E5B\u4819\u6E52\u2588\u5959\u4389\u052D\u4755\u7950\u04AC\u7C41\u3399\u4128\u1330\u20CE\u6629\u7CCD\u2444\u1042\u41A1\u643A\u4279\u3742\u04D9\u1344\u3189\u0464\u0255\u3D1D\u01E9\u0EB8\u07B0\u7B67\u0288\u183E\u0811\u1538\u474D\u7955\u0389\u7440\u24C0\u2A34\u0388\u7D35\u26C8\u1054\u42E1\u5540\u418D\u5242\u02D1\u553A\u41E9\u11D0\u20A0\u2A28\u01B8\u20D9\u41A1\u0124\u05B0\u7820\u603E\u0B82\u6027\u07B0\u7FA6\u284C\u0A80\u5830\u08E0\u1802\u683A\u430C\u1AA0\u1032\u0188\u48EC\u5C8F\u2061\u27E7\u0121\u0722\u4C58\u28A2\u15A3\u3435\u0494\u7220\u1914\u0D60\u6029\u30D2\u1599\u3C48\u4A70\u03A5\u2102\u04F0\u4249\u208C\u62E0\u7C2D\u51B0\u1FB3\u7E4C\u4312\u2324\u047B\u467C\u3120\u20D2\u07F1\u7CA6\u30E0\u0D20\u5640\u2A88\u0CE0\u702C\u0750\u25A6\u1044\u41D8\u7D3D\u6204\u0DA1\u0850\u2388\u2143\u602E\u0810\u2EAD\u08BA\u03A0\u5035\u70FE\u0320\u564B\u4232\u13C7\u788D\\\u2228\u0423\u06C1\u0C29\u3154\u14E2\u3441\u1232\u15A2\u647A\u0590\u7FA4\u34DC\u2051\u6627\u6419\u1B83\u0C40\u426C\u2045\u6C45\u4460\u65E1\u40AA\u1010\u1820\u41EC\u1822\u3424\xD6\u21A1\u2877\u018C\u442B\u38DB\u0F40\u7D39\u107A\u16A8\u7223\u4110\u2525\u228A\u0430\u1CAE\u2225\u1870\u6C2B\u60FA\u0D47\u7240\u4320\u3BA6\u4821\u4598\u5723\xA8\u05B0\u106B\u514A\u4D21\u2056\u6060\u1969\u0269\u4188\u602C\u4914\u0229\u0539\u1128\u56A3\u243A`\u15A4\u0262\u4428\u25A3\u491C\u4830\u47A6\u011F\u4BE0\u34A7\u014C\u11C3\u5839\u4810\u6028\u5114\u03A1\u4125\u31C8\u1B63\u4D55\u2248\u2062\u5D3C\u2750\u7E6A\u44B5\u09D0\u5325\u492C\u05D3\u2833\u6102\u3562\u7474\u03E0\u4AA5\u30DD\u6829\u543C\u33F2\u195B\u049F\u11DC\u3227\u0466\u4B10\u16E0\u3CF2\u0870\u7331\u1588\u1E37\u5C4C\u4348\u2B37\u1027\u0428\u0D0A\u4504\u0AF9\u5B2D\u51A0\u0B20\u2045\u2222\u0AA3\u3C46\u4316\u34A8\u509D\u05B0\u3C3B\u65EC\u0D62\u092F;\u0944\u1122\u0430\u61AF\u10A4\u4C21\u14AA\u5328\u6000\u3841\u0B38\u1420\u1E93\u052A\u40AA\u70B5\u0460\u4B2F\u4076\u1A60\u7245\u2180\u15D7\u1897\u01D0\u37AE\u704D\u4B23\u022F\u40B6\u09C0\u7020\u60B0\u1771\u648A\u4564\u632C\u4876\u0FB0\u762A\u01A0\xA0\u0633\u23BA\u15A0\u390D\u6460\u424F\u64D2\u0D60\u3C31\u407B\u1CF1\u1583\xCC\u1763\u7456\u065E\u2CA6\u119C\u0CA0\u20BB\u2122\u48A3\u685B\u1984\u1B21\u3364\u07C0\u7726#\u018D\u11A4\u4204\u0A80\u31AC\u6130\xE5\u2263\u0480\u70A6\u1152\u53E0\u3C36\u51C8\u040B\u6859\u502C\u3F42\u7489\u03B6\u54AC\xA2\u0521\u0C3C\u6146\u05D2\u0255\u041D\u3864\u0484\u62CC\u3C23\u306B\u0580\u6C30\u218A\u06E1\u3041\u09C8\u1DA4\u187D\u414E\u162F\u7901\u0E89\u7CA3\u4134\u0C92\u022D\u41C8\u0203\u0832\u0DD8\u7F23\u48A4\u43A9\u4E4F\u5022\u25D3\u6827\u01C8\u2541\u289A\u0628\u25B3\u4106\u4EB4\u7C25\u41E8\u0B22\u2A5A\u3AD8\u3864\u0593\u03C5\u7228\u5AAB\u1520\u4D3A\u1166\u5CF0\u7260\u18D6\u1F24\u4C2B\u2D40\u2C22\u4A64\u09C1\u3430\u453C\u1252\u762B\u0324\u20A3\u2020\u1700\u3EA3\u4080\u08BC\u7C2E\u3C68\u0772\u4C5F\u1191\u1E26\u2D2D\u6240\u5DAF\u2514\u07A1\u052B\u60E0\u1B5A\u1458\u53A4\u364A\u7476\u66C8\u49E8\u10DB\u0261\u542Di\u07C4\u204E\u6231\u1F61\u6450\u05C8\u36A8\u6E4A\u0FB1\u7E3A\u50BE\u0B85\u7826\u01D3\u2136\u6845\u4310\u2227\u48D7\u079D\u1FBC\u3C92\u1E17\u4D27\u3A24\u3565\u123C\u6B86\u5370\u3CF5\u0350\u2A24\u4196\u10C0\u0845\u0308\u6525\u5034\u4818\u1030\u228C\u63A9\u4D73\u21C4\u08F3\u7224\u03AF\u0916\u683E@\u4DFE\u69FA\u0BEC\u383E\u21D4\u15F3\u682C\u6634\u24E6\u206F\u4620\u352F\u683D\u5861\u29D0\u11A8\u141A\u1907\u514C\u1B67\u3842\u0240\u1379\u0D1C\u26E0\u2D3C\u10D0\u1DE3\u5C3F\u229C\u4483\u6039\u467C\u342C\u40C7\u647C\u7D3A\u21EC\u08BB\u7C44\u3060\u0B66\u4842\u051A\u3120\u70A0\u4D30\u0335\u455E\u10AA\u4076\u4100\u3FE5\u5435\u4288\u3C22\u5896\u0E89\u2BE3\u171D\u3823\u4C22\u6264\u2142\u1690\u43D0\u2CA5f\u49A9\u542B\u6050\u06AC\u46DF\u13F0\u2964\u114C\u0408\u5322\u20A8\u0829\u4BA9\u316C\u0580\u542C\u03E8\u322B\u6036\u6444\u736E\u3064\u0CD8\u6A2C\u756C\u1821\u4429\u03A4\u1972\u1022\u04B8\u73D7\u68DBu\u4026\u187B\u05C2\u7655\u2240\u06B2\u2C80\u2862\u5A22\u68F4\u2D71\x90\u5080\u1EA2\u1D23\u43B0\u0621\u6A36\u3198\u476B\u20B1\u4A9C\u1088\u40DA\u0D60\u7052\u20B2\u3DE4\u285B\u0FC0\u1BFC\u5D01\u0BD1\u7070\u44C2\u7410\u0F37\u2370\u24E5\u03EA\u018A\u1B88\u40AA\u02D1\u462B\u5203\u4DA3\u2452\u7154\u3F42\u1039\u4119\u2B21\u411E\u01E1\u6438\u238C\u3251\u0D49\u564B\u3307\u1A63\u0518\u1C6B\u105C\u1011\u5B29\u6898\u0BE0\u5663\u4228\u0944\u6379\u0790\u36F8\u2439\u38A0\u38A9\u3028\u1FB0\u5845\u2234\u1B67\u487F\u5AA0\u5264\u4743\u0909\u28A9\u520A\u5123\u6423\u42E6\u71A0\u109F\u0550\u6D29\u2859\u08E1\u6DA4\u62FE\u0982\u0449\u4030\u0190\u46FA\u05F8\u70A8\u60D5\u0710\u5638\u10C0\u1B0E\u7EC7\u62B9\u1603c\u0188\u2223\u7C2E\u0961\u0AF4\u6C78\u10DF\u7948\u34E0\u24E1a\u01E4\u16EC\u3044\u41D0\u46AB\xD2\u1940\u7023\u4089\u0947\u50B5\u4408\u7325\u5C82\u07F0\u1C45\u6530\u0FC1\u445E\u202C\u2147\u7835\u4178\u23615\u595F\u03B6\u4126\u6983\u2841\u1234\u1A20\u3843\u2470\u2F8A\u4440\u4460\u33F1\u4118\u0422\u7656\u4368\u0AE1\u3488\u42BB\u1DE1\u7D64\u635E\u42C2\u11A0\u5D2B\u5441\u1222\u0DA0\u7D29\u2042\u0229\u01E1\u27E8\u226F\u0344\u0A20\u20AB\u3835\u0184\u05C1\u18A8\u506D\xC8\u0AE1\u142E\u708A\u0200\u1990\u2B29\u0C9F\u0295\u06F1\u5B23\u4843\u4383\u4EE1\u3721\x84\u430C\u2000\u02ACc\u4B68\u0321\u11AB\u3860\u235C\u5DE0\u6C28\u1E3C\u0178\u07A0\u2406\u7867\u2109\u1531\u1425\u0856\u7BA5\u12A1\u418B\u5835\u01D0\u0B41\u5426\u0579\u0360\u5121\u0128\u3079\u7860\u10A8\u11AD\u5865\u6C1C\u1990\u6C28\u3021\u40A2\u086D\u6126\u0928\u7885\u16A1\u5422\u6C8A\u4258\u5CA1\u7E29\u2460\u4154\u1F41\u7CA6\u6669\u4198\u0AC4\u2B20\u188C\u2178\u04A0\u6784\u0137\u283E\u1FE0\u2421\u446F\u60B2\u07B0\u6F27\u409F\u441A\u4329\u1163\u1822\xD4\u52C1\u5228\u0827\u0160\u1B94\u38A5\u486F\u4404\u10E0\u512D\u3C35\u41C0\u0BC0\u2D23\u2032\u2100\u16A0\u2428\u60F6\u0910\u0D5D\u7E35\u709C\u4080\u1820\u3927\u4043\u21A0\u0369\u5427\u606A\u0186\u4220\u4D2B\u468A\u03B8\u1161\u3521g\u7104\u0681\u5127\u3A21\u4080\u1941\u0228\u4077\u02D8\xA0\u6BCF\u4860\u6374\u04A1\u4125\u1083\u03D2\u1821\u5A25\u7877\u02F0\u1F40\u3823\u4483\u0238\u1120\u5B24\u3466\u0250\u1411\u082C\u3093\xB0\u1031\u4128\u2879\u0320\u12F5\u0C25\u4863\u017E\u1644\u4B2B\u4D72\u31EE\u5FFC\u3622\u6C49\u4B38\u1701\u0528\u407B\u5404\u0430\u1829\u7630\u0370\u1E0D\u71CC\u5753\u4240\u1940\u510F\u466D\x90\u1531\u6B6C\u088A\u0217\u0BC1\u5521\u606A\u025A\u1921\u322A\u4455\u07B8\u0BC0\u5E29\u0C3C\u2362\u2621\u04A8\u1072\u1900\u03CC\u6020\u3C36\u50D6\u1DD4\u5928\u1077\u4631\u0110\u3626\u4905\u6240\u08F0\u2422\u5062\u125A\u1360\u6C24\u3485\u6102\u0A69\u2623e\u0184\u10C1\u3645\u0656\u0231\u0620\u682F\u482E\u22FC\u11A0\u3C22\u503E\u0184\u0264\u1B30\u2062\u20C0\xA1\u152C\u293B\u03F0\u0E83\u0C22\u607A\u4030\u1B80\u3622\u2493\u22BF\u06E1\u7E2E\u2856\u03E8\u04A1\u22A0\u3C2C\u0210\u0E00\u3025\u5104\u434E\u1A60\u5621\u1243\u2234\u1DE0\u2D28\u7436\u0250\u1AC0\u3CB0\u1885\u01A0\u05A0\u4BAC8\u0228\u03A1\u0820\u723C\u6240\u0C20\u4F4F\u7830\u0154\u18E1\u012A\u3067\u202E\u0560\u3921\u6070\u08A2\u17B3\u7CB8\u1501\u26AA\u3C72\u6229\u1509\u2488\u2369\u0EA8\u0430\u1412\u0E02\u2C2D\u0822\u30CC\u4D42\u3022\u606C\u50B0\u1F58\u0C02\u207E\u6433\u0AE1\u322F\u551E\u67BA\u1092\u2DAB\u1093\xD0\u0F21\u113D\u0964\u0266\u06E1\u1848\u103E\u6685\u1DE0\u0E2D\u2884\u02C2\u0720\u7C2E\u4CBB\u5A24\u0693\u2DE4\u1469\u4364\u05D1\u342D\u0890\u4340\u0F21\u642B\u708DB\u0228\u332A\u704C\xE0\u1660\u4825\u304E\u0180\u1A41\u046B\u288D\u41E7\u0DD1\u40BA\u2E7B\u4030\u0A20\u2D2C\u3051\u03E8\u1F0D\u19EB\u18E5\u10C8\u1360\u0426\u6032\u230C\u1120\u582C\u3074\u2130\u1821\u1A3D\u0860\u219E\u4FA1\u40B5\u403C\u2194\u0680\u6A2E\u7C30\u6770\u04A1\u4BA6\u7B42\x89\u1A8D\u24E8\u6960\u41DD\u5DE0\u4B21\u58CE\u4452\u1B81\u1865\u2276\u7232\u05C0\u3D6F\u7851\u4628\u05A0\u2424\u4E7B\u4132\u50C1\u6A69\u2860\u40D4\u0561\u3222\u367A\u02F3\u47A1\u2128\u285B\u7340\u1250\u2DA4\u589E\u20BE\u4580\u5769\u1857\u4110\u05D0\u1A6E\u2074\u3BA6\u1F72\u3027\u408A\u406A\u1DD2\u77E2\u6C86\u214C\u1B60\u382A\u4435\u01E7\u0321\u04AF\u1662\u23F0\u5953\u4821\u524F\u02FC\u1FB0\u202D\u5884\u01C1\u2D61\u0627\u607D\u42C2\u1361\u0829\u328A\xF0\u2E00\u3628\u4567\u23D8\u0BB0\u726B\u1090\u4154\u0872\u4A08\u2235\u43A4\u1FE0\u5079\u2862\u225A\u11A1\u7925\u686F\u3192\u06B4\u314F\u106C\u5785\u3E61\u6972\u5036\u02C2\u08F0\u07A6\u4AA8\u55A0\u1C40\u38A8\u505B\u07F0\u1121\u662F\u7036\u6080\u07D9\xA6\u6842\u0368\u18D9\u7CAD\u0897\u0180\u0F94\u682B\u3862\u130C\u14E0\u502C\u309F\u2490\u1820\u4D2C\u5564\u0234\u0AE4\u53AA\u7B62\u41B6\u36AB\u542C\u0851\u033E\u4BAC\u5622\u2464\u0324\u1BCB\u192A\u305C\u0180\u1700\u0AB8\u6530B\u2BE1\u402D\u2831\u732A\u30C0\u392F\u4848\u0404\u0300\u582F\u2063\u0320\u08BC\u5621V\u0388\u05C0\u0E20\u4232\u2404\u0621\u11A8\u4061,\u0561\u66A1\u528D\u02E8\u08F1\u0826\u789F\u4320\u08F0\u5201\u527B\u4364\u0560\u313C\u087E\u2622\u0D20\u6C2B\u2ABC\u2378\u02A4\u7B78\u4056\u0370\u0AAB\u28AE\u3480\x90\u053A\u2425\u2E41\u3A28\u12A0\u5823\u492C\u36C2\u0E53\u0821\x85\u61DC\u0F41\u4023\u1857\u43B2\u244C\u2DA1\u54E8\u6910\u1A40\u3926\u6822\u30CC\u0185\u4828\u304E\u4154\u1049\u6429\u505E\u4232\u1824\u1821\u523D\u4240\u0681\u2344\u16B0 \xA1\u60E1\u039C\u6220\u3D36\u2024\u6C24\u2041\u1626\u3044\x90\u2DE6\u02AD\u4074\u65B0\u03A0\u6627\u38AE\u6BB8\u0822\u1439\u1030\u01A6\u4420\u402B\u50C6\u6C60\u1123\u64A1\u6102\u6196\u6421\u663E\u4090\x90\u2EE2\u4646\u30AA\u0624\u7F51\u202A0\u03B8\u2BA3\u5DCE}\u04FC\u0CE1\u13D8\u0970\u07D6\u6A60\u4832\xFA\u0140\u1C97\u2EB8\u5DF2\u0628\u22A0\u663A\u20C5\u7016\u6865\u603D\u1960\u6C8E\u5594\u4839\u10A8\u0496\u5694\u6627\u1D61\u2768\u4022\u6996\u0420  ",
      localStateNext,
      callArgumentNext;
    localStateNext = moduleFacade.decompressFromUTF16(compressedData);
    callArgumentNext = localStateNext.split("|");
    computedNumber = function (callArgumentVariant) {
      return callArgumentNext[callArgumentVariant];
    };
  }
)();
/*
 * SUMMARY: Decodes base91-encoded data into bytes.
 */
function internalHelper(encodedText_2) {
  var base91Alphabet = 'OvW_*KGCDEi`xPr3?XJolz%)VbUA(ka1^qfTRIdNu6s/|!}~$cypY78m>jB@eStF"HZ:QL<=M]w9{gh,5+2[4.&0#;n',
    encodedText,
    encodedLength,
    outputBytes,
    bitAcc,
    bitCount,
    lastValue,
    charIndex;
  encodedText = "" + (encodedText_2 || "");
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
      /* 91 => base91 multiplier */
      lastValue += indexofMap * 91;
      bitAcc |= lastValue << bitCount;
      /* 14 => 14-bit bit count */
      /* 13 => 13-bit bit count */
      /* 88 => bit count threshold */
      /* 8191 => bitmask 13-bit value */
      bitCount += (lastValue & 8191) > 88 ? 13 : 14;
      /* 7 => minimum bit count */
      do {
        /* 255 => bitmask lower byte */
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
  return HDE_mP(outputBytes);
}
/*
 * SUMMARY: Decodes a base91-encoded string using a cached result.
 */
function getDecodedString(decodeFn) {
  if (typeof decodedStringCache[decodeFn] === "undefined") {
    return (decodedStringCache[decodeFn] = internalHelper(stringList[decodeFn]));
  }
  return decodedStringCache[decodeFn];
}
// ── init block: data: "sp<1zLsal85>sP"sS(DEA.j)", "7Q8EHNKP.B[kZP8AfxrCNc7P" ──
decodedStringCache = {};
stringList = [
  "{f5Gx[]LTo{^bM`U,G0cHMcFEHl,bcF)dxdCs<axBXC2PMGd)Q4k>f6v",
  ']tik6S=P"F5<jIhUL(h(%{uu0")mCU(an!Akzyx<bX6',
  "`w)cd~.)|rZ}v",
  '@$Wky237&Pegmd*1t(eiL,"Vxr',
  'sp<1zLsal85>sP"sS(DEA.j)Txp{6IcAHQ@D|TPv',
  "H$sp}<2f$EO85=3Urv",
  '"t6^I]a&?xES)2FX#O',
  "jQI{)Y_b.o6mBP<I&$npt,2VKo^L]M;(dt+^~g(W",
  "jt7C*w_9`@I1x~NdX3*wcc<V,7l{o3Ju+<ba/81~Pz2%TB|U=Q(ka~fV;l",
  "7Q8EHNKP.B[kZP8AfxrCNc7P*jyr8cXl7=K1zj.vw@bA|_*1(Ulkq8xB@le",
  "~x{g)hSk#BEl7?`",
  '&@XaFwdY{X"cV=PoW*1E^~3oW3tv$[~Ah!!i[LtB4E,J[r@R0O',
  "%HipC,:vK",
  "QpuEi{uJMBe`Q3#k3=%YqTOJBl=]53v)a87YQ}cv",
  'jr*g@7%"eD:r|@kX',
  "38a(sQ4Y^3xQv",
  "#(dC%L_6WjwDHV$UmX4wq5H)UXV,S*zTX}2D87RRmPeZyPG",
  "Aeuc=Rj97P<]33Xft18*UdKv",
  ')Qq99Lq6Vl,R"3o6M$Jgj4O',
  "V}GYqQvTvFT{m<_bxv",
  "]p,G5[JVxH=:HLPNfQ4g8f*B{`lBKe=Iu8r{A",
  "n@c8SMta?J(Lm_m(",
  'K)qaLexR:"w<~_*/',
  "KF<{C,w&nt;b3d*/sja{h!!v$F7533*XCJ1*y>rRqxvG5_",
  "ujm]*fkj6X#jwbZIXjJp]{uBW3",
  "~GQkod$a/`X2WSC1~UQw#dHv[x,>%I.64G|g6cC7dPHJfbDJ_T?E",
  'n]"]EL|J^3R(#~>sh<,(1~TTAt7]*Abkd)W',
  "g@^Eq~{YPzIzsSORcHtYo+O",
  "hQ:U+Y?<vErmV@G",
  "^p<C,d,PjtxA4_jTY!s9`d~~aZM`O=XNJut1],@vEiPmgRx",
  "fG69b@M}Wx81~dkT^$cp0!,PZF1{??TR",
  "5]%*T8aV9rGQyBURG/Fcy9MG|7tF?@F)6Q_",
  'I$ImC7;X)"^rJK61LE+8qY5GWFjTE4SkDxcA%uxBg>/Lo_)6|=*i',
  "g>Ug;hrD?Egc?A`b_zh*a",
  ".<;8g+>W4on}GSwd,@41vN.v",
  "9t{U{m(&IPzBu_QJ1jRCDeO",
  "R)?aRh`v?EWh`[2fMI,ccIg6[oUB`2l(i}IYep(W(@0:1~7Ai}g1qQfa_",
  "i/bag!ov",
  'kefg)@S~"JH5u~VT',
  "be_gATyB{`JV;5RJ#t=Y=m37!>&yvRzuqEa(#h.).8hwW+eai^Xp?",
  "uI6Gg[uJ}3,*{@n(sj@g~<|VblK,)Arl1k3Yb",
  "^IVq7NeJIPUA:d<JuH3G]j@)3xzM&UIbBf&*",
  'b83q|QtaHJu]1A=o"Ih1V@"B>PdYTWp(Z8sk9m&YMBytjVII0@zCN.~PC',
  "@$eCx$lDC",
  "6$XAqheBnr.>iIes]19Dxt<YbX0kx_dI{`X8XLo7qZ81L*",
  "iQ`M|I:pS7:ZF<FsDk)*He=k+J2Kz?^Ibez{CRsahFI",
  '[_[k*f.6&B:^1UMdp!3G"m_bt7qLT2Nb9t0E&{wYsXa,I?Z)Ls*wrd5}_',
  "2rHG>p)~G",
  "*=<cThP+]Hjg%2[fFX#G}S+,:jP9T_1X,p2k2++6!`SYJSM1>!`wO4lV_8p",
  "ZGaYGL>u2eDQBSD",
  '?8<*m7lBAtFbKMlA8f<*yc"&2ezlu=C1FXSi',
  '!GYgOR5fOetF.V7umU.ymN`C5e6_yIpAwI97ies"/HpJv',
  "rjuaU[h}MPR$aIx",
  ';>wK@f$"VBEQDMS);$g{f]@6+e_M.VU(',
  'b)Lw#{("&"D9Cyr',
  "Xj`w#=saxr{^tIATK^wDO&uxe@_B#3faCUa*!FrR>X+FoU~NLlt(<+uW",
  "MlNYHN4f9>m]IS@TpE}CA@xYe>=v#=DdIlEp3[1oErA$K4m6zv",
  "fuL13R6T_eu",
  '[1ypXY2}nXRLN=jk"Q;^|8=6&B[3#_RXkv',
  "NwsMF,DRS@,}g*cf&!*wE{.P_",
  "TUt{!c.v",
  'U=d1}Iqo<"VA`rT1KQ,(*w4fFFWM~dUR1wgCRhmCulf,>VDIMp0(I53v',
  "#]vp6clWvxNXv",
  "m8cM:t{YOz|C53`o*/LiYMGD,JV,#@_I^IW",
  "Q8=Y0Y(RwHa,SIvX9):^?jA+;X,*JSDUHXW",
  "BUhC5[RBWE0^x@gAS(_",
  ">_B^s9`Cf3%,PRD",
  "0!DEV[1Toxp]T2`N]tq80hl5$JMc*[dVTEUAo[Lkw@c]`dG",
  'T8)hU]y"dB{`acV(`wgwD$zTl8oM5~i',
  'e8N*AdW&qEBzj$S)AwEG9tNPp"TAk?C',
  "VlVqA[RR.8I$^~=d9tEp9$rBo8yLb+]b`)mYxtLP9t;:U2CJzeVq?",
  "T8LYx[ov9DzMTy!N`QO8|Q{f/`w7k$z6",
  "PFLY(=CPIP[<PK",
  "UU.yV{O",
  "uXd*CR]LUtILTr.T8uEp&=TTlEqtac7(x==*@f%Y]rZ5{*",
  "{@rqe4#uCBTM93bsmXGC:foT/>N{eR)f@Q`kU@hu2F|",
  "#t*C><;jqe7CTdk)t_%1r{O",
  "1kM8.yBw[jY(u_=JzxYk|</C~ZXVH$HXHGHp&{4f_",
  "Nt<C2[YW}3]}v",
  "R3G{ONwu>H$(h+(s(v",
  '!fJ^LM"Gw@d,wU<bNx*ko',
  "_Zpk}Bi<Lo]D+R>TZXPmku)o(zsTLVfJ*8~{uTOD78$",
  "/pg{m<`7{`$(_yiU:t^G[L.v2F:`q*",
  "f3TgX[m~?xaP9U*JZ(8{mNFLVl9gMV>TbU+p(",
  "a}4gu~cCZ3wTrK@6GjH^)LjPqJEpv?ZRQO",
  'Z$ICwdOBEl_,aIjTJu6aU.@~_"opUK|U5@dC2dDVS`h+x3x',
  ';sFYO,:F"e6tl~`bs=wg+{O',
  "IQ|1BpaaOZ`ihLnk^)71j76P,x@*LVIoY_^ai{O",
  ";pLw0@y&<Bif^~Vf(e:K3+O",
  '<t!*4LjkP@A,HV[f#plkLRJ}g`8(,W#6hf"G$cO',
  'b3t1dQ7T"3tbv?l(0plwRSiVnl;D4~2fJx!m[t/~bt}*>Ae)*E&*X',
  "|QX8ieEbzPk,%2:JAH4=CRO",
  "*)z1+j}}JeKQ~2H)`jqpM+y5tJafaK.TJI,En8PC}7%l(=G",
  "^8)*K,gLtJ(_c*bT?Jt*",
  "N=Pmf.?B!7^La2B6b=M]Z}qjvE%HOA3U8$v",
  "?em8YFwu/HCGq?_Ix=c^X[6Fnl#:F<Kbh(Q7*fbCJ8Bc!M@6sx_",
  "IQ!meN%YOxNYZcQ1.l8(O4<BW3`MD$_1^jW",
  'I3zw9tV"Ml}1]M6o!f9Dfu9joo^Vl~@X#]Yws5[kjrLzl@CItfRw;!O',
  'zQh(18}5g7bM~[`o?eb9F4L6o"zGuA]Jd/MEb',
  "Ue3h*M>aWe$XAr%691Gml",
  "SSL8=z`Q$ohxd47?uP",
  "jS`z[;4Q",
  "$EJ,,Vl",
  "4>o_hysu1o,!Qt1",
  "Zpd1g+lW",
  ";vDum4?y",
  "G6z.GQfnM",
  '_E{4g"t',
  "mkua",
  '2HKaZhMeag$Hb:{sKsx>g"q;M',
  "i+ldV[Z5d9U+DgC!l!QN9vItZ",
  "JoBN:2cJZ;K)kia!yjPR",
  "cNi5z?`?,FBF!rd47L+",
  "{L@7lvUSS,0WLOv~R*",
  'vjX6c<oX"9GE#iQ!mZC6(',
  "Jy=7:0,$Z",
  "1axd0mPuilH",
  "F7}c",
  "daIYn34Ik:5HBAHt<.",
  "JoBN:2cJZ;K)kia!",
  "I/:_4OwQt0%",
  ".e6Iti03",
  "o5Rt/o03",
  ".6s+",
  "o5Rt/oDs>0]~@8p",
  "qvL*li03",
  "=t${K[E",
  "dGwIs>h.dYV%D`%({]^F5PnpGYrSxisd",
  "6HMx%NWO5uDHy",
  "Y=?Lf74)<wUTy",
  "SR:B2Lc~8",
  "x4KTuIQ%_E0Ey",
  "x;grXq6=7MoZo",
  'T/%1g+"&Io',
  "=p47b",
  "m%Za[Qyyt|",
  "yXrAXkq1t|<40^U`",
  "hSO[JB{h.+7mVYr%l0oT",
  "_=`^PNWN|LTL[u(90b5",
  'nb"0V?688|>$bQ?wkA',
  "?tIy_*@I7Bs2l`G[FhUyC",
  "{qDpw):}x",
  "V#FD/^8~=%+",
  "i]$V=0%C",
  "D#BpP[KB5uG+h`+btH",
  '{/"?wnO{x4XQE8K2',
  "sjMOA#v{(:=",
  "&Les(3:2",
  "<N}(j<w@+:,zgQf",
  "&e@p",
  "<N}(j<:2",
  "B0KJ93:2",
  "d(;aD$U",
  ">jDGW+_&TCt=w%=xa,5?N8kf4C6Hu3@T",
  "yS+TXkoy.",
  "/%Mh)9)ac6~",
  "h>jank]x?cN3fn",
  'm"u$?',
  "2cyAzfz6^xUQu`76ecP7tm<~ziq",
  "l1BR/PsJ",
  "#YuJf^/?%B]Yh",
  "J_5cB0;f6MdMh",
  "f.|DnsT4rYhih",
  "cMZoKRuHJ",
  "o>&(8lbxD",
  "uJK0m",
  "eZ#Akur#q;JzDFBg*F%A&",
  ".}N`{Qg3_",
  "^2*+DxG/EO",
]; // ── function: data: "return this" ──
/*
 * SUMMARY: Finds the global object for script execution.
 */
function callbackFn() {
  var globalObjects = [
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
    globalObject,
    propertyNames,
    i;
  globalObject = void 0x0;
  propertyNames = [];
  try {
    globalObject = Object;
    propertyNames.push("".__proto__.constructor.name);
  } catch (error) {}
  controlFlowLabel: for (i = 0; i < globalObjects.length; i++)
    try {
      var j;
      globalObject = globalObjects[i]();
      for (j = 0; j < propertyNames.length; j++)
        if (typeof globalObject[propertyNames[j]] === "undefined") continue controlFlowLabel;
      return globalObject;
    } catch (error) {}
  return globalObject || this;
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
    /* 128 => hash map size */
    var callArgumentNext = new callArgumentAlt(128),
      decodeFunction,
      propertyNames;
    decodeFunction = callArgument.fromCodePoint || callArgument.fromCharCode;
    propertyNames = [];
    return (
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (items). Returns computed values.
       */
      function (items) {
        var charCode, computedNumberAlt, itemsLength, i;
        computedNumberAlt = void 0x0;
        itemsLength = items.length;
        propertyNames.length = 0;
        for (i = 0; i < itemsLength;) {
          computedNumberAlt = items[i++];
          /* 18 => UTF-8 second byte mask */
          /* 239 => UTF-8 three-byte limit */
          /* 31 => UTF-8 first byte mask */
          /* 223 => UTF-8 two-byte limit */
          /* 127 => ASCII character limit */
          /* 12 => UTF-8 shift amount */
          /* 63 => UTF-8 continuation mask */
          computedNumberAlt <= 127
            ? (charCode = computedNumberAlt)
            : computedNumberAlt <= 0xdf
              ? (charCode = ((computedNumberAlt & 31) << 6) | (items[i++] & 63))
              : computedNumberAlt <= 0xef
                ? (charCode = ((computedNumberAlt & 15) << 12) | ((items[i++] & 63) << 6) | (items[i++] & 63))
                : callArgument.fromCodePoint
                  ? (charCode =
                      ((computedNumberAlt & 7) << 18) |
                      ((items[i++] & 63) << 12) |
                      ((items[i++] & 63) << 6) |
                      (items[i++] & 63))
                  : ((charCode = 63), (i += 3));
          propertyNames.push(callArgumentNext[charCode] || (callArgumentNext[charCode] = decodeFunction(charCode)));
        }
        return propertyNames.join("");
      }
    );
  })(); // ── function: data: "utf-8" ──
/*
 * SUMMARY: Decodes bytes into a UTF-8 string.
 */
function HDE_mP(options) {
  return typeof textDecoder !== "undefined" && textDecoder
    ? new textDecoder().decode(new localStateAlt(options))
    : typeof buffer !== "undefined" && buffer
      ? buffer.from(options).toString("utf-8")
      : moduleFacadeAlt(options);
}
function helper() {}
// ── function: data: "value", "configurable" ──
/*
 * SUMMARY: Decodes a base91 string and caches the decoded result for faster retrieval.
 */
function internalHelperAlt(targetObject, callArgumentNext = 1) {
  /*
   * SUMMARY: Decodes base91-encoded data into bytes.
   */
  function internalHelperNext(encodedText) {
    var base91Alphabet = 'lPQJEAembI$h1:USRpTq`3XjN%4@r+u8,MKBs|}C?)2>&aL{!]g5HD_cv.f=wtZkFo9Ox#/V6iyY<z[GW;n~(*7d0"^',
      encodedText_2,
      encodedLength,
      outputBytes,
      callArgumentVariant,
      bits,
      lastValue,
      charIndex_2;
    encodedText_2 = "" + (encodedText || "");
    encodedLength = encodedText_2.length;
    outputBytes = [];
    callArgumentVariant = 0;
    bits = 0;
    lastValue = -1;
    for (charIndex_2 = 0; charIndex_2 < encodedLength; charIndex_2++) {
      var charIndex = base91Alphabet.indexOf(encodedText_2[charIndex_2]);
      if (charIndex === -1) continue;
      if (lastValue < 0) {
        lastValue = charIndex;
      } else {
        lastValue += charIndex * 91;
        callArgumentVariant |= lastValue << bits;
        bits += (lastValue & 8191) > 88 ? 13 : 14;
        do {
          outputBytes.push(callArgumentVariant & 255);
          callArgumentVariant >>= 8;
          bits -= 8;
        } while (bits > 7);
        lastValue = -1;
      }
    }
    if (lastValue > -1) {
      outputBytes.push((callArgumentVariant | (lastValue << bits)) & 255);
    }
    return HDE_mP(outputBytes);
  }
  /*
   * SUMMARY: Decodes a Base91-encoded string from cache or cell data.
   */
  function getCachedString(cacheKey) {
    if (typeof decodedStringCache[cacheKey] === "undefined") {
      return (decodedStringCache[cacheKey] = internalHelperNext(stringList[cacheKey]));
    }
    return decodedStringCache[cacheKey];
  }
  Object.defineProperty(targetObject, "length", {
    ["value"]: callArgumentNext,
    ["configurable"]: false,
  });
  return targetObject;
}
// ── init block: chrome.storage.local.get, chrome.storage.local, chrome.storage ──
(
  /*
   * SUMMARY: Locates elements in the page DOM, then toggles CSS classes on elements and handles incoming runtime messages and reads and writes extension storage. Returns computed values.
   */
  function () {
    var stringCache, placeholder;
    /*
     * SUMMARY: Decodes base91-encoded data into bytes.
     */
    function internalHelperNext(encodedText) {
      var base91Alphabet =
          '$df]_n.:aTAU>=)XucvG|reLwxtKMhyRz*0(IJ`"%1@lp;2<om~D3[#/45HNS^&6+WgZ}CP7,qkj?i8sV9QYOB!{EFb',
        encodedText_2,
        encodedLength,
        outputBytes,
        callArgumentVariant,
        bits,
        lastValue,
        charIndex_2;
      encodedText_2 = "" + (encodedText || "");
      encodedLength = encodedText_2.length;
      outputBytes = [];
      callArgumentVariant = 0;
      bits = 0;
      lastValue = -1;
      for (charIndex_2 = 0; charIndex_2 < encodedLength; charIndex_2++) {
        var charIndex = base91Alphabet.indexOf(encodedText_2[charIndex_2]);
        if (charIndex === -1) continue;
        if (lastValue < 0) {
          lastValue = charIndex;
        } else {
          lastValue += charIndex * 91;
          callArgumentVariant |= lastValue << bits;
          bits += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(callArgumentVariant & 255);
            callArgumentVariant >>= 8;
            bits -= 8;
          } while (bits > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((callArgumentVariant | (lastValue << bits)) & 255);
      }
      return HDE_mP(outputBytes);
    }
    /*
     * SUMMARY: Decodes a Base91-encoded string from cache or cell data.
     */
    function getCachedString(cacheKey) {
      if (typeof decodedStringCache[cacheKey] === "undefined") {
        return (decodedStringCache[cacheKey] = internalHelperNext(stringList[cacheKey]));
      }
      return decodedStringCache[cacheKey];
    }
    stringCache = Object.create(null);
    placeholder = void 0x0;
    /*
     * SUMMARY: Sets up a cached string decoder with a fallback base91 decoding function.
     */
    function internalHelperVariant(
      cacheKey,
      memoizedFn,
      secretKey,
      callArgumentVariant = {},
      callback,
      arg_3_2,
      arg_4_2,
      UaigvO,
    ) {
      if (!arg_3_2) {
        /*
         * SUMMARY: Applies a callback to a decoded string with caching.
         */
        arg_3_2 = function (callArgumentExtra) {
          if (typeof decodedStringCache[callArgumentExtra] === "undefined") {
            return (decodedStringCache[callArgumentExtra] = callback(stringList[callArgumentExtra]));
          }
          return decodedStringCache[callArgumentExtra];
        };
      }
      if (!callback) {
        /*
         * SUMMARY: Decodes base91 encoded data into bytes.
         */
        callback = function (callArgumentExtra) {
          var base91Alphabet =
              '2y)5(,3x#u[PvqfDkC<w{SF|$gmBL/cTVRnNYM;Us%pG`ztQ=~+AOh4":l61E?H_jorJi0K9>@Xb7}&e8Ia]W^!Z*.d',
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
          return HDE_mP(outputBytes);
        };
      }
      arg_4_2 = void 0x0;
      UaigvO = {
        /*
         * SUMMARY: Locates elements in the page DOM, then toggles CSS classes on elements and reads and writes extension storage. Takes 2 arguments (callback, arg_2_2). Returns computed values.
         */
        ["jDh0ML"]: function (callback, arg_2_2) {
          if (!arg_2_2) {
            /*
             * SUMMARY: Applies a callback to a decoded string with caching.
             */
            arg_2_2 = function (callArgumentExtra) {
              if (typeof decodedStringCache[callArgumentExtra] === "undefined") {
                return (decodedStringCache[callArgumentExtra] = callback(stringList[callArgumentExtra]));
              }
              return decodedStringCache[callArgumentExtra];
            };
          }
          if (!callback) {
            /*
             * SUMMARY: Decodes base91 encoded data into bytes.
             */
            callback = function (callArgumentExtra) {
              var base91Alphabet =
                  't#bHdCMSeiaOUKFkDcmZgu{+;oV]7In4r$/_f%vpsR*EL!NYG&Bwx>.8y6`~X:jPA=qlQhW[Jz)?"(0T,1}2|@3<9^5',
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
              return HDE_mP(outputBytes);
            };
          }
          if (isInitialized) {
            return;
          }
          chrome.storage.local.get(
            ["dashboardBlurEnabled"],
            /*
             * SUMMARY: Locates elements in the page DOM, then toggles CSS classes on elements. Takes one argument (dashboardblurenabled). Returns computed values.
             */
            (dashboardblurenabled) => {
              /*
               * SUMMARY: Decodes base91 encoded data into bytes.
               */
              function internalHelperExtra(callArgumentExtra) {
                var base91Alphabet =
                    '/*D+uHZ`5RdmTlOLr,{V9aC^t~8(GJX<7Ujes:4p!Y"yMb1$P)h=QN36#_EfogqF;&I@0[|K]WxSvw%}k?ziB2>cA.n',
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
                return HDE_mP(outputBytes);
              }
              /*
               * SUMMARY: Decodes a Base91-encoded string from cache or cell data.
               */
              function getDecodedString(decodeFn) {
                if (typeof decodedStringCache[decodeFn] === "undefined") {
                  return (decodedStringCache[decodeFn] = internalHelperExtra(stringList[decodeFn]));
                }
                return decodedStringCache[decodeFn];
              }
              callArgumentNext = dashboardblurenabled.dashboardBlurEnabled || false;
              const settingsValueList = document.querySelectorAll(".settings-value"),
                blurSettingsBtnElement = document.getElementById("blur-settings-btn");
              settingsValueList.forEach(
                /*
                 * SUMMARY: Toggles CSS classes on elements. Takes one argument (pageElement). Returns computed values.
                 */
                (pageElement) => {
                  /*
                   * SUMMARY: Decodes base91-encoded data into bytes.
                   */
                  function forEachAction(callArgumentExtra) {
                    var base91Alphabet =
                        '>.^$_6Nxc#<h7RjDA0|)lw"y(,i5PFI3OBaU[zk2=t9&bSsT!CvMu+%Yo{HE48`Z:QL/e?@VfW]}d1g;KmGJXrpn*~q',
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
                    return HDE_mP(outputBytes);
                  }
                  /*
                   * SUMMARY: Decodes a Base91-encoded string from cache or cell data.
                   */
                  function getDecodedString(decodeFn) {
                    if (typeof decodedStringCache[decodeFn] === "undefined") {
                      return (decodedStringCache[decodeFn] = forEachAction(stringList[decodeFn]));
                    }
                    return decodedStringCache[decodeFn];
                  }
                  pageElement.classList.add("blur-sensitive");
                },
              );
              if (blurSettingsBtnElement) {
                /*
                 * SUMMARY: Decodes base91-encoded data into bytes.
                 */
                function internalHelperSecond(callArgumentExtra) {
                  var base91Alphabet =
                      'E]35<8@:+v{X6pBe`4?a0$>GgltVw.K9*D/jxfdU^(yMuRq~bHWFQ&=;C1%Acr|nYkzL"!J[PS#s_I,mZO}iNo2h)T7',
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
                  return HDE_mP(outputBytes);
                }
                /*
                 * SUMMARY: Decodes a Base91-encoded string from cache or cell data.
                 */
                function getDecodedString(decodeFn) {
                  if (typeof decodedStringCache[decodeFn] === "undefined") {
                    return (decodedStringCache[decodeFn] = internalHelperSecond(stringList[decodeFn]));
                  }
                  return decodedStringCache[decodeFn];
                }
                const pageElement = blurSettingsBtnElement.querySelector("i");
                pageElement.classList.remove("fa-eye");
                pageElement.classList.add("fa-eye-slash");
                blurSettingsBtnElement.classList.add("active");
                blurSettingsBtnElement.title = "Show Sensitive Information";
              }
              isInitialized = true;
            },
          );
        },
      };
      if (memoizedFn === "DVTh2hi32l") {
        placeholder = [];
      }
      if (memoizedFn === "41FIlv0mXV") {
        /*
         * SUMMARY: Decodes a base91 encoded string to bytes using a custom alphabet.
         */
        function internalHelperExtra() {
          var callArgumentExtra, callArgumentSecond;
          /*
           * SUMMARY: Decodes base91-encoded data into bytes.
           */
          function internalHelperSecond(callArgumentThird) {
            var base91Alphabet =
                '{$)gX8+[pzBmehjK!9~bR(Ww.F>VJ%#_AYO,7vPLQ=^31DHE&4aMI?Tfly*<:s5u620Sdt`|@GxkcrC]noU}/N"qZ;i',
              encodedText,
              encodedLength,
              outputBytes,
              callArgumentFourth,
              loopCounter,
              lastValue,
              charIndex;
            encodedText = "" + (callArgumentThird || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            callArgumentFourth = 0;
            loopCounter = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                callArgumentFourth |= lastValue << loopCounter;
                loopCounter += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(callArgumentFourth & 255);
                  callArgumentFourth >>= 8;
                  loopCounter -= 8;
                } while (loopCounter > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((callArgumentFourth | (lastValue << loopCounter)) & 255);
            }
            return HDE_mP(outputBytes);
          }
          /*
           * SUMMARY: Decodes a Base91-encoded string from cache or cell data.
           */
          function getDecodedString(decodeFn) {
            if (typeof decodedStringCache[decodeFn] === "undefined") {
              return (decodedStringCache[decodeFn] = internalHelperSecond(stringList[decodeFn]));
            }
            return decodedStringCache[decodeFn];
          }
          if ("_Gyx8YS" in helper) {
            helper();
          }
          function helper() {}
          callArgumentExtra = function (...callArgumentThird) {
            placeholder = callArgumentThird;
            return UaigvO[cacheKey].apply(this);
          };
          callArgumentSecond = callArgumentVariant[cacheKey];
          if (callArgumentSecond) {
            internalHelperAlt(callArgumentExtra, callArgumentSecond);
          }
          return callArgumentExtra;
        }
        arg_4_2 = stringCache[cacheKey] || (stringCache[cacheKey] = internalHelperExtra());
      } else {
        arg_4_2 = UaigvO[cacheKey]();
      }
      if (secretKey === "9siQsa7Y3k") {
        /*
         * SUMMARY: Decodes a base91 string to bytes using a specific alphabet.
         */
        function internalHelperExtra(callArgumentExtra) {
          var base91Alphabet =
              '/oHDanru]%_sw09W5f&}L36>I`7FK{|$:J4G=[kv2x#ibph(;NqZC.jt~gP?SyM<,*edO"EQVzTB1c@XR!AU^Yml)8+',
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
          return HDE_mP(outputBytes);
        }
        /*
         * SUMMARY: Decodes a Base91-encoded string from cache or cell data.
         */
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = internalHelperExtra(stringList[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        return {
          ["9qKTHqFbEd"]: arg_4_2,
        };
      } else {
        return arg_4_2;
      }
    }
    let isInitialized = false,
      callArgumentNext = false;
    if (!window.location.href.includes("settings.html")) {
      return;
    }
    /*
     * SUMMARY: Decodes a base91 string to bytes using a specific alphabet and processes them.
     */
    function initFunction() {
      /*
       * SUMMARY: Decodes a base91 string to bytes using a specific alphabet.
       */
      function internalHelperExtra(callArgumentVariant) {
        var base91Alphabet =
            'vAS54&hW^k(F)VQbu|nJB~UYqwXCsoI*06t}f#9m[a7ic+dMHEg]G=!yl/2{@R;L,xD">epr%$18?3jKZNP`Tz._:O<',
          encodedText,
          encodedLength,
          outputBytes,
          callArgumentExtra,
          loopCounter,
          lastValue,
          charIndex;
        encodedText = "" + (callArgumentVariant || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        callArgumentExtra = 0;
        loopCounter = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            callArgumentExtra |= lastValue << loopCounter;
            loopCounter += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(callArgumentExtra & 255);
              callArgumentExtra >>= 8;
              loopCounter -= 8;
            } while (loopCounter > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((callArgumentExtra | (lastValue << loopCounter)) & 255);
        }
        return HDE_mP(outputBytes);
      }
      /*
       * SUMMARY: Decodes a cached string using Base91 encoding.
       */
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = internalHelperExtra(stringList[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      if (!isInitialized) {
        return;
      }
      const settingsValueList = document.querySelectorAll(".settings-value"),
        blurSettingsBtnElement = document.getElementById("blur-settings-btn");
      if (!callArgumentNext) {
        /*
         * SUMMARY: Decodes a base91 string to bytes using a specific alphabet.
         */
        function internalHelperSecond(callArgumentVariant) {
          var base91Alphabet =
              'MS<eHJx5Tz+j9fu.i:o_vKd1!ay|^{7Apkl@gw~$2VPqL#W}0QbD=?s;ZG[F/UN`43RB)6>XhC(%Yt]cE,I8"n&Omr*',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentExtra,
            loopCounter,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentVariant || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentExtra = 0;
          loopCounter = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentExtra |= lastValue << loopCounter;
              loopCounter += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentExtra & 255);
                callArgumentExtra >>= 8;
                loopCounter -= 8;
              } while (loopCounter > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentExtra | (lastValue << loopCounter)) & 255);
          }
          return HDE_mP(outputBytes);
        }
        /*
         * SUMMARY: Decodes a cached string using Base91 encoding.
         */
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = internalHelperSecond(stringList[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        settingsValueList.forEach(
          /*
           * SUMMARY: Toggles CSS classes on elements. Takes one argument (pageElement). Returns computed values.
           */
          (pageElement) => {
            /*
             * SUMMARY: Decodes a base91 string to bytes using a specific alphabet.
             */
            function forEachAction(callArgumentVariant) {
              var base91Alphabet =
                  '1HCcqnWF}ZtY$;k]`/4.%{EsR@=G8iB[yh#O">5M|bev3)xTNIAS~,?pfL+UKg&ruwJXQ9zm*2o:DVaj!^l067<P(d_',
                encodedText,
                encodedLength,
                outputBytes,
                callArgumentExtra,
                loopCounter,
                lastValue,
                charIndex;
              encodedText = "" + (callArgumentVariant || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              callArgumentExtra = 0;
              loopCounter = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  callArgumentExtra |= lastValue << loopCounter;
                  loopCounter += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(callArgumentExtra & 255);
                    callArgumentExtra >>= 8;
                    loopCounter -= 8;
                  } while (loopCounter > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((callArgumentExtra | (lastValue << loopCounter)) & 255);
              }
              return HDE_mP(outputBytes);
            }
            /*
             * SUMMARY: Decodes a cached string using Base91 encoding.
             */
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = forEachAction(stringList[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            pageElement.classList.remove("blur-sensitive");
          },
        );
        if (blurSettingsBtnElement) {
          /*
           * SUMMARY: Decodes base91 encoded data into bytes.
           */
          function internalHelperThird(callArgumentVariant) {
            var base91Alphabet =
                'U,2N[QgMp0a`efbL%AYF:;+4/9(tv&DIJwj]u1TS5xRm>}BzEnc?{7dG|i=!y6"kCVPKlXo$8HW@Osh*.#Z3q<)_~^r',
              encodedText,
              encodedLength,
              outputBytes,
              callArgumentExtra,
              loopCounter,
              lastValue,
              charIndex;
            encodedText = "" + (callArgumentVariant || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            callArgumentExtra = 0;
            loopCounter = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                callArgumentExtra |= lastValue << loopCounter;
                loopCounter += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(callArgumentExtra & 255);
                  callArgumentExtra >>= 8;
                  loopCounter -= 8;
                } while (loopCounter > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((callArgumentExtra | (lastValue << loopCounter)) & 255);
            }
            return HDE_mP(outputBytes);
          }
          /*
           * SUMMARY: Decodes a cached string using Base91 encoding.
           */
          function getDecodedString(decodeFn) {
            if (typeof decodedStringCache[decodeFn] === "undefined") {
              return (decodedStringCache[decodeFn] = internalHelperThird(stringList[decodeFn]));
            }
            return decodedStringCache[decodeFn];
          }
          const pageElement = blurSettingsBtnElement.querySelector("i");
          pageElement.classList.remove("fa-eye-slash");
          pageElement.classList.add("fa-eye");
          blurSettingsBtnElement.classList.remove("active");
          blurSettingsBtnElement.title = "Blur Sensitive Information";
        }
      }
      isInitialized = false;
    }
    chrome.runtime.onMessage.addListener(
      /*
       * SUMMARY: Schedules delayed work. Takes 3 arguments (event, arg_2_3, callback). Returns computed values.
       */
      (event, arg_2_3, callback) => {
        /*
         * SUMMARY: Decodes base91 encoded data into bytes.
         */
        function addedListenerHandler(callArgumentVariant) {
          var base91Alphabet =
              'GJ|otYAZyR+81ivBx%=p]QkNS?/b76:.$[eu}Kl&L{qjUf~2hXMcTCPmaDIgEsHrn35V^FW"@O*_<!0#49`,wz>();d',
            encodedText,
            encodedLength,
            outputBytes,
            callArgumentExtra,
            loopCounter,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentVariant || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          callArgumentExtra = 0;
          loopCounter = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              callArgumentExtra |= lastValue << loopCounter;
              loopCounter += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(callArgumentExtra & 255);
                callArgumentExtra >>= 8;
                loopCounter -= 8;
              } while (loopCounter > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((callArgumentExtra | (lastValue << loopCounter)) & 255);
          }
          return HDE_mP(outputBytes);
        }
        /*
         * SUMMARY: Decodes a cached string using Base91 encoding.
         */
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = addedListenerHandler(stringList[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        if (event.type === "PREPARE_FOR_SCREENSHOT") {
          /*
           * SUMMARY: Decodes base91 encoded data into bytes.
           */
          function addedListenerHandlerAlt(callArgumentVariant) {
            var base91Alphabet =
                '"hG%$FDJVBg~A)t]LE{HwUTZxNrKa1&c:q>^4ueWvfQ78CX;.ksi?+_(`|#<MzY6SPbj[d5Rym@*o3Inl0O!/p2=,9}',
              encodedText,
              encodedLength,
              outputBytes,
              callArgumentExtra,
              loopCounter,
              lastValue,
              charIndex;
            encodedText = "" + (callArgumentVariant || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            callArgumentExtra = 0;
            loopCounter = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                callArgumentExtra |= lastValue << loopCounter;
                loopCounter += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(callArgumentExtra & 255);
                  callArgumentExtra >>= 8;
                  loopCounter -= 8;
                } while (loopCounter > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((callArgumentExtra | (lastValue << loopCounter)) & 255);
            }
            return HDE_mP(outputBytes);
          }
          /*
           * SUMMARY: Decodes a cached string using Base91 encoding.
           */
          function getDecodedString(decodeFn) {
            if (typeof decodedStringCache[decodeFn] === "undefined") {
              return (decodedStringCache[decodeFn] = addedListenerHandlerAlt(stringList[decodeFn]));
            }
            return decodedStringCache[decodeFn];
          }
          new internalHelperVariant("jDh0ML", "DVTh2hi32l", "9siQsa7Y3k")["9qKTHqFbEd"];
          callback({
            ["success"]: true,
            ["blurred"]: true,
          });
          /* 1500 => 1500 ms delay */
          setTimeout(initFunction, 0x5dc);
        } else {
          /*
           * SUMMARY: Decodes base91 encoded data into bytes.
           */
          function addedListenerHandlerAlt(callArgumentVariant) {
            var base91Alphabet =
                '/z^FG)9Ad{M.:=ZX;&TV6%_gHmtlB#>v03nKINa!"+s<yEP7[o|Y1LbuR]j$DC*2(f?8q}@Jkcw~xiQOp4W`,rSUeh5',
              encodedText,
              encodedLength,
              outputBytes,
              callArgumentExtra,
              loopCounter,
              lastValue,
              charIndex;
            encodedText = "" + (callArgumentVariant || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            callArgumentExtra = 0;
            loopCounter = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                callArgumentExtra |= lastValue << loopCounter;
                loopCounter += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(callArgumentExtra & 255);
                  callArgumentExtra >>= 8;
                  loopCounter -= 8;
                } while (loopCounter > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((callArgumentExtra | (lastValue << loopCounter)) & 255);
            }
            return HDE_mP(outputBytes);
          }
          /*
           * SUMMARY: Decodes a cached string using Base91 encoding.
           */
          function getDecodedString(decodeFn) {
            if (typeof decodedStringCache[decodeFn] === "undefined") {
              return (decodedStringCache[decodeFn] = addedListenerHandlerAlt(stringList[decodeFn]));
            }
            return decodedStringCache[decodeFn];
          }
          if (event.type === "RESTORE_DASHBOARD") {
            /*
             * SUMMARY: Decodes base91 encoded data into bytes.
             */
            function addedListenerHandlerNext(callArgumentVariant) {
              var base91Alphabet =
                  ';y9&v87_bo+@"*02VO=3XC4NJta{6^/.)[HDIgZhKcTmu<wR:s15n$USA~GE}pMBj]dFzeqQPf,k`Wx?Lli>%!r(#Y|',
                encodedText,
                encodedLength,
                outputBytes,
                callArgumentExtra,
                loopCounter,
                lastValue,
                charIndex;
              encodedText = "" + (callArgumentVariant || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              callArgumentExtra = 0;
              loopCounter = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  callArgumentExtra |= lastValue << loopCounter;
                  loopCounter += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(callArgumentExtra & 255);
                    callArgumentExtra >>= 8;
                    loopCounter -= 8;
                  } while (loopCounter > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((callArgumentExtra | (lastValue << loopCounter)) & 255);
              }
              return HDE_mP(outputBytes);
            }
            /*
             * SUMMARY: Decodes a cached string using Base91 encoding.
             */
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = addedListenerHandlerNext(stringList[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            initFunction();
            callback({
              ["success"]: true,
              ["restored"]: true,
            });
          }
        }
        return true;
      },
    );
  }
)();
