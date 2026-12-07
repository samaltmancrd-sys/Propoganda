// Restored from scripts/settings/screenshotKeybind.js (PPG V2 extension bundle)
/**
 * OVERVIEW  : This module handles screenshot keybind functionality by decoding obfuscated base91-encoded strings and functions, which likely define key combinations and actions within a browser extension. It processes encoded inputs to retrieve cached or dynamically decoded values, enabling the extension to map keyboard shortcuts to screenshot operations. The module integrates with the browser's runtime messaging system to execute these decoded functions, providing a mechanism for customizable screenshot capture via user-defined keybinds.
 * DATA      : The module primarily handles base91-encoded strings and functions, which represent keybind configurations and screenshot-related logic.
 */
"use strict";

/*
 *
 * MODULE    : Screenshot keybind handler
 * SOURCE    : recovered from obfuscated bundle (7-pass pipeline + humanize pass)
 * BEHAVIOR  : chrome.runtime.sendMessage, chrome.runtime, chrome.storage.local.get, chrome.storage.local, chrome.storage, chrome.storage.onChanged.addListener, chrome.storage.onChanged
 * EVENTS    : keydown
 * KEY DATA  : CAPTURE_SCREENSHOT, ESCAPE, ARROWUP, ARROWDOWN, ARROWLEFT, ARROWRIGHT, SPACE, SHOW_OVERLAY, Screenshot Captured ✓, SHOW_NOTIFICATION, screenshotKeybind
 *
 */
var moduleFacade,
  ROBKiIp,
  stringCache,
  chars,
  textDecoder,
  _textDecoder,
  byteArray,
  buffer,
  callArgument,
  ugxYkrz,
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
     * SUMMARY: Retrieves the numeric value of a character from a custom alphabet map.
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
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
       */
      compressToBase64: function (callArgumentAlt) {
        var compressedText;
        if (null == callArgumentAlt) return "";
        /* 6 => Compression level for base64 */
        compressedText = lzApi._compress(callArgumentAlt, 6, function (charCode) {
          return encodedPayload.charAt(charCode);
        });
        /* 4 => Padding length for base64 */
        switch (compressedText.length % 4) {
          default:
          case 0:
            return compressedText;
          case 1:
            return compressedText + "===";
          case 2:
            return compressedText + "==";
          case 3:
            return compressedText + "=";
        }
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
       */
      decompressFromBase64: function (callArgumentAlt) {
        /* 32 => Decompression window size */
        return null == callArgumentAlt
          ? ""
          : "" == callArgumentAlt
            ? null
            : lzApi._decompress(callArgumentAlt.length, 32, function (index) {
                return getBaseValue(encodedPayload, callArgumentAlt.charAt(index));
              });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
       */
      compressToUTF16: function (callArgumentAlt) {
        /* 15 => Compression level for text */
        return null == callArgumentAlt
          ? ""
          : lzApi._compress(callArgumentAlt, 15, function (charCode) {
              return fromCharCode(charCode + 32);
            }) + " ";
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
       */
      decompressFromUTF16: function (callArgumentAlt) {
        /* 16384 => Decompression buffer size */
        return null == callArgumentAlt
          ? ""
          : "" == callArgumentAlt
            ? null
            : lzApi._decompress(callArgumentAlt.length, 0x4000, function (index) {
                return callArgumentAlt.charCodeAt(index) - 32;
              });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns a result.
       */
      compressToUint8Array: function (callArgumentAlt) {
        for (
          var compressValue = lzApi.compress(callArgumentAlt),
            _ugxYkrz = new Uint8Array(2 * compressValue.length),
            loopIndex = 0,
            sourceLength = compressValue.length;
          loopIndex < sourceLength;
          loopIndex++
        ) {
          var charCode = compressValue.charCodeAt(loopIndex);
          /* 256 => Modulo for byte extraction */
          /* 8 => Byte shift for UTF-16 encoding */
          _ugxYkrz[2 * loopIndex] = charCode >>> 8;
          /* 256 => byte value range (2^8) */
          _ugxYkrz[2 * loopIndex + 1] = charCode % 256;
        }
        return _ugxYkrz;
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
       */
      decompressFromUint8Array: function (callArgumentAlt) {
        var byteArray;
        if (null == callArgumentAlt) return lzApi.decompress(callArgumentAlt);
        for (
          var decodedArray = new Array(callArgumentAlt.length / 2), i = 0, loopCounter = decodedArray.length;
          i < loopCounter;
          i++
        )
          decodedArray[i] = 256 * callArgumentAlt[2 * i] + callArgumentAlt[2 * i + 1];
        byteArray = [];
        return (
          decodedArray.forEach(function (index) {
            byteArray.push(fromCharCode(index));
          }),
          lzApi.decompress(byteArray.join(""))
        );
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
       */
      compressToEncodedURIComponent: function (callArgumentAlt) {
        return null == callArgumentAlt
          ? ""
          : lzApi._compress(callArgumentAlt, 6, function (charCode) {
              return uriSafeAlphabet.charAt(charCode);
            });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
       */
      decompressFromEncodedURIComponent: function (callArgumentAlt) {
        return null == callArgumentAlt
          ? ""
          : "" == callArgumentAlt
            ? null
            : ((callArgumentAlt = callArgumentAlt.replace(/ /g, "+")),
              lzApi._decompress(callArgumentAlt.length, 32, function (index) {
                return getBaseValue(uriSafeAlphabet, callArgumentAlt.charAt(index));
              }));
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
       */
      compress: function (callArgumentAlt) {
        /* 16 => Compression level for string */
        return lzApi._compress(callArgumentAlt, 16, function (charCode) {
          return fromCharCode(charCode);
        });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes 3 arguments (uncompressed, bitsPerChar, getCharFromInt). Returns a result.
       */
      _compress: function (uncompressed, bitsPerChar, getCharFromInt) {
        if (null == uncompressed) return "";
        var dictionary,
          currentBits,
          charIndex,
          _dictionary = {},
          __dictionary = {},
          candidateWord = "",
          buffer = "",
          XAmxQo = "",
          _bitsPerCode = 2,
          maxCode = 3,
          bitsNeeded = 2,
          outputData = [],
          bitBuffer = 0,
          kXuoTp = 0;
        for (charIndex = 0; charIndex < uncompressed.length; charIndex += 1)
          if (
            ((candidateWord = uncompressed.charAt(charIndex)),
            Object.prototype.hasOwnProperty.call(_dictionary, candidateWord) ||
              ((_dictionary[candidateWord] = maxCode++), (__dictionary[candidateWord] = !0)),
            (buffer = XAmxQo + candidateWord),
            Object.prototype.hasOwnProperty.call(_dictionary, buffer))
          )
            XAmxQo = buffer;
          else {
            if (Object.prototype.hasOwnProperty.call(__dictionary, XAmxQo)) {
              if (XAmxQo.charCodeAt(0) < 256) {
                for (dictionary = 0; dictionary < bitsNeeded; dictionary++) {
                  bitBuffer <<= 1;
                  kXuoTp == bitsPerChar - 1
                    ? ((kXuoTp = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : kXuoTp++;
                }
                for (currentBits = XAmxQo.charCodeAt(0), dictionary = 0; dictionary < 8; dictionary++) {
                  bitBuffer = (bitBuffer << 1) | (1 & currentBits);
                  kXuoTp == bitsPerChar - 1
                    ? ((kXuoTp = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : kXuoTp++;
                  currentBits >>= 1;
                }
              } else {
                for (currentBits = 1, dictionary = 0; dictionary < bitsNeeded; dictionary++) {
                  bitBuffer = (bitBuffer << 1) | currentBits;
                  kXuoTp == bitsPerChar - 1
                    ? ((kXuoTp = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : kXuoTp++;
                  currentBits = 0;
                }
                for (currentBits = XAmxQo.charCodeAt(0), dictionary = 0; dictionary < 16; dictionary++) {
                  bitBuffer = (bitBuffer << 1) | (1 & currentBits);
                  kXuoTp == bitsPerChar - 1
                    ? ((kXuoTp = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                    : kXuoTp++;
                  currentBits >>= 1;
                }
              }
              0 == --_bitsPerCode && ((_bitsPerCode = Math.pow(2, bitsNeeded)), bitsNeeded++);
              delete __dictionary[XAmxQo];
            } else
              for (currentBits = _dictionary[XAmxQo], dictionary = 0; dictionary < bitsNeeded; dictionary++) {
                bitBuffer = (bitBuffer << 1) | (1 & currentBits);
                kXuoTp == bitsPerChar - 1
                  ? ((kXuoTp = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : kXuoTp++;
                currentBits >>= 1;
              }
            0 == --_bitsPerCode && ((_bitsPerCode = Math.pow(2, bitsNeeded)), bitsNeeded++);
            _dictionary[buffer] = maxCode++;
            XAmxQo = String(candidateWord);
          }
        if ("" !== XAmxQo) {
          if (Object.prototype.hasOwnProperty.call(__dictionary, XAmxQo)) {
            if (XAmxQo.charCodeAt(0) < 256) {
              for (dictionary = 0; dictionary < bitsNeeded; dictionary++) {
                bitBuffer <<= 1;
                kXuoTp == bitsPerChar - 1
                  ? ((kXuoTp = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : kXuoTp++;
              }
              for (currentBits = XAmxQo.charCodeAt(0), dictionary = 0; dictionary < 8; dictionary++) {
                bitBuffer = (bitBuffer << 1) | (1 & currentBits);
                kXuoTp == bitsPerChar - 1
                  ? ((kXuoTp = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : kXuoTp++;
                currentBits >>= 1;
              }
            } else {
              for (currentBits = 1, dictionary = 0; dictionary < bitsNeeded; dictionary++) {
                bitBuffer = (bitBuffer << 1) | currentBits;
                kXuoTp == bitsPerChar - 1
                  ? ((kXuoTp = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : kXuoTp++;
                currentBits = 0;
              }
              for (currentBits = XAmxQo.charCodeAt(0), dictionary = 0; dictionary < 16; dictionary++) {
                bitBuffer = (bitBuffer << 1) | (1 & currentBits);
                kXuoTp == bitsPerChar - 1
                  ? ((kXuoTp = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                  : kXuoTp++;
                currentBits >>= 1;
              }
            }
            0 == --_bitsPerCode && ((_bitsPerCode = Math.pow(2, bitsNeeded)), bitsNeeded++);
            delete __dictionary[XAmxQo];
          } else
            for (currentBits = _dictionary[XAmxQo], dictionary = 0; dictionary < bitsNeeded; dictionary++) {
              bitBuffer = (bitBuffer << 1) | (1 & currentBits);
              kXuoTp == bitsPerChar - 1
                ? ((kXuoTp = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
                : kXuoTp++;
              currentBits >>= 1;
            }
          0 == --_bitsPerCode && ((_bitsPerCode = Math.pow(2, bitsNeeded)), bitsNeeded++);
        }
        for (currentBits = 2, dictionary = 0; dictionary < bitsNeeded; dictionary++) {
          bitBuffer = (bitBuffer << 1) | (1 & currentBits);
          kXuoTp == bitsPerChar - 1
            ? ((kXuoTp = 0), outputData.push(getCharFromInt(bitBuffer)), (bitBuffer = 0))
            : kXuoTp++;
          currentBits >>= 1;
        }
        for (;;) {
          if (((bitBuffer <<= 1), kXuoTp == bitsPerChar - 1)) {
            outputData.push(getCharFromInt(bitBuffer));
            break;
          }
          kXuoTp++;
        }
        return outputData.join("");
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
       */
      decompress: function (callArgumentAlt) {
        /* 32768 => Decompression buffer size */
        return null == callArgumentAlt
          ? ""
          : "" == callArgumentAlt
            ? null
            : lzApi._decompress(callArgumentAlt.length, 0x8000, function (index) {
                return callArgumentAlt.charCodeAt(index);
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
          contextDictSize = 4,
          JAIYlc = 3,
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
          for (bits = 0, maxpower = Math.pow(2, JAIYlc), power = 1; power != maxpower;) {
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
          if ((0 == contextEnlargeIn && ((contextEnlargeIn = Math.pow(2, JAIYlc)), JAIYlc++), contextDictionary[c]))
            contextEntry = contextDictionary[c];
          else {
            if (c !== contextDictSize) return null;
            contextEntry = w + w.charAt(0);
          }
          contextResult.push(contextEntry);
          contextDictionary[contextDictSize++] = w + contextEntry.charAt(0);
          w = contextEntry;
          0 == --contextEnlargeIn && ((contextEnlargeIn = Math.pow(2, JAIYlc)), JAIYlc++);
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
ROBKiIp = void 0x0;
(
  /*
   * SUMMARY: Runs a block of module logic. Returns a result.
   */
  function () {
    var compressedData =
        '\u15E1\u6C29\u416C\u0680\u4B30\u5823\u7320\u4627\u082D\u209A\u01D8\xD0\u0FC0\u0860\u02A0\u4121\u2A64\u0640\u070B\u2063\xDA\u0114\u0290\xB0\u02E6\u6096\x9EB\xD6jdl\u3020\u52A8\\\u01B4\u019C\u0154\u1023\u1C22\u7944\xD8\u01B2\u15B0\u0470\u402D\u71A0\u0D68\u5461\u4043 \u4B82\u0720\u0D7D\u7B21\u4221\u66B2\u01C5\u08C2y\u30A0\u1DE0\u0269\u74D0\u6020\u2820\u5ECE\u7C6B\u183E.\u402A\u6027\u5A48\u0129\u3A8C\u3F98\u4E20\u0AF3\u65A8\u4474\u6489\u6DDC\u011CN-\u4331\u2940\u0530\u51B0\xBC\u71A2\u2F05\u1E20\u12B1\u22A3\u1730\u39D0\u2965\u1620\u0620\u27D7\u55E7\u10EE\u0DCD\u07EA\u10C0\xE6>\u1DA5\u0C29\u49B2\u0100\u01AB\u15C9\u7251\u448F\u28A0\u03BB\u643F\u65F3\u7821\u5903\u692C\x8B\u012C\u1EC0\u0F40\u025A\u6A44\u342B\u7021\u78FA\u4120\u05C3\u1255\u3A42\u16AB\u2B34\u6D20\u4647\u41B1\u2120\u1B77\u2022\u2428\u46D0\u0327\u25F2\u4B20\u0741\u0218:\u26E0\x90\xC9\u6153\u0222\u6081\u7A38\u4CA7\u327D\u4294\u4E8B\u29E4\u58F3\u4601\u2278\u205F\u1EB6\u2820\u0661\u0CEB\u04B5\u3158\u7171\u5023\u1A14\u5C7D\u46E6\u4268\u0AD8\u2102\u04A2\u3B3B\u2E29\u4880\u326E\u236B\u7870\u2830\u3012\u30B8\u082C\u0FC3\u44DE\u36D5\u03A1\u2124\u38CF\u0A35\u24D6\u62AC\u04E3\u3188\u1C5Fg\u0270\u225D\u2F75\u2420\u7552\u01A5\u0284\u5D7E\u01EC\u3229\u3A94\u5860\u02B1\u70FE\u16BE\u5300\u6979\u6678\u21AB\u74D4\u0CED\u01A0\u3878\u4C80\u44B2\u2C48\u168E\u1162\u5F15\u22B6\u47B2\u25F0\u572C\u4632\u6986\u3A74\u2020\u6483\u0648\u2B65\u3868\u032A\u0F6F\u02D0\u2C2F\u2623\u5D45\u442C\u2122\u3038\u2C7B\u25D0\u6CF8\u2DC4\u5AC5\u521E\u0E35\u1D60\u38D3\u5D43\u282C\u0998\u6210\u75AA\u0450\u57C2\u4F46\u08DE\u147C\u25E1\u495C\u603D\u4067\u04A8\u1444\u28CE\u0FE6\u151F\u1AA3\u6102\u0BC2\u70CA\u0B35\u3CC2!\u2870\u74B1\u21D4\u3B2C\u0362\u5C77\u79B2\u7D32\u2180\u7D3C\u0B62\u512C\u4986\u5F73\u620E\u6526\u22A8\u223D\u10B0\u1226\u1ABC\u1C2A\u4870\u5A33\u1060\u1DA1\u626A\u3C27\u3088\u70B2\u23AC\u213E\u3B4A\u74B2\u28A0\u7070\u07A8\u4449\u42F4\u4526\u1988\u1935\u299C\u6324\u1408\u7ABC\u22A4\u6125\u5334\u2C4B\u7228\u2E39\u29FC\u74AE\u12A4\u2637\u4080\u3E23\u0302\u4CBC\u1320\u0631\u01D4\u7AB7\u22C8\u0C3D\u1348\u46AE\u1248\u687E\u4B34\u4134\u23A2\u6539\u2410\u0626\u23A2\u7FA3\xE8\u4124\u42C4\u2837\u23A6\u7FAE\u620C\u712E\u60D0\u572F\xA8\u3239\u2990\u3FBB\u626A\u70AF\u6310\u36A3\xE6\u7A66\u1268\u4438\u62A4\u6F3A\u4278\u552B\u73E8\u793F\u21C0\u0621\u617E\u26BF\u30E4\u575F\u4302\u2DAE\u72D8\u7E2B\u22B6\u7D2C\u632E\u407A\u40D0\u2E28\u4338\u18E4\u0160\u0239\u2AF2\u6F25\u0308\u20AD\u4398\u442B\u31E4\u2E56\u4109\u3438\u6284\u0226\u1B28\u5A37\u4302\u4526\u13F4\u6A3F\u40D0\u61F5\u12BC\u413F\u426A\u3BB2\u6070\u39B6\u48E6\u2CFB\u2B4A\u2CFF\u413A\u083C\u0BA2\u2BB7\u2060\u4CB3\u6088\u142C\u03F2\u6528\u11F4\u1026\u1960\u6867p\u61F6\u49FC\u083C\u1070\u43FA\u4248\u1926\u2024\u4F23\u4060\u2C65\x88\u1824\u4058\u1830\u09CE\u1435\u6182\u122B\u32D8\u46AB\u516C\u083A\u40C0\u4B3A\u4090\u513F\u42F4\u53A1\u41FC\u6861\u4D60\u1D4B\u32F2\u7071\u5180\u17BE\u5080\u445F\u2186\u7D3A\u4180\u20A5\u018C\u7ABE\u4986\u4450\u06F0\u03E1\u409A\u3226\u21C0\u3039\u68B0\u4444\u4A54\u2CE7\u12A8\u3F35\u2090\u6878\u519C\u18F6\u4AA8\u2DB4\u7241\u1931\u22F2\u20A6\u1B38\u7F70\u0458\u74AB\u02DC\u72F4\u71D0\u62FA\u0B48\u3BAB\u311E\u4132\u0A00\u50AB\u42DC\u70AA\u4A84\u5537\u210C\u792E\u62F0\u36BE\u4AC4\u1432\u2A54\u2837\u4218\u0635\u2240\u375F\u42A4\u5E23\u2132\u74BF\u2284\u2C75\u105D\u2EB6\u43A4\u2295\u23C4\u3BB7\u0AC4\u0730\u2352\u552A\u45E4\u4CBF\u4124\u62A6\u1904\u4F2D\u5194\u5C6F\u6284\u2DBA\u71D0\u452B\u19B8\u7138\u21D4\u4925\u4362\u106A\u0268\u5725\u022C\u7A71\u2124\u2235\u10E4\u022CX\u263F\u1EA8\u0C3E\u519C\u4530\u3186\u61E0\u70E6\u492B\u7278\u5B1E\u2024\u19AA\u5080\u1C38\u2051\u7DC2\u6080\u0A41\u2F22\u0121\u05A2\u10B6\u31D0\u3022\u6C59\u452A\u38A7\u70F7\u2120\u6D25\u0130\u0B33\u0A28\u0186\u38A3\u3474\u4410\u4F29\u2896\u01A0\u6035\u6214\u1121\u6C36\u6398\u2BE4\u0C8D\u0488\u182A\u7079\u4791\u7C35\u7D5C\u16C1\u1834\u02A4\u1B23\u307A\u2620\u3227\u5302\u26A0\u3B22P\u1342\u1A30\u2172\u1822\u0454\xF0\u1227\u7088\u0369\u38AA\u3886\u1F62\u0B5E\u4058\u3162\u3027\u0360\u2FAA\u3A53\u0481\u423E\u51E1\u19E0\u3850\u4104\u24C2\u309E\u06C0\u3F2F\u78A4\u2A30\u6D2B\u41C1\u1F62\u255A\u7182\u2E47\u2491\u0410\u332A\u703Am\u7223\u41B0\u0B6B\u3C57\u636D\u0E62\u7C8A\x80\u5D2B\u1093\u0661\u0A27\u4E03\u5EC2\u3C58\u6160\u1E25\u1C97\u57F0\u18EF\u2852\u0131\u752D\u2890\u15E2\u3239\u427A\u3AF6\u4250\u05C0\u3B25\u60CB\u6B00\u6824\u4162\u01E2\u10DF\u6218\u3046\u1475\u03E0\u262C\u2878\u4368\u602B\u3078\u0521\u0226\u4237\u25A0\u7038\u0712\u57A6\u4630\u05B8\u0E34\u10DE\u0CA0\u3458\u12F4\u1767\u0227\u0590\u4441\u40C1\u0B10\u4135\u1068\u1767\u222C\u0248\u28A6\u1859\u47B0\u4CAF\u28DA\u15E1\u352E\u7152\u04A2\u1A5B\u11B7\u1CC3\u4765\u07D1\u0C2C\x8C\u0391\u422E\u711C\u0E43\u043F\u4218\u3EA6~\u0529\u7928\u68F4\u0C81\u7525\u1028\u1761\u3A3B\u03C4\u3024\u2126\u0462\u1424\u24A2\u08C0\u1426\u11A4\u1F21\u6BBC\u21EC\u2EA1\u4477\u46A4\u6A24\u043C\u0331\u50A8\u0598\u18BB\u5DAC\u2302\u1765\u385C\u5590\u72A9\u2AF1\u4A90\u5B2A\u6DDE\u0421\u3150\u7180\u2237\u1591\u02EC\u3224\u08B2\u0E28\u64A1\u6198\u1A30\u1C49\u6202\u7CA4\u487A\u21A8\u2A61\u5086\u0C2B\u4628\u4189\u0934\u6948\u4328\u32C2\u627A\u45F0\u5AAA\u7086\u072D\u34B5\u61A4\u1FA1\u703D\u4392\u4626\u1907\u27C4\u633C\u30B6\u05D1\u74AB\u5050\u011A\u4250\u73C4\u2BE4\u4842\u0648\u2DA1\u4102\u05D0\u285F\u70E8\u1A76\u548A\u408C\u0E27\u5253\u01B0\u5725\u58B4\u41C0\u1426\u220A\u0DC0\u3841\u572E\u0D4D\u3C9A\u2320\u3422\u4E74\u58C1\u023F\u70C8\u42A1\u363EP\u1B21\u3058\u4650\u54A5\u68A8\u0A00\u5B38\u6134\u0B20\u6341\u3240\u1062\u605E\u6424\u2E25\u5851\u45D0\u3023\u797E\u1862\u323E\u0186\u1681\u4C8A\u0590\u0623\u58DA\u0850\u713A\u1565\u3D8B\u145A\u2194\u22A2\u6836\xA0\u342F\u5E3E\u59B1\u12AA\u01C8\u1CA4\u249E\u4030\u0892\u522E\u0100\u503B\u6D09\u0828\u31A8\u4110\u0AB9\u4C4E\u60B1\u0CE2\u309D\u0390\u6326\u6086\u0A09\u213D\u13AA\u1463\u423B\u0395\u16A0\u5075\u03D0\u41A2\u3AD8\u42E0\u413C\u1038\u08A3\u7E4F\u0408\u0326\u3A89\u4DC0\u652B\u2100\u42F3\u3533\u1078x\u5039\u3738\u1626\u559E\u0598\u302F\u10E6\u0330\u583E\u20A8\u0D22\u785D\u2266\u3866\u1571\u14B0\u7E04\u2038\xD4\u44CF\u6040\u011A\u3239\u0272\u0CA0\u705C\u0388\u1A65\u58B9\u0551\u73C6\u184C\u5161\u1837\u20E6\u3A63\u1859\u463C\u4CA9\u3F09\u0520\u2C3C\u0926\u16B2\u1028\u02A4\u1A21\u4466\u4570\u4525\u787C\u09B1\u3C27\xAC\u2641\u3426\u4150\u0A04\u027C\u2090\u467F\u7824\u0E4B\u0D2D\u4250\u2002\u0B40\u11DA\u5CD7\u4756\u4462\u2EAC\u1C8C\xE1\u5448\u4056\u1063\u2339\u41B0\u1B24\u0854\x90\u0A2C\u3034\u05C2\u2454\u2082\u1961\u314A\u4748\u24A6*\u0575\u20AB\u2048\u0A30\u2C2C\u4174\u0B53\u4242\u38E0\u3FE5\u3864\u0160\u2848\u503A\xE1\u12B3\u6056\u3602\u6B54\u13A2\u3A63\u08E4\u0180\u39AB\u60B2\u43D9\u7224\u4060\u0905\u50730\u1686\u7827\u0488\u18E2\u2099\u4999\u1231\u70D4\u16C2\u6844\u5370\u3840\u105C\u04B4\u452D\u70A1\u6D60\u6632\u2102\u1C53\u283C\u22C8\u24AF\u5277\u54B0\u3B29\u10A0\u4121\u353E\u497E\u0643\u0A56\u2762\u1B61\u1065\u0460\u5E23\u08A7\u4460\u1039\u6068\u0985\u5A58\u4214\u4D43\u102F\u2DC8\u5FDA\u1034\u02E5\u0D36\u3CD0\u1441\u3A35\u10E0\u0C84\u4A7E\u0570\u142B\u732E\u0220\u782C\x90\u1F81\u5027\u01B2\u2043\u4C9E\u0818\u7067\u30EA\u09AC\u54AB\u317E\u11C1\u382C\u2090\u3FE2\u6C92\u41D5\u4126\u6097\u01A1\u2935\u10F0\u0DA1\u6C29\u0150\u2BE2\u6039\u1B40\u194A\u10C9\u0620\u31A0\u4478\u1030\u6963\u4ABC\u053F\u013C\u01E0\u6563\u08C2\u0A40\u0BCB\u21A7\u1060\u1C2C\u2284\u5727\u0B01\u295C\u61E5\u78F7\u031A\u3C2A\xB8\u0D9A\u2602\u02D8\u3101\u2D94\u4360\u3BAF\u5101\u0D28\u2C39\u2838\u1279\u0258\u13F2\u0B22\u6288\u2954\u452F\u50D4\u4611\u2F30\u21C8\u17A2\u5E46\u71D4\u2D60\u384F\u41A0\u5AA8\u10CA\u0C80\u5F81\u6106\u0B52\u5E47\u4395\u1761\u4061\u4380\u552F\u60E6\u0776\u5D2B\u70EC\u1CE6\u236C\xEC\u2D45\u3C2E\u0620\u4F2A\u10FA\u5D4F\u4539\u218A\u05AB\u522E\u0278\u25A0\u419D\u0320\u2B0F\u50A2\u0620\u303C\u5144\u0523\u0758\u4F48\u0921\u487A\u45C4\u5D23}\u0981\u60E7\u48F0\u1270\u3C23\u0310\u2236e\u03D0\u2FAB\u24C7\u0F0F\u31EC\u0130\u56C0\u6333\u02F2\u1C09\u4C4D\u4380\u082B\u20E2\u0320\u7834\u211B\u2FE1\u35C2\u432E\u09F9\u62FC\u2748\u6525\u4C38\u055E\u682C\u6178\u2F01\u2040\u2DA0\u1DA4\u028F\xC0\u5245\u78B9\u3320\u0E21\u605B\u41E4\u0780\u6427\u707A\u01B8\u0651\u4A27\u7040\u3880\u0380\u0C28\u104D\u024F\u0651\u1E23-\u0334\u0B59\u7226\u2069\u20E8\u0320\u3C8E\u0823\u241C\u1EC1\u3949\u4873\u4401\u0271\u428A\u785B\u0160\u0320\u59A1\u2094\u52FD\u5561\u192A\u1053\u033F\xA1\u50A3\u4530\u01B0\u0DC0\u6028\u1028\u022C\u5960\u2822\u6074\u7172\u18C1\u74A6\u2060\u20F2\u1821\u752B\u202C\u5880\u0741\u1385\u7826\u01B0\u014C\u3128\u4288\u2284\u1971\u352C\u543C\u02A4\u04A1\u24E6\u2052\xD0\u1F25\u212D\u2085\u01B0\u0321\u342C\u308A\u0179\u55E1\u50AA\u4838\xC0\u01E1\u1220\u2538\u4088\u0E81\u692B\u503A\u2268\u1EB0\u0E20\u602A\u01D0\u0E40\u6382\u1352\u4980\u030D\u0868\u5085\u20E8\u40A0\u7E0E\u50D0\u4A78\u0B21\u4769\u3090\u4308\u1908\u6820\u205F\u0124\u03A1\u5E2D\u0468\u7109\u5261\u4A26\u6884\u4AF0\u0B31\u50A6\u3038\u40B0\u1A31\u4ACA\u7089\u2C10\u0C20\u7437\u1858\u43F2\u1F84\u6427\u4028\u0184\u1161\u12AF\u289E\u01E9\u13E1\u50A4\u7274\u41B0\u1A31\u0869\u10E4\x88\u1D51\u352E\u489E\xB0\u1444\u5D29\u4870\u4348\u0B21\u2722\u4026\u0194\u0741\u0526\u686C\u4302\u1A28\u1826\u6881\x90\u109C\u312C\u1C2B\u04D0\u0DCC\u508E\u045F\u014C\u41E0\u65C8\u685B\u0104\u1441\u7527\u3026\u01C0\u1761\u4023\u724D\u0370\u1EC1\u1225\u689A\u44B0\u1919\u50A8\u0496\u1A62\u11C0\u1B2E\u4899\u39D0\u0A23\u0A2E\u0426\u0362\u1C41\u4A23\u2454\u6A7B\u0F20\u748B\u6073\u4058\u0CA0\u2025\u248B\u2BA2\u0784\u1E28\u6850\u406E\u5501\u7C23\u4099\u0104\u1403\u0346\u303D\u40E3\u53E1\u60A5\u7851\u0408\u1560\u0C2A\u662B\u22A8\u0C00\u58A8\u682D\u02D8\u13E1\u43AC\u2854\u02A4\u0B60\u1C27\u1864\u1058\u1161\u176F\u7858\u1218\u0EB9\u2123\u4036\u03D3\u5F60\u782B\u6039P\u1A78\u2E68\u025E\u7912\u504C\u54AB\u4456\u42F2\u13E0\u4123\u088F\u2AF0\u09CD\u7A2A\u7886\u2276\u11E1\u6928\u4095\u0A22\u1454\u502B\u449Dp\u0621\u272D\u048C\u2ACB\u1030\u7400\u619A\u6A00\u0E98\u7629\u4899\u25EC\u0BA9\u50A7\u4077\u41B2\u0CAC\u712E\u28B2\u03F4\u1860\u5238\u5065\u0218\u1BE4\u1938\u746B\u6320\u1190\u7128\u0485\u5388\u2DA0\u6826\u407A\u710C\u1971\u1D43\u4501\u0357\u0841\u1926\u6095\u40E6\u1061\u7226\u404C\u62F0\u0B21\xA7\u7081\u62F0\u0321\u5428\u404D\u03A9\u1460\u602A\u6490\u2328\u1A31\u0327\u4059\u42A8\u1731\xAE\u4848\u7184\u3341\u032A\u7061\u4B24\u16A1\u7C2A\u7685\u21EC\u2B51\u4AAF\u2832\u0320\u1A4D\u7020\u5A4A\u2124\u01E1\u4A25~\u3308\u19E1\u4628\u043C\u3980\u0B53\u192D\u4E66\u2C1B\u1EB0\u4127\u4058\u4070\u0320\u0E2D\u50A4\u2334\u1500\u678E\u4846\u0241\u1BE0\u782D\u1564\u10BF\u1730\u3321\u203D\u4182\u1908\u0AB8\u1887\u02A4\u0F21\u0A25\u1F2DX\u51E0\u2143\u0C9E\u019C\u1584\u5B21\u6039\u439B\u0EE1\u38AF\u603E\u70E0\u05A1\u022F\u2487\u2A48\u1AA1\u2F27\u703D\u6C08\u14C9\u4AA2\u528A\u0298\u0BC0\u2ACA\u6C8F\u040E\u3120\u5F2F\u7670\u4334\u1600\u46A9\u487A\u2172\xCD\u0226\u2072\u2186\u073C\u64A5\u2C69\u0232\u1601\u2724\u203E\u6693\u06B1\u31B0\u7056\u428F\u0EE0\u7E2D\u3B7D\u01F3\u12E1\u0323\u4881\u0150\u0AB0\u3FA8\u1101\u09E4\u1C60\u7BCA\u503C\u01F0\u1154\u782C\u5477\u4358\u0A21\u3908\u5827\u0278\u0380\u5F2C\u6656\u4334\u0720\u146A\u4882\u402B\u1731\u12A6\u247C\u22F0\u0472\u4127\u388C\u5B10\u1F53\u07B5\u5092\u40E6\u1C30\u5D23\u109C\u6070\u17A0\u4C28\u1038\u435C\u1261\u50AE\u409A\u2222\u0361\u2121N\u4060\u1560\u3124\u208A\u21A0\u1261\u2128\u406F\u0A52\u4650\u407B\u5069\u2320\u0DC0\u31AE\u0894\u4261\u1F99\u0AB1\u1887\xA0\u1161\u3C2F\u4A26\u01EC\u0621\u4A2D\u047E\u715E\u5970\u322D\u4882\u31E9\u1C40\u322E\u50B8\u610A\u20A1\u138B\u2468\u03CD\u0CB1\u2721\u205B\u0364\u0CD0\u3321\u608A\u7C08\u1E60\u3D26\u2038\u4160\u0578\u1BE1\u2530\u119C\u04A0\u1C2A\u7332\u78E0\u0F34\u0E2C\u1C69\u26F2\u0843\u022B\u2490\u407B\u5960\u5C21\u3027\u0302\u06B1\u2F25\u4C26\u024F\u02A1\u46A5\u789A\u2080\u1760\u682F\u7869\u22F0\u1560\u4C29\u705F\u0370\u0A20\u5D2D\u0442\u01A3\u4680\u34AC\u2877\u02BC\u1C60\u2F29\u7028u\u08A0\u1A2D\u208A\u0150\u0EE0\u4A83\u2CC0\u4182\xA0\u7121\u5865\u01B3\u5731\u2725\u606B\u01B0\u1120\u6821~\u0225\u0665\u14FD\u2B50\u032E\u1970\u5322\u12E4\u02DC\u1F53\u43AC\x82\u432E\u0220\u38E3\u0669\u7240\u0721\u38A9\u3039\u0582\u0B51\u50AE\u70D9\u4194\u05A1\u5428\u4264\u2B34\xA1\xA0\u608A\x80\u1121\u612B\u4452\u03EB\u20CA\u0E22\u1C9A\u6AD8\u0A21\u6923\u0C39\u409F\u5860\u28FC\u2890\u49E2\u4681\u7F23\u089B\u23A2\u1121\u12A2\u204B\u546D\u0B61\xA2d\u0243\u5560\u65CB\u2420\u6132\u5738\u7E24\u2042\u0100\u0660\u5C23\u4056\u41FC\u082B\u0583\u1838\u43C4\u1C30\u237B\u443D\u4240\u1A5A\u2C2Cd\u0241\u0BE3\u3DE9\u703C\u010C\u155B\u69F5\u246C\u7480\u055C\u5D2A\u78640\u1270\u5823\u4839\u41C7\u235A\u6629\u702A\u02DB\u1595\u0821\u7B69\u01B0\u14A4\u79F9\u4ED1\u72C4\u1341\u292E\u0464\u77A1\u0F00\u6422\u4076\u7240\u1030\u762E\u0B85\u22C4\u053A\u64A3\u0853\u0180\xA0\u2826\u3069\u2268\u1F60\u322A\u389F\u41C7\u4DA1\u43A7\u0864\u0104\u0E80\u2025\u604E\u0222\u0A21\u5BF7\u3034\u2180\u0321\u7C27\u2D10\u414D\u5EB1\u5BF0\u7165\u01B2\u0E40\u59AC\u1895\u37A8\u16C1\xA6\u68FC\u3410\u0D61\u7229\u7034\u5139\u4F22\u2C25\u317A\u2273\u2F20\u15C1<\u43C4\u0C84\u312A\u3026\u0358\u1BE0\u662C\u265C\u0156\u2361\xAC\u3064\u1209\u4AF2\u4427\u68F3n\u259B\u0825\u4A7D\u03E8\u0721\u082D\u0440\u40D0\u04A0\u392E\u56D9\u21EC\u0B20\u4425\u2426\u03F2\u0CA3\u34A3\u408B\u4298\u0899\u77A8\u6336\u022C\u1EE9\u7C27\u089C\u69E4\u0DC0\u502A\u7052\u2180\u1561\u542A\u3364\u01B8\u3561\u4574\u4F01\u6298\u0E81\u38A1\u209A\u42C8\u0620\u4428\u189C\u5BA1\u1DBA\u5D2B\u244D\u0239\u1E61\u032B\u5064\u02F0\u1712\u6DC8\u3F77\u041C\u14F1\u0D20\u3F4B\u14B0\u0520\u382A\u3864\xB0\u16B1\u43A4\u608F\u01E1\u4984\u7250\u51C5\u0FB5\u5260\u6C24\u609B\u5196\u1341\u192A\u0F32\u7A40\u1860\u6C28\u4234\u2890\u0B21\u6123d\xA8\u5945\u2926\u6895\u518C\u0C20\u2026\u2D75\u6738\u0321\u4A23\u5882\u4124\u05A4\u1C28\u4253\u0904\u1E60\u75BA\u5CB2\u7728\u12E1\u3A2F\u783D\u40E8\u17A1\u7FA2&\u027C\u4651\u2227\u5751\u142C\u40CA\u3825\u0352\u2134\u7161\u6221\u2061\u4075\u1541\u2A2A\u7038\u61B8\u16A0\u0427\u305C\u0308\u1EC0\u59AB\u609F\u41C0\u1030\u64A2\u2D6B\u27A4\u0EE1\u7520\u38F4\u43F2\u200C\u64AE\u5048\u0398\u18E0\u2287\u1895\u4EC0\u4521\u4AA7\u4039\u0320\u19C5\u4221\u5092\u419E\u2DA0\u6D24\u6053\u02BC\u0651\u50A9\u7068\u43A8\u08A0\u59A6N\u4408\u0F00\u1A23\u0C50\u1186\u1121\u0325\u2452\u026A\u5C31\u222Dd\u0278\u1364\u7823\u0890\u2310\u1B9A\u1C27\u704D\u0275\u2C00\u1069\u062A\xA0\u1B9B\u7C26\u4040\u434A\u0D21\u4525\u2430\u01C0\u1AA1\u3526\u5B9A\u695F\u56A4\u392C\u017A\u0172\u0720\u582D\u5EDCb\u2640\u7326\u307D\u03C5\u5019\u1A34\u2052\u02A8\u1333\u0D28\u5394\u56DC\u2BC0\u2020"\u2EA1\u702D\u01A8\u0701\u06A1\u7034\u5D24\u05C4\u1CE6\u7420\u7424\xFA\u31E0\u343C\u0A50\u1575\u5989\u1A8C\u6DA8\u0488\u0420\u402E\u452A\u5C62\u0423\u6437\u209C\u0A03\u2421\u4B71\u6940\u05F0\u0115\u3A2B\u50CD\u2C60\u1123*p\u036A\u4563\u416E\u010B\u2708\u0BCD\u6633\u3093\u0E30\u3B2E\u2024\u40B9\u03A0\u11AF\u41C4\u58BE\u07ED\u1761\u439C\u6DB1\u5F96\u6420\u6D85\u0D51\u5E30\u2222\u5591\u20DE\u5955\u62237\u2070 \u2D3D\u60A0  ',
      decodedData,
      messageParts;
    decodedData = moduleFacade.decompressFromUTF16(compressedData);
    messageParts = decodedData.split("|");
    ROBKiIp = function (index) {
      return messageParts[index];
    };
  }
)();
/*
 * SUMMARY: Decodes base91 encoded text into a string.
 */
function decodedToString(_encodedText) {
  var base91Alphabet = '=,x/`|$KP(gFXZpH+ri&z8!72qb#whJM{0:eC5vT>IyLB]WGcRY%V9SajokDd~@Uu*n3}tAm61?.E[s;Q_O4^fl<N")',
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
      /* 14 => Bit count for larger values */
      /* 13 => Bit count for smaller values */
      /* 88 => Threshold for bit count decision */
      /* 8191 => Mask for checking value threshold */
      /* 91 => Base multiplier for indexofMap */
      lastValue += indexofMap * 91;
      bitAcc |= lastValue << bitCount;
      /* 14 => base91 bits added per long encoding step */
      /* 13 => base91 bits added per short encoding step */
      /* 88 => base91 alphabet length guard */
      /* 8191 => base91 decoder bit-window threshold (13*629+14 boundary) */
      bitCount += (lastValue & 8191) > 88 ? 13 : 14;
      /* 7 => Minimum bits remaining threshold */
      do {
        /* 255 => Mask for extracting byte value */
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
  return decodeToString(outputBytes);
}
/*
 * SUMMARY: Retrieves a decoded string from cache or decodes it if not cached.
 */
function getDecodedString(decodeFn) {
  if (typeof stringCache[decodeFn] === "undefined") {
    return (stringCache[decodeFn] = decodedToString(chars[decodeFn]));
  }
  return stringCache[decodeFn];
}
// ── init block: data: "dbGV/;h_BPAUB#vva]^9H497", "J>SETOsksP61>`QbHd4h{1[o" ──
stringCache = {};
chars = [
  'dbGV/;h_BPAUB#vva]^9H497~DmR"2dJ',
  "xS}Yes=2t&SAQe{i+SBa1@=",
  "J>SETOsksP61>`QbHd4h{1[owDza+/4>CcnhQ@Ut|&K*p~S>>*n[4s37rUD",
  'FLqSVTr&Wj+Oavqh"161TGB2|',
  "HXta1Cg2K",
  "RMmw$C+V(zX;h+dh.5oS!t9K(z;jC/",
  "(m%[9^6ic(Jtu2?qqL/|$9%K`Z064/{yx(#[n:C2|",
  'Sos1g?:lVS2EUArzDr}h)SbJ"@9UR+0ygX!a$?wx',
  "fc<1Ud]onHF}#x(",
  "C}i{XYtZqrQ_p|32^p}Y^@aU%o8ZepybU(KVwGIZ=ir2zH}5q,",
  "gR8gM~tK6z5ak_i:Oq?Pefk>EDZJltBv?jEK",
  "(hAw[tI_lui55+NeK,",
  "fp*${e^V&(A1#xm5y?z[FtKU+nK*C/`M0/`[[tjl3&I19ZP",
  "S$@MM1E>JiN!,",
  "KbfMO]]ei&zkE#;bDz7w.cji]9v;~_>bB::.WAafor7@QDt5m%hg=:4,",
  "%om(&v0GiH[W_2+b%zb6:Svx`Z4Amp{5RLWawvXPt&b*>//rzd8`",
  "(e]a[Ecx",
  '[@>%;@|KTz?W`4}v/(9K/c@i4S!ERZ&:ym"{gv@kuiK}h`',
  "9c`YvOH,#@%tlqD7LL[MV6SxmkjEz4JCu1_$",
  'wSXKjO#h"r4Y[6RTU5SE1dZICuN&2/&>ZRN%.cCx',
  "[*E[+os20SDi|+]TT@Yh:V=",
  '9}JRB5PPWF;,Uvoe<@`h<s$2"@~D>/35`n>$',
  '"T]?SW=J3&kQMm&:"wmVSjZIkD4385zw]7V97VIo$ua',
  "HS|Kp_SV6z(6Oq|5)]d9f0(t}SnnZcQTT/%[GOU7LzAeHY}v7}sm:D8&,o%",
  'E:tYV5}lzSZ*jDR>}}~aJ>OVJDP.ft>bO1<1"1^XhDmA34i:g`$K7EVW*(2',
  "Qwg#+Ykxx&Ga@tl:l1U(V5~Ic8X~=m(&{Lq#^4BQWnf_3pgbtM9g",
  "cz@`vjZGQo_Wmv7IS(:#~^L.FD~`8+UypW%P",
  "3%~E>e>>x(teoCsbd*}Mg?nWfZ;ULp8e$U`Y#SJJK",
  "CHe[bsiP@iq",
  "(bX[PcXlrURe#b+#HR~?Fa8ZcXfjZcp>l/tK:VT&%&#/Mbc:*%T$",
  "vc`abDAJGdzkPT55l%!RKYHZjkWpRcFTJSpMWQji$",
  "@5/6&vF9%oZ}8cJCD>Ehw46$,oYt<x1vE*.b`lf7KaY",
  "&WO|b1kWS&Eeev^>H%V?bD9KHHI2KO(&",
  "5}~w7sui5&o[.D~rv$e[Y58I.@D{eY}Jzo~MjW!CErIKoc(",
  '9S%{"mE2^Z?Pf2Xb)*SMB.(_d@]`lRV:kS)%LUdW2k+5&xK',
  "Ej|E6dHKiUD`C/JCcLSa_tD,DzNH6DPvr(AVVA&,",
  "0osV;mPWQo^dR6eq^T%9ucyJ>zK~^eEb",
  '[jn%"E.KCSo1VdX&',
  "|ovaqD4IozJa&b32A]lm2v=",
  '"P<w^@:x;XBMjDHTwzZg5D@J+d*1/OrT4c:{d;TZ,Hm!$|kweH/',
  "1cg6)s=liX%8~2kC?]fw99puAkDn>G<eVolM,dMGsPKG,",
  "IXP0&4,&@j]@Gk7I0SAm:>=",
  'Hm!`]~#KO&>wE4Z&`(e[I5"K{XsCHxH',
  "Q]L[VTA2=n,.eD]&B5|?A:8,I@9`g5zw|7z[D6vJ*HRt;bP",
  'dmVgakQW!k#atdJyAS~?w4:C"@fhFpW&W:Jw$:&I;Xo{Kbg',
  "]mcS<EuXX8%1RcLT<z}Ylol>|Z[?Bm3i;@:.<o/tci1F&YFb",
  "Zdv14mEXGPw@TOKq?jYh]j[,",
  "dc^bMsf7+HiZ*68ee%@wkAs>?r>@XTVw6M.P0S+ViSRQyxo:0S4?8oPl&(",
  "5/`hwS4ZVu9",
  "QqVgT~yk*(m{]c|q/?G(R}cVNzOh4pgvRb.{J",
  "gm8KzmKK&u7k#xl#Q:dh_tr95uTaTbuiDSU(m;h&ozyt(6Z#OqH(Z",
  "w7[bJS(IrX`$X/",
  "Qw:.FcRKakn[L/T2",
  '"%AM2>N@7Z@F#Ox2p(,s{Q:QBpSU,',
  'Rm3[?t?X{nWpXm~h1%AVHmzk*HmQ+c*rV*SwL562BjcV"cEbOA,s&@Yx',
  ";*{JXceKsUJ:EH~hLX/6*dGoYX`SDO}JUcha9^zQ.r",
  "CcQS/W4,",
  "M/Amq4cWcikj6moh%%0#Xa<t)zP.F#g",
  "F?;`Pl}2B9NC~29w0}.h~%wC{8f?pvaIZ}Q$it,IJUrtJ|nr=?>(!E=",
  "}5rS=^eG)*cVo`f#1cdM&_F9,HH6e4A5qWBhq",
  "{c<RN0]&HXQ9{DzwW:jR$9~I=UY1)v7I^M$aBO7&azkAsv}v>h]?o^8Zbr",
  "Q/g#~6dxQ(/xBG7:B:$VW5`2)*BV3pZ",
  "Ke*SoAeKJHhE,",
  "coUR=^WV9S]rW5{yLo]`5f^>)p",
  "nwG(lYSk4o7;=",
  'HX>1z4hhZDaw@_^>7SvE&49Z{Ut9EH0yy7E[I}|K^oZz"CAq&b;VjO]G0(>',
  "H(=s]OHqI@cRO_x2l]fVO4,qBj&%w4ETrL9a)sBx",
  "D:.{A9DG@UQUGkX&R(}[&@}2uUm3Mvbw^AY%$6$iOX",
  "GM|YIS6Jh@&kyZ8Ij}9a*c<KYSpJex",
  'bh"Ssa`C.P6[WZ>5M,',
  "^y7`EcxPno:",
  "[]_%g@lWPg=%t2gM=?v`#>_h`Sg/6#{2z>b#zYMG*Uy212qe?*6(j:&ZEPS",
  "7(`YBe=",
  "/8/|HowutZ;_9`a:4*(sNGWWX@C",
  'PXTE"sf,',
  "AcV???RU,Uloc/wr,iW`7Ybx",
  "D@nhd;1UGHNqy~O>1}U`,c6l4(HOc/",
  "6S!RMexQ$ubt//}v.zU`Jf@2R(i.q|",
  "c*D98V..G91P]6/5fA]?R.dW/&^qX/",
  "EF$VjO;;3(RR^e=LD@(Jw4x2Z@OHLk(",
  "wW49f]E23(",
  "XLtM5G8&$Z^3a/tM>*^[uTJiS&pk6D#76]aE?@ki?DYQ,",
  "A@y%6C~Iri)9Y~Q>5rk{]~eKsi0p6HuCRX{RRj}?,U5;++O#&d7s&Ddi/",
  "2bL{y}PJ?ptir+sbm5G`taa7TuS1kpF&p>EhdT?W]pjR0c9evmihR%%K$",
  "D}^Y(c?l[DOY/A=7H(+$<0~I.FA[dC{CT*x|,_?26r}w`#*MK,",
  "lDt?]j}J;XJtI+(&17uSlE|9G9aK$_^:jcih#vpAro~,Hx}r)]B[stTo`",
  "Tci6wf,IYU1QNG$vS:ha!YGGd@1{3vu7hzE|6Y*,",
  "vSL?*6ZI/",
  "3ye6VT/I|S}`RcviZX,%!E=",
  "}%Va7G{?]8fA9d1qgUN%k^Ai@H8z<AKv{W}KloVx",
  "(m6RHt)>+nP~|c.T+mpM}aHG%o4qyZje9c=s9kUhpUAUR`]T5z!Ea;9e,o@i,",
  "aD=S%WCisjvExA`JVco$M1O:;XoF2/*C]r61fV%UhDS",
  "8WxhZaMK|",
  "|m3[GkVi[@]wC/Q#JonhZtRZPa^3j#jeu},S+v=",
  "YoR{B._Z6ZnAEdDeHi}b^Yt,j*Aq,",
  "u:vw^V!?vkaA}2(TZo3?3;wPsiAA^CSw#}AVvQ#_xXZ.ib@2H((sy5t,",
  "2*@aU9z2grW14/j:TS3PK_J?TZ#a+/mv+$tmvG_KMHgZ8co72}EhFv[Z{(PZ,",
  "RX,s~d%Uyz*QyAhe5oS`:~SWCZ:t.AZTq,",
  "]Ma(l]Skgr.?8|",
  'sDt?5~Pk#row}/Fbar!K(EoI"rVEmHti(LAV^Ecxaz>KXT@r',
  "l1!w:1aGtu*j=#:2rd%PB.ZqJH>Elx",
  "5LD9W}S>aZ$},",
  "obhKa9Lf$kSA/#yvrLcR1C|9$&&;S~mqm]x",
  "Go!RhV37F@An,+c>iStalmwP.FF~;x!#:Hi{<YbC>kmR&Yae#,",
  "KRk[lsXCLjGw=HyT@S:#OY[K[Pw;^/5&h7Ja:VYV$",
  "J?AMA9,IEpCM(cEv^y&6{e0G1@5",
  "j]q{JfI&UiFZ(6c:qS1%8",
  "hh|KEc<r.Dz2+D8w$SHshG!WZ@3QWxKv<rH0U9r&LDC8&vS:3rtKisv2Mi",
  "Az.P_mEiKkJEQ`|M;%3[bSIKCubzPHp#2hPS_@Dtd@Nd7xDrb,",
  "Mhc(1o&hy@`Zh6N:Bz{(P:m,",
  "uSSKsC_Ki&%tu/rzqbt?39GG5&<3dc>imrvMo9wxWDxG%v/qKLvV#",
  "=n>Rd^V>mZ)hyRIq5cJMHo)XHiRMv~FT3ro%3:PuR(ne3p,M@}f?Ft=",
  "Qq>1/9GoE*cR@5*MhzUV@?3tBjF6(5]Tgh,sT.(I0U<[mvh7)=",
  "whSa7sZ&1@!kW~kw6cH0WQ1I~@Di^D*56S#6K_F&*(3QM#CrRmb6gt=",
  "k@5wj6E>op,OXDA5+%>1NGi2lu6FBmZ#H,",
  'SS@EZ?1KEPt[P+)!m],JC}bVoz",HY;#vLXh36=',
  "f1}gX@+x",
  "krUEj;Cx.j8ZI`NIv@SM8Y%73dQq=/",
  "67Fh_mcW|&&;<xTqX?7V5f$Acn2EHG~7l/Vg#fsW.Dj",
  "W>rJ=:U7]D(~t2ZbG*qswereY(BK,d2w",
  "{XcRW[mt`uEW$5#h)*7J@9=",
  "nS7$Kayi}ZD{{D3JoS[bSW$JTZWEp_?vpdeg",
  "NFU1+V(&0H5;&xrzA(fbc^ZIrSXkPHETRXi#O@LK[pz2Dp$&$}4{i@I,",
  "6%aS%U>Jk*VtGO`vY]CK#frZBr,0,",
  'XX%:!"FeQ6H(qC9p|I',
  'jXF"tKCe',
  "QBs##]1",
  "C56+HG<|k6#_e=k",
  "n%vM[_zx",
  "SHOIF4+A",
  "Ge7}}PKA",
  "6[dL3UR6F",
  "63dLujLeSJMgEr",
  "g!MT|",
  ";I+:v[%Zsyyr^#TDSj_qa#V",
  "$IATD",
  "{@RL",
  "MXf5W0d1me",
  "!@{c|",
  "jatTb0O(]e>",
  "XX`q!g6DoJ|J*r",
  "`PDp^4=qn",
  "hdYr",
  "pi]Z",
  "f`!L{|W4",
  "JJKBB;J4;E8[mX",
  "0(5>WEI<",
  "0(^u",
  "Tt,D{C;<u",
  "Tt,D{CVY~r6",
  "_`/!0",
  "Tt,D{CUFTo`",
  '"s2A&',
  "Tt,D{CW!.o.><",
  "jO8Ab$e",
  "q1QU3.e",
  "N({/_b{`2&JFOQ>9Lz",
  "}&t%*|;nXg85RO@y5=o",
  "!yn44qfz",
  "1jE/V~/q$g/*z",
  "Z&SNz%)S",
  '$"?qheJJ~}YxC1^s]Vc^KOpA',
  "hCce!5e%(Qea=",
  "g{[bhvVsqQT;=",
  "`/|&/+A;/s%7=",
  "@z1|X)6Nu9b>$",
  "jBCZQe)X&J",
  "34tx;",
  '[}gZMiI]IGJ:S["&q5},~QuX[axr5p)|(6Ylxq"SgxS`;TvpIVgZkdUIC5ES2@_j`6oQJl"|Q7w',
  "ZM^P!",
  "$/`y/B,a*F2p;(",
  "Co~LLKe^)a",
  "~zhazEfXN/Y#qI",
  "#}YW[",
  "0LCyIU:YiB)iOjO",
  "6rp=38x)t",
  "WfRWN}gXQ18deYkQ:^)#P}kc|~Mgc",
  "vzUWcmiXOiNlvm@+Pb;F",
  "PpL]g}vXT",
  "0LCyIUa`29]FDx`oo?DRX",
  "m9T(mH/$i",
  "olhF.Eg",
  "cdnr",
  "uRQV}<jMC?HT`]!x/quR6",
  "m+tO<J71_naPlWR]EBm+H",
  '{;azNHTS"U)',
  'I|"Bzk16EU]`fz',
  "Q.YXW{v_1ht:%7OGqNQ.5",
  "$1:Ht.*RUNYefgQrWy$1b",
  "b3hJuYhms/",
  'h,9E]{FWZC$C"B%dr&8sWKj%',
  "),Ap(>Ref",
  "+@Gh(>7z",
  "HK=W$kO#d*Unz",
  "~GM3Gj,nG#?2z",
  "MG{li!dRv,;/z",
  "h9W(y{tbw;mo3BARn,lp",
]; // ── function: data: "return this" ──
/*
 * SUMMARY: Finds the global object across different JavaScript environments.
 */
function callbackFn() {
  var globalThisGetters = [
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
    globalArray,
    globalIndex;
  globalObject = void 0x0;
  globalArray = [];
  try {
    globalObject = Object;
    globalArray.push("".__proto__.constructor.name);
  } catch (caughtError) {}
  IIW4694: for (globalIndex = 0; globalIndex < globalThisGetters.length; globalIndex++)
    try {
      var globalResult;
      globalObject = globalThisGetters[globalIndex]();
      for (globalResult = 0; globalResult < globalArray.length; globalResult++)
        if (typeof globalObject[globalArray[globalResult]] === "undefined") continue IIW4694;
      return globalObject;
    } catch (caughtError) {}
  return globalObject || this;
}
textDecoder = callbackFn() || {};
_textDecoder = textDecoder.TextDecoder;
byteArray = textDecoder.Uint8Array;
buffer = textDecoder.Buffer;
callArgument = textDecoder.String || String;
ugxYkrz = textDecoder.Array || Array;
moduleFacadeAlt =
  /*
   * SUMMARY: Runs a block of module logic. Returns computed values.
   */
  (function () {
    /* 128 => Initial size for buffer */
    var ugxykrz = new ugxYkrz(128),
      callbackFnAlt,
      resultArray;
    callbackFnAlt = callArgument.fromCodePoint || callArgument.fromCharCode;
    resultArray = [];
    return (
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (items). Returns computed values.
       */
      function (items) {
        var decodedChar, currentByte, loopCounter, i;
        currentByte = void 0x0;
        loopCounter = items.length;
        resultArray.length = 0;
        for (i = 0; i < loopCounter;) {
          /* 18 => Function identifier check */
          /* 239 => Three-byte character limit */
          /* 31 => Five-bit mask for base91 */
          /* 223 => Two-byte character limit */
          /* 127 => Single-byte character limit */
          /* 12 => UTF-8 continuation byte limit */
          /* 63 => ASCII character range limit */
          currentByte = items[i++];
          /* 18 => numeric constant used in the surrounding arithmetic (currentByte <= 127 ? decodedChar = currentByte : currentByte <= 0xdf ? decodedChar = (curr) */
          /* 239 => numeric constant used in the surrounding arithmetic (currentByte <= 127 ? decodedChar = currentByte : currentByte <= 0xdf ? decodedChar = (curr) */
          /* 31 => numeric constant used in the surrounding arithmetic (currentByte <= 127 ? decodedChar = currentByte : currentByte <= 0xdf ? decodedChar = (curr) */
          /* 223 => numeric constant used in the surrounding arithmetic (currentByte <= 127 ? decodedChar = currentByte : currentByte <= 0xdf ? decodedChar = (curr) */
          /* 127 => 7-bit ASCII / sign mask */
          /* 12 => bits per base91 digit pair (avg) */
          /* 63 => numeric constant used in the surrounding arithmetic (currentByte <= 127 ? decodedChar = currentByte : currentByte <= 0xdf ? decodedChar = (curr) */
          currentByte <= 127
            ? (decodedChar = currentByte)
            : currentByte <= 0xdf
              ? (decodedChar = ((currentByte & 31) << 6) | (items[i++] & 63))
              : currentByte <= 0xef
                ? (decodedChar = ((currentByte & 15) << 12) | ((items[i++] & 63) << 6) | (items[i++] & 63))
                : callArgument.fromCodePoint
                  ? (decodedChar =
                      ((currentByte & 7) << 18) |
                      ((items[i++] & 63) << 12) |
                      ((items[i++] & 63) << 6) |
                      (items[i++] & 63))
                  : ((decodedChar = 63), (i += 3));
          resultArray.push(ugxykrz[decodedChar] || (ugxykrz[decodedChar] = callbackFnAlt(decodedChar)));
        }
        return resultArray.join("");
      }
    );
  })(); // ── function: data: "utf-8" ──
/*
 * SUMMARY: Decodes a byte array into a UTF-8 string using available methods.
 */
function decodeToString(encodedBytes) {
  return typeof _textDecoder !== "undefined" && _textDecoder
    ? new _textDecoder().decode(new byteArray(encodedBytes))
    : typeof buffer !== "undefined" && buffer
      ? buffer.from(encodedBytes).toString("utf-8")
      : moduleFacadeAlt(encodedBytes);
}
function helper() {}
// ── function: data: "value", "configurable" ──
/*
 * SUMMARY: Decodes base91 encoded text using a specific alphabet.
 */
function decodedToStringAlt(encodedString, initialValue = 1) {
  /*
   * SUMMARY: Decodes base91 encoded text into a string.
   */
  function decodedToStringNext(encodedText) {
    var base91Alphabet = '1IesBLNnJmQHkbAXDu`)F?xjU{C2Yg|:#ZMh<f*RplE5,[%~_0.v^;+}@/&!z=4>86wc(y$]orGTd"tiaKS3W79qOPV',
      encodedText_2,
      encodedLength,
      outputBytes,
      valueBuffer,
      bitBuffer,
      lastValue,
      charIndex;
    encodedText_2 = "" + (encodedText || "");
    encodedLength = encodedText_2.length;
    outputBytes = [];
    valueBuffer = 0;
    bitBuffer = 0;
    lastValue = -1;
    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
      var localState = base91Alphabet.indexOf(encodedText_2[charIndex]);
      if (localState === -1) continue;
      if (lastValue < 0) {
        lastValue = localState;
      } else {
        lastValue += localState * 91;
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
    return decodeToString(outputBytes);
  }
  /*
   * SUMMARY: Retrieves a decoded string from cache or decodes it if not cached.
   */
  function getDecodedString(cacheKey) {
    if (typeof stringCache[cacheKey] === "undefined") {
      return (stringCache[cacheKey] = decodedToStringNext(chars[cacheKey]));
    }
    return stringCache[cacheKey];
  }
  Object.defineProperty(encodedString, "length", {
    ["value"]: initialValue,
    ["configurable"]: false,
  });
  return encodedString;
}
// ── init block: chrome.runtime.sendMessage, chrome.runtime, chrome.storage.local.get | listens: keydown, keydown ──
(
  /*
   * SUMMARY: Registers event listeners, then removes event listeners and sends messages to the extension runtime and reads and writes extension storage. Returns computed values.
   */
  function () {
    var encodedText, outputBytes;
    /*
     * SUMMARY: Decodes base91 encoded text into a string.
     */
    function decodedToStringNext(_encodedText) {
      var base91Alphabet =
          'gAf1OzipBRr@|J%d,UcM.nh0b6qj}I$FV~Co/e=K;Sxl5_NPm3)Q`t({v9X]LY!?u&8DHG#<2Tk"E>4*WZy[aw7+:^s',
        encodedText,
        encodedLength,
        outputBytes,
        valueBuffer,
        bitBuffer,
        lastValue,
        charIndex;
      encodedText = "" + (_encodedText || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      valueBuffer = 0;
      bitBuffer = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var localState = base91Alphabet.indexOf(encodedText[charIndex]);
        if (localState === -1) continue;
        if (lastValue < 0) {
          lastValue = localState;
        } else {
          lastValue += localState * 91;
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
      return decodeToString(outputBytes);
    }
    /*
     * SUMMARY: Retrieves a decoded string from cache or decodes it if not cached.
     */
    function getDecodedString(cacheKey) {
      if (typeof stringCache[cacheKey] === "undefined") {
        return (stringCache[cacheKey] = decodedToStringNext(chars[cacheKey]));
      }
      return stringCache[cacheKey];
    }
    encodedText = Object.create(null);
    outputBytes = void 0x0;
    /*
     * SUMMARY: Decodes base91 encoded text using a specific alphabet.
     */
    function sendRuntimeMessageLmieca(
      message,
      arg_2_2,
      arg_3_2,
      options = {
        ["UxJeoY"]: 1,
      },
      callback,
      OxukDb,
      arg_5_2,
      arg_6_2,
    ) {
      if (!OxukDb) {
        /*
         * SUMMARY: Returns cached string or creates and caches it from character.
         */
        OxukDb = function (cacheKey) {
          if (typeof stringCache[cacheKey] === "undefined") {
            return (stringCache[cacheKey] = callback(chars[cacheKey]));
          }
          return stringCache[cacheKey];
        };
      }
      if (!callback) {
        /*
         * SUMMARY: Decodes base91 encoded text into a string.
         */
        callback = function (_encodedText) {
          var base91Alphabet =
              '0=w*/>)&"`4F:s|ASj]PC7ph[;dzm9b8k<}HMqGBi26D$u+%JLlxae@,grnNOIKVQYTUWvt{yZRc#f53o_.~1(E?X^!',
            encodedText,
            encodedLength,
            outputBytes,
            valueBuffer,
            bitBuffer,
            lastValue,
            charIndex;
          encodedText = "" + (_encodedText || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          valueBuffer = 0;
          bitBuffer = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var localState = base91Alphabet.indexOf(encodedText[charIndex]);
            if (localState === -1) continue;
            if (lastValue < 0) {
              lastValue = localState;
            } else {
              lastValue += localState * 91;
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
          return decodeToString(outputBytes);
        };
      }
      arg_5_2 = void 0x0;
      arg_6_2 = {
        /*
         * SUMMARY: Sends messages to the extension runtime. Takes 2 arguments (callback, arg_2_3). Returns computed values.
         */
        ["lMIECA"]: function (callback, arg_2_3) {
          if (!arg_2_3) {
            /*
             * SUMMARY: Assigns a callback result to a cache key if it's not already set.
             */
            arg_2_3 = function (cacheKey) {
              if (typeof stringCache[cacheKey] === "undefined") {
                return (stringCache[cacheKey] = callback(chars[cacheKey]));
              }
              return stringCache[cacheKey];
            };
          }
          if (!callback) {
            /*
             * SUMMARY: Decodes base91 encoded text into a string.
             */
            callback = function (encodedString) {
              var base91Alphabet =
                  'VvKIr+F:(L8tozb3OQ.eY]f=D|aCSZ65T?,M<mBuGE)Xixp&R*;@kcjg>/H#[y29dJwA}sn!lqUPhWN_^04${%1~`"7',
                encodedText,
                encodedLength,
                outputBytes,
                valueBuffer,
                bitBuffer,
                lastValue,
                charIndex;
              encodedText = "" + (encodedString || "");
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
              return decodeToString(outputBytes);
            };
          }
          chrome.runtime.sendMessage(
            {
              ["type"]: "CAPTURE_SCREENSHOT",
              ["data"]: {
                ["url"]: window.location.href,
                ["timestamp"]: new Date().toISOString(),
              },
            },
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (success). Returns computed values.
             */
            (success) => {
              /*
               * SUMMARY: Decodes base91 encoded text into a string.
               */
              function sentMessageHandler(encodedString) {
                var base91Alphabet =
                    '0>eR7jQn9Z@b#EU|8CJq[y}DS6Y^&mI`sG.i$=tl"M(BTK%,x;1VNz_F{Hw5P]gXa3)+vh!4d*kOpc<~f:ou2?W/LAr',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  valueBuffer,
                  bitBuffer,
                  lastValue,
                  charIndex;
                encodedText = "" + (encodedString || "");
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
                return decodeToString(outputBytes);
              }
              /*
               * SUMMARY: Decodes a cached Base91 string if not already stored.
               */
              function getDecodedString(cacheKey) {
                if (typeof stringCache[cacheKey] === "undefined") {
                  return (stringCache[cacheKey] = sentMessageHandler(chars[cacheKey]));
                }
                return stringCache[cacheKey];
              }
              if (success && success.success) {
                decodedToStringExtra();
              }
            },
          );
        },
        /*
         * SUMMARY: Cancels default browser behavior. Takes 2 arguments (callback, arg_2_4). Returns computed values.
         */
        ["UxJeoY"]: function (callback, arg_2_4) {
          if (!arg_2_4) {
            /*
             * SUMMARY: Assigns a callback result to a cache key if it's not already set.
             */
            arg_2_4 = function (cacheKey) {
              if (typeof stringCache[cacheKey] === "undefined") {
                return (stringCache[cacheKey] = callback(chars[cacheKey]));
              }
              return stringCache[cacheKey];
            };
          }
          if (!callback) {
            /*
             * SUMMARY: Decodes base91 encoded text into a string.
             */
            callback = function (encodedString) {
              var base91Alphabet =
                  'TN4kGXFYJAZoEhPiUBIQSmpnWqCaOldeLctbDgrRK3+j<6[Mfs1!8.@%5`?{u]2$"^vw:=*#&7,>_|(;xy0H~9Vz}/)',
                encodedText,
                encodedLength,
                outputBytes,
                valueBuffer,
                bitBuffer,
                lastValue,
                charIndex;
              encodedText = "" + (encodedString || "");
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
              return decodeToString(outputBytes);
            };
          }
          var [cacheCallback] = outputBytes;
          if (!cacheCallback || !cacheCallback.key || typeof cacheCallback.key !== "string") {
            return;
          }
          if (!lastValue || !decodedToStringVariant()) {
            return;
          }
          try {
            /*
             * SUMMARY: Decodes base91 encoded text into a string.
             */
            function decodedToStringSecond(encodedString) {
              var base91Alphabet =
                  'e<gaXuABi}n*o4sr2=p0j&LQ8bOy>F#~TR+l{)56Wm`JZ1KI.N]t!z(SEPH$vC/@3fd7,k|x[UDGh?M;:V"^qY_%c9w',
                encodedText,
                encodedLength,
                outputBytes,
                valueBuffer,
                bitBuffer,
                lastValue,
                charIndex;
              encodedText = "" + (encodedString || "");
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
              return decodeToString(outputBytes);
            }
            /*
             * SUMMARY: Decodes a cached Base91 string if not already stored.
             */
            function getDecodedString(cacheKey) {
              if (typeof stringCache[cacheKey] === "undefined") {
                return (stringCache[cacheKey] = decodedToStringSecond(chars[cacheKey]));
              }
              return stringCache[cacheKey];
            }
            const touppercaseMap = cacheCallback.key.toUpperCase(),
              escape = {
                ["ESCAPE"]: "ESC",
                ["ARROWUP"]: "UP",
                ["ARROWDOWN"]: "DOWN",
                ["ARROWLEFT"]: "LEFT",
                ["ARROWRIGHT"]: "RIGHT",
                [" "]: "SPACE",
              },
              alphabet = escape[touppercaseMap] || touppercaseMap;
            if (alphabet === lastValue) {
              /*
               * SUMMARY: Decodes base91 encoded text into a string.
               */
              function decodedToStringThird(encodedString) {
                var base91Alphabet =
                    'Jz:o2KT@P%sH>6C#7ceYj.31`LRG4rBi_DM8Ay9f=?Ixdl0q}O"(*/F5|&kaQwvhgu)^[!Xbt],ESm~N+W;p{$n<ZUV',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  valueBuffer,
                  bitBuffer,
                  lastValue,
                  charIndex;
                encodedText = "" + (encodedString || "");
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
                return decodeToString(outputBytes);
              }
              /*
               * SUMMARY: Returns a cached decoded string or decodes and caches it if not found.
               */
              function getDecodedString(cacheKey) {
                if (typeof stringCache[cacheKey] === "undefined") {
                  return (stringCache[cacheKey] = decodedToStringThird(chars[cacheKey]));
                }
                return stringCache[cacheKey];
              }
              cacheCallback.preventDefault();
              cacheCallback.stopPropagation();
              sendRuntimeMessageLmieca("lMIECA", "3GdRpuXqce");
            }
          } catch (caughtError) {
            /*
             * SUMMARY: Decodes base91 encoded text into a string.
             */
            function decodedToStringSecond(encodedString) {
              var base91Alphabet =
                  'wLSHTAvfUp=d/miXQ,:]Z}ouPskN_^lj8c(q!h?3De["Fzt5B%7n4+&<axG*Cg)E16W`K9~0yY>#I${;Rr@M2V.OJb|',
                encodedText,
                encodedLength,
                outputBytes,
                valueBuffer,
                bitBuffer,
                lastValue,
                charIndex;
              encodedText = "" + (encodedString || "");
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
              return decodeToString(outputBytes);
            }
            /*
             * SUMMARY: Decodes a cached Base91 string if not already stored.
             */
            function getDecodedString(cacheKey) {
              if (typeof stringCache[cacheKey] === "undefined") {
                return (stringCache[cacheKey] = decodedToStringSecond(chars[cacheKey]));
              }
              return stringCache[cacheKey];
            }
            if ("Fs3aFz" in helper) {
              decodedToStringThird();
            }
            /*
             * SUMMARY: Decodes base91 encoded text using a specific alphabet.
             */
            function decodedToStringThird() {
              /*
               * SUMMARY: Decodes base91 encoded text into a string.
               */
              function decodedToStringFourth(encodedString) {
                var base91Alphabet =
                    'wHAKTiqJpBQYEfVkZ)/F!oX$?SstgdnWvb<m;u~rCy3Px5=8GM{`j*@el_}1z,>6|(&Oc%hUD:^+a7.#2[40IR]9"NL',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  valueBuffer,
                  bitBuffer,
                  lastValue,
                  charIndex;
                encodedText = "" + (encodedString || "");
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
                return decodeToString(outputBytes);
              }
              /*
               * SUMMARY: Decodes a cached Base91 string if not already stored.
               */
              function getDecodedString(cacheKey) {
                if (typeof stringCache[cacheKey] === "undefined") {
                  return (stringCache[cacheKey] = decodedToStringFourth(chars[cacheKey]));
                }
                return stringCache[cacheKey];
              }
              /*
               * SUMMARY: Counts the occurrences of each alphanumeric character in a string.
               */
              function toLowerCase(replace) {
                const charCountMap = {};
                for (let char of replace.replace(/[^w]/g, "").toLowerCase())
                  charCountMap[char] = charCountMap[char] + 1 || 1;
                return charCountMap;
              }
              /*
               * SUMMARY: Determines if two strings are anagrams by comparing character counts.
               */
              function lengthKeys(callArgumentAlt, arg_2_5) {
                const charMapFirst = buildCharMap(callArgumentAlt),
                  charMapSecond = buildCharMap(arg_2_5);
                for (let callArgumentNext in charMapFirst)
                  if (charMapFirst[callArgumentNext] !== charMapSecond[callArgumentNext]) {
                    return false;
                  }
                if (Object.keys(charMapFirst).length !== Object.keys(charMapSecond).length) {
                  return false;
                }
                return true;
              }
              function helper(inputValue) {
                const computedValue = buildLeftRight(inputValue);
                return computedValue !== 0x1 / 0x0;
              }
              /*
               * SUMMARY: Checks if a binary tree node is balanced by comparing subtree heights.
               */
              function buildLeftRight(nodeValue) {
                if (!nodeValue) {
                  return -1;
                }
                const leftMap = buildLeftRight(nodeValue.left),
                  rightMap = buildLeftRight(nodeValue.right),
                  absMap = Math.abs(leftMap - rightMap);
                if (leftMap === 0x1 / 0x0 || rightMap === 0x1 / 0x0 || absMap > 1) {
                  return 0x1 / 0x0;
                }
                const maxMap = Math.max(leftMap, rightMap) + 1;
                return maxMap;
              }
              window.__GLOBAL__HELPERS__ = {
                buildCharacterMap: toLowerCase,
                isAnagrams: lengthKeys,
                isBalanced: helper,
                getHeightBalanced: buildLeftRight,
              };
            }
          }
        },
      };
      if (arg_2_2 === "3GdRpuXqce") {
        outputBytes = [];
      }
      /* 163 => Function name for decoding */
      if (arg_2_2 === OxukDb(163)) {
        /*
         * SUMMARY: Decodes a function from base91 and wraps it to capture its arguments.
         */
        function decodedFunction() {
          var wrapperFunction = function (...args) {
              outputBytes = args;
              return arg_6_2[message].apply(this);
            },
            encodedData;
          encodedData = options[message];
          if (encodedData) {
            decodedToStringNext(wrapperFunction, encodedData);
          }
          return wrapperFunction;
        }
        arg_5_2 = encodedText[message] || (encodedText[message] = decodedFunction());
      } else {
        arg_5_2 = arg_6_2[message]();
      }
      /* 164 => Function name for decoding */
      if (arg_3_2 === OxukDb(164)) {
        /*
         * SUMMARY: Decodes base91 encoded text using a specific alphabet.
         */
        function decodedToStringSecond(encodedString) {
          var base91Alphabet =
              'u$f4z|oQyGFwA3@9pKJ#bL5(qR}>Dt^InkmN]6rl!?<X2M78a)P*i,HWj.[BU&sV0Z`_SeEC/+YvxO%Th~;1=cgd"{:',
            encodedText,
            encodedLength,
            outputBytes,
            valueBuffer,
            bitBuffer,
            lastValue,
            charIndex;
          encodedText = "" + (encodedString || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          valueBuffer = 0;
          bitBuffer = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var localState = base91Alphabet.indexOf(encodedText[charIndex]);
            if (localState === -1) continue;
            if (lastValue < 0) {
              lastValue = localState;
            } else {
              lastValue += localState * 91;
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
          return decodeToString(outputBytes);
        }
        /*
         * SUMMARY: Decodes a cached Base91 string if not already stored.
         */
        function getDecodedString(cacheKey) {
          if (typeof stringCache[cacheKey] === "undefined") {
            return (stringCache[cacheKey] = decodedToStringSecond(chars[cacheKey]));
          }
          return stringCache[cacheKey];
        }
        return {
          ["zACXFKVUZS"]: arg_5_2,
        };
      } else {
        return arg_5_2;
      }
    }
    let lastValue = "";
    /*
     * SUMMARY: Decodes base91 encoded text using a specific alphabet.
     */
    function decodedToStringVariant(callback, arg_2_6) {
      if (!arg_2_6) {
        /*
         * SUMMARY: Assigns a callback result to a cache key if it's not already set.
         */
        arg_2_6 = function (cacheKey) {
          if (typeof stringCache[cacheKey] === "undefined") {
            return (stringCache[cacheKey] = callback(chars[cacheKey]));
          }
          return stringCache[cacheKey];
        };
      }
      if (!callback) {
        /*
         * SUMMARY: Decodes base91 encoded text using a specific alphabet.
         */
        callback = function (_encodedText) {
          var base91Alphabet =
              'Dnc1@H"0L6Pfy^gMTh.J5GC8];*b$!NZ{,zj|&kp}>/BsK<wv[(4rxmAW2:~o_7a)=+9%?S3U`i#lQFVIeqRtdXYEOu',
            encodedText,
            encodedLength,
            outputBytes,
            valueBuffer,
            bitBuffer,
            lastValue,
            charIndex;
          encodedText = "" + (_encodedText || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          valueBuffer = 0;
          bitBuffer = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var localState = base91Alphabet.indexOf(encodedText[charIndex]);
            if (localState === -1) continue;
            if (lastValue < 0) {
              lastValue = localState;
            } else {
              lastValue += localState * 91;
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
          return decodeToString(outputBytes);
        };
      }
      const hrefMap = window.location.href;
      return new RegExp("inbuilt|billing|invoice|checkout\\.stripe|buy\\.stripe|cs_live_", "").test(hrefMap);
    }
    /*
     * SUMMARY: Decodes base91 encoded text using a different alphabet.
     */
    function decodedToStringExtra(callback, callback_2) {
      if (!callback_2) {
        /*
         * SUMMARY: Returns cached string or creates and caches it from character.
         */
        callback_2 = function (cacheKey) {
          if (typeof stringCache[cacheKey] === "undefined") {
            return (stringCache[cacheKey] = callback(chars[cacheKey]));
          }
          return stringCache[cacheKey];
        };
      }
      if (!callback) {
        /*
         * SUMMARY: Decodes base91 encoded text using a different alphabet.
         */
        callback = function (_encodedText) {
          var base91Alphabet =
              '?x1w(>v%9,y:@`Eb_TCa~PXdrYSq*8U<n5D2V)j$O;u/Q6tlm=cI]3Bps&+go#70eFN|"Hi4hJ{!kLz[ZKAf.G^M}RW',
            encodedText,
            encodedLength,
            outputBytes,
            valueBuffer,
            bitBuffer,
            lastValue,
            charIndex;
          encodedText = "" + (_encodedText || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          valueBuffer = 0;
          bitBuffer = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var localState = base91Alphabet.indexOf(encodedText[charIndex]);
            if (localState === -1) continue;
            if (lastValue < 0) {
              lastValue = localState;
            } else {
              lastValue += localState * 91;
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
          return decodeToString(outputBytes);
        };
      }
      /* 171 => Type string for function check */
      /* 170 => Property name for type check */
      if (typeof window[callback_2(170)] === callback_2(171)) {
        /*
         * SUMMARY: Decodes base91 encoded text into a string.
         */
        function decodedToStringSecond(_encodedText) {
          var base91Alphabet =
              'GAcnIStTFfaOBhjreikX$JoL6[?gN+)PW&QYxv0~Hq<zC:bs3(ZRuME#K^l9p{@1V/*U8|7}mdy2]=.>!w_;,5`%"D4',
            encodedText,
            encodedLength,
            outputBytes,
            valueBuffer,
            bitBuffer,
            lastValue,
            charIndex;
          encodedText = "" + (_encodedText || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          valueBuffer = 0;
          bitBuffer = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var localState = base91Alphabet.indexOf(encodedText[charIndex]);
            if (localState === -1) continue;
            if (lastValue < 0) {
              lastValue = localState;
            } else {
              lastValue += localState * 91;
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
          return decodeToString(outputBytes);
        }
        /*
         * SUMMARY: Decodes a cached Base91 string if not already stored.
         */
        function getDecodedString(cacheKey) {
          if (typeof stringCache[cacheKey] === "undefined") {
            return (stringCache[cacheKey] = decodedToStringSecond(chars[cacheKey]));
          }
          return stringCache[cacheKey];
        }
        window.postMessage(
          {
            ["type"]: "SHOW_OVERLAY",
            ["message"]: "Screenshot Captured ✓",
            ["notificationType"]: "success",
          },
          "*",
        );
        window.postMessage(
          {
            ["type"]: "SHOW_NOTIFICATION",
            ["message"]: "Screenshot Captured ✓",
            ["notificationType"]: "success",
          },
          "*",
        );
        window.postMessage(
          {
            ["type"]: "SHOW_NOTIFICATION",
            ["message"]: "Screenshot Captured ✓",
            ["notificationType"]: "success",
          },
          "*",
        );
      }
    }
    chrome.storage.local.get(
      ["screenshotKeybind"],
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (screenshotkeybind). Returns computed values.
       */
      (screenshotkeybind) => {
        /*
         * SUMMARY: Decodes base91 encoded text into a string.
         */
        function decodedToStringSecond(_encodedText) {
          var base91Alphabet =
              'fu`$4zv=.+5~8^#}9/,1L:@bAHB7<T;sOD_hESM0Vc]!%wN(xY?tlXIg6GyW*QRnm&k{ar)JjP>iKe2CUqdFp3o["Z|',
            encodedText,
            encodedLength,
            outputBytes,
            valueBuffer,
            bitBuffer,
            lastValue,
            charIndex;
          encodedText = "" + (_encodedText || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          valueBuffer = 0;
          bitBuffer = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var localState = base91Alphabet.indexOf(encodedText[charIndex]);
            if (localState === -1) continue;
            if (lastValue < 0) {
              lastValue = localState;
            } else {
              lastValue += localState * 91;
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
          return decodeToString(outputBytes);
        }
        /*
         * SUMMARY: Decodes a cached Base91 string if not already stored.
         */
        function getDecodedString(cacheKey) {
          if (typeof stringCache[cacheKey] === "undefined") {
            return (stringCache[cacheKey] = decodedToStringSecond(chars[cacheKey]));
          }
          return stringCache[cacheKey];
        }
        if (screenshotkeybind.screenshotKeybind) {
          lastValue = screenshotkeybind.screenshotKeybind;
        }
      },
    );
    chrome.storage.onChanged.addListener(
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (screenshotkeybind). Returns computed values.
       */
      (screenshotkeybind) => {
        /*
         * SUMMARY: Decodes base91 encoded text into a string.
         */
        function addedListenerHandler(_encodedText) {
          var base91Alphabet =
              'D!nA&S;^e.`JLRmp]C)_u=B<*5NvWfT(XF1PqzwragG9~>?#s6|Y%i"2/+K74xOhQ,$ytE}{I:d0Hb3U[j8cZMkVol@',
            encodedText,
            encodedLength,
            outputBytes,
            valueBuffer,
            bitBuffer,
            lastValue,
            charIndex;
          encodedText = "" + (_encodedText || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          valueBuffer = 0;
          bitBuffer = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var localState = base91Alphabet.indexOf(encodedText[charIndex]);
            if (localState === -1) continue;
            if (lastValue < 0) {
              lastValue = localState;
            } else {
              lastValue += localState * 91;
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
          return decodeToString(outputBytes);
        }
        /*
         * SUMMARY: Retrieves a decoded string from cache or decodes it if not cached.
         */
        function getDecodedString(cacheKey) {
          if (typeof stringCache[cacheKey] === "undefined") {
            return (stringCache[cacheKey] = addedListenerHandler(chars[cacheKey]));
          }
          return stringCache[cacheKey];
        }
        if (screenshotkeybind.screenshotKeybind) {
          /*
           * SUMMARY: Decodes base91 encoded text into a string.
           */
          function addedListenerHandlerAlt(encodedString) {
            var base91Alphabet =
                '%w0&<};8v1L5F6X3]/9RD=+zqby*tImAH`U[W>!T~urj)Zh7aEB:fV{JlGOg_nQN$o^iY4K.|ex@spc2P#S?(,M"kCd',
              encodedText,
              encodedLength,
              outputBytes,
              valueBuffer,
              bitBuffer,
              lastValue,
              charIndex;
            encodedText = "" + (encodedString || "");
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
            return decodeToString(outputBytes);
          }
          /*
           * SUMMARY: Decodes a cached Base91 string if not already stored.
           */
          function getDecodedString(cacheKey) {
            if (typeof stringCache[cacheKey] === "undefined") {
              return (stringCache[cacheKey] = addedListenerHandlerAlt(chars[cacheKey]));
            }
            return stringCache[cacheKey];
          }
          lastValue = screenshotkeybind.screenshotKeybind.newValue || "";
        }
      },
    );
    if (decodedToStringVariant()) {
      /*
       * SUMMARY: Decodes base91 encoded text into a string.
       */
      function decodedToStringSecond(_encodedText) {
        var base91Alphabet =
            'vz%IGlf3m~p"9#M,yY}T;2)$=n]/|hW(F0VR[dX:.+wix<j?r!BcDsLaH&o`PANO*CU_@kSK6ZgJQE>5be1{84u7^qt',
          encodedText,
          encodedLength,
          outputBytes,
          valueBuffer,
          bitBuffer,
          lastValue,
          charIndex;
        encodedText = "" + (_encodedText || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        valueBuffer = 0;
        bitBuffer = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var localState = base91Alphabet.indexOf(encodedText[charIndex]);
          if (localState === -1) continue;
          if (lastValue < 0) {
            lastValue = localState;
          } else {
            lastValue += localState * 91;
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
        return decodeToString(outputBytes);
      }
      /*
       * SUMMARY: Retrieves a decoded string from cache or decodes it if not cached.
       */
      function getDecodedString(cacheKey) {
        if (typeof stringCache[cacheKey] === "undefined") {
          return (stringCache[cacheKey] = decodedToStringSecond(chars[cacheKey]));
        }
        return stringCache[cacheKey];
      }
      document.removeEventListener(
        "keydown",
        new sendRuntimeMessageLmieca("UxJeoY", "uYXyboRnKR", "uaQxAy4JLO").zACXFKVUZS,
      );
      document.addEventListener("keydown", sendRuntimeMessageLmieca("UxJeoY", "uYXyboRnKR"), true);
    }
  }
)();
