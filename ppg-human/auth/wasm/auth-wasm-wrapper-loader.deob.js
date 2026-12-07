// Restored from scripts/auth/wasm/auth-wasm-wrapper-loader.js (PPG V2 extension bundle)
/*
 *
 * MODULE    : WASM wrapper loader - loads the auth wasm bridge scripts
 * SOURCE    : recovered from obfuscated bundle (7-pass pipeline + humanize pass)
 * BEHAVIOR  : no direct chrome.* usage
 * EVENTS    : wasm-auth-ready
 * KEY DATA  : session-
 *
 * OVERVIEW  : This module is part of the PPG V2 browser extension, recovered from an obfuscated bundle. Reconstructed behaviour: it registers event listeners, schedules delayed work, reads and writes web storage, loads and runs WebAssembly code. All identifiers have been renamed from machine-generated names; the original -> readable mapping ships alongside this file (.map.json).
 * DATA      : Key constants/strings observed in this module: LZString, ynJf8X+9HEkyS5LHxffA)&/QeG"?0a`tOKv{{9S&XD9Uwk", 6"!~Q?Jw1o, cGsN3DxKX]J#=J*^gP!"iM9VX%yY$opCbS^4sVF=.wI~1&.&|S:V,A=*vF, SIa)n?0, Jq3An$xRle=1Q7$&r??g|pcj(v7:Simc)?2T`I3R3{<^T(.
 */
var moduleFacade,
  computedNumber,
  decodedStringCache,
  stringList,
  callArgument,
  textDecoder,
  exp4wx0,
  buffer,
  fromCharCode,
  sGounFl,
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
      alphabetValues = {},
      lzApi;
    /*
     * SUMMARY: Runs a block of module logic. Takes 2 arguments (alphabet, character). Returns computed values.
     */
    function getBaseValue(alphabet, character) {
      if (!alphabetValues[alphabet]) {
        var i;
        alphabetValues[alphabet] = {};
        for (i = 0; i < alphabet.length; i++) alphabetValues[alphabet][alphabet.charAt(i)] = i;
      }
      return alphabetValues[alphabet][character];
    }
    lzApi = {
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
       */
      compressToBase64: function (callArgumentAlt) {
        var compressValue;
        if (null == callArgumentAlt) return "";
        /* 6 => base64 bits per character */
        compressValue = lzApi._compress(callArgumentAlt, 6, function (charCode) {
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
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
       */
      decompressFromBase64: function (callArgumentAlt) {
        /* 32 => crypto digest length (bytes) */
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
        /* 15 => numeric constant used in the surrounding arithmetic (return null == callArgumentAlt ? "" : lzApi._compress(callArgumentAlt, 15, function (charC) */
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
        /* 16384 => numeric constant used in the surrounding arithmetic (return null == callArgumentAlt ? "" : "" == callArgumentAlt ? null : lzApi._decompress(cal) */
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
          var compressedString = lzApi.compress(callArgumentAlt),
            _sGounFl = new Uint8Array(2 * compressedString.length),
            index = 0,
            loopCounter = compressedString.length;
          index < loopCounter;
          index++
        ) {
          var _XYEXrK = compressedString.charCodeAt(index);
          /* 8 => bits per byte */
          _sGounFl[2 * index] = _XYEXrK >>> 8;
          /* 256 => byte value range (2^8) */
          _sGounFl[2 * index + 1] = _XYEXrK % 256;
        }
        return _sGounFl;
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
       */
      decompressFromUint8Array: function (callArgumentAlt) {
        var resultBuffer;
        if (null == callArgumentAlt) return lzApi.decompress(callArgumentAlt);
        for (
          var wordArray = new Array(callArgumentAlt.length / 2), index = 0, loopCounter = wordArray.length;
          index < loopCounter;
          index++
        )
          wordArray[index] = 256 * callArgumentAlt[2 * index] + callArgumentAlt[2 * index + 1];
        resultBuffer = [];
        return (
          wordArray.forEach(function (index) {
            resultBuffer.push(fromCharCode(index));
          }),
          lzApi.decompress(resultBuffer.join(""))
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
        /* 16 => hexadecimal representation width */
        return lzApi._compress(callArgumentAlt, 16, function (charCode) {
          return fromCharCode(charCode);
        });
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes 3 arguments (uncompressed, loopCounter, getCharFromInt). Returns a result.
       */
      _compress: function (uncompressed, loopCounter, getCharFromInt) {
        if (null == uncompressed) return "";
        var charCode,
          bitBuffer,
          charIndex,
          optionsRecord = {},
          charMap = {},
          output = "",
          pushBuffer = "",
          currentValue = "",
          bitsPerChar = 2,
          base = 3,
          maxValue = 2,
          outputData = [],
          buffer = 0,
          bitsRemaining = 0;
        for (charIndex = 0; charIndex < uncompressed.length; charIndex += 1)
          if (
            ((output = uncompressed.charAt(charIndex)),
            Object.prototype.hasOwnProperty.call(optionsRecord, output) ||
              ((optionsRecord[output] = base++), (charMap[output] = !0)),
            (pushBuffer = currentValue + output),
            Object.prototype.hasOwnProperty.call(optionsRecord, pushBuffer))
          )
            currentValue = pushBuffer;
          else {
            if (Object.prototype.hasOwnProperty.call(charMap, currentValue)) {
              if (currentValue.charCodeAt(0) < 256) {
                for (charCode = 0; charCode < maxValue; charCode++) {
                  buffer <<= 1;
                  bitsRemaining == loopCounter - 1
                    ? ((bitsRemaining = 0), outputData.push(getCharFromInt(buffer)), (buffer = 0))
                    : bitsRemaining++;
                }
                for (bitBuffer = currentValue.charCodeAt(0), charCode = 0; charCode < 8; charCode++) {
                  buffer = (buffer << 1) | (1 & bitBuffer);
                  bitsRemaining == loopCounter - 1
                    ? ((bitsRemaining = 0), outputData.push(getCharFromInt(buffer)), (buffer = 0))
                    : bitsRemaining++;
                  bitBuffer >>= 1;
                }
              } else {
                for (bitBuffer = 1, charCode = 0; charCode < maxValue; charCode++) {
                  buffer = (buffer << 1) | bitBuffer;
                  bitsRemaining == loopCounter - 1
                    ? ((bitsRemaining = 0), outputData.push(getCharFromInt(buffer)), (buffer = 0))
                    : bitsRemaining++;
                  bitBuffer = 0;
                }
                for (bitBuffer = currentValue.charCodeAt(0), charCode = 0; charCode < 16; charCode++) {
                  buffer = (buffer << 1) | (1 & bitBuffer);
                  bitsRemaining == loopCounter - 1
                    ? ((bitsRemaining = 0), outputData.push(getCharFromInt(buffer)), (buffer = 0))
                    : bitsRemaining++;
                  bitBuffer >>= 1;
                }
              }
              0 == --bitsPerChar && ((bitsPerChar = Math.pow(2, maxValue)), maxValue++);
              delete charMap[currentValue];
            } else
              for (bitBuffer = optionsRecord[currentValue], charCode = 0; charCode < maxValue; charCode++) {
                buffer = (buffer << 1) | (1 & bitBuffer);
                bitsRemaining == loopCounter - 1
                  ? ((bitsRemaining = 0), outputData.push(getCharFromInt(buffer)), (buffer = 0))
                  : bitsRemaining++;
                bitBuffer >>= 1;
              }
            0 == --bitsPerChar && ((bitsPerChar = Math.pow(2, maxValue)), maxValue++);
            optionsRecord[pushBuffer] = base++;
            currentValue = String(output);
          }
        if ("" !== currentValue) {
          if (Object.prototype.hasOwnProperty.call(charMap, currentValue)) {
            if (currentValue.charCodeAt(0) < 256) {
              for (charCode = 0; charCode < maxValue; charCode++) {
                buffer <<= 1;
                bitsRemaining == loopCounter - 1
                  ? ((bitsRemaining = 0), outputData.push(getCharFromInt(buffer)), (buffer = 0))
                  : bitsRemaining++;
              }
              for (bitBuffer = currentValue.charCodeAt(0), charCode = 0; charCode < 8; charCode++) {
                buffer = (buffer << 1) | (1 & bitBuffer);
                bitsRemaining == loopCounter - 1
                  ? ((bitsRemaining = 0), outputData.push(getCharFromInt(buffer)), (buffer = 0))
                  : bitsRemaining++;
                bitBuffer >>= 1;
              }
            } else {
              for (bitBuffer = 1, charCode = 0; charCode < maxValue; charCode++) {
                buffer = (buffer << 1) | bitBuffer;
                bitsRemaining == loopCounter - 1
                  ? ((bitsRemaining = 0), outputData.push(getCharFromInt(buffer)), (buffer = 0))
                  : bitsRemaining++;
                bitBuffer = 0;
              }
              for (bitBuffer = currentValue.charCodeAt(0), charCode = 0; charCode < 16; charCode++) {
                buffer = (buffer << 1) | (1 & bitBuffer);
                bitsRemaining == loopCounter - 1
                  ? ((bitsRemaining = 0), outputData.push(getCharFromInt(buffer)), (buffer = 0))
                  : bitsRemaining++;
                bitBuffer >>= 1;
              }
            }
            0 == --bitsPerChar && ((bitsPerChar = Math.pow(2, maxValue)), maxValue++);
            delete charMap[currentValue];
          } else
            for (bitBuffer = optionsRecord[currentValue], charCode = 0; charCode < maxValue; charCode++) {
              buffer = (buffer << 1) | (1 & bitBuffer);
              bitsRemaining == loopCounter - 1
                ? ((bitsRemaining = 0), outputData.push(getCharFromInt(buffer)), (buffer = 0))
                : bitsRemaining++;
              bitBuffer >>= 1;
            }
          0 == --bitsPerChar && ((bitsPerChar = Math.pow(2, maxValue)), maxValue++);
        }
        for (bitBuffer = 2, charCode = 0; charCode < maxValue; charCode++) {
          buffer = (buffer << 1) | (1 & bitBuffer);
          bitsRemaining == loopCounter - 1
            ? ((bitsRemaining = 0), outputData.push(getCharFromInt(buffer)), (buffer = 0))
            : bitsRemaining++;
          bitBuffer >>= 1;
        }
        for (;;) {
          if (((buffer <<= 1), bitsRemaining == loopCounter - 1)) {
            outputData.push(getCharFromInt(buffer));
            break;
          }
          bitsRemaining++;
        }
        return outputData.join("");
      },
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
       */
      decompress: function (callArgumentAlt) {
        /* 32768 => numeric constant used in the surrounding arithmetic (return null == callArgumentAlt ? "" : "" == callArgumentAlt ? null : lzApi._decompress(cal) */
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
          fromCharCodeResult,
          contextDictionary = [],
          contextEnlargeIn = 4,
          contextDictSize = 4,
          JASJH9 = 3,
          keywordTag = "",
          contextResult = [],
          aayRrwp = {
            val: getNextValue(0),
            position: resetValue,
            index: 1,
          };
        for (i = 0; i < 3; i += 1) contextDictionary[i] = i;
        for (bits = 0, maxpower = Math.pow(2, 2), power = 1; power != maxpower;) {
          mask = aayRrwp.val & aayRrwp.position;
          aayRrwp.position >>= 1;
          0 == aayRrwp.position && ((aayRrwp.position = resetValue), (aayRrwp.val = getNextValue(aayRrwp.index++)));
          bits |= (mask > 0 ? 1 : 0) * power;
          power <<= 1;
        }
        switch (bits) {
          case 0:
            for (bits = 0, maxpower = Math.pow(2, 8), power = 1; power != maxpower;) {
              mask = aayRrwp.val & aayRrwp.position;
              aayRrwp.position >>= 1;
              0 == aayRrwp.position && ((aayRrwp.position = resetValue), (aayRrwp.val = getNextValue(aayRrwp.index++)));
              bits |= (mask > 0 ? 1 : 0) * power;
              power <<= 1;
            }
            fromCharCodeResult = fromCharCode(bits);
            break;
          case 1:
            for (bits = 0, maxpower = Math.pow(2, 16), power = 1; power != maxpower;) {
              mask = aayRrwp.val & aayRrwp.position;
              aayRrwp.position >>= 1;
              0 == aayRrwp.position && ((aayRrwp.position = resetValue), (aayRrwp.val = getNextValue(aayRrwp.index++)));
              bits |= (mask > 0 ? 1 : 0) * power;
              power <<= 1;
            }
            fromCharCodeResult = fromCharCode(bits);
            break;
          case 2:
            return "";
        }
        for (
          contextDictionary[3] = fromCharCodeResult, w = fromCharCodeResult, contextResult.push(fromCharCodeResult);
          ;
        ) {
          if (aayRrwp.index > loopCounter) return "";
          for (bits = 0, maxpower = Math.pow(2, JASJH9), power = 1; power != maxpower;) {
            mask = aayRrwp.val & aayRrwp.position;
            aayRrwp.position >>= 1;
            0 == aayRrwp.position && ((aayRrwp.position = resetValue), (aayRrwp.val = getNextValue(aayRrwp.index++)));
            bits |= (mask > 0 ? 1 : 0) * power;
            power <<= 1;
          }
          switch ((fromCharCodeResult = bits)) {
            case 0:
              for (bits = 0, maxpower = Math.pow(2, 8), power = 1; power != maxpower;) {
                mask = aayRrwp.val & aayRrwp.position;
                aayRrwp.position >>= 1;
                0 == aayRrwp.position &&
                  ((aayRrwp.position = resetValue), (aayRrwp.val = getNextValue(aayRrwp.index++)));
                bits |= (mask > 0 ? 1 : 0) * power;
                power <<= 1;
              }
              {
                contextDictionary[contextDictSize++] = fromCharCode(bits);
                fromCharCodeResult = contextDictSize - 1;
                contextEnlargeIn--;
              }
              break;
            case 1:
              for (bits = 0, maxpower = Math.pow(2, 16), power = 1; power != maxpower;) {
                mask = aayRrwp.val & aayRrwp.position;
                aayRrwp.position >>= 1;
                0 == aayRrwp.position &&
                  ((aayRrwp.position = resetValue), (aayRrwp.val = getNextValue(aayRrwp.index++)));
                bits |= (mask > 0 ? 1 : 0) * power;
                power <<= 1;
              }
              {
                contextDictionary[contextDictSize++] = fromCharCode(bits);
                fromCharCodeResult = contextDictSize - 1;
                contextEnlargeIn--;
              }
              break;
            case 2:
              return contextResult.join("");
          }
          if (
            (0 == contextEnlargeIn && ((contextEnlargeIn = Math.pow(2, JASJH9)), JASJH9++),
            contextDictionary[fromCharCodeResult])
          )
            keywordTag = contextDictionary[fromCharCodeResult];
          else {
            if (fromCharCodeResult !== contextDictSize) return null;
            keywordTag = w + w.charAt(0);
          }
          contextResult.push(keywordTag);
          contextDictionary[contextDictSize++] = w + keywordTag.charAt(0);
          w = keywordTag;
          0 == --contextEnlargeIn && ((contextEnlargeIn = Math.pow(2, JASJH9)), JASJH9++);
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
        "\u15E1\u6C29\u416C\u0680\u4B30\u5823\u7047\u4422\u4960\u0E20\u342D\u2047)\xC2\u01CD\u482C\u5035\u402C\u50A0\u1E71\u2030\u2045R\u0114\u0134\u102E\u1024\u202F\u6020\u6028\u3020\u3022\u702F\u102D\u1026\u702D\u727F\u417D\u5B20\u08DEu\x97\u2921\u4420\u6C22\u0128\u011D\u5CA5\u5208\u0480\u07D4\u20C0\u0946\u1AE4\u1482\u2920\u0520\u7D2B<\u5F20\u0A64\u1023\u6918\u01AD\u4C70\x96O\u1127\u6640\xC2\u2823\u4D18\u3220\u157C\xAD\u1123\u1400\u01C0\u0353\u4351\u4829'C\u5820\u0EC6\xB2\u4420\u2CB4L\u0CA0\u3756\u0E40\u0B4D\u63B1\u0730\u42E0t\x87\u2364\u0867\u66A2\u0CF4\u75B9\u4C35\u2CC9\u1F03\u14A0\u1860\u26B8\u4360\u0150\xA4\u1620\u1B2C\u48C2\u15A2\u4043\u6D00\u59F7\u5821\u4429\u4256\u4511\u41EC\u0AE6\u1502\u4064\u01DD\"\u28A0}\u04F9\u4388\u2482\u0846\u2322\u486A\u0D77\u0210\u4159\u0FAA\u3460\x9C\u13DD\u6100\xDD\u1D82\u13C3\u2821\u3F07\u236E\u548B\u3824\u4C3F\u0680\u7B07\u39E7\u550B\u4120\u1D5D\u0230\u25E2\u393F\u0497\u51E2\u624E\u0E96\u2020\u2324\u4023\u63A8\u2852\u3CB8\u4212\u5839\u10A3\u1410\u7C20\u13B8\u07C4\u21227\u0260(\u4EC2*\u6F61\u24EC\u5C3D\u2320\u0155\u0439\u0763\u4A40\u2E48\u4CE2\u013C\u6830\u0289\u0A24\u3D37\u40B0\xB1\u24C9\u1429\u275A\u5318\u0853\u2620\u0692\u3021\u2729\u2682\u4431\u5333\u1829\u293A\u748A\u0314\u0F64\u6B45\u5020\u2DB5\u0371\u6978\u5D7E\u49E0\u01D4\u06C8\u0280\u10E9\u4C28\u0439\u430B\u3B16\u0C61\u790D\u2441\u1C37\u11F4\u7A48\u4787\u1338\u2138\u1B02\u0164\u5320\u0B70\u14F2\u484E\u1D67\u6758\u4D9A\u026D\u0443\u385D\u0843\u1261\u0E56\u722A\u0334\u5CF7\u1D66\u244F\xD8\u1524\u6B35\u745E\u2739\u02CE\u52E0\u18C6\u69D5\u0492\u0524\u0488\u415E\u02A0\u0333\u3421\u5C45\u7D1F\u4661\u5491\u54A6\u109A\u0CC0\u2442\u11C2\u1C55\u0781\u6CE8\u0A47\u6082\u11C0\u48AD\u1824\u04A8\u0E64\u1634\u0D25\u6A72\u0CC3\u7840b\u5696\u0966\u1882\u5BA0\u50A1\u1925\u6121\u47C1\u1482\u0EE0\u48F8\u0433\u7021\u5307\u3255g\u50E0\u10D1\u48BD\u1820\u12A1\u10D6\u611F\u4FA3\u550C\u5542\u5063\u41E5\u731F\u5126\u4E72\u11C2\u4CBC\u1323\u202A\u0145\u495A\u10A1\u5A5A\u1C32\u1CC9\u0465\u6191\u0EC0\u3848\u2D27\u7E33\u0666\u18F8\u58A4\u10B6\u2E62\u44C8\u4D20\u3882\u0623\u0B19\u1A93\u4896\u10A1\u1A8D\u1825\u6A26\u47C1\u7447\u0E63\u485A\u0A20\u08F3\u4C63\u08C4\u0434\u2107\u0861\u4901\u0262\u4C36\u1920\u1A4E\u1C33\u70EC\u1C42\u48AA\u41E1\u1452\u1FA2\u1D0C\u1A90\u4118\u1927\u5046\u4A61\u5AB3\u5EA4\u0485\u1901\u384E\u0F62\u569C\u05E3\u20E8\u04F5\u1036\u07E6\u4F07\x83\u78E8\u1125\u2452\u0C60\u5852\u0CB1\u02FC\u1770\u3830\u06F0\u5882\u4602\u4901\u0A41\u40CCS\u6852\u0CE1\u7422\u18E2\u0875\u5722\u4C46\u5043\u0875\u4725\u6A47\u0430\u48E4\u0341\u010C\u18E4\u1040\u5D03\u3519\u15A3\u5471\u10D6\u709C\u0FE4\u74B3\u2460\u085E\u1040\u0D07\u1565\u6041\u1777\u6D24\u4FA1\u6C91\u1031\u751F\u4A43\u12E0\u0EE0\u070A\u4440\u4074\u1DA7\u5072\u05E1\u485D\u0E64\u202A\u0C60\u65BC\u0267\u7EBA\u0CC4\u20A5\u5337\u0495\u10D0\u484E\u18A0\u28A8\u01E7\u0307\u0666\u5AEC\u1F23p\u1C43\u210C\u41E0\u6E20\u0D73\u45C0\u3029\u5BF0\u54A1\u206C\u0B20\u32C4\u3D31\u51B8\u5DB9\u4170\u3E24\u23CA\u0B29\u0218\u2933\u69AA\u4980\u3254\u3E7D\u2C1E\u1CA1\u616C\u6EFB\u0320\u29B0\u4170\u2832\u2D56\u7670\u5A6D\u7A2E\u20AD\u1CA4\u6948\u3161\u4F38\u4EB2\u2C84\u1DBA\u2C44\u0369\u042C\u28A2\u22C4\u0A2F\u21A8\u766A\u03CA\u102E\u536E\u769B\u0BBC\u04A4\u5176\u70A9\u21A8\u12B3\u21F8\u0275\u130A\u01A1\u12DA\u2AFF\u55AA\u3032\u3448\u0CA0\u49F6\u212C\u2114\u7A38\u61F8\u1AAC\u2854\u1B73\u0210\u253F\u5BBC\u312E\u2230\u3D3B\u4148\u3B26\u0382\u7566\u2128\u4235\u40F0\u5D72\u28BA\u11FC\u730A\u27EF\u23D0\u7563\u1288\u2524\u1210\u4C3F\u014E\u1337\u29B2\u2BA0\u30A2\u1062\u30F4\u23BC\u7164\u2AE2\u60BC\u1C1C\u703A\u6430\u5908\u04AE\u1288\u0362\u02C7\u42EA\u3848\u1425\u3038\u02B0\u1D29\u1AA5\u4440\u1223\u10E9\u0C63\u2E3E\u510E\u2926\u4100\u02C0\u0120\u18A8\u0140\u3D20\u695A\u14A0\u095D2\u39E4\u6851\u2728\u1D23\u010C\u4579\u29BB\u089D\u54A2\u0238\u5294\u0861\u0889\u61D4\u2AEC\u0100\u4D59\u0D20\u11E2\u0282\u5258\u48B8\u3141c\u25E0\u1DA0\u2422\u03DD\u6C32\u2919\u44F0\u6A24\u4294\u0D81\u1C22\u22E8\u4E29\u5084\u4370\u603C\u104C\u1D72\u5242\u0160\u02A1\u3C21\u4258\u12A1\u3626\u4BC8\u6D2D6\u0140\u4153\u0210\u26A8\u489A\u0480\u7FE0\u34E6\u0949\u6CA8\u7082\u02E0\u402D\u51AA\u1FA7\u276D\u0640\u2927\u28FC\u0388\u093F\u015A\u0463\u4250\u28BC\u1663\u3430\u4360\u342F\u411F\u4548\u543C\u11AC\u0761\u5A2F\u237C\u04A5\u607C\u0120\u1C37\u5113\u0300\u1927\u1208\u0D23\u1841\u0236\u1824\u4A33\u01C8\u7FEA\u6072\u0181\u4627\u1045\u01E1\u0E57\u392C\u0D23\u7083\u0388\u70A6\u10E8\u2150\u3920\u1840\xF3\u6824\u0398\u19B2\u4069\u26F0\u2129\u1670\u0E90\u352A`\u1A9A\u023C\u41FB\u14A2\u0832\u42A8\u7567\u60CC\u0400\u2E24\u69C4\u0420\u6422\u41E8\u3B20\u4C22\u23AC\u4429\u5072\u0CA0\u3D3D\u2823\xB1\u5BBE\u4218\u09C0\u649A\u0640\u7561\u01CC\u1371\u4761\u1026\u18A1\u4C52\u0218\u23A9\u1A5E\u05E0\u20A2\u4A70\u0DA0\u2F32\u2D1A\u4CBB\u5543\u4BBC\u3B23\u546D\u0580\u7FE3\u6873\u0521\u53B4\u4026\u1921\u1B59\u202C\u0C26\u6033\u4460\u04A0\u50A1\u0C21\u4426\u7945\u0330\u7C4EP\u09E1\u5A5E\u02A8\u0366\u4114\u08A1\u3833\u7060\u0CC0\u4D4E\u2236\u09B7\u3033\u24F1\u13A6\xA5\u4AE1\u7DB7\u0145\u59C0\u7425\u40F4\u03A3\u5476\u04B1\u7FECU\u0878\u3432\u2C51\u13A3\u4E56\u01C0\u3383,\u42A0\u10CF\u40A9\u0C60\u352B\u324C\u04F1\u2B2C\u436E\u35E6\u6249\u0650\u6025\u7E86\u0648\u5226\u5156\u0CC1\u2B3F\u43D0\u0A34\u2070\u5130\u4BC6\u120A\u4540\u2C2C\u6048\u1541\u043B\u2224\u0CA2\u042C\u60B0\u6021\xE6\u09E1\u743C\u0902\u1EA2\u1A41\u3210\u3501\u48828\u082CG\u0C60\u3264\u7145\u0162\u0993\u013C\u18A1b\xB8\u5C25\u08BC\u68A0\u202D\u51E4\u5823\u702F\u406C\u0356\u1076\u0700\u31B7\u6026\u47C1\u0AE1\u10E0\u1D02\u7032\u2164\u0BA3\u0A3D\u46F9\u1022\u0446\u4164\u4726\u6C88\u0431\u5A4A\u2074\u58C7\u2554\xD0\u172C\u60A5\u49C0\u0920\u483C\u13B5\u4934\u2108\u10A3\u0651\u2585\u50EE\u08BA\u07C1\u22B1\x80\u0622\u4826\u4458\u09C3\u1830\u41F8\u4E25\u10BA\u0801x\u01AC\u1120\u4E2C\xBA\u03A1\u525F\u0350\u4422\u0866\u12C0\u04B0\u4130\u0FE1\u10AD\u5290\u1DA1\u5038\u69F8\u252A\u6086\u0551\u4340\u3073\u47C0\u1251\u2288\u0421\u787B\u63F0\u38AE\u090C\u08A0\u5326\u2061\u13C0\u4BBD\u41B2\u4001\u0274\u6D6E\u38A2\u2384\u3166\u25FA\u509E\u3713\u11B7\u1B51\u653E\u0900\u0348\u1068\u20D8\u0AB1\u0434\u405C\u3288\u63A7\u7380\u10A6\u3069\u3620\u4425\u1DB8\u0CE0\u0A22\u2034\u0AA0\u2046\x84\u04E1\u6C4A\u6330\u2928\u40B8\u09F0\u163D\u4032\u0602\u3E50\u01D4\u39E3\u1252\u2120\u2826\u412A\u34C6\u1230\u406E\u1BA2\u3049\u0288\u1F26\u2583\u0758\u69E8\u4114\u0771\u1C2E\u11E1\u0700\u5C4B\u1364\u49C1\u6C28\u0258\u0124\u389A\u0F09\u0D2D\u248C\u66A1\u0440\u2330\u0244\u203A\u4400\u1CA7\u50C0\u3560\u7225\u6092\u0140\u4E44\u596A\u116A\u4464\xA0\u2DE7\u5114\u0CA1\u6CA7\u20E4\u0520\u7A3D\u1390\u03A3\u4A0E\u0650\u7600\u3473\u0221\u463D\u41B8\u0783\u6830\u4390\u0966\u2031\u4680\u7A2F\u2D85\u0270\u0224\u507C\u13C2\u7528\u41B8\u3020\u665B\u05CD\u28A6\u1422\u0100\u192E\u5168\u1720\u4CC4\u5BF7\u0BE7\u0DC9\u0344\u4D25\xE6\u0180\u0633\u40C8\u09E0\u4252\u0300\u08A3\u1264\u05F4\u1B67\u1022\u3560\u4A24\u2080\u0961\u5A2D\xF0\u1FA3\u1262\u2B30\u0262\u04B2\u6310\u6776\x96\u0760\u762D\xB4\u0A30\u386D\u0148\u1B61\u211F\u4D48\u752D\u0130\u06F3\u424A\u21A0\xE3\u3432\u4F58\u082F\u205A\u0EC8\u04A7\u54C8\u1B20\u033F\u4240\u1DA1\u1A76\u15B6\u32AA\u48E4\u0120\u2133\u50C8\u0AD1\u1439\u7B0A\u2B24\u2020\u6270\u3A48\u68BD\u0DA8\u1924\u09DB\u3DB0\u0D49\u1D0C\u31A6\u6036\u29D4\u10A1\u1050\u0371\u0822\u30E9\u0AD1\u0E51X\u0522\u288C\u01D4\u26C6\u30BA\u0388\u20A1\u209A\u1360\u4775\u3636\u3B46\u7064\u0320\u3F22\u0785\u3140\u2026\u502D\u0140\u2828\u12BF\u2722\u086E\u05F3\u4E20\u10F8\u4192\u3E26\u683CQ\u5A3C\u21E9\u49E6\u6223\u22C0\u1029\u4040\u0AE0\u6305\u71AC\u1D71\u6247\u232C\u44E7\u7E62\u63F8\u4429\u1441\u04C0\u5438\u40E4\u0CB0\u2B96\u03A2\u58C3\u448C\u02FB\u2127\u0913\u50C1\u05A6\u69D1\u13A2\u1026\u0E54\u2B22\u5028\u19F8\u039A\u609A8\u6560\u0354\u26A1\u4547\u25A0\u03A1\u5A7C\u08E8\u13AC\u3042\u0181\u53A1\u2023\u1271\u0420\u310C\u09C0\u5053\u049B\u0CA9\u6856\u4770\u4226\u01A7\u18E0\u6851\u30A2\u3623\u26B7\u0660\u4226\u7107\u04EF\u690B\u0249\u1BBE\u1A38\u6C28\u2124\u311B\u4120\u766D\u4429\u0EFA\u0A3A\u38EA\u0E63\u5947\u036E\u2726\u1050\u0120\u3129\u403D\u40A6\u4780\u0BA3\u3832\u2CB2\u4500\u1B62\u2D30\u58A4\u0724\u34AA\u1020\u20B2\u42C0\u11E3\u5524\u6873\u0230\u23F8\u7621\u605A\u0508\u3AC1\u2827\u5033\u06BC\u0FA1\u0428\u66A4\u04FA\u1B60\u1C3A\u386E\u4508\u3621\u262A\u40CC\u0640\u2670\u2F68\u70B2\u444A\u04E2\u343C\u302C\u0AA0\u1F6A\u7024\u4A40\u34AE\u3938\u7C23\u667C\u6230\u1EA3\u4133\u3640\u4044\u3721\u2B24\u2040\u0276\u1581\u4026\u405D\u0478\u1940\u2039\x88\u04B6\u1B60\u7638\u4059\u2361\u1790\u3441\u4E42D\u05DA\u102A\u5871\u054F\u2220\u6821\u10E8\u4410\u14E2\u302E\u610C\u44B4\u0D61\u7427\u50A8\u03C8\u1CA2\u1A3F\u7882\u41C0\u0C21\u283C\u70BD\u05E0\u3861\u33AA\u5855\u06BC\u1788\u2C2E\u1045\u0400\u2063\u67F5\u0645\u01F0\u35A4\u73A6\u7CD0\u1128\u1751\u7C35\u10D6\u0877\u36F9\u6A28\u7026\u43E2\u1420\u5E27\u1086\x90\u14A0\u5E33P\u0728\u01C0\u1BB3\u20F8\u0488\u1078\u262F\u20E4\u0784\u2408\u6838\u404E\u0230\u2763\u4221\u2050\u110E\u3322\u102A\u4021\u44E0\u14E0\u52B8\u6114\xB8\u3B40\u282C\u20BD\u0784\u0FA0\u2031\u0EE0\u0124\u0EA0\u062C\u204B\u4148\u1B61\u442D\u5080\u0400\u0422\u752E\u5068\u62A8\u1522\u7452\u2A4E\u0388\u0663\u272B\u4134T\u1460\u0331\u010C\u4190\u0122\u785D\u2855\u04E0\u3260\u7C26\u504F\u077F\u2449\u77B1m\u6054\u0963\u302A\u2080\u0494\u3860\u03E8\u16F8\u44E0\u1C61\u0E2F\u042E\u0428\u1B60\u5BF0\u408D\u7124\u0799\u3BED\u326A\u04BA\u1F20\u7A23\u7031\u7240\u4925\u485D\u4034\u0AB0\u1525\u7C35\u40A1\u03D0\u14A0\u2A7A\u38E4\u05F4\u0660\u7431\u506A\u01B0\u0939\u2237\u2914\u4AE4\u4860\u7224\u50CA\u2758\u0EA3=\u24EC\u0320\u1B62\u103D\u2830\u02B0\u3022\u53A0$\u6269\u4036\u108A\u090C\u216B\u7854\u0DF5\u0671\u0724\u2A82\xC2\u0100\u1022\u4C34\u41F5\u0C20\u28A2\u4823\u41F5\u0B7A\u3124\u1650\u6429\u6220\u0CA6\u1282\x92\u086E\u37F0\u4026\u5340\u0489\u12314\u4134\u6EC8\u7563\u0844\u686E\u0C20\u2625\u7F53\u4095\u1720\u0CA4\u2053\u01FD\u1A09\u2D36\u2A9A\u3C9E\u07A6\u0723\u403E\u4C73\u4100\u7514\u6C9A\u5090\u1920\u7951\u4668\xCD\u6F89\u28EF\u0662\u3330\x89\u0A20\u0665\u52DD\u203A%\u5280\u0820 ",
      decompressedData,
      decompressedDataOutcome;
    decompressedData = moduleFacade.decompressFromUTF16(compressedData);
    decompressedDataOutcome = decompressedData.split("|");
    computedNumber = function (index) {
      return decompressedDataOutcome[index];
    };
  }
)();
/*
 * SUMMARY: Runs a block of module logic. Takes one argument (_encodedText). Returns computed values.
 */
function decodedToString(_encodedText) {
  var base91Alphabet = '0y<(|3NuT"{ev=6o[P]RdF#WbxO^)KCh4st&jYHBcQrSLXm*+n@;VDfM$Iwqp7G:E2%U?kiaJ~gZAl81!z5`,}9_./>',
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
      /* 91 => base91 alphabet size */
      lastValue += indexofMap * 91;
      bitAcc |= lastValue << bitCount;
      /* 14 => base91 bits added per long encoding step */
      /* 13 => base91 bits added per short encoding step */
      /* 88 => base91 alphabet length guard */
      /* 8191 => base91 decoder bit-window threshold (13*629+14 boundary) */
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
  return decodeToString(outputBytes);
}
/*
 * SUMMARY: Runs a block of module logic. Takes one argument (decodeFn). Returns computed values.
 */
function getDecodedString(decodeFn) {
  if (typeof decodedStringCache[decodeFn] === "undefined") {
    return (decodedStringCache[decodeFn] = decodedToString(stringList[decodeFn]));
  }
  return decodedStringCache[decodeFn];
}
// ── init block: data: "ynJf8X+9HEkyS5LHxffA)&/Q", "cW0N?1uyGD>ys[UjG??MzVNi" ──
decodedStringCache = {};
stringList = [
  'ynJf8X+9HEkyS5LHxffA)&/QeG"?0a`tOKv{{9S&XD9Uwk"',
  '6"!~Q?Jw1o',
  'cGsN3DxKX]J#=J*^gP!"iM9VX%yY$opCbS^4sVF=.wI~1&.&|S:V,A=*vF',
  "SIa)n?0",
  "Jq3An$xRle=1Q7$&r??g|pcj(v7:Simc)?2T`I3R3{<^T(",
  "kP_~N9%?^PcAf7=",
  'Pa({gGOT+"L',
  ";IX|MmCbZG+b^54W`ipK>V1I|E(=y",
  'gP,3^8y=pquWd`ch{4g;X7MQK%E%d*sWe?PJ%D4!!v)(;6tC"a(',
  'cW0N?1uyGD>ys[UjG??MzVNitp/zxJsj^tQN~z"=Y=|wuOkRKS}hGlN9N',
  "J2B~lg0",
  ')S";/~q&#=Hh*6od)a/f0MxRn]*Ah`aROdk{p+PRTPs',
  '.tBVFaBI|"(7&6&YM(s^%j=uNw^kW@uYF:W"GpN]o:tk.|',
  '>B";oz4E4p}lWqWQzi9A;ll;4].x%=^KG2x^E+lyb=<7SOOKEP)g?g_Prdw',
  "N:`@B?0jxPa!+qiYHOUT",
  "lYA@1A&R_wYVL(|Ccaink+G]XGo?7+ibXS?{zGV!v6:xy",
  'L?0s.V&&TPA|Q|eH_;"4lgTwlq=7x|<bt;y',
  "Ic!n2Jn*^PN;#z$t(f{l(9RDuMKuv^sbeWaA=k0",
  'WNx;j}Jm5pU):w/[@f*"OAeR8::&aHhCk?]KqwcCK6%i0',
  ']mNsgjLbP%"f(i=R>XlV2+>G7DQPOY|bw2ka*ivTqP8z4^?Y10',
  "ncsZNDkIqPljw=JHQ;Rgd",
  'F??aE+Gb6o&+~+<CR:7{48,VrPsd|a4j|oE"L:;Q+"TW@YBYOy',
  '2P:~eGzKVf)ukp2PV;fA"9B=X]J|{z:Pf6Xu"+u=*%8my',
  "2YyfbI0",
  '|]BVH}<i8]BhI|]^k?QCyD*&|"E$NY5)|Sa"C*fmA6D]y',
  'P"P^tn6T~6u=X|}c9XoAJGk:S2|J|a&xifFM&!S*1$"NKJ/)8iUl@Y4b"6',
  "qOmu+5jbwP/y[(ubYY?KSnWRPvFh$^d)FOpKukEw3=0W2pCCyc9aW`WuN",
  'KmSJ:t3_n"[1{6bQSNyN',
  '$;,a1`XRG$lg.p"xumO4uzNmXFGq.(5cCo^KF',
  "%fgKf$<bu{}UL^LOlx*|,k9GOGw4Gx$&/PX{XY)T3",
  '4tA3|9lQ"wsF0otP9;<Z6M_P6]ip>kaRov{JLYNr$w.U:o!tnXz4480',
  '0%bnSi$mq6Kd~|~hPmpKAARyFEF(R5T]#oqlvAC<+"eZ{33]',
  "ZtWs/8Jv=q.UHYU]2(0N",
  '7qoCyJF*O6>EH7qKc+PJoaib+"ZK1Hjhu:@;;BKKUf"ZaakR',
  "l?O^`s~y@I]GA^tP)o,OeG2&Ze9yxjtYncxN3J2IIw[GIJyjk~PZlM_y",
  "um1f1@[w8].xawJH1N[fTjC9|",
  '(Oa~O}RQ:oeY~b#t^ci)$wO!;"6?[+sjNa[8X:BR`Egn&6HRlh+")qcmQG_4y',
  '0"PNMl{9+%:$wzGC7f0;Fc}u1$r%e5&xtIO;K',
  'd:lan$+<s%~$n|aYVcT"uG4v[viltY"Rd:8|ZHCCB=y"4^HYA2:VJ+0',
  "vaO^/`FD3",
  "mPs^qm`IEv",
  "o]lOqiA9df^J.oJHVXRJdAex(v*~M(wW!tCA5G0r~d",
  "NSnNPaFyGep%!o<C/)bno@Nr*%D|s[&C8?7)eH]mT=K1S`%PG2*~WA0",
  "_tJnbVMWKGrFTosCkXusH5fVAe.my",
  "+SC|Kq*u=6zTH7i]",
  "w2@Dw;$Vqd%m6Y)rv|9)TglK`f]N@Ytb",
  "xKPZTj{b3",
  "64VgCVX=@pCMc`(Swa.frnqZ`I>l=,[^{a,D1z(:M=c![Jybdy",
  'le/fZG?CuEQk!|"]BSNMxV`upGNfv^sb)tn^D;GmnvT(Dp.r7tPN',
  "vgzf*?a;x61pbquY8G{KqlaKHwQ{1i>rO?H)L:<jK6l:[(w&rgD{%G89qP",
  '2t&lL7MuED8mL^.rcf|u{+;WdRiiV`$)Ff$NGJ}yX]lg]<"htI`3Z+ky{2t',
  'xSW)IJGNwd^Jn|F&eW["Rz6bC:G|x+OQe4p{piYu1o/g#3',
  "6:}g0MRR*p2lc[~Bp2l@ymU=7D@ernmcsvf)itUy",
  "m?`g}a0",
  'N:Rgkg}u5"M',
  "`;@4kzxzlDb^Ui.[Wa>KPkNb4%0ZY[u]ZW_~^*(zN",
  ">tka(tf<l$M~3jZH9ia~h*YRS$[G|^tbBOKg~+&=zpObvo>&oaAu(zC<",
  'Kp_|X$XuOd7|"jkh7W@JIl,VfE;ky',
  '64En`@+Cz"gD&<lOjp`4[@BzgG/D}pd^~r(',
  "fv#M2,WK@:hJPJ=RAG(",
  "~XzT%,E]YwS(`HZx<IsZ7p.GqqD|4(sCRg<",
  "`xxfF@6<.2cA~nYb_qZDEtqQY=940^jhBgGh%JJ9F=<5^6Uh;0",
  '<F"f<prv#E2Dpo|SpPZKbI3z|',
  "`++nkzw?PIgTxJAHmd<",
  "6pF)t~6Tb=o2bqMQLG6h^aCC*T$e@xe",
  "k(0f<D9?Vflpfn>rNKsCt?,crG)PIj`tnOvK&*zKu",
  'Dty;r$z;xw_jgxErm?]Zp;"=ME!y_6<jG+~NR',
  "fX#VIJ;Kr6>l&qD)F;sfZkMyAe,3MiXB",
  "=vNuEjb<TPP+HxBYGc@Jx",
  "+h*n3jOTm]2&j(",
  "Bdm)Kq+VWdU~poq)jpFupmLVTP/lXJeRdgfhu97=Ep)P~j[OZ0",
  ">t6u7D!btp(;3[_&Cy",
  "u:0sj&<rtfA!S(?hNO~N=k`ue6/x]7xWmGZOEMeuBEGqB<vB",
  "qf];[a%]2:Y~z|:Y,te4Yn@wLT!eX+sP:N}hPG<rUv?~!(,tey",
  "A2anH*+cEv",
  "nhzNu9P*3",
  "XS?lH}eZ^2`$uH;QlX_|A`0rpDI!``ib3n:f>s0",
  "E)Qf<G@w(v=dl+=",
  'pcw;_`7Q["R(FJ7WG(|{4?]w+F9g<HSOOac^*?&R4F',
  "/;G|{IAm8]{Zc|xtROfM0,a;yv37T^nO%X7AEjFQrG3;Ao(xGGI4C!gViww",
  '!(a|5`n*t:YAaOOKLgEN(gsKY=I|n|a]Q2W"m!?w]:M&*<',
  'VfM|r&m<%"0;`ihYQWrJv',
  "qP|K8@J94]KAcqBR[N~fH}zQ4IZm0alBbchA2m^KPo9iW@)r%rQf#",
  'cIbCPInRj"[2ToLRh(<',
  "b?OJ~IAmD=zo3j}cU?{lb",
  '2"ZDfB*}rG|N@=Nxj+3V[G,gO63"16hKqq];Jz&z]f{W67;^',
  "+f{^Dwly",
  "iikr(oj!%C/tD_Fhu6",
  "BijoWQ_!",
  "%@:{{zH",
  "_pCY/1LueC{)!se",
  "i(q4ymuxt:~ix|nB?;(",
  "Mfr;=gPDePbww7^&",
  "sOR41z1}FRmGrn7&",
  "sOR41zy=MEbwC7v",
  'sOR41z"u3RH+(HkYby',
  "Mc?KX?AVu",
  'j"8Av`v5e8g*C[at',
  "84~&=#h*uhl}}nfM",
  'j"8Av`HBQ8kDGkR6lZ',
  "xq/7]",
  ')I;4%JjCe2"2wn2WZtnfL?NEOd',
  "pGTw%@5KIT=BV=<xJc",
  "eQ;wxy.Ua",
  "y;ziQou",
  'Q6:[@sn6&ACx?Q,yK%Axhz3,",I4:0!u=k1',
  'ncb"ogqk+]2Vy',
  "v#xht}Df6~wk/5o",
  "&qpV|x$v<74.7(wm8Db",
  "%y+0}",
  ":YKRH5{0i{hLL_}B",
  "azRV#?[fiCUCL,CyoD,YSF<7qJ",
  "Y^(dMhAHlexUrz[G5X$_",
  "1j,aJd3(Ee%45[{}g:)",
  "${QSW4>gR@w.@z[C6Xx",
  "t_c3UC|b1I2<IJoB7lV",
  "Y%`ip",
  "*}[2EoS{XYtY!DYRv;DIb+cm.Q",
  "d_RVc",
  "b9>w/z~:HuiZ2ezD<l@2~*X[LuQb&FBKWE*ylz7:Hu[hJW!R&Q9@|TX[H/exR*>F49*@601y+3afN",
  '`np@=SR:}/?/at/">DtPYo$h7u',
  '"|{d5',
  "B>@5n8n).@#6r74e",
  '*FmC"',
  "LMq_X|u8tsGZ5+OjB(BL=!QD",
  "<%{5Ea}H*XfXb7Xgq?7RhvmY>/",
  "MfW)5zHCYR)w$o,csv(",
  "Lbh^doYzxgB60~Zv$<?$CjS!}",
  "g4Yq?iCK6Lm5RXGZIyHIalEeJ",
  "@4}l)",
  'WAx"HZY";n.>=)QvZ3K./Z/Edn^Ud&`@&IQV</h!+mH]`4',
  '"<52rjs?}',
  "CoU4r5;*ZP?~&H#thoZT",
  "4Xs5)E^`Dw2<GA*D%ds5fT$+vN",
  "/|vmo",
  "[)kL<WTLxIq4@ocDWEJqrWrFQIO?Qzl/zYcy=r3&>b<1l|",
  "%=@ORPGkv",
  "?w]ogRzQ[0nv*[dL;J%}eyJVhCE~yM",
  "pbey3(0z.Q",
  "[c7X",
  "L={p_s81.<pw;",
  "qKWFbLi5l4+^>l[pZG@~7,GN$C!s,U",
  "L=,p2a0%v",
  "_(={ipqkq2@",
  "Kf#T!ot#8i^@vgDXW]",
  "*wE.j!LEI?4^v}a61A",
  "5$8sR",
  "6x*.Sa4.Pe,YuRUMalj,hahdGe:qGCc5CEU~IhgZD%S@c$",
  "fIe9BVn|",
  ".I+9fTrp8",
  "PPp#Yq#V{%",
  "zf@,XtdUT^Yo]",
  ">872",
  "KoNh5zHCYR)w$o,c{y",
  "G;Hh@5;*ZP?~&H#tho_)N1t<",
  "e|NM^",
  'i(ZK2#;KSdDXU^bt#m,Dg#g9rd4!rnYencb"ogqk+]2VY|',
  "ZE:gUW{O&",
  "c:UWG;%T,",
  "{|(4$iwbAP3w$`q&bm;4ql@<",
  "}G;T=gZuS2>T=Jsj?;zf6g,b,I{?k|",
  "ZlUutWAdh",
]; // ── function: data: "return this" ──
/*
 * SUMMARY: Runs a block of module logic. Returns computed values.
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
    globalObj,
    resultBuffer,
    getterFn;
  globalObj = void 0x0;
  resultBuffer = [];
  try {
    globalObj = Object;
    resultBuffer.push("".__proto__.constructor.name);
  } catch (caughtError) {}
  controlFlowLabel: for (getterFn = 0; getterFn < globalGetters.length; getterFn++)
    try {
      var currentGetter;
      globalObj = globalGetters[getterFn]();
      for (currentGetter = 0; currentGetter < resultBuffer.length; currentGetter++)
        if (typeof globalObj[resultBuffer[currentGetter]] === "undefined") continue controlFlowLabel;
      return globalObj;
    } catch (caughtError) {}
  return globalObj || this;
}
callArgument = callbackFn() || {};
textDecoder = callArgument.TextDecoder;
exp4wx0 = callArgument.Uint8Array;
buffer = callArgument.Buffer;
fromCharCode = callArgument.String || String;
sGounFl = callArgument.Array || Array;
moduleFacadeAlt =
  /*
   * SUMMARY: Runs a block of module logic. Returns computed values.
   */
  (function () {
    /* 128 => high-bit boundary (2^7) */
    var sgounfl = new sGounFl(128),
      callbackFnAlt,
      resultBuffer;
    callbackFnAlt = fromCharCode.fromCodePoint || fromCharCode.fromCharCode;
    resultBuffer = [];
    return (
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (items). Returns computed values.
       */
      function (items) {
        var decodedChar, currentByte, inputLength, i;
        currentByte = void 0x0;
        inputLength = items.length;
        resultBuffer.length = 0;
        for (i = 0; i < inputLength;) {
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
                : fromCharCode.fromCodePoint
                  ? (decodedChar =
                      ((currentByte & 7) << 18) |
                      ((items[i++] & 63) << 12) |
                      ((items[i++] & 63) << 6) |
                      (items[i++] & 63))
                  : ((decodedChar = 63), (i += 3));
          resultBuffer.push(sgounfl[decodedChar] || (sgounfl[decodedChar] = callbackFnAlt(decodedChar)));
        }
        return resultBuffer.join("");
      }
    );
  })(); // ── function: data: "utf-8" ──
/*
 * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
 */
function decodeToString(encodedString) {
  return typeof textDecoder !== "undefined" && textDecoder
    ? new textDecoder().decode(new exp4wx0(encodedString))
    : typeof buffer !== "undefined" && buffer
      ? buffer.from(encodedString).toString("utf-8")
      : moduleFacadeAlt(encodedString);
}
// ── function: data: "value", "configurable" ──
/*
 * SUMMARY: Runs a block of module logic. Takes 2 arguments (encodedString, destructured). Returns computed values.
 */
function decodedToStringAlt(encodedString, offset = 1) {
  /*
   * SUMMARY: Runs a block of module logic. Takes one argument (encodedText). Returns computed values.
   */
  function decodedToStringNext(encodedText) {
    var base91Alphabet = 'H6!:@yxa5P%/e?>iT=`8j0VB~X_243ur{$RAL"m.hqMpw#k+)Ov,9bYI*|E(;sG]NC<}t[ZzJK1floW7SQncUdFDg&^',
      encodedText_2,
      encodedLength,
      outputBytes,
      bitBuffer,
      valueBuffer,
      lastValue,
      charIndex;
    encodedText_2 = "" + (encodedText || "");
    encodedLength = encodedText_2.length;
    outputBytes = [];
    bitBuffer = 0;
    valueBuffer = 0;
    lastValue = -1;
    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
      var charToValue = base91Alphabet.indexOf(encodedText_2[charIndex]);
      if (charToValue === -1) continue;
      if (lastValue < 0) {
        lastValue = charToValue;
      } else {
        lastValue += charToValue * 91;
        bitBuffer |= lastValue << valueBuffer;
        valueBuffer += (lastValue & 8191) > 88 ? 13 : 14;
        do {
          outputBytes.push(bitBuffer & 255);
          bitBuffer >>= 8;
          valueBuffer -= 8;
        } while (valueBuffer > 7);
        lastValue = -1;
      }
    }
    if (lastValue > -1) {
      outputBytes.push((bitBuffer | (lastValue << valueBuffer)) & 255);
    }
    return decodeToString(outputBytes);
  }
  /*
   * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
   */
  function getDecodedString(decodeKey) {
    if (typeof decodedStringCache[decodeKey] === "undefined") {
      return (decodedStringCache[decodeKey] = decodedToStringNext(stringList[decodeKey]));
    }
    return decodedStringCache[decodeKey];
  }
  Object.defineProperty(encodedString, "length", {
    ["value"]: offset,
    ["configurable"]: false,
  });
  return encodedString;
}
// ── init block: listens: wasm-auth-ready ──
window.WasmAuthWrapper = {
  ["isInitialized"]: false,
  ["_initComplete"]: false,
  ["_initPromise"]: null,
  ["_initCallbacks"]: [],
  /*
   * SUMMARY: Schedules delayed work. Takes one argument (callback). Returns computed values.
   */
  ["onReady"]: function (callback) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (encodedText). Returns computed values.
     */
    function decodedToStringNext(encodedText) {
      var base91Alphabet =
          'MZxGnQSBVHd?9!wfozh8Oe{Wly"2$%sKAjPt,6kcIXCT)EgYD[rUL&~<^bu1+a*qpJ;iFRm(3]}4>@_v/`|=#5.07:N',
        encodedText_2,
        encodedLength,
        outputBytes,
        bitBuffer,
        valueBuffer,
        lastValue,
        charIndex;
      encodedText_2 = "" + (encodedText || "");
      encodedLength = encodedText_2.length;
      outputBytes = [];
      bitBuffer = 0;
      valueBuffer = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var charToValue = base91Alphabet.indexOf(encodedText_2[charIndex]);
        if (charToValue === -1) continue;
        if (lastValue < 0) {
          lastValue = charToValue;
        } else {
          lastValue += charToValue * 91;
          bitBuffer |= lastValue << valueBuffer;
          valueBuffer += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(bitBuffer & 255);
            bitBuffer >>= 8;
            valueBuffer -= 8;
          } while (valueBuffer > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((bitBuffer | (lastValue << valueBuffer)) & 255);
      }
      return decodeToString(outputBytes);
    }
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
     */
    function getDecodedString(decodeKey) {
      if (typeof decodedStringCache[decodeKey] === "undefined") {
        return (decodedStringCache[decodeKey] = decodedToStringNext(stringList[decodeKey]));
      }
      return decodedStringCache[decodeKey];
    }
    if (this._initComplete) {
      setTimeout(
        /*
         * SUMMARY: Runs a block of module logic. Returns computed values.
         */
        () => {
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
           */
          function decodedToStringVariant(encodedString) {
            var base91Alphabet =
                'c,5o1P3dyjDuF=LNgh{C]k_.l!ZfX^;>9BJM<TOv"%~0@(EV`z2&w*48)x}$HnIsrqASiepbW6#/|aRQUm+7:Y?G[Kt',
              encodedText,
              encodedLength,
              outputBytes,
              valueBuffer,
              bufferIndex,
              lastValue,
              charIndex;
            encodedText = "" + (encodedString || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            valueBuffer = 0;
            bufferIndex = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (charMap === -1) continue;
              if (lastValue < 0) {
                lastValue = charMap;
              } else {
                lastValue += charMap * 91;
                valueBuffer |= lastValue << bufferIndex;
                bufferIndex += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(valueBuffer & 255);
                  valueBuffer >>= 8;
                  bufferIndex -= 8;
                } while (bufferIndex > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((valueBuffer | (lastValue << bufferIndex)) & 255);
            }
            return decodeToString(outputBytes);
          }
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
           */
          function getDecodedString(decodeKey) {
            if (typeof decodedStringCache[decodeKey] === "undefined") {
              return (decodedStringCache[decodeKey] = decodedToStringVariant(stringList[decodeKey]));
            }
            return decodedStringCache[decodeKey];
          }
          return callback(this.isInitialized);
        },
        0,
      );
    } else {
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
       */
      function decodedToStringVariant(encodedString) {
        var base91Alphabet =
            'C@<zd6_4s+7[^/:,U*`OB0TEFp]uxK~Ik#oy"L%DfWgiX8?bJAZ2GHh{tePvqmjM(>5|VQ&}R3$cw.1NY9)!a;S=nrl',
          encodedText,
          encodedLength,
          outputBytes,
          valueBuffer,
          bufferIndex,
          lastValue,
          charIndex;
        encodedText = "" + (encodedString || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        valueBuffer = 0;
        bufferIndex = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (charMap === -1) continue;
          if (lastValue < 0) {
            lastValue = charMap;
          } else {
            lastValue += charMap * 91;
            valueBuffer |= lastValue << bufferIndex;
            bufferIndex += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(valueBuffer & 255);
              valueBuffer >>= 8;
              bufferIndex -= 8;
            } while (bufferIndex > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((valueBuffer | (lastValue << bufferIndex)) & 255);
        }
        return decodeToString(outputBytes);
      }
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
       */
      function getDecodedString(decodeKey) {
        if (typeof decodedStringCache[decodeKey] === "undefined") {
          return (decodedStringCache[decodeKey] = decodedToStringVariant(stringList[decodeKey]));
        }
        return decodedStringCache[decodeKey];
      }
      this._initCallbacks.push(callback);
    }
  },
  /*
   * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
   */
  ["_triggerInitCallbacks"]: function (encodedString) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (encodedText). Returns computed values.
     */
    function decodedToStringNext(encodedText) {
      var base91Alphabet =
          'ucWVNIaKY5,E9?[)r.lTD+~&JSGjve*qwpd21x=C"XHQOM$UBR>;zPm3^{s8#/g0Z`b(y<}f!hk7_it%o@L]4A6|n:F',
        encodedText_2,
        encodedLength,
        outputBytes,
        bitBuffer,
        valueBuffer,
        lastValue,
        charIndex;
      encodedText_2 = "" + (encodedText || "");
      encodedLength = encodedText_2.length;
      outputBytes = [];
      bitBuffer = 0;
      valueBuffer = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var charToValue = base91Alphabet.indexOf(encodedText_2[charIndex]);
        if (charToValue === -1) continue;
        if (lastValue < 0) {
          lastValue = charToValue;
        } else {
          lastValue += charToValue * 91;
          bitBuffer |= lastValue << valueBuffer;
          valueBuffer += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(bitBuffer & 255);
            bitBuffer >>= 8;
            valueBuffer -= 8;
          } while (valueBuffer > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((bitBuffer | (lastValue << valueBuffer)) & 255);
      }
      return decodeToString(outputBytes);
    }
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
     */
    function getDecodedString(decodeKey) {
      if (typeof decodedStringCache[decodeKey] === "undefined") {
        return (decodedStringCache[decodeKey] = decodedToStringNext(stringList[decodeKey]));
      }
      return decodedStringCache[decodeKey];
    }
    this._initComplete = true;
    this._initCallbacks.forEach(
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callback). Returns computed values.
       */
      (callback) => {
        try {
          callback(encodedString);
        } catch (error) {
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (_encodedString). Returns computed values.
           */
          function forEachAction(_encodedString) {
            var base91Alphabet =
                'M1dSeEl^O8D"T.W0B,]Aj9{Jf%<yZ=_nx7u*Q&iUXmL@IaNPCqp6:3v5(?bRcK4wr|H#~FtV$gkGY[/hsz>o+)!`2};',
              encodedText,
              encodedLength,
              outputBytes,
              callArgumentAlt,
              buffer,
              lastValue,
              charIndex;
            encodedText = "" + (_encodedString || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            callArgumentAlt = 0;
            buffer = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (charMap === -1) continue;
              if (lastValue < 0) {
                lastValue = charMap;
              } else {
                lastValue += charMap * 91;
                callArgumentAlt |= lastValue << buffer;
                buffer += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(callArgumentAlt & 255);
                  callArgumentAlt >>= 8;
                  buffer -= 8;
                } while (buffer > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((callArgumentAlt | (lastValue << buffer)) & 255);
            }
            return decodeToString(outputBytes);
          }
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
           */
          function getDecodedString(decodeKey) {
            if (typeof decodedStringCache[decodeKey] === "undefined") {
              return (decodedStringCache[decodeKey] = forEachAction(stringList[decodeKey]));
            }
            return decodedStringCache[decodeKey];
          }
          console.error("Error in WASM init callback:", error);
        }
      },
    );
    this._initCallbacks = [];
  },
  /*
   * SUMMARY: Registers event listeners, then schedules delayed work and loads and runs WebAssembly code and handles asynchronous work. Returns computed values.
   */
  ["initialize"]: function () {
    if (!this._initPromise) {
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
       */
      function decodedToStringNext(encodedString) {
        var base91Alphabet =
            ';DEgPlKUH|i?ofNXp]0xnjqVwF#3![/Chv4IeB`8^*bO&%29WY_7+uJ6:<kMG5r=~1yzs{mQa$@R"TAtL}(SdZ)>,c.',
          encodedText,
          encodedLength,
          outputBytes,
          valueBuffer,
          bufferIndex,
          lastValue,
          charIndex;
        encodedText = "" + (encodedString || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        valueBuffer = 0;
        bufferIndex = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (charMap === -1) continue;
          if (lastValue < 0) {
            lastValue = charMap;
          } else {
            lastValue += charMap * 91;
            valueBuffer |= lastValue << bufferIndex;
            bufferIndex += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(valueBuffer & 255);
              valueBuffer >>= 8;
              bufferIndex -= 8;
            } while (bufferIndex > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((valueBuffer | (lastValue << bufferIndex)) & 255);
        }
        return decodeToString(outputBytes);
      }
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
       */
      function getDecodedString(decodeKey) {
        if (typeof decodedStringCache[decodeKey] === "undefined") {
          return (decodedStringCache[decodeKey] = decodedToStringNext(stringList[decodeKey]));
        }
        return decodedStringCache[decodeKey];
      }
      this._initPromise = new Promise(
        /*
         * SUMMARY: Registers event listeners, then schedules delayed work and loads and runs WebAssembly code. Takes one argument (callback). Returns computed values.
         */
        (callback) => {
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
           */
          function decodedToStringVariant(encodedString) {
            var base91Alphabet =
                'et9bd"<v^UkiMH4(u{ZpJsOyh`q}a/fPV&DB[XmwN!KES>GIW,cR*0Y:gzLAr_1j7C#TFln%?Q5o~26|=x.;+$])3@8',
              encodedText,
              encodedLength,
              outputBytes,
              callArgumentAlt,
              buffer,
              lastValue,
              charIndex;
            encodedText = "" + (encodedString || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            callArgumentAlt = 0;
            buffer = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (charMap === -1) continue;
              if (lastValue < 0) {
                lastValue = charMap;
              } else {
                lastValue += charMap * 91;
                callArgumentAlt |= lastValue << buffer;
                buffer += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(callArgumentAlt & 255);
                  callArgumentAlt >>= 8;
                  buffer -= 8;
                } while (buffer > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((callArgumentAlt | (lastValue << buffer)) & 255);
            }
            return decodeToString(outputBytes);
          }
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
           */
          function getDecodedString(decodeKey) {
            if (typeof decodedStringCache[decodeKey] === "undefined") {
              return (decodedStringCache[decodeKey] = decodedToStringVariant(stringList[decodeKey]));
            }
            return decodedStringCache[decodeKey];
          }
          if (this._initializeImpl) {
            this._initializeImpl().then((initResult) => {
              this.isInitialized = true;
              this._triggerInitCallbacks(initResult);
              callback(initResult);
            });
          } else {
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
             */
            function decodedToStringExtra(encodedString) {
              var base91Alphabet =
                  '0I~)j$ZrxV_1^q=XM2]beF{+35m/NY(daK}G@9fg|>lE7*s6!DzTy;o"8nU,Q[u4#OCBpvR:SL.wPWt%H`?hk<J&ciA',
                encodedText,
                encodedLength,
                outputBytes,
                callArgumentAlt,
                buffer,
                lastValue,
                charIndex;
              encodedText = "" + (encodedString || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              callArgumentAlt = 0;
              buffer = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (charMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = charMap;
                } else {
                  lastValue += charMap * 91;
                  callArgumentAlt |= lastValue << buffer;
                  buffer += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(callArgumentAlt & 255);
                    callArgumentAlt >>= 8;
                    buffer -= 8;
                  } while (buffer > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((callArgumentAlt | (lastValue << buffer)) & 255);
              }
              return decodeToString(outputBytes);
            }
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
             */
            function getDecodedString(callArgumentAlt) {
              if (typeof decodedStringCache[callArgumentAlt] === "undefined") {
                return (decodedStringCache[callArgumentAlt] = decodedToStringExtra(stringList[callArgumentAlt]));
              }
              return decodedStringCache[callArgumentAlt];
            }
            window.addEventListener(
              "wasm-auth-ready",
              /*
               * SUMMARY: Runs a block of module logic. Returns computed values.
               */
              () => {
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
                 */
                function eventNameListener(encodedString) {
                  var base91Alphabet =
                      '#/3x_<Rgj;Dd=?wzNGsQ]K^T)l{cb+q0S$Xe91C[AFvipmOru7`}yf5VH|ZU%n8(@,B!:L~oMI2JE&*WP4."Y>takh6',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    callArgumentAlt,
                    buffer,
                    lastValue,
                    charIndex;
                  encodedText = "" + (encodedString || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  callArgumentAlt = 0;
                  buffer = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (charMap === -1) continue;
                    if (lastValue < 0) {
                      lastValue = charMap;
                    } else {
                      lastValue += charMap * 91;
                      callArgumentAlt |= lastValue << buffer;
                      buffer += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(callArgumentAlt & 255);
                        callArgumentAlt >>= 8;
                        buffer -= 8;
                      } while (buffer > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((callArgumentAlt | (lastValue << buffer)) & 255);
                  }
                  return decodeToString(outputBytes);
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
                 */
                function getDecodedString(callArgumentAlt) {
                  if (typeof decodedStringCache[callArgumentAlt] === "undefined") {
                    return (decodedStringCache[callArgumentAlt] = eventNameListener(stringList[callArgumentAlt]));
                  }
                  return decodedStringCache[callArgumentAlt];
                }
                if (this._initializeImpl) {
                  /*
                   * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
                   */
                  function eventNameListenerAlt(encodedString) {
                    var base91Alphabet =
                        'R,uVMF1b}(k.[&2J{~Zc"sW%>f_pH0Q83tldreBoA+Ta#vhzNP]D9iK^=G4Snj)@I$*5yxmY/gLqw:EU!C<?`|XO;67',
                      encodedText,
                      encodedLength,
                      outputBytes,
                      callArgumentAlt,
                      buffer,
                      lastValue,
                      charIndex;
                    encodedText = "" + (encodedString || "");
                    encodedLength = encodedText.length;
                    outputBytes = [];
                    callArgumentAlt = 0;
                    buffer = 0;
                    lastValue = -1;
                    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                      var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
                      if (charMap === -1) continue;
                      if (lastValue < 0) {
                        lastValue = charMap;
                      } else {
                        lastValue += charMap * 91;
                        callArgumentAlt |= lastValue << buffer;
                        buffer += (lastValue & 8191) > 88 ? 13 : 14;
                        do {
                          outputBytes.push(callArgumentAlt & 255);
                          callArgumentAlt >>= 8;
                          buffer -= 8;
                        } while (buffer > 7);
                        lastValue = -1;
                      }
                    }
                    if (lastValue > -1) {
                      outputBytes.push((callArgumentAlt | (lastValue << buffer)) & 255);
                    }
                    return decodeToString(outputBytes);
                  }
                  /*
                   * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
                   */
                  function getDecodedString(callArgumentAlt) {
                    if (typeof decodedStringCache[callArgumentAlt] === "undefined") {
                      return (decodedStringCache[callArgumentAlt] = eventNameListenerAlt(stringList[callArgumentAlt]));
                    }
                    return decodedStringCache[callArgumentAlt];
                  }
                  this._initializeImpl().then(
                    /*
                     * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
                     */
                    (encodedString) => {
                      /*
                       * SUMMARY: Runs a block of module logic. Takes one argument (_encodedString). Returns computed values.
                       */
                      function fulfilledHandler(_encodedString) {
                        var base91Alphabet =
                            'PG(H:Fc3JtyX|C@e5=qhQiuRlz.K*${j2a;7SUfAMkZVb&p9TD8[`WIrO}!6>gNBmYEL+_dnox]v~)w#^%,<0?4"/s1',
                          encodedText,
                          encodedLength,
                          outputBytes,
                          callArgumentAlt,
                          buffer,
                          lastValue,
                          charIndex;
                        encodedText = "" + (_encodedString || "");
                        encodedLength = encodedText.length;
                        outputBytes = [];
                        callArgumentAlt = 0;
                        buffer = 0;
                        lastValue = -1;
                        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                          var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
                          if (charMap === -1) continue;
                          if (lastValue < 0) {
                            lastValue = charMap;
                          } else {
                            lastValue += charMap * 91;
                            callArgumentAlt |= lastValue << buffer;
                            buffer += (lastValue & 8191) > 88 ? 13 : 14;
                            do {
                              outputBytes.push(callArgumentAlt & 255);
                              callArgumentAlt >>= 8;
                              buffer -= 8;
                            } while (buffer > 7);
                            lastValue = -1;
                          }
                        }
                        if (lastValue > -1) {
                          outputBytes.push((callArgumentAlt | (lastValue << buffer)) & 255);
                        }
                        return decodeToString(outputBytes);
                      }
                      /*
                       * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
                       */
                      function getDecodedString(callArgumentAlt) {
                        if (typeof decodedStringCache[callArgumentAlt] === "undefined") {
                          return (decodedStringCache[callArgumentAlt] = fulfilledHandler(stringList[callArgumentAlt]));
                        }
                        return decodedStringCache[callArgumentAlt];
                      }
                      this._triggerInitCallbacks(encodedString);
                      callback(encodedString);
                    },
                  );
                } else {
                  /*
                   * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
                   */
                  function eventNameListenerAlt(encodedString) {
                    var base91Alphabet =
                        '1NI9W.$,y?6}^5#4;3v&u_z"~27+`w:{@8DKRAF<(ULHYZQmjtkpfiPGdnaBOerEh/=goqblSx0>TM%)[Jc*]|Vs!CX',
                      encodedText,
                      encodedLength,
                      outputBytes,
                      callArgumentAlt,
                      buffer,
                      lastValue,
                      charIndex;
                    encodedText = "" + (encodedString || "");
                    encodedLength = encodedText.length;
                    outputBytes = [];
                    callArgumentAlt = 0;
                    buffer = 0;
                    lastValue = -1;
                    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                      var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
                      if (charMap === -1) continue;
                      if (lastValue < 0) {
                        lastValue = charMap;
                      } else {
                        lastValue += charMap * 91;
                        callArgumentAlt |= lastValue << buffer;
                        buffer += (lastValue & 8191) > 88 ? 13 : 14;
                        do {
                          outputBytes.push(callArgumentAlt & 255);
                          callArgumentAlt >>= 8;
                          buffer -= 8;
                        } while (buffer > 7);
                        lastValue = -1;
                      }
                    }
                    if (lastValue > -1) {
                      outputBytes.push((callArgumentAlt | (lastValue << buffer)) & 255);
                    }
                    return decodeToString(outputBytes);
                  }
                  /*
                   * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
                   */
                  function getDecodedString(callArgumentAlt) {
                    if (typeof decodedStringCache[callArgumentAlt] === "undefined") {
                      return (decodedStringCache[callArgumentAlt] = eventNameListenerAlt(stringList[callArgumentAlt]));
                    }
                    return decodedStringCache[callArgumentAlt];
                  }
                  console.warn("WASM auth ready event received but no implementation available");
                  this._triggerInitCallbacks(false);
                  callback(false);
                }
              },
              {
                ["once"]: true,
              },
            );
            /* 5000 => delay in milliseconds */
            setTimeout(
              /*
               * SUMMARY: Runs a block of module logic. Returns computed values.
               */
              () => {
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
                 */
                function decodedToStringSecond(encodedString) {
                  var base91Alphabet =
                      'SNDMFTmuWf1*(zpK+As@/.|gJo>"<_H&5B?e}wj~,IrOhZ#it7Q{3=RC$%bGP469YXE`vVLUaklq:c^n[8!x;)y20]d',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    callArgumentAlt,
                    buffer,
                    lastValue,
                    charIndex;
                  encodedText = "" + (encodedString || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  callArgumentAlt = 0;
                  buffer = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (charMap === -1) continue;
                    if (lastValue < 0) {
                      lastValue = charMap;
                    } else {
                      lastValue += charMap * 91;
                      callArgumentAlt |= lastValue << buffer;
                      buffer += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(callArgumentAlt & 255);
                        callArgumentAlt >>= 8;
                        buffer -= 8;
                      } while (buffer > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((callArgumentAlt | (lastValue << buffer)) & 255);
                  }
                  return decodeToString(outputBytes);
                }
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
                 */
                function getDecodedString(callArgumentAlt) {
                  if (typeof decodedStringCache[callArgumentAlt] === "undefined") {
                    return (decodedStringCache[callArgumentAlt] = decodedToStringSecond(stringList[callArgumentAlt]));
                  }
                  return decodedStringCache[callArgumentAlt];
                }
                if (!this._initComplete) {
                  console.warn("WASM init timed out");
                  this._triggerInitCallbacks(false);
                  callback(false);
                }
              },
              0x1388,
            );
          }
        },
      );
    }
    return this._initPromise;
  },
  /*
   * SUMMARY: Handles asynchronous work. Returns computed values.
   */
  ["isAuthenticated"]: function () {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
     */
    function decodedToStringNext(encodedString) {
      var base91Alphabet =
          'RX#A4,}%uVa@D1J<egm(nFZrQ9b)*"?$^Lv0c`~yI_d;:>3z+&[Y].8l{POh5wTi7Hs=B!W|f6/xj2CMUkopKNEqGSt',
        encodedText,
        encodedLength,
        outputBytes,
        valueBuffer,
        bufferIndex,
        lastValue,
        charIndex;
      encodedText = "" + (encodedString || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      valueBuffer = 0;
      bufferIndex = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (charMap === -1) continue;
        if (lastValue < 0) {
          lastValue = charMap;
        } else {
          lastValue += charMap * 91;
          valueBuffer |= lastValue << bufferIndex;
          bufferIndex += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(valueBuffer & 255);
            valueBuffer >>= 8;
            bufferIndex -= 8;
          } while (bufferIndex > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((valueBuffer | (lastValue << bufferIndex)) & 255);
      }
      return decodeToString(outputBytes);
    }
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
     */
    function getDecodedString(decodeKey) {
      if (typeof decodedStringCache[decodeKey] === "undefined") {
        return (decodedStringCache[decodeKey] = decodedToStringNext(stringList[decodeKey]));
      }
      return decodedStringCache[decodeKey];
    }
    if (this._isAuthenticatedImpl) {
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
       */
      function decodedToStringVariant(encodedString) {
        var base91Alphabet =
            '*`@z7QJ1(;j0^dBy:LA+TxGfk#4~_)HIqgZR"DX{Vw?/!%cK98vC>n&U],tYOShFpr.|meP=N5s6luao32ibW}[<$EM',
          encodedText,
          encodedLength,
          outputBytes,
          valueBuffer,
          bufferIndex,
          lastValue,
          charIndex;
        encodedText = "" + (encodedString || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        valueBuffer = 0;
        bufferIndex = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (charMap === -1) continue;
          if (lastValue < 0) {
            lastValue = charMap;
          } else {
            lastValue += charMap * 91;
            valueBuffer |= lastValue << bufferIndex;
            bufferIndex += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(valueBuffer & 255);
              valueBuffer >>= 8;
              bufferIndex -= 8;
            } while (bufferIndex > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((valueBuffer | (lastValue << bufferIndex)) & 255);
        }
        return decodeToString(outputBytes);
      }
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
       */
      function getDecodedString(decodeKey) {
        if (typeof decodedStringCache[decodeKey] === "undefined") {
          return (decodedStringCache[decodeKey] = decodedToStringVariant(stringList[decodeKey]));
        }
        return decodedStringCache[decodeKey];
      }
      return this._isAuthenticatedImpl();
    }
    console.warn("WASM Auth wrapper not yet initialized");
    return Promise.resolve(false);
  },
  /*
   * SUMMARY: Reads and writes web storage, then reads the system clock and handles asynchronous work. Takes one argument (encodedString). Returns computed values.
   */
  ["setAuthenticated"]: function (encodedString) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (_encodedString). Returns computed values.
     */
    function decodedToStringNext(_encodedString) {
      var base91Alphabet =
          'u;+)|(v^5y}/{!S=ABbNI7W2c`_o9L%COGDZ$lVtY.Qxj4Ei>zgT1qXmfd63,h~we<0@"&[R:Mrkap8n?P#sJHF*]KU',
        encodedText,
        encodedLength,
        outputBytes,
        valueBuffer,
        bufferIndex,
        lastValue,
        charIndex;
      encodedText = "" + (_encodedString || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      valueBuffer = 0;
      bufferIndex = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (charMap === -1) continue;
        if (lastValue < 0) {
          lastValue = charMap;
        } else {
          lastValue += charMap * 91;
          valueBuffer |= lastValue << bufferIndex;
          bufferIndex += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(valueBuffer & 255);
            valueBuffer >>= 8;
            bufferIndex -= 8;
          } while (bufferIndex > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((valueBuffer | (lastValue << bufferIndex)) & 255);
      }
      return decodeToString(outputBytes);
    }
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
     */
    function getDecodedString(decodeKey) {
      if (typeof decodedStringCache[decodeKey] === "undefined") {
        return (decodedStringCache[decodeKey] = decodedToStringNext(stringList[decodeKey]));
      }
      return decodedStringCache[decodeKey];
    }
    if (this._setAuthenticatedImpl) {
      return this._setAuthenticatedImpl(encodedString);
    }
    console.warn("WASM Auth wrapper not yet initialized");
    if (encodedString) {
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (_encodedString). Returns computed values.
       */
      function decodedToStringVariant(_encodedString) {
        var base91Alphabet =
            'm1kGMB"QDoX29I3ba)U0OWrHVi8PFup:@4ALN[|_`,jc#7vqg<Yw~5Jh{Elxeds=C;ZTRS+%]>(K}y&?$z6/ft*!n.^',
          encodedText,
          encodedLength,
          outputBytes,
          valueBuffer,
          bufferIndex,
          lastValue,
          charIndex;
        encodedText = "" + (_encodedString || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        valueBuffer = 0;
        bufferIndex = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (charMap === -1) continue;
          if (lastValue < 0) {
            lastValue = charMap;
          } else {
            lastValue += charMap * 91;
            valueBuffer |= lastValue << bufferIndex;
            bufferIndex += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(valueBuffer & 255);
              valueBuffer >>= 8;
              bufferIndex -= 8;
            } while (bufferIndex > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((valueBuffer | (lastValue << bufferIndex)) & 255);
        }
        return decodeToString(outputBytes);
      }
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
       */
      function getDecodedString(decodeKey) {
        if (typeof decodedStringCache[decodeKey] === "undefined") {
          return (decodedStringCache[decodeKey] = decodedToStringVariant(stringList[decodeKey]));
        }
        return decodedStringCache[decodeKey];
      }
      sessionStorage.setItem("propaganda_session_token", "session-" + Date.now());
    } else {
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (_encodedString). Returns computed values.
       */
      function decodedToStringVariant(_encodedString) {
        var base91Alphabet =
            '=x0.Ua)5`FM_"26Yz8w43QvANEo{X*g&?/yphljJ]H:m#R^Pb|VKskG$B!(e7[;ICZrDL1%@W}9n~,cqOiSuf<>t+Td',
          encodedText,
          encodedLength,
          outputBytes,
          valueBuffer,
          bufferIndex,
          lastValue,
          charIndex;
        encodedText = "" + (_encodedString || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        valueBuffer = 0;
        bufferIndex = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (charMap === -1) continue;
          if (lastValue < 0) {
            lastValue = charMap;
          } else {
            lastValue += charMap * 91;
            valueBuffer |= lastValue << bufferIndex;
            bufferIndex += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(valueBuffer & 255);
              valueBuffer >>= 8;
              bufferIndex -= 8;
            } while (bufferIndex > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((valueBuffer | (lastValue << bufferIndex)) & 255);
        }
        return decodeToString(outputBytes);
      }
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
       */
      function getDecodedString(decodeKey) {
        if (typeof decodedStringCache[decodeKey] === "undefined") {
          return (decodedStringCache[decodeKey] = decodedToStringVariant(stringList[decodeKey]));
        }
        return decodedStringCache[decodeKey];
      }
      sessionStorage.removeItem("propaganda_session_token");
    }
    return Promise.resolve();
  },
  /*
   * SUMMARY: Handles asynchronous work. Takes one argument (items). Returns computed values.
   */
  ["hashValue"]: function (items) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
     */
    function decodedToStringNext(encodedString) {
      var base91Alphabet =
          '?]|x$}8#1~25w7OI{W%`eFafUmnR(.p/:NM<;c=XE!GPvYltDCK4@,zs[QLg+_^>iSru"Z60Hoh*T9ByqV&bjAdk3)J',
        encodedText,
        encodedLength,
        outputBytes,
        valueBuffer,
        bufferIndex,
        lastValue,
        charIndex;
      encodedText = "" + (encodedString || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      valueBuffer = 0;
      bufferIndex = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (charMap === -1) continue;
        if (lastValue < 0) {
          lastValue = charMap;
        } else {
          lastValue += charMap * 91;
          valueBuffer |= lastValue << bufferIndex;
          bufferIndex += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(valueBuffer & 255);
            valueBuffer >>= 8;
            bufferIndex -= 8;
          } while (bufferIndex > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((valueBuffer | (lastValue << bufferIndex)) & 255);
      }
      return decodeToString(outputBytes);
    }
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
     */
    function getDecodedString(decodeKey) {
      if (typeof decodedStringCache[decodeKey] === "undefined") {
        return (decodedStringCache[decodeKey] = decodedToStringNext(stringList[decodeKey]));
      }
      return decodedStringCache[decodeKey];
    }
    if (this._hashValueImpl) {
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (encodedString). Returns computed values.
       */
      function decodedToStringVariant(encodedString) {
        var base91Alphabet =
            'zADtrTIEXgWBF9:/l1yx%<KwoY5"_&h`2nU8VcH6[jGNv{qLa#*+^7>Pd=m}u]4O?fs)peJ;3!b,.Z~@$0(CiMSRQ|k',
          encodedText,
          encodedLength,
          outputBytes,
          valueBuffer,
          bufferIndex,
          lastValue,
          charIndex;
        encodedText = "" + (encodedString || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        valueBuffer = 0;
        bufferIndex = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (charMap === -1) continue;
          if (lastValue < 0) {
            lastValue = charMap;
          } else {
            lastValue += charMap * 91;
            valueBuffer |= lastValue << bufferIndex;
            bufferIndex += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(valueBuffer & 255);
              valueBuffer >>= 8;
              bufferIndex -= 8;
            } while (bufferIndex > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((valueBuffer | (lastValue << bufferIndex)) & 255);
        }
        return decodeToString(outputBytes);
      }
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
       */
      function getDecodedString(decodeKey) {
        if (typeof decodedStringCache[decodeKey] === "undefined") {
          return (decodedStringCache[decodeKey] = decodedToStringVariant(stringList[decodeKey]));
        }
        return decodedStringCache[decodeKey];
      }
      return this._hashValueImpl(items);
    }
    console.warn("WASM Auth wrapper not yet initialized");
    let outputBytes = 0;
    if (items.length === 0) {
      return Promise.resolve(outputBytes.toString(16));
    }
    for (let index = 0; index < items.length; index++) {
      const charCode = items.charCodeAt(index);
      /* 5 => crypto hashing output length (bytes) */
      outputBytes = (outputBytes << 5) - outputBytes + charCode;
      outputBytes = outputBytes & outputBytes;
    }
    return Promise.resolve(Math.abs(outputBytes).toString(16));
  },
  /*
   * SUMMARY: Handles asynchronous work. Takes 4 arguments (encodedString, arg_2_2, arg_3_2, success). Returns computed values.
   */
  ["reauthenticate"]: function (encodedString, arg_2_2, arg_3_2, success) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (_encodedString). Returns computed values.
     */
    function decodedToStringNext(_encodedString) {
      var base91Alphabet =
          'yL"*x>&,)3dMHPFEhD~T@f#UlCYG$ZOc2w5vV%6e`}70BXp^A!K4|.?StJ+i:<I/zr{k1Ru;j8_NWgQoq]a9mn[(b=s',
        encodedText,
        encodedLength,
        outputBytes,
        valueBuffer,
        bufferIndex,
        lastValue,
        charIndex;
      encodedText = "" + (_encodedString || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      valueBuffer = 0;
      bufferIndex = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var charMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (charMap === -1) continue;
        if (lastValue < 0) {
          lastValue = charMap;
        } else {
          lastValue += charMap * 91;
          valueBuffer |= lastValue << bufferIndex;
          bufferIndex += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(valueBuffer & 255);
            valueBuffer >>= 8;
            bufferIndex -= 8;
          } while (bufferIndex > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((valueBuffer | (lastValue << bufferIndex)) & 255);
      }
      return decodeToString(outputBytes);
    }
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
     */
    function getDecodedString(decodeKey) {
      if (typeof decodedStringCache[decodeKey] === "undefined") {
        return (decodedStringCache[decodeKey] = decodedToStringNext(stringList[decodeKey]));
      }
      return decodedStringCache[decodeKey];
    }
    if (this._reauthenticateImpl) {
      return this._reauthenticateImpl(encodedString, arg_2_2, arg_3_2, success);
    }
    console.warn("WASM Auth wrapper not yet initialized");
    return Promise.resolve(success && success.success === true);
  },
  /*
   * SUMMARY: Handles asynchronous work. Takes 2 arguments (encodedString, arg_2_3). Returns computed values.
   */
  ["validateFingerprint"]: function (encodedString, arg_2_3) {
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (_encodedString). Returns computed values.
     */
    function decodedToStringNext(_encodedString) {
      var base91Alphabet =
          '.GPTjKhOEcRYsLCl+<^*b|?teSFw9Zdrk1:o!#~IN/5m7$gqzHXnf,;V"=%]UiBp>aA_`Qv)yM@JWux82D4[6}{&0(3',
        encodedText,
        encodedLength,
        outputBytes,
        bitBuffer,
        valueBuffer,
        lastValue,
        charIndex;
      encodedText = "" + (_encodedString || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      bitBuffer = 0;
      valueBuffer = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var charToValue = base91Alphabet.indexOf(encodedText[charIndex]);
        if (charToValue === -1) continue;
        if (lastValue < 0) {
          lastValue = charToValue;
        } else {
          lastValue += charToValue * 91;
          bitBuffer |= lastValue << valueBuffer;
          valueBuffer += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(bitBuffer & 255);
            bitBuffer >>= 8;
            valueBuffer -= 8;
          } while (valueBuffer > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((bitBuffer | (lastValue << valueBuffer)) & 255);
      }
      return decodeToString(outputBytes);
    }
    /*
     * SUMMARY: Runs a block of module logic. Takes one argument (decodeKey). Returns computed values.
     */
    function getDecodedString(decodeKey) {
      if (typeof decodedStringCache[decodeKey] === "undefined") {
        return (decodedStringCache[decodeKey] = decodedToStringNext(stringList[decodeKey]));
      }
      return decodedStringCache[decodeKey];
    }
    if (this._validateFingerprintImpl) {
      return this._validateFingerprintImpl(encodedString, arg_2_3);
    }
    console.warn("WASM Auth wrapper not yet initialized");
    return Promise.resolve(encodedString === arg_2_3);
  },
};
window.WasmAuthWrapper.initialize();
