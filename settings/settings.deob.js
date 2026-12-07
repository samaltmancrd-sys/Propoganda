// Restored from scripts/settings/settings.js (PPG V2 extension bundle)
"use strict";

/*
 *
 * MODULE    : Settings page logic - preferences, hit stats, hcaptcha options
 * SOURCE    : recovered from obfuscated bundle (7-pass pipeline + humanize pass)
 * BEHAVIOR  : chrome.storage.local.get, chrome.storage.local, chrome.storage, chrome.storage.local.remove, chrome.storage.local.set, chrome.runtime.onMessage.addListener, chrome.runtime.onMessage, chrome.runtime, chrome.storage.local.clear, chrome.runtime.sendMessage
 * EVENTS    : DOMContentLoaded, click, change, input, keydown, auth:stateChanged
 * KEY DATA  : Card Copied, Card information copied to clipboard, hcaptcha_auto_open, hcaptcha_auto_solve, hcaptcha_click_delay_time, hcaptcha_solve_delay_time, hcaptcha_reload_delay_time, dashboard, cardList, email, AUTOHIT, settings-menu-trigger
 *
 */
var LZString,
  cell,
  decodedStringCache,
  cell_2,
  buildTextDecoderUint8Array,
  cell_3,
  cell_4,
  cell_5,
  buildFromCodePointFromCharCode,
  lydCaM,
  cell_6;
// ── lz-string compression library (vendored copy; canonical names applied) ──
LZString = (function () {
  var fromCharCode = String.fromCharCode,
    base64Alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
    uriSafeAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",
    value = {},
    lzApi;
  function getBaseValue(alphabet, character) {
    if (!value[alphabet]) {
      var _jfrQ;
      value[alphabet] = {};
      for (_jfrQ = 0; _jfrQ < alphabet.length; _jfrQ++) value[alphabet][alphabet.charAt(_jfrQ)] = _jfrQ;
    }
    return value[alphabet][character];
  }
  lzApi = {
    compressToBase64: function (input) {
      var cell_7;
      if (null == input) return "";
      cell_7 = lzApi._compress(input, 6, function (charCode) {
        return base64Alphabet.charAt(charCode);
      });
      switch (cell_7.length % 4) {
        default:
        case 0:
          return cell_7;
        case 1:
          return cell_7 + "===";
        case 2:
          return cell_7 + "==";
        case 3:
          return cell_7 + "=";
      }
    },
    decompressFromBase64: function (input) {
      return null == input
        ? ""
        : "" == input
          ? null
          : lzApi._decompress(input.length, 32, function (index) {
              return getBaseValue(base64Alphabet, input.charAt(index));
            });
    },
    compressToUTF16: function (input) {
      return null == input
        ? ""
        : lzApi._compress(input, 15, function (charCode) {
            return fromCharCode(charCode + 32);
          }) + " ";
    },
    decompressFromUTF16: function (input) {
      return null == input
        ? ""
        : "" == input
          ? null
          : lzApi._decompress(input.length, 0x4000, function (index) {
              return input.charCodeAt(index) - 32;
            });
    },
    compressToUint8Array: function (input) {
      for (
        var compressMap = lzApi.compress(input),
          _lydCaM = new Uint8Array(2 * compressMap.length),
          _YNJrD = 0,
          lengthMap = compressMap.length;
        _YNJrD < lengthMap;
        _YNJrD++
      ) {
        var charcodeatMap = compressMap.charCodeAt(_YNJrD);
        _lydCaM[2 * _YNJrD] = charcodeatMap >>> 8;
        _lydCaM[2 * _YNJrD + 1] = charcodeatMap % 256;
      }
      return _lydCaM;
    },
    decompressFromUint8Array: function (input) {
      var buildPushJoin;
      if (null == input) return lzApi.decompress(input);
      for (var array = new Array(input.length / 2), i = 0, lengthMap_2 = array.length; i < lengthMap_2; i++)
        array[i] = 256 * input[2 * i] + input[2 * i + 1];
      buildPushJoin = [];
      return (
        array.forEach(function (index) {
          buildPushJoin.push(fromCharCode(index));
        }),
        lzApi.decompress(buildPushJoin.join(""))
      );
    },
    compressToEncodedURIComponent: function (input) {
      return null == input
        ? ""
        : lzApi._compress(input, 6, function (charCode) {
            return uriSafeAlphabet.charAt(charCode);
          });
    },
    decompressFromEncodedURIComponent: function (input) {
      return null == input
        ? ""
        : "" == input
          ? null
          : ((input = input.replace(/ /g, "+")),
            lzApi._decompress(input.length, 32, function (index) {
              return getBaseValue(uriSafeAlphabet, input.charAt(index));
            }));
    },
    compress: function (input) {
      return lzApi._compress(input, 16, function (charCode) {
        return fromCharCode(charCode);
      });
    },
    _compress: function (uncompressed, bitsPerChar, getCharFromInt) {
      if (null == uncompressed) return "";
      var cell_9,
        cell_10,
        i,
        value_2 = {},
        value_3 = {},
        candidateWord = "",
        currentWord = "",
        _crbVfM = "",
        enlargeIn = 2,
        j = 3,
        cell_16 = 2,
        outputData = [],
        DtuIqQ = 0,
        bitPosition = 0;
      for (i = 0; i < uncompressed.length; i += 1)
        if (
          ((candidateWord = uncompressed.charAt(i)),
          Object.prototype.hasOwnProperty.call(value_2, candidateWord) ||
            ((value_2[candidateWord] = j++), (value_3[candidateWord] = !0)),
          (currentWord = _crbVfM + candidateWord),
          Object.prototype.hasOwnProperty.call(value_2, currentWord))
        )
          _crbVfM = currentWord;
        else {
          if (Object.prototype.hasOwnProperty.call(value_3, _crbVfM)) {
            if (_crbVfM.charCodeAt(0) < 256) {
              for (cell_9 = 0; cell_9 < cell_16; cell_9++) {
                DtuIqQ <<= 1;
                bitPosition == bitsPerChar - 1
                  ? ((bitPosition = 0), outputData.push(getCharFromInt(DtuIqQ)), (DtuIqQ = 0))
                  : bitPosition++;
              }
              for (cell_10 = _crbVfM.charCodeAt(0), cell_9 = 0; cell_9 < 8; cell_9++) {
                DtuIqQ = (DtuIqQ << 1) | (1 & cell_10);
                bitPosition == bitsPerChar - 1
                  ? ((bitPosition = 0), outputData.push(getCharFromInt(DtuIqQ)), (DtuIqQ = 0))
                  : bitPosition++;
                cell_10 >>= 1;
              }
            } else {
              for (cell_10 = 1, cell_9 = 0; cell_9 < cell_16; cell_9++) {
                DtuIqQ = (DtuIqQ << 1) | cell_10;
                bitPosition == bitsPerChar - 1
                  ? ((bitPosition = 0), outputData.push(getCharFromInt(DtuIqQ)), (DtuIqQ = 0))
                  : bitPosition++;
                cell_10 = 0;
              }
              for (cell_10 = _crbVfM.charCodeAt(0), cell_9 = 0; cell_9 < 16; cell_9++) {
                DtuIqQ = (DtuIqQ << 1) | (1 & cell_10);
                bitPosition == bitsPerChar - 1
                  ? ((bitPosition = 0), outputData.push(getCharFromInt(DtuIqQ)), (DtuIqQ = 0))
                  : bitPosition++;
                cell_10 >>= 1;
              }
            }
            0 == --enlargeIn && ((enlargeIn = Math.pow(2, cell_16)), cell_16++);
            delete value_3[_crbVfM];
          } else
            for (cell_10 = value_2[_crbVfM], cell_9 = 0; cell_9 < cell_16; cell_9++) {
              DtuIqQ = (DtuIqQ << 1) | (1 & cell_10);
              bitPosition == bitsPerChar - 1
                ? ((bitPosition = 0), outputData.push(getCharFromInt(DtuIqQ)), (DtuIqQ = 0))
                : bitPosition++;
              cell_10 >>= 1;
            }
          0 == --enlargeIn && ((enlargeIn = Math.pow(2, cell_16)), cell_16++);
          value_2[currentWord] = j++;
          _crbVfM = String(candidateWord);
        }
      if ("" !== _crbVfM) {
        if (Object.prototype.hasOwnProperty.call(value_3, _crbVfM)) {
          if (_crbVfM.charCodeAt(0) < 256) {
            for (cell_9 = 0; cell_9 < cell_16; cell_9++) {
              DtuIqQ <<= 1;
              bitPosition == bitsPerChar - 1
                ? ((bitPosition = 0), outputData.push(getCharFromInt(DtuIqQ)), (DtuIqQ = 0))
                : bitPosition++;
            }
            for (cell_10 = _crbVfM.charCodeAt(0), cell_9 = 0; cell_9 < 8; cell_9++) {
              DtuIqQ = (DtuIqQ << 1) | (1 & cell_10);
              bitPosition == bitsPerChar - 1
                ? ((bitPosition = 0), outputData.push(getCharFromInt(DtuIqQ)), (DtuIqQ = 0))
                : bitPosition++;
              cell_10 >>= 1;
            }
          } else {
            for (cell_10 = 1, cell_9 = 0; cell_9 < cell_16; cell_9++) {
              DtuIqQ = (DtuIqQ << 1) | cell_10;
              bitPosition == bitsPerChar - 1
                ? ((bitPosition = 0), outputData.push(getCharFromInt(DtuIqQ)), (DtuIqQ = 0))
                : bitPosition++;
              cell_10 = 0;
            }
            for (cell_10 = _crbVfM.charCodeAt(0), cell_9 = 0; cell_9 < 16; cell_9++) {
              DtuIqQ = (DtuIqQ << 1) | (1 & cell_10);
              bitPosition == bitsPerChar - 1
                ? ((bitPosition = 0), outputData.push(getCharFromInt(DtuIqQ)), (DtuIqQ = 0))
                : bitPosition++;
              cell_10 >>= 1;
            }
          }
          0 == --enlargeIn && ((enlargeIn = Math.pow(2, cell_16)), cell_16++);
          delete value_3[_crbVfM];
        } else
          for (cell_10 = value_2[_crbVfM], cell_9 = 0; cell_9 < cell_16; cell_9++) {
            DtuIqQ = (DtuIqQ << 1) | (1 & cell_10);
            bitPosition == bitsPerChar - 1
              ? ((bitPosition = 0), outputData.push(getCharFromInt(DtuIqQ)), (DtuIqQ = 0))
              : bitPosition++;
            cell_10 >>= 1;
          }
        0 == --enlargeIn && ((enlargeIn = Math.pow(2, cell_16)), cell_16++);
      }
      for (cell_10 = 2, cell_9 = 0; cell_9 < cell_16; cell_9++) {
        DtuIqQ = (DtuIqQ << 1) | (1 & cell_10);
        bitPosition == bitsPerChar - 1
          ? ((bitPosition = 0), outputData.push(getCharFromInt(DtuIqQ)), (DtuIqQ = 0))
          : bitPosition++;
        cell_10 >>= 1;
      }
      for (;;) {
        if (((DtuIqQ <<= 1), bitPosition == bitsPerChar - 1)) {
          outputData.push(getCharFromInt(DtuIqQ));
          break;
        }
        bitPosition++;
      }
      return outputData.join("");
    },
    decompress: function (input) {
      return null == input
        ? ""
        : "" == input
          ? null
          : lzApi._decompress(input.length, 0x8000, function (index) {
              return input.charCodeAt(index);
            });
    },
    _decompress: function (length, resetValue, getNextValue) {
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
        if (context.index > length) return "";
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
              0 == context.position && ((context.position = resetValue), (context.val = getNextValue(context.index++)));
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
              0 == context.position && ((context.position = resetValue), (context.val = getNextValue(context.index++)));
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
      return LZString;
    })
  : "undefined" != typeof module && null != module
    ? (module.exports = LZString)
    : "undefined" != typeof angular &&
      null != angular &&
      angular.module("LZString", []).factory("LZString", function () {
        return LZString;
      });
cell = void 0x0;
(function () {
  var value_4 =
      "\u15E1\u6C29\u416C\u0680\u4B30\u5823\u7027\u4076\u03E8\u0B80\u23A1\u4E27\u5025\u5022\u2892\xA4\xF0\x80\u09E0\u07A0\u2143\u0108\u0138\u0785\u6027J\u0420\u7A21\u1E21\u4620\u7E21\u0621\u1A4C\u0184\u01DC\u13E8\u0310\u3827\u5826\u48D2\u0CC0\u094B\u503A\u6C60\u06F8\u604F\u4045\u1CA0\u1720\u32A77+\u2120\u0A20\u3920\u6E64\u6B21\u6E20\u0220\u6A20\u3AA0\u09A0\u21E0\u01B1\u0BE8\u0179\u2A30\u0E20\u03A0\u1CF8\u0F60\u0807\u2023\u19B5\u728C\u448AN\u402C\u4026\u7596\u6423\u4522\xAC\u597F\u1995\u1F3F%\u15F0\u014A\u1821\u0A4C\u40F9Q\u1723\u202A\u5138H\u25D9\u2E20\u312B\u2D40\u2025\u4D62\u2F90\u0388\u3589\u6E22\u6064H\u4030\u2F01\u4F08\xAA\u6DD8\u52D2B\u2DA0\u09FC\u3026\u6095\u52A7\u3B39\u1904\u3E19\u3CCC\u56B7\u48E0\u7570\u4438\u4DB6\u1970\u7F20\u02C9\u06D4\u1956\u17A0\x8A\u08F7\u2A21\u6330\x8A\u47DF\u4BE5\u69C8\u6E24\u0473\u09E6!\u4946\u28B5\u4029\u036D\u68E0\u662E\u1669\u0BACr\u32B7\u0558\u0AE0\u3FB5\u5742\u0836\u024D\u2652\u1EEA\u1423\u5120\u442E\u2B62\u6661\u5908\u22F0\u1429\u4B03\u31BD\u08B0\u3A6E\u31B1\u04A9\u56C8\u0660\u32A2\u7CA4\u024D\u4498\u063D\u097E\u4021\u3D7A\u6F3A\u4050\u5970\u0484\u1934\u2210\u47CC\u2C30\u41C8\u0720\u6026\u0A31\u5630\u0CC0\u33C1\u4639\u58ED\u6A62\u337E\u1AEC\u30D9\u3128\u5824\u7380\u1C32\u406C\u0820\u7CDC\u33C3\u1149\u6EB0\u54A0\u67B0\u6104\u3A52\u15D3\u7050\u3531\u417B\u02FD\u2624S\u2E24\u43BA\u4020\u4996\u5C5C\u4675\u206A\u2820\u4103\u1444\u11AA\u28D5\u045A\u6328\u6917\u1550\u5A20\u66C5\u6086\u7258\u6E65\u1D84\u629A\u3C02\u3922\u4A5C\u4328\u6556\u0ED2\u4E54\u2CBA\u50D2\u0DB0\u496E\u6772\u2056\u01F3\u6BC6\u0E50\u0C51\u7495\u0960\u5869\u3046\u0621\u2584\u50D3\u59EA\u5052\u4A32\u5C42\u4EA2\u7C68\u2500\u2453\u0473\u0264\u0A03\u7C56\u0B8B\u1065\u4F00\u3A29\u0C62\u3C91\u4A93\u0C2D\u0470\u2C55\u4572\u4E30\u04B2\u0850@\u207E\u0E01\u2053\u0B60\u1176\u692A\u5047\u0841\u568C\u4B70\u586C\u0672\u2153\u0793\u5C84\u0B02\u2883Q\u0466\u08A0\u0C3E\u1F60\u0E83\u09A0\u065D\u4DE2\u1E31\u0323\u2E44\u6C6A\u3082\u2DF0\u1148\u48A3\u0C9A\u0571\u5853\u09A2\u6C83\u092A\u0856\u0AA2\u287D\u5002\u187A\u4F02\u647D\u0DBB\u6451\u0F43\u1099\u0A03\u3A48\u0470\u0649\u1472\u6A2B\u22E3\u3C2C\u5002\u304A\u4B12\u0685\u28A0\u4A39\u4E51\u4A78\u4351\u4A62\u0C30\u0452\u4B62\u3C2E\u04E8\u4A29\u0E00\u048E\u08F2\u7C32\u4472\u1665\u4CC0\u1C94\u2BC2\u786C\u08E1\u194E\u26C3\u5C91\u4793\u3D50\u1DE3\u328A\u0793\u705D\u4CA3\u5C9F\u0100\u2C80\u0DA0\u0479\u0BE2\u7074\u5440\u4A2C\u4351\u3664\u0543\u7899\u0E62\u6861\u4540\u207B\u0A03\u5355\u40A8\u1C27\u06E1\u4A55\u4323\u0895\u0911\u0436\u69A1\u5631\u4860\u4632\u4D92\u359F\u0EA3\u489B\u0C63\u388AC\u0965\u4251\u1248\u018A\u2841\u2E63\u7C41\u06C1\u5444\u4EAB\u642E\u4023\u7562\u2D26\u5122\u23BD\u48EC\u1EE5\u11DC\u2C60\u1922\u2EAC\u4116\u0A6B\u4026\u08AB\u71E8\u1260\u4530\u3026\u58F4\u01ED\u602C\u2CAA\u41DA\u3A45\u1058\u2864\u297B\u3A49\u70F8\u14A0\u38F4\u3A2E\u4086\u372E\u44E0\u2D61\u61A0\u32A0\u30BC\u286B\u30F6\u392B\u518C\u0423\u4810\u31AA\u09D2\u2A75\u015C\u2BA0\u10A1\u4CED\u6B7C\u196C\u0886\u358C\u0860\u27A5\u11F0\u32AB\u5130\u0422\u28BC\u3BAA\u2AC4\u2B6D\u3886\u024D\u2198\u22EA\u69D0\u2D68\u78AA\u3D2D\u3858\u0462\u48F8\u082D\u161C\u5AA8\u41F0\u1167\u22C4\u5AA0\u705E\u7FAB\u41D2\u286B\u29D0\u1059\u044E\u4FC6\u6176\u212A\u3976\u2624\u29E6\u1AE2\u61A0\u294F\u1138\u246A\u409D\u22E2\u27D0\u2D28\u61A0\x8E\u1858\u05CF\u102C\u2EAF\u404D\u0CE1\u5330\u3C01\u4886\u7861\u3B94\u2FA2\u1066\u0421\u01E1\u75EE\u187B\u08A2\u0198\u1261\u17D0\u1AAD\u6194\u10A4\u1210\u3A49\u2130\u3A48\u60EC\u134D\u044C\u3D2A\u08E3\u3BAF\u2078\u0760\u10EC\u2B60\u1208\u2C6A\u0941\u3A2E\u4486\u19A1\u518C\u1261\u49A9\u1AEB\u710E\u3D24\u496E\u1913\u4666\u3CA8\u78CA\u0249\u78F9\u48A5\u0C5A\u01A1\u306A\u1243\u6823\u41C8\u2B60\u1867\u47C0\u6CAA\u2C8C\u0A49\u3875\u60F8\u1CA0\u464E8\u2447\u3853\u0670\u55A1\u30DC\u0F61\u65F5\u018C\u0CC0\u0438\u4B90\u29F5\u5483\u0478\u7A22\u7045\u0100\u4523\u5142\u0362\u6A4A\u03C4\u0CE0\u0C6C\xF0\u606A\u3912\u0681\u19A3\u4208\u1BC3\u4652L\u38E7\u6085\u0460\u56ED\u48CD\u0830\u233D\u19FD\u4693\u7050\u23F6\u3027\u2294\u6498\u6BA3\u1A3C\u0CA1\u3834\u1054\u1233\u3255\u41CC\u35A0\u1C44\u4380\u0328\u0849\u0DB1\u6423\u0128\u13C3\u3258\u63C0\u3E21\u2074X\u11AC\u3036\u4680\u0E24\u3182\u1123\u685F\u43DC\u2D67\u205B\u4700\u1621\u5070\u08A0\u1E51\u304C\u0360\u664C\u4280\u3FA5\u4829\u03F8\u53A0\u2A45\u0DA0\u3329\u49F3\u0838\u3238\u4224\u11C2\u548E\u4428\u71A4\u32E8\u0911\u2138\u09A9\u1200\u2C40\u2262\u3224\u0483\u0628\u216C\u28B9\u2F59\u3423\u2072\u1442\u7851X\u0B27\u44A1\u4320\u0EA4\u10CD\u0AF0\u417E\u4128\u054A\u0826\u4230\u3D26\u3C73\u43A2\u6EA4\u2860\u7001\u583B\u1141\u1EA0\u662C\u7B20\u3927\u6065\u4090\u653E\u4518\u0835\u6421\u606B\u0100\u1C5B\u43C6\u3023\u285E\u4980\u352B\u70E4\u0D09\u4626\u34EA\u1F22\u6C33\u4158\u2C62\u1482\u0600\u07A1\u10CE\u0621\u3BE0\u50CD\u0943\u645F\u4340\u2EA6\u744A\u4030\u492A\u70AD\u4100\u59B1\u017C\u15C1\u763A\u61B8\xE5\u507C\u0628\u5A2E\u4043\u0C71\u3120\u6145\u0422\u10CD\u02D6\u05C6\u5094\u2350\u273E\u188A\u05E0\u6830\u1044\u1730\u1C55\u4230\u4656\u1046\u27B0\u1A68\u20AB\u0861\u0830\u1086\u149A\u208F\u0224\u2D25\u4478\u4350\u24AD\u20D1\u08E1\u142C\u50DC\u5182\u2143\u42F4\u0925\u4477\u0480\u0B6A\u3F12\u0570\u193A\u4058\u1520\u344F\u0292\u7417\u5076\u41B8\u1F6D\u743A\u0931\u442A\u4C60\u18E2\u2827\u60C4\u2121\u4C70\u2CF0\u53A3\u74AF\u0E50\u5531M\u1323\u3836\u1490\u18A6\u188B\u40B0\u0B6E\u2053\u02E0\u6523\u4133\u4341\u545D\u02BC\u3D27\u507B\u04A4\u632D\u4839\u04B0\u236A\u2204\u1502\u3028\u42FE\u2123\u1385\u03F8\u0321\u68D5\x90\u0220\u3056\u47E3A\xC4\u3A86\u747E\u07E4\u0123\u190E\u04B0\u2C26\u209A\u4621\u5630\u43AC\u0A60\u5F84\u0290\u5E22\xAB\u0EC9\u5729\u5604\u02E2\u2140\u6314\u6EA3\u2C83\xD0\u22AA\u690E\u048B\u6E23\u2130\u0461\u215B\u4084\u6BA6\u2894\u2380\u6E22\u28A0\u62B0\u6A3D\u186A\u07F3\u485D\u0240\u1563\u2C44\u4560\u48A3\u09A1\u0121\u68BA\u60B2\u1D23\u4628\u0400\u27A1\u4C55\u413C\u7B4C\u24D4\u0570\u3EB8\u104D\u17A3\u6376\u55A2\u41A6\u2079\xF0\u7727\u0608\u4B80\u1625\u4D36\u1B21\u5631\u5720\u1DE0\u5A8B\u06E0\u162F\u1117\u1101\u2725\u1122\u1F21\u0A5A\u31A9\u1D37\u5030\u05F0\u56A3\u0119\u6CA0\u08B9\u31E5\u1122\u4E21\u6107\u27C5\u6074\u01B8\u0EA6\u50AB\u0441\u3C3D\u606A\u0160\u0622\u13C2\u38B3\u2840\u3030\u6EAC\u40AC\u06D1\u1E35\u51A9\u04C2\u623B\u58A0\u3855\u586B\u60B0\u0828\u583D\u08A1\u5C62\u01A8\u7763\u4FB3\u61C8\u3523\u66F6\u6370\u32AF\u7047\u049B\u3C48\u5182\u0C60\u6621\u4348\u2274\u207E\u05C0\u56A6\u604B\u2440\u3336\u113E\u0F00\u462B\u03AC\u35A0\u7094\u2148\u11AD\u7C62\u0930\u0E2A\u03C8\u0132\u2AC7\u4139\u59A2\u0374\u0670\u53A1\u19D6\u0441\u68B9\u21E8\u02E2\u551D\u02C0\u1317\u486D\u4E99\u4421\u5109\u473B\u3522\u218C\x80\u205B\u547A\u2321\u2477\u058D\u2828\u7930\u2D60\u202F\u41FC\u0921\u1225\u538D\u2D26\u5C30\u0129\u32A6\u3045\u0AA0\u4C71\u3A60\u1243\u7022\u1318\u2626\u2873\u4FE0\u1D659\u4603\u5C30\u6678\u1503\u2C4E\u0332\xA2\u5428\u0559\u37C4\u4832\u04E8\u7066\u174C\u62E1\u042F\u51B4\u2227\u488B\u47EE\u2126\u10D1\u0296\u7B24\u6962\u0792\u0829\u6D42\u5809\u6223\u46C0\u4422\u5B32\u0570\u4053\u2D30\u14B8\u0E49\u59C8\u3E21\u3036\u06E0\u0B60\u44FD\u0271\u0691\u71FE\u6461\u1C52\u011A\u19CB\u2880\u0108\u5C2E\u4C8A\u0501\u5431\u3149\u17E1\u3964\u3460\u0862\u243E\u0C60\u7726\u5526\u0FA0\u4B91\u018A\u1240\u1202\u0204\u6E43\u582C\u48E8\u4A2D\u30B7\u5AF8\u4232\u5AA1\u4CC1\u6E42\u02A4\u3E21\u5044\u4120\u3BA4\u7062\u0BA1\u44311\u08C2\u2124\u424C\u14A1\u2449\u39B7\u3990\u57D2\u7F4F\u0437j\u0A62\u6C2A\u22C0\u35E5\u6AC1d\u626E\u406E\u06C0\u663F\u1272\u07AA\u3030\u4342\u71A2\u3297\u0498\u5D2A\u04D8\u0F23\u5437\u30C2\u1732\u304B\u203C\u197D\u7049\u5DD8\u4225\u1CDA\u714F\u4B09\u2FC5\u657C\u1602\u018B\u4EDD\u6AAB\u0F38\u05B8\u408B\u0DF0\u6039\u079C\u1501\u4A52\u4199\u5821\u4C82\u010D\u1F63\u7470\u0240\u3D18\u6142\u1DFE\u3DF9\u2E62\u0FC5\u6260\u4038\u4A22\u211E\u01C1\u2125\u116E\u1180\u6642\u02D4\u2E24\u3C2EK\u3DAD\u7035\u4B41\u1428\u4162\u0260\u0E42\u0318\u27A2\u088C\xF0\u0326\u10A8\u1000\u2222\u01E5\u6AC7\u67E0\u43C6\u03A0\u50E4\u0100\u7C24\u7026\u08E0\u5535\u505A\u05DD\u2C95\u43E8\u3663\u0852\u4268\u5928\u40E4\u4780\u2923\u120E\u35E2\u2226\u2720\u1458\u0880\u21B3\u6B28\u08A8\u06E0\u4E3C\u30B2\u159E\u153D\u6090\u1BA1\u0821\u2D84\u0338\u081D\u378B\u2869\u53C2\u1422\u1A29\u1268\u2413\u5820\u7B24\u7048\u0310\u1E29\u44AA\xE8\u5A94\u5374\u403B\u533F\u2338\u156D\u46E4\u6456`\u1521\u5925\u1068\u07AC\u17E0\u783C\u5056\u033E\u0CC1\u7228\u2051\u0378\u0341\u214C\u5074\u024C\u1121\u3A2C\u508C\xA8\u10A1\u7783\u0130\u2340\u07A2\u622E\u4094\u6298\u12FC\u2928\u402C\u4280\u0F00\u222A\u127A\u02D8\u4838\u2024\u645E\u0AC9\u4C60\u102B\u7F50\u0123\u16A0\u1228\u4039\u403C\u1761\u7600\u702B\u2240\u0940\u4924\u289F\u01F0\u4060\u7725\u2894\u6400\u1BC1\u4420\u1562\u0168\u0CC0\u08A8\u0897\u58B1\u02E0\u1C21\u502C\u4390\u16A0\u072F\u202D\u0348\u1AE0\u78EF\u1049\u0805\u5AE0\u16A1\u102E\u0262\u1121\u4426\u3099\u02F4\u1961\u1E27\u3887\u1264\u1721\u0828\u5867\u407A\u1441\u6E27\u3828\u3378\u0C61\u442C\u0877\u0338\u13B9\u5A62\u6356\u4BC2\u01A1\u402E\u402E\xB3\u543C\u68AB\u2828\x94\u0130\u2021\u482B\u4158\u0F80\u332E\u4C85\u0393\u51A0\u6C23\u1868\u22A4\u1D50\u542E\u186F\u03D8\u1CA1\u3229\u1100\u024C\u1D51\u5627\u3469\u077C\u10A0\u393B\u288A\u4BE8\u10C2\u193F\u08AB\u02F4\u1FE0\u40E9\u10B1\u4348\u07F0\u38A4\u108F\u06BD\u4A60\u3936\x82\u0223\u0F01\u4128\u2079\u03AC\u0461\u403E\u4479\u0800\u0839\u4E3E\u4080\u0308\u1201\u2821\u5473\u4024\u4CE0\u3C3D\u4861\u693A\u56AC\xB3\u60E1\u202C\u15C0\u0829\u4056\u02D8\u0EBD\u0B2C\u7970\u41A0\u09B1\u2E2D\u036E\u2B94\u1132\u7CE5\u38D5\u0100\u1B00\u0629\u3C74\u0664\u068C\u08AB\u5073\u43AC\u3120\u072E\u4C30\u0334\u2A30\u060C\u3097\u58E0\u1DE1\u44AD\u6036\u7960\u1D21\u7C20\u3251\u220C\u0249\u5825\u1D55\u1330\u1720\u7461\u4930\u02EF\u1E61\u0E80\u3877\u025C\u1263\u626D\u2040\u3128\u0941\u5928\u4046\u203C\u04C1\u47CB\u2050\xE0\x81\u112E\u4421\u0308\u15E1\u10A0\u187E\u0B7C\u0170\u4929\u5505\u01A0\u0420\u6B29\u2097\u0348\u0284\u2162\u1056\u0123\u1660\u34A7\u5100\u029F\u0461\u1E25\x83\u11A0\u063C\u2320\u7085\u26CA\u3D73\u1ABD\u54FD\u280A\u30F3\u46BA\u3513\u267A\u3AF3\u36BF\u34FA\u025A\u2838\u4AB4\u7D39\u0280\u0C51\u5E28\u5838\u0264\u0261\u142B\u7041\u72A1\u0515\u3421\u6827\u0168\u08A3\u7E2E\u182B\u02D4\u1501\u0824\u709AB\u02E0\u4E21\u3465\u4090\u0CE0\u5CC6\u1070\u4174\u08C0\u6A2E\u4439\u7934\u0D80\u5EC56\u03F8\u4360\u16A4\u487A\u646C\u2461\u3427\u0900\u4262\u18A0\u522F\u4062\u6B24\u0D60\u5524\u7021\u0348\u15D1\u742C\u245C\u0AE4\u1B40\u4522\u6076\u4230\u1FB5\u5C2C\u0876\u6109\u1120\u2921\u348B\u4078\u12A1\u112B\u088F\u0418\u01A3\u5D20\u3867\u1034\u1FE0\u2F60\u3083\u020F\u0100\u0726\u3082\u23CF\u58E0\u202E\u448C\u425C\u0838\u4E25\u6B76\u624C\u1611\u0FAF\u7D14\u01A8\u0839\u782B\u089C\u0144\u0621\u1368\u785D\u4349\u4540\u6527\u5832\u42BC\u0465\u7829\u6162\u0134\u0E45\u7061\u4894\u1445\u1180\u16A3\u64E7\u4332\u11A1\u0F2E\u6451\u03DD\u4130\u0627\u3874\u0300\u0CE0\u48214\u410D\u05F0\u3329\u402E\u412A\u5231\u3D6A\u708B\u40D4\u4999\u7E40\u3024\u20A8\u0CC4\u482F\u407E\u1811\u3641\u027D\u4081\u16A9\u3919\u4DB4\u2839\u41D0\u1535\u440B\u12DE\u1429\u286B\u5621\u3073\u40AC\u15D1\u2D20\u4448\u0AC0\u16B1\u12CE\u4C31\u4308\u18B0\u502D\u60BE\u1709\u216A\u427E\u2042\u432E\u58B0\u0324\u0314\u2079\u2CE0\u5673\u32DB\u1459\u3759\u2E2E\u4436\u0240\u0559\u742C\u2033\u05B8\u01AA\u4E26\u7168\u2418\u1223\u69AA\u3864\u0664\u09B0\u38EF\u7094\u23B0\u1C7C\u2C2C\u4040\u30AC\u13E0\u4E23\u1897\u5860\u15D0\u062E\u7023\u42B4\u1EA1\u69A1\"\u1ABC\u0130\u7884\u6393\u2375\u20AD\u6E2C\u309C\u307A\u1640\u4E2C\u502C\u4264\u1B99\u5823\u463F\u2270\u0463\u5B09\u2047\u03E8\u05A0\u2176\u103B\u78EC\u1B3C\u2EA0\u3055\u40A0\u15E1\u3429\u4085\u5C00\u03C1\u5BE1\u3083\u0250\u1512\u7BC4\u1068\u235C\u03C0\u662Ctx\u13E0\u1FBB\u3430\u5060\u0C0D\u4821\x94\u020D\u3FE0\u6A8F\u6292\u0339\u020A\u127B\u3B17\u02C0\u0329\u082D\u114C\u6730\u1BC1\u352E\u176AM\u2F00\u062E\u4496\u3A40\u1B40\u2224\u647B\u03C2\u15E0\u1224\u106F\u7884\u0CE0\u164F\u7391\u3AC0\u18A1\u46A4\u707F\u02C0\u17E1\u0B26\x9A\u3098\u23C1\u562B\u608B\u43F0\u0221\u2E25'\u0174\u176C\u2EA6\u1068\u4310\u1BC0\u16BE\u4055R\u57E1\u6F85\u532E\u03E8\u1521\u3121\u6050\u020C\u08C0\u7B29\u2C93\u6458\u04C1\u7828\u609C\u7AF8\u16E1\u134B\u1030\u0960\u0A61\u632B\u5899\u01A0\u11A0\u232C\u2467\u05B8\u0480\u3EA2\u30EF\u01C8\u1B4C\u4528\u4464\u040E\u3010\u2C28\u7868\u204C\u040C\u6C2B\u5043\u2960\u0738\u2920\u705D\u40AC\u0E35\u02A1\u3079\u0128\u1501\u312D\u403F\u2240\u1FE3\u4A29\u0843\u22A4\u0F81\u3629\u652Dh\u0364\u5B0B\u2842\u4224\u09B1\u1E22\u608A\u0378\u1BE0\u6634\u7049\u0338\u0220\u2321\u608A\u0367\u365B\u71FE\u5F55\u21A0\u15D1\u3827\u385D\u4167\u265A\u71FD\u705B\u345B\u3E41\u3628\u606F\u369F\u536A\u1A27\u4CAD\u0128\u03C1\u123A\u3873\u43B0\u1F40\u0E2C1\u4094\u1BE1\u0C20\u4450\u02D4\u1841\u5C24\u6831\u0380\u0340\u40E5\u1064\u03CD\u3AA1\u4424\u272E\u4822\u1120\u7DF0\u3848\u4B32\u3962\u102E\u1EE9\u7469\u3641\u722B\u2062\u5160\u1C7C\u290A\u7D5F\u65C8\u0130\u502F\u4021\u4168\u2902\u08C2\u767B\u6A40\u0304\u1227\u3855\u41D0\u04E3\u10A2\u4841\x8A\u0FDA\u03FA\u7E76\u0888`\u0726\u6024\u2159\u18B0\u7729\u1F03\u1958\u1CA0\u6E45\u2836\u3960\u1641\u3E25\u289F\u0270\u09B1\u082E\u209A\u5738\u15D0\u2C21'\x94\u1B21\u3227\u64D8\u12D7\u3D51\u6D23\u1856\u36BC\u0261\u75CE\u403A\u3AD6\u0EBD\u362D\u485B\u4293\u0CE1\u6824\u068C\xA4\u4838\u212E\u187D\u0270\u1B40\u1C24\u6204\u0D48\u284C\u1C29\u7055\u4028\u1D21\u7428\u586F\u03B0\u0D80\u0321\u5066\u0316\u4680\u1C25\u4892\u02CB\u14AB\u3C50\u1867\u4370\u76A7\u1CE4\u1048\u0B24\u0921\u5728\u7849x\u0420\u40EC\u5049\u01D0\u05A0\u545F\u1CAB\u2302\u3B00\u0B6C\u509B\u48A8\u1CA1\u0BC4\u7791\u437C\u0240\u22E7\u3219X\u7195\u392E\u4484\u2676\u18B1\u6E2E\u6473\u40AC\u3370\u1229\u088C\u42EC\u1FE1\u6DA4\u7057\u2BAC\u0C21\u632E\u4382\u236F\u56C0\u5024\u4863\u1698\u0C20\u06BE\u7159\u1308\u144B\u0F2B\u1094\u02F4\u15E1\u2E29\u1ED0\u36C0\u1265\u2E29\u2D17\u01A8\u1F4B\u3128\u584A\u432F\u5520\u502A\u0891\u42A4\u5CA0\u6A2C\u4027\u02D8\u1040\u2CF4\u28CA\u3AC4\u62E0\u6A27\u386C\u4E62S\u0123\u749C\u03AC\u0101\u1429\u4A03\u0391\u44C1\u6322\u4317\u03D8\u15D0\u162C\u0844\u0AD8\u15D0\u1CEA\u4F5B\u760C\u02F0\u6B52\u1855\u01A0\u1041\u1E2B\u309F\u0304\u2F62\u0720\u3048\u0380\u0AC0\u202C\u2424\u23C0\u09B0\u40ED\u688E(\u1222\u2D2D\u4056\u01FC\u1961\u572A\u6C34\u43B0\x80\u31A9\u0498\u4EA4\u5F21\u582F\u7074\u4494\u0AC0\u552D\u6051\u0158\u1EE3\u62B6\u2874\u06D6\u1520\u10D6\x99\xF1\u0AD0\u40D3\u74F6\u4E80\u04D3\u6378\u0878\u43C6\u0540\u162A\u7080\u032F\u1441\u052A\u705B\u43C0\u0A21\u1820\u3877\u1460\u45E1\u6B62\u3D97\u02A4\u0481\u572F\u703F\u22F8\u1040\u062B\u6147\u3376\u3D31\u54E6\u617A\u43DD\u4101\u5D24\u102C\u55D3\u2C4B\u54E1\u3023\u0318\u02E0\u5648\u7705\xA8\u0F81\u2127\u382D\u03E8\u18B0\u4223R\u1AA4\u050C\u4524\u707A\u42A4\u0B30\u3DBF\u11E0\u42BA\u634A\u35B4\u107Ao\u171A\u6A2E\u1882\x8E\u47A3\u362F\u04AC\u4078\u0314\u3324\u0684\u0152\u0CE1\u362A\u687BZ\u1BFB\u7EAE\u4060\u413C\u3738\u314A\u4070\u4168\u0BFA\u03E5\u1B38\u6D9B\u2D60\u4C67\u1351\u0300\u15D1\u5E2F\u2042\u417E\u54BD\u6F8A\u6C9Ch\u1D20\u7A3C\u0851\u02E8\u05E0\u08A6\u3036a\u5F37\u29C7\u6882\u2E70\u16E0\u60C4\u758E\u40DA\u1C37\u5F5B\u79F6\u63BC\u09D6\u3EA2\u6DF4\u2FC2\u7337\u3E78\u6DC2\u1116\u7AB7\u34D4\u648B\u4348\u0CE1\u272D\u2F68\u17E2\u21E0\u0728\u085B\u40EC\u0AC1\u1E2B\u0828\x88\u18B1\u2721\u3036\u0650\u1B00\u2529\u047A\u4038\u0FFA\u08A7\u3500\u037C\u0A20\u0627\u7669\u777C\u0100\u1D24\u4876\u43C0\u01E1\u2CC6\u1041\u03D8\u1BC1\u2E21\u6855\u41B4\u0819\u0823\u3DDB\u6C5E\u6A17\u1E2B\u7057\u76F8\u0C20\u1C26\u755F\u6FFE\u7217\u4FD4\u1ED2\u437C\u08DA\u798D\u4862\x8A\u4420\u3651\u0F94\u6160\u1DE0\u0FDA\u1B42\u5302\u21E0\u21A6\u5899\u026F\u3C17\u4021\u3098\u5152\u1F22\u7F88\u587E\u02D4\u1EA0\u0622\u6DFD\u6EBC\u1EE4\u4CA1\u489A\u0324\u15C6\u1023\u188B\u03A2\u6C61\u4A2B\u1092\u0A40\u1641\u68A3z\u03C6\u1720\u2222\u422E\u0250\u18A1\u5D52\u0955\u01CC\u03C1\u2D2B\u609A\u1E4F\u2131\u3C2D\u4840\u328A\u03C0\u1921\u206F^\u0A02\u1020\u3095\u1FAA\u2131\u3625\u2773\u4384\u1501\u6BFF\u5ABE\u642C\u0EAD\u5927\u568C\u4340\u1C81\u717E\u6855\u01F1\u5780\u2C05\u51C3\u17F1\u5D12\u1CB6\x8C\u01FE\u3121\u6325\u1F37\u79B8\u0681\u2D29\u047D`\u1760\u6B8C\u0BFF\u02D8\u0604\u3EC9\u407C\u01A0\u1A10\u4F4Cj\u0346\u0F81\u6822\u3102\u21B8\u18A0\u072B\u6069\u0E98\u09B0\u1D21\u0321\u0163\u48D7\u3EB1\x83\u01B4\u08C0\u2140\u7E90\u2B70\u0C60\u4CA4\u18F4\u07D8\u1329\u1039\u7031\u01A0\u0D60\u43FA\u7020\u643C\u1720\u2925\u287B@\u52B3\u1823\u7421\u42C0\u2620\u0654\u285B\u77E6\u43C1\u3903\u7458\u0FB1\u4CAE\u10FA\u0885\u6952\u15C0\u40E9\u4055\u1E5B\u2620\u1C23\u6A8F\u568B\u0943\u3229\u718E\u02CA\u36C0\u7364\u7038\u0165\u68EB\u6844\u4080\u403C\u17D9\u390E\u1860\u43B0\u0CC1\u7426\u506D\u6FBF\u56E1\u3228\u7964\u035A\u5BC0\u2226\u3030\u1A64\u1D1C\u4E22\u0136\u0298\u4069\u4A21\u6823\u42BC\u1AA0\u192C\u0867\u028A\u1040\u022A\u705B\u4490\u013B\u442D\u3894\xA8\u05A0\u0623\u14CA\u4230\u0E5A\u063D\u6057\u4790\u6F6D\u7B27\u597B\u0310\u0562\u0725j`\u1320\u102Cu\u0C84a\u0B22\u4823\xFF\u0CEE\u1922\u107B\u2C7A\u1BA1\u352E\u4C59\u3084\u392A\u2C24\u4034\u7767\u3241\u1F9A\u3BFCD\u7FE1\u1E43#\x90\u1B40\u08AC\u087E\u01B9\u6AC1\u10AA\u28F9\u0418\u0210\u5523\u1830\u0134\u0421\u2B28\u608C\u4310\u0713\u632E\u4493\u4240\u0861\u642C\u4055=\u03A1\u5721\u4900\u42E8\u0B2E\u6029\u0897\u59A8\u15D1\u323E\u3CAD\u01A0\u13D8\u540B\u4776\u42D6\u1DCC\u76E1\u4897\u0230\u0D80\u5222\u3D2E\u42A4\u03A1\u6C9D\u4A42\u43B0\u07F0\u1C2A\u6A61\u1ED4\u1AE0\u7FCD\u4042\u4344\u2621\u440F\u1DE5\u6F4E\u7597\u0F5C\u0837\u4C3C\u07D2\u332C\u1D6C\u027F\u5F21\u5C2C\u3084g\u5BC0\u2A24\u286A\u026C\u18E5\u592D\u3349\u66F0\u1EFB\u7EBB\u0942\u4380\u1DE0\u17AD\u204A\u4338\u1E04\u4E2A\u4057\u4790\u0CFB\u1AFD\u7701\u7C58\u149F\u641B\u6071\u3FAD\u2E2C\u0847\u388C\u015B\u257B\u382C\u5066\u03C0\u1D97\u542F\u3C0C\u5C0D\u3520\u4821\u308B\u4174\u1EB7\u3623\u469D\u6790\u1558\u4E29\u2094\u60E0\u1840\u05F0\u4D2D\u012B\u56C0\u482E\u5433\u1118\u01CB\u2B54\u0819\u7BB6\u7424\u308F\u6891\u4306\u4D80\u7421\u7A6A\u385A\u30CD\u43D2\u68A0\u3B3D\u2825\u512A\u5092\u0122\u058C\u0CE0\u7F22\u6268\u513A\u62CD\u01C0\u1FA0\u0623\u0125\u703C\u306AM\u0214\u1E60\u2B39\u5B4E\u4C37\u2025\u1028\u04C9\u2965\u0816\u1FFD\x8A\u7CA1\u4659\u0480\u6A12\u7D62\u56CC\u20D0\x8C\u0FD0\u3921\u22F6\u08BB'\u4DF0\u01CF\u53A1\u6A10\u754B\u202B\u0D12\u0271\u0B00\u0FC0\u53D1\u0E7B\u507C\xC4\x90\u0940\u478A\u6220\u7051\u1118\u0370\u0532\u32C8\u1223\u082E\u7038\u61DD\u4734\u0361\u3619\u40E2\u0844\u7EF3\u784D\u6930\u01E1\u1E27\u2024!\u01CCw\u5840\u2AA0\u6E0F\u103E\u60D5\u01D0\u0D90\u17B8\u7984\u6B39\u4C6A\u0128\u0B80\u1DE0\u0B20\u242B\u5855\u4108\u0290\u4960\u10A1\u0DF7\u5033\u1450\u4DDA\u07DC\u1440\u6321\u7F2F\u5FB6\u415A\u0608\u11A4\u2861\u35A5\u5F2E\u797A\u41A9\u05F8\u1240\u3343\u7022$\u04B8\x9F\u4C36\u3A41\u1B77\u4838\u7684\u0DE6\u0536\u5554\u3AA5\u2021L\u4065\u3AF7\u2790\u1420\u7B22\u402E\u5103\xF8\u0783\u582A\u470B\u0C25\u76BA\u41F6\u021E\u0D24\xA3\u4823\u183B\u5051Z\u04A0\u09E0\u335A\u6222\u282E\u0C3C\u015C\u0AF0\u2D38\u6C20\u6820\u5555\u43B5\u10E8\u126A\u6421\u2029\xA8<\u02CA\u6DF0\u3060\u7B23\u7D318\u01CC\u05F0\xCA\u278A\u45CC\u094D\u4083\u7BD8\u06E0\u3661\u0D87\u3CF7\x83\x94\u0FF6\u4738\u52A8\u1E353\u6203\u7ADC\u1F10\u6D61\u1F2E\u7C57\u407F\u0161\u5440\u0860\u58CA\u2BAD\u3829\u3057\u7B7C\u0986\u2D61\u08A7\u1025\u4034\u4024\xB0\u1320\u4F3A\u212B\u0827\u311A\u22D4\u682F\u0305\u69A0\u4824\u202C\u4560\u0590\u1640\u0EA1\u0A2CD\u3AD0\u6AD4\u0242\u1821\u2236\u203B\u402C\u4207\u4100\u09E0\u4863\u0C08\u4020\u4065\u720C\u0C20\u2DE9\u68A7\u0C23\u202A\u6464\u24E0\u08EE\u6423\u502A\u7055\u32F9\x88\u0570\u0B20\u4527\u5238\u0E6E\u0E1C\u080D\u03C0\u5CBB\u20AB\u3D50\xB1\u03D8\u0930\u1CE9\u5D26\u5829\u6087\u50B3\u1214\u1EA0\u6A20\u7D2B\u4057\u604A\u524C\u0408\u2DA8\u5456\u203C\u6C2E\u01DA0\u2014\u1021\u70A8\u4028G\u62E4\u06E0\u1A84\u0223\u3A51!\u414A\u4624\u1BAC\u58A3\u69CE\u2CA6\u22E1\u3120\u1CC0\u29E5\u7420\u753B\u505F\u410B\u01DD\u601E\u4D63\u6C38\u7093\u41CE\u07D8\u1BE0\u27A3\u1034\u4454\u2D63\u59DA\u05D0\u1C2C\u6323\u262D\u4829\u349D\u07D2\u6AF8\u3FA1\u50F0\u7FBD\u1853\u011F\u0320\u1BA0\u5422\u1820\u3050\u20FB\u2144\u62C0\u54A1\u1E93\u1836\xEF\u01A8\u0148\u18A0\u293B\u3A26\u584D\xFD\u0298\u0921\u0EC5\u3625\u367D\u3432\u40EC\u0480\u1FE0\u0B62\u6821:\u60EF\u1ADC\u6F13\u2220\u1224\u55F2\u1053\u01C8\xD0\u1760\u2AC3\u5081\u4835\u5C37\u22E8\u098F\u2460\u0622\u4FF3\u606F)\u6348\u0420\u6EA3\u282E\u7022\u10B3\u6958\u0D80\u08A1\u5425\u51F5\u602A\u5141\u0764\u0EB6\u0CA2\u396D\u75B6\u32FD\u1AFD\u2C28\u0309\u68A6\u102E\u704D\u0238\u271A\u4A20\u4863\u2829\u223E\u6082\u0324\u0408\u1504\u3324\u1033\u6067\u35D0\u03F1\u49E0\u30FB\u1021\u1043\xA1\u78D0\u0898\u59A0\u1760\u1D32\u4050\u6872\u03D8\xAC\u344B\u0C259\u7203\u011A\u06C0\u0820\u16A5\u60E8\u3C3E\u243C\u026A\u1E60\u0722\u022E\u4250\u1049\u0123\u0A90\u13A0\u3EA0\u677D\u38B0\xE5\u6550\u5840\u40A3\u532C\u45BD\u56CD\u019B\u2D18\u6C03\u6FAC\u603F\x80\u0167\u0CB6\u05D6\u1022\u2E02\u1821\u40B4\u01D0\u0140\u2861\u4A6C\u7835\u2515\u6357\u0EFC\u3791\u2544\u54BD\u482B\u366C\u4411\u4D0B\u1B20\u7A25\u043F\u1B8E\u01D0\u020C\u4E69\u37E7\u6821\u7C8C\u2308\u03E7\u6220\u0240\u2C22\u242D\u2047\u43FC\u7284\u1040\u7720\u4B80\u4421\u60D1\u0B32\u02B0\u08E1\u7A30\u1825\u407A\u41A5\u4378\xE0\u12E8\u28C2\u1849\u1CF9\u78FC\u1F60\u3621\u4822\u142C\u5040\u5244\u0628\u1EA0\u2821\u2A2D\u384F\u4112\u0348\u06BB\u1680\u0626\u582F\u3034\u5C6An\u05DC\u3F89\u5D20\u7027\u64AB\u51A0\u0100\u04A1\u3427\u22228\xE4\u0778\u21E0\u4FCA\u7029\u042A\u763A\u0334\u42A5\u35A1\u5470\u1C37\u7350\u317A\u35CC\u3010\u5E21\u0429\u2228\u21E0\u45DC\u6A28\u57E2\u7880\u1B65\u405B\u409D\u05B0\u116E\u16B9\u39ED\u1F30\u18F6\u03EA\u4973\u0FC1\u3B92\u3DA8\u0C76\u61CE\u05F0\u22F0\u0720\u4261\u3228\u2A60\u6088\u03F6\u0391\u3AB2\u20E2\u6863\u63A9\u0189\u02D6\u5010\u6022\u2840\u209B\u0318\u06E0\u2FA1\u3227\u2BA7\u3D3E\u236C\u7528\u1EB8\u5B22\u7027\u3C50\"\u1240\u0D58\u6D03\u73AF\u1B64@\u333D\u5064\u0340\u158A\u5822\u2428\u2072\u03D8\u0970\u25C4\u5A2A\u202B\u4D2E\u40C1\u50D0\u1B0C\u3FD2\u502A\u2673\u1104\u6539\u45F5\u0C20\u1884\u12A6\u3E55\x87\u0BBC\u2191\u58A3\u3BC9\u39D5\u66D7\u1BFC\u68DA\u0420\u4CA6\u734E\u7382\u20C4\u0506\u2DA0\u3621\u762F\u704F\u316C\u4330\u054D\u03DD\u0126\u7432\u1068\u40D9\u52B0\u1440\u12A3\u3823\u4646\x8B\u24E4\u1770\u511D\u5750\u1C22\u606C\u1469\u6790\u1AA0\u1620\u4A2C\u5044\u1682\u030C\u08E0\u0E70\u6C25\u0333\u34F3\u41A9\u02F1\u1EA0\u1DA8\u0C22\u1F39\u2104\u040F\u62B0\u59DD\u4025\u5030\u3167\u51A7\u6588\u09C0\u1621\u4E06]\u09A8\u025C\u0CFE\u0820\u0E25\u22FC\u7D21\u0CD7\u65A5\u44BC\u5E21\u4E0E\u7040\u2039\u037C\u0EB1\u2424\u4B22\u5E66\x85\u01DA\u058C\u0360\u3522\u4226\u5029\u6E83\u7868\u0220\u3A88\u4523\u64BC\u4066\u01CC\u07C0\u1A9C\u0983\u0924\u0642\u09C7`\u42FB\u2861\u0B21\u555E\u2076\u6084\u77F6\u1180\u6E22\u302C\u204A\u7475\u64F7\u177C\u55E3\u4423\u1433v\u617B\u0440\u1B20\u5F20\u3820\u7332\u06D8\u0193\u49A0\u16FD\u4826\u122C\u5044\u425E\u667E\u2B8E\u0923\u1420\u4455\u4097\xD0\u0444\u2B85\u3C61\u1B59\u206E\u53F3\u0660\u03A0\u14A1\u402B\u292F\u12A1\u0283\u47F0\u1B21\u4025\u4422\u6082\u21A7\u6128\u23FA\u2D45\u202B\u2039\u40A4P\u2DA0\u3041\u0126\u703E\u7796\u6610\u0298\u4B84\u2AA3\u302E\u184E\u010D\u6240\u03F6\u026D\u0F23\u3034\u7C8C\u01F0\u02F1\u0938\u1022\u71EC\u4055\u664C\u011A\u1013\u0D90\u1BA1\u204A\u698B\u4121\u1250\u3881\u0B20\u4620\u4447\u4118\u0168\u0AA0\u38E1\u5D77\u483D\u1849\xA1\u41EE\u0260\u1C72\u282C\u0824\u4045C\u219C\u2A20\u3B26\u1021\u0D99\u7208\u04A8\u1184\u2AE4\u77A9\u10A1\u60AF\u0320\u01B0\u05C1\u6852\u562C\u608E\xB2\u0284\u0540\u6EA3\u08E6\u1C81\u0508\u02BC\u0C60\u391C\u7D45\u08B4\u7098\u0D48\u0428\u178E\u6D43\u1879\u0838\u3EC1\u02D4\u06C0\u1420\u1227\u603A\u3E9C\u317B\u0760\u13E0\u56B2\u1E2A\u1060\u4069\u036F\u4960\u32A1\u3331\u0822\u4870\u4037\u4480\u01FC\u656B\u3069\u07B3\u6697\x84\u0B40\u2320\u2520\u1823\u4136\u1832\u3038\u0D98\u2822\u3638\u192A\u710E\u5385\u4042\u6EC0\u7727\u1024\u1299\u01FC\u0361\u2872\u6FFA\u384E\u705A\u5685\u0224\u0C60\u226A\u1A26\u24DA\u5923\u0192\u4D26\u1191\u0EA3\u1DAB\u05B2\u20B7\u7352\u4A30\u3CA0\u2027\u66E9\u483A\u1330\u0670\u1BA0\u2080\u5829\u53C3\u78FD\u67CF\u4C8C\u4B21\u67EA\u28AA\u7CBB\u730F\u4994\u1DE0\u0722\u422B\u382A\u22FE\u637C\u04B6\u2604\u4B63\u5C3B\u6C91\u40EC0\u0670\u1020\u2FEB\u6234\u05CD\u71B4\u0522\u4A7C\u1891\u37B6\u1023\u40BE\u2030\u18A0\u0EA0\u4EE2\u4851\u4084\u064D\u48FE\u2440\u3B12\u2949\u3A56\u01A7\u2650\u5840\u7461\u202A\u6C28\u60E9\u295B\u604A\u0661\u36C5\u5024\u513F\u2089\u35F8\u0FC1\u0220\u062A\u4943\u42E1\u02DC\u1D5F\u3A64\u78AF\u47AC\x8C\u41D0\u01A0\u0F00\u0460\u6021\u7F24\u40A1\xEE\u150F\u183C\u1922\u383A\u707A\u41F1d\u0540\u6223\u502D\u382C\u46C4\u6C15\u13E4\u35E1\u18C8\u743C\u40AB\u21EA\u53F8\u1720\u7460\u1C2B\u282A\u15D8\u037C\u09B5\u19A0\u08A6\u7035\u5060\u20B6\u29A0\u03FA\u7F21\u4425^\u24D2\u08D0\u0176\u1D23\u24CE\u1839\u184A\u4035\u54B4\u3721\u2921\u2065\u3875\u29F9\u03C6\u0240\u01E1\u3121\u497F\u644A\u4087\u13F3\u5DAE\u6422\u7822\u1049\u3226\u0418\u0192\u0819\u4104\u783F\u2AE8\u212D\u3001\u17A0\u1823\u0C2F\u3C5A\u6828\u42D4\u6C20\u01A1\u3127\u0C2F\u20B8\u01F3\u07A8\u3BEA\u04F2\u622D\u3851n`\u1CDB\u2861\u68A3\u083B\u34A0\u21D8\u0130\u1230\u6B21\u0422\u3B32\u295E\u4078\u0D38\u5D7D\u61ED\u202D\u302B\u0201\u01E6\u08E4\u4543\u76CCR\u3A5E\u42E5\u26C0\u3BB0\u44A5\u6C31\u3023<\u0E7D\u4180\u2424\u71CA\u48C4\u10CD\u40EC\u61C0\u5561\u5195\u7021\u210C=\u4B30\u1DC5\u3186\u14AB\u2031\u7108\u024E\u48CC\u2649\u3523\u2928\u2030\u42EA\u519A\u1738\u0CA3\u4A63\u596E\u191D\u3373\u1B6C\u7FA1\u74EC\u3355\u587B\u0136\u0644\u0290\u57B4\u55BF\u5FCD\u7E7E\u560C\u0ECD\u26D4\u2637\u263B\u4D41\u08CA\u06F4\u5EFA\u6AE9\u2A25\u2D9A\u011B\u7A62\u0220\u38F1\u1122\u362C+~\u3810\u0A80\u7719\u1228\u5826\u403C\u0224\u0D90\u1405\u2E04\u6022\u449F\u01F9\u3320\u1DE8\u2123\u382F\u44B4b\u02C0\u059C\u517C\u37C3<\u4935\u5550\u05C8\u1540\u47A3\u1022#\u38DE\u4A38\u6B40\u0E51\u6823+\u6B0F\u6950\u5562\u0B3A\u56E3\u380B\u2050^\u40EC\u02A8\u470C\u22ED\u29AB\u0F22\xC0\u05F0\u01E0\u2D22\u1BE0\u5AAB\u0318\u3631\u5570\u313B\u6E25\u11DC\u46EA\u1BC8\u6E00\u0396\u60A1\u1222\u02CA\u1C7C\u063C\u4B94\u6620\u524A\u4823\u7E9F\u05F8\u737F\u45A0\u7388\u2732\u155F\u4080\u0168\u0520\u3D20\u4CA2\u7EE9\u52CB\u2158\u2270\u151C\u26B4\u6C40\u2044\u7AED\u54AC\u095D\u31A0\u0725\u3434\u107B\u4CDE\u7373\u1FC1\u71A2\u5C2B\u4360\u31A4\xA0\u090D\u05C0\u7CF0\u6821\u0825\u4D38\u074A\u4CE0\u1F63\u59A5\u4366\u416C\u42CE\u0D8F\u1578\u7725\u6C22\u685B\u4184\u0557\u56C0\u1B3B\u7C22\u7E64\xEC\u1A70\u0A63\u3921\u6824\u10B4\u6034\u4210P\u1720\u0E21\u2428\u2144\u5A71\u4378\u04D5\u1561\u3825\u1167\u6832\u4055\u044B\u3A50\u12D6\u086A\u7059u\u12F0\u0408\u3A81\u0427\u7825\u1067\u41DA\u02B0\u1098\u3C09\u4426\u3D55\u328B\u03F0\u0DE0\u3E60\u08A5\u4421\u3517\u2842\u6850\u0418\u6920\u3A2B\u2028\xA1\u028D\u24B9\u0651\u10A4\u222F\u307D\u1092\u0838\u0CF2\u2982\u1627\u2BD4\u2E03\u0390\u047B\u31A0\u2700\u0829\u56CE\u18FA\u6CE6\u22E0\u2CA9\u5422\u1828\xFF\u1060\u0B70\u16D1\u1825\u7834\u1082\u01B0\u0164\u225C\u5B21\u2263_\u408E\u04A0\u0242\u21FA\u3666\u15C0\u027A\u119C\u045C\u3B40\u5599\u582B\u615E\xB0\u43AA\u5540\u3A81\u4126\u0422\u6037\u28F5\u4709\u36FC\u3021\u1AF4\u2835\u44A9\u3780\u0EC4\u6382\u698C\u10B9\u2046\u2044\u07B8\u55E0\u6221\u2A21\u3459\u7069\xA8\u0534\u48A0\u6B25\u582C\u7A74\u05F3\u05B4\u0A20\u43D0\u332F\u39A7\u518C\u0108\u195D\u1B31\u60AB\u35A9\u489A\u0166\u55F8\u181E\u181A\u7C22\u5129\u6CC74\u1502\u277C\u1760\u74E5\u2957\u03F0\u05A8\u020A\u7598\u4A23\u035A\u308B\u4928\u0C60\u139D\u7295\u0426w\u6E11\u713F\u0250\u0823\u3825\u6B5C\u12D5\u02E4\u0EA0\u0B29\u470D\u51BC\u302C\u4168\u0FBC\u55DC\u7202\u022A\u0E6F\u290F\u33E8\xA8\u04A0\u2C45\u37AA\u382A\u384C\u07E3\u5D20\u6262\u282D\u08AE\u1162\u0142\u1475\u2CA1\u2802\u3227\u688A\u64E5\u4D08\u3BC1\u1122\u6C2B\u502F\u5069\u0280\u101A\u7891\u0DA5\u4056\u738B\u406E\u67AD\u1341\u3116\u72B9\u0F70\u2E19\u28EC\u0B71\u30E3\u18AF\u2230\u122A\u157A\u0260\u1178\u3023\u702E\u703B\u1886\u0308\u0C30\u38C4\u4FB0\u0C3C\u5E92\u0142\u0138\u19F0\u5757\u396B\u5034\xA4\u07FC\u6100\u2DA0\u53CE\u57D6\u5F1A\u7B3B\u6DE0\u0DC1\u4C19\u12BB\u702D\u5C36\u02A3\u06E0\u08E2\u0722^\u2082\u0141\u0DD8\u48E1\u0E07\u2C22\u0B48\u121C\u740B\u47AA\u75EC\u40E6\u703D\u7F47\u2994\u0560\u1760\u4621\u2428\u2451\u31CD\u198A\u431F\u22E0\u0227\u77D8\u4861\u7AC7\u2D88\u0BFD\u2DFA\u7DF9\u5DA8\u5149\u7C02\u285E\u6B85\u2126\u44C1\u7F40\u3182\u011F\u19E4\u0788\u2C34\u2824\u4117\u5A93\u04F2\u62BD\u302C\u4F3D\u606C\u3166\u70A9\u3655\u4861\u1226\u7DAC\u607B\u58E3\u1320\u27A1\u66A1\u1DBF\u7EF8\u02F5\u49F6\u389E\u3551\u56BC\u0830\u406F\u0757\u2A90\u1AE1\u3B22\u79A1C\u7CB9\u04AE\u5014\u3D28\u1C23\u2F7D\u3DC4\u53AF\u595E\u545A\u496A\u203B\u5F1B\u2A15\u0682\u44D6\u3BA0\u37BE\u35CA\x97\u7428\u06DE\u60A7\u4239\u1087\u20A4\u21FB\u2644\u0441\u4221\u01AD\u5DD3\u03CC\u0DAF\u5C30\xE0\u5522\u24EC\u391C<\u6E20\u4E8D\u3E2C\u7864\u55DD\u62B0\u43E8\u0B80\u3519\u380E\u1E22\u1087\u3328\u0650\u74E3\u6A13\u23F5\u6864\u5AD1\u0230\u0570\xF0\u763C\u22D2\u10BA\u7B0E\u7380\u11A0\u45F3\u1026\u6F4E\u41D9\u7467\u5D79\u111D\u6C95\u3EBD\u1878\u4080\u041C\u5C70\u7A19\u4A2D\u604C\u4054\u1B32\u06C0\u14AB\u06F4\u1047\u446A+\u0968\u1840\u62E6\u7AC5\u0768\u60DB\u0350\u14A2\u2B23\u6BD7\u7AE8\u4A71\u0D2A\u085F\u48C3\u141B\u578B\u0849\u6043\u4B9B\u0B9F\u3243\u3C22\u6E29\u103D\u2DAA\u67E3\u5BE1\u12A5\u274B\u4057\u670C\u4827\u5B80\u33A7\u2E3A\u664C\u61AB\u34F7\u41C6\u30E3\u1B2E\u6422\u30E8\u635D\u0DAC\u3180\u28D1\u0C24\u1024\u208E\u01A0\u0510\u0BE1\u058A\u465A\u494E\u712E\u791A\u0B01\u6379\u2263\u6C28\u20B6\u41D8\u1644\u04C3\u5B21\u4A51\u5D77\u313E\u5A14\u473E\u7660\u6AF2\u4C8E\u61C8\u0120\u51B8\u0641\u74E3\u2947\u7CAF\u50C1\u0152\u091B\u3EC1\u3B21\u0834\u109F\u01FC\u2CC0\u17A0\u7460\u3FEB\u7530\u0131\u2AED\u07EE\u6D39\u3AAB\u5C24\u152B\u206E\u64D3\u15E0\u0CA3\u2C28\u7929\u206F\u0BE6\u4EE7\u0AA7\u240D\u12AF\u305F\u6598\u1E0F\u2738\u0B2F\u6FF2\u7E26\u2055\u7730\u123A\u3D63\u0D2C\u78F6\u6052\u55FC\u0930\u1D8A\u4BAE\u102B\u3FAC8\u0C78@\u1161\u1821\u2422\u2022\u4C78\u1498\u0EAA\u67DA\u5C27\u56C2\u1086\u01DC\u2CD4\u47E2\u6B69\u7C47\u48F7\u0207\u7620\u03A0\u6222\u762F\u5B3C\u6073\u62F0\u0AAF\u1862\u5413\u2E57\u6A57\u1BB9\u1932\u536D\u1750\u3428\u6F69\u42C6\u18E8\u1559\u06A1\u6420\u102B\u3B2D\u6C86\u0719\u15ED\u1628\u4A4C\u14E5\u368F\u0BC2\u0860\u3404\u3DB1\u0C33\u1499\u3C18\u0F7D\u46DE\u44F1\u2E36\u1F22\u10F8\u027D\u1120\u0821\u3D62\u0684\u19E0\u66BB\u012C\u71A0\u0BA7&\u4154\u4E17\u1AE8\u0C12\u7E3B\u5DCA\u50E0\u2050\u01E8\u03D9\u4202\u36AE\u5E3E\u4456\xF4\u011F\u54A0\u1A86\u19B9\u0C24\u1C82\u2062\u0328\u22E9\u46E1\u32F8\u2D1A\u3375\xB6\u32D6\u3986\u1223\u17D8\x92\u7996\u06E0\u7660\u7BC2\u6420\u194B\u2069\u03F0\u0C00\u3886\u61BD\u0692\u19F0\u6666\u0528\xA0\u4960\u442B\u5837\u2923\u4F2E\u3139\u4420\u6227\u102E\u702E\u419D\u2250\u33D4\u60A2\u4D0C\u0243\u3D3B\u4C63\u2070\u7AF2\u6624\u1F2F\u04FE\u395D\u2F38\u0CAC\u53A2\u66F7\u7CD7l\u405B\u24AF\u0FA7\u1895\u4837\u3936\u049A\u1D08\u3D20\u0A24\u6E70\u382A\u354C\u77DC\u38A0\u2607\u57BF\u323C\u2D7B\u103F\u1A26\u0C60\u7F2C\u6878\u2C4B\u3441\u0323\u41DC\u7A8D\u4528\u6843\u1020\u22AA\u01E8\u35E3\u5DA1\u4CF4\u0628\u4712\u0D9B\u2C69\u441B\u452F\u3831\u5E6C\xE4\u0716\u0DA8\u19E4\u5F5B\u204D\xE3\u050A\u34F1\u4E50\u3E36\u65B5\u7A58\u7BBD\u1D90\u10A0\u5DA3\u6823\u5F6C\u21F6\u01CE\u5860\u211B\u39B9\u2843\u31F3\u4063\u6C80\u090C\u43B7\u25C3\u0C5B\u260C\u02F0\u0790\u3FA1\u3A25\u518D\u608C\u6993\u1F77\u1DA2\u3D6F+\u5854\u0106\u03C2\u0440\u05C1\u4BCC\u6C3F\u060C\u4170\u0541\u12A0\u5921\u13E1\u2C2E\u10FD\u0152\u0840\u0DAA\u2004\u2B25\u2D87\u2098\u5CD3\u0FAB\u63D1\u2A28\u12E0\u0ACD\u4224\u0C20\u1510\u7A05\u2BEF\u7A50\u4278\u06AE\u2C60\u162E\u273F\u56A9\u10BE\u6ADB\u1B56\u4F9B\u6CB6\u78B7\u2484\u0703\u2BE4\u32E2\u42E1W\u139E\u43DD\u744C\u07EE\u63CA\u4957\u0731\u3046\u20E8\u0937\u2484\u3E95\u5568\u725D\u70F1\u592C\u6E84\u3ADA\u3321\u7271\u4023\u403D\u54A8\u0596\u58A1\u224D\u3059\u011F\u5600\u0CA3\u392A\u50F2\u1432\u2D33\u69BE\u516D\u3CCB\u4384\u7F59\u6F65\u2B75\u2FB0\xE9\u4761\u1739\u30C3\u5E63\u38B0\u08EB\u1780\u2B4D\u55AF\u62FF\u79CE\u0C78\x90\u28CA\u292A\u5B70\u7683\u59BC\u1864\u0918\u6C20\u5430\u29CC\u0200\u0E1E\u4458\u5149\u4014\u503E\u44DB\u40C8\u30A0\u1B00\u1DE8\u4A2A\u57C4\u104C\u0B97\u0AC1\u6E47\u24A2\u3024\u02B0\u0210\u5E5A\u0D60\u7F21\u4F5D\u04E8\u7D8C\u0C57\u53C3\u2329\u7AE2\u1CE7\u0A08\u321D\u6E50\u12C0\u74E0\u397B\u2847\u2202\u2D34\u019C\u0711\u5F7A\u5D8F\u75DC\u26C0\u0145\u2C20\u2CFB\u102D\u72C8\u53FC\u3526\u0F00\u26DD\u1F03\u2C36\u506A\u585B\u6BF6\u250C\u2923\u4823\u2F8E\u1E58\u6368\u5660\u69F8\u1671\u72AA\u4E83\xDC\u6640\u2EED\u5C13\u7964\u702B\xE4\u0250\u0A30\u3141\u6B2F\u0D86\u65A1\u1812\u3232\u6805\u326E\u37ED\u388B\u3040\u4C58\u0DE0\u1950\u6638\u5A35\u603D\u037B\u2968\u1A7C\u24A2\u46CE\u6C85\u5214\u021E\u0D60\u1421\u6EF4\u7B77{\u205D\u3005\u56C0\u06E3\u5A2D\u6C6B\u1BF4\xC4\u0220\u0B21\u3324\u77DA\u6094\u668A\u5E00\u1960\u2704\u5226\u4245\u4C2F\u0AA4\u06D0\u0F44\u4417\u14A3\u5082\u013B\u5320\u2D43\u3BA2\u2829\u250D\u7D11\u2BA3\u392D\u68F6\u01AF\u1875_\u6456\u5BD1\u0D3B\u32CA\u31D0\u3856\u1BD8\u6E89\u1520\u01E0\u2784\u71DC\u3042\u1AEA\u0143\u37E0\u4621\u122E\u48A3\u4CBC\u13B0\u098D\u6C60\u29CC\u4A23\u103A\u56B7\u06D0\u03E8\u62DA\u6826\u1036\u7221\u0166\u5B70\u21E8\u0EF2\u3BF1\u3055\u01D2\u067D\u50D1\u0894\u1403\u358C\u6DA8\u543C\u0C12\u08A0\u1897\u3836\u605F\u68B2\u0528\u0D0A\u3A27\u382D\u6C86\u4550\xA6\u4B21\u3220\u2EBD\u32B7w\u5B96\u0397\u21E1\u2724\u71AB\u105C\u7970\u0261\u5500\u23E1\u5F3A\u48B0\u108C\u4134\u4B69\u4680\u5C12\u7029\u090E\u34AC\u02C0\u0A00\u22E8\u2044\u503B\xD8\u7CEC\u0628\u0340\u1836\u642E\u205B\u6982\u22F8\u0E60\u3520\u4F36\u3AFD\u182B\xC3\u2F40`\u48A0\u0CEC\u6ECF\u406A\u4B00\u101C\u4720\u30E7\u20ED\u4034\u1589\u37E0\u0D60\u1CD5\u6E24\u6961\u5112\x90\u0190\u35A0\u1A89\u4027\u2DC1\u623C\u04A4\u1500\u2923\u7C21\u305F\u4D85\u02BB\u1497\u22E0\u33CA\u0544\u3E28\u0E4E\u0138\u1C7A\u2C3C\u44BD\u485A\xCD\u0158\u0F65\u7C30\u7E46\u2024\u5032\u5964\u6980\u11A0\u233B\u322F\u3BCF\u411C\u23E8\u0E0C\u1DA5\u0C26\u66CC\u2080\u2070\u3B61\u6BF4\u3A3C\u75D0\u5242\u7E77\u2692\u4E92\u58AE\u6C23\u082A\u206A\u62F7\u2D58\u02A8\u2721\u3DE6\u5025\u7DFA\u3B1A\u53DD\u4660\u4C92\u2431\u3A40\u5718\u1931\u4480\u78A7\u58FD\u76BC\u2B92\u6B20\u0296\u2621\u223C\u5884\u239F\xE2\u5ED6\u224B\u3884\u342A\u382C\u010E\u6A89\u5281\u13AE\u6239\u08EF\u6F01\u766C\u1CDF\u3559\u6127\u4AB6\u2856\u32D1\u0390\u0695\u1341\u304D\u5431\u2433\u35D4\u16A4\u7047\u173E\u42DA\u70E7\u47D8\u4720\u02E2\u40A0\u5021\u4B9F\u63E4\u01F2\u3FDF\u3847\u5261\u0FA4\u23C4\u3A59\u433C\u3A9E\u0C6E\u7158\u1821\u13FF\xB2\u39A0\u0F5C\u08B0\u46DD\u7AEC\u1031\u6128\u0ECA\u0C20\u2C36\u7437\u607FM\u02B0\u1AFB\u0290\u662D\\\u415E\u42F4\u0500\u2E20\u6226\u038D\u4128\u0309\u6E3C\u2ADB\u32C8\u4024\u104D\u203C\u531C\u15D5\u1566\u6C2C\u7947\u6F23\u4164\u46BC\u6893\u60ED\u0E93\u1D11\u6793\u4C2E\u3FF3\u7220\u57E2\u0822\u12D6\u3689\u30A0\u0F29\u3123\u3020\u385B\u0E43\u0134\u0DD0\u029B\u6814\u35AE\u1AAF\u2091\u4642\u1B20\u2220\u2C20\u44E1\u3D29\u1920\u38D1\u7D37\u0122\u34DE\u3B36\u02B4\u6A60\u3BC0\u0922\u3CDA\u6C54\u7CF8\u0E04\u7073\u745A\u4C7A\u032D\u304A\u255A\u1F85\u4D93\u0DEE\u4225\u5D1E\u0424\u5FCE\u346B\u614F\u1BB9\u6322\u7DEB\u1864\u06D6\u7690\u036D\u6A51\u3448\u4708\u0174\u04A0\u1DD5\u22F0\u08C2\u130C\u41ED\u65D0\u2015\u1EE9\u15CA\u16DC\u4053\u0257\u2090\u2121\u1122\u732E\u0A30\xAE\u40F0\u0100\u08D6\u4EEA\u6C2A\u5A11\u7481\u0D09\u72E6\u2922\u4833\u48DB\u416D\u36ED\u37A0\u04AF\u0869\u1C23\u1354\u61F4\xCA\u72A1\u4A25\u36A5\u58E9\u6AE7\u14A4\u1D77\u72B3\u6128\u4F0C\u02A1\u0280\u0187\u2380\u5026\u5C21\u60E8\u414A\u05AA\u2540\u60AA\u7374\u74B3\u25B1g\u25D7\u2B40\u4224\u409B\u403A\u56E9\u455B\u0C20\u46A6\u6BC1\u1674\u5985\u1610\u2B40\u14A0\u1D23\u189D\u087D\u40BA\u39BF\u2F00\u3ACB\u34A0\u385E\u371A\u6A8E\u221E\u3ADC\u7FA4\u4F3A\xD0\u1B3D\u5168\u3F56\u379A\u0EC7\u44F3\u4028\u644E\u64DB\u142B\u44A2\u1596\u5D67\u0C9F\u2A10\u63B1\u58BD\u0A28\u7D08\u208E\u09EF\u0693\u6107\u6759\u1D14\u19F6\u6058\u04C6\u0460\u5720\u436E\u4425\u050D\u6417\u6D90\u3B4D\u0C6B\u4197f\xC5\u5330\u05A0\u40E5\u4424\u79EB\u6803\u01DC\u7213\u4FC0\u5FA6\u2C90\u4A71\u67E7\u19A3\u1EA0\u10A2\u6292\u1C78\u0108\u40AC\u0FED\u7123\u1825\u737B\u52ED\u4D5C\u60A1\u0860\u0D7A\u7EBB\u5034\u40D1\u0116\u771B\u6D07\u03BE\u468F\u3C2E\u669F\u2E24\u7014\u0E71\u402E\u6CA4\u386E\u3000\u0135\u3F82\u370A\u1CF1\u647F\u7CF4\u0FF6\u3C80\u77BD\u7545\u5DE6\u349E\u091C\u5659\u5B60\u07DA\u1F0F\u6164\u78EF\u38DD\u6AC0\u2BFD\u102C\u504D\u7746\u6BF0\u011B\u5DE0\u4FD9\u3F1D\u7C0E\u6E5F\u3E3C\u6C17\u7EC3\u382B\u7E0F\u011F\u5DB1\u0427\u7620\u209B\u0218\u403B\u3A95\u07A5\u3720\u63A4\u0E25\u285D\u0FF4\xAC\u0E46\u19A4\u41CC\u144E\u19E7\u4033\u1DC1\u7BF2\u3062\u4A28\u084B\u406D\u1431\u7412\u513E\u249B\u1215\u7BCA\u1F48\u7F73\u6A53\u7844\xCA\u4A915\u5BAF\u6751\u1E97\u3A27\u1B25\u41EF\u171D\u1C92\u3C98\u457D\u165D\u602A\u5812\u0300\u02DC\u72A1\u0F8C\u3C32\u08C8\u44C8\u1B78\u1B20\u0B21\u7620\u23E1\u407B\u3AB4\u23D1\u5EE7\u5C27\u262F\u3063\u4F9B\u392B\u6853\u1C82\u18A5\u4D9C\u10E4\u4038\u0198\u2D34\u2903\u382D\u4453\u01E6\u03F8\u1660\u4DE8\u3AA0\u1028\u4F1F\u2319\u0E50\u2000\u3E5C\u7650\u5024\u0F32\u2F8D\u3500\u2422\u09D3\u2F6A\u7D95\u049A\u5F9F\u2511\u3869\u0833\u0BC8\u46E4\u0170\u30E6\u6EA7\u75BC\u2BB2\u0174\u5AF6\u13F8\u5F82\u03AB\u5304\u3966\u2E5F\u418E\u61C6\u5A20\u143D\u7ABD\u31E8\u4A56\u1CF8\u7061\u6426\u4D16\u33C4\u44C9\u4D3E\u4CA1\u3B49\u236A\u0936\u6767\u78BF\u6F00\u05C0\u0620\u2521\u6069\u4E64\u042B\u27E1\u2F51\u0D92\u3610\u2086\u5DCA\u71CB\u75CF\u515B\u30DE\u53E6\u4FBA\u3D89\u6360\u76BE\u7628\u7D3A\u01B3\u63F0\u09A0\u33C6\u0220\u1CA1\u4BE5\u4194\u0380\u02F3\u3E60\u7DAE\u1853\u6F62\u02DD\u7F17\u67FF\u2252\u3DC5\u7F9B\u490A\u0D95\u1C1C\u3122\u782C\u7E9D\u4D52\u066F\u2F15\u5AA7\u6086\u4FEB\u40DD\u5EB0\u0528\u79B0\u2711\u4498\u2039\u2AB0\u6015\u322C\xA1\u4717\u2526\u1BFD\u2DD2\u07F9\u7120\u277E\u44D8\u1CAF\u2D08\u478F\u4790\u18A0\u7A96\u05A1\u60DE\u4928\u06B1\u0B2E\u49C1\u17FF\u42A9\u40DC\x8E\u21EA\u2560\u3DB6\u4308\u520C\u4023\u3790\u13D5\u1120\u5842\u17F1\u7E82\u7EEE\u49FA\u6F21\u1A39\u1D85\u421D\u306D\u11B8\u1920\u2A83\u0925\u08B2\u531B\u4BEF\u646E\u0FA7\u6D6A\u3A7D\u064F\u0337\u54B1\u22E0\u06E6\u6C2B\u1EB2\u26F4\u0C94\u0700\u188E\u2AF3\u2B70\u102D\u349D\u060B\u4399\u5D20\u71DB\u284C\u0199\u70E5\u314E\u2652\u2320\u5839\u4DF6\u37F9\u5C1B\u1440\u7423\u7C21\u5377\u76A8\u0403\u254D\u6EA0\u0724\u12A2\u56E3\u7A3C\u033C\u3F43\u535A\u1DC9\u6B6A\u5B18\u2064\u31D7\u7660\u35FA\u1A03\u0CAD\u02D5\u36B6\u36FC\u1329\u18DD\u4B4B\u4BD1\u0260\u3F00\u0954\u2A2B\u08A6\u775A\u715C\u01E6\u14DF\u7C23\u4C17\u7D53\u66EA\u02EA\u198A\u01E0\u682B\u2FED\u51D4\u07CB\u7A0C\u5D50\u6FDC\u6E02\u102E\u191F\u28E8\u1C20\u1D3F\u643C\u5A2D\u266C\u6B55\u3E95\u0741\u7EC7\u3290\u29D4\u21D1\u0723\u71F4\u7BA0\u21BE\u4563\u1340\u037B\u28A9\u2DC8\u50A3\u482D\u605A\u4140\u03A7\u0BD0\u3ACF\u1176\u1AD5\u5A65\u69EF\u3F44\u6418\u6A9F\u2E2A\u1315\u4053\u0269\u3F65\u6811\u2255\u582B\u3BBA\u0BDF\u1EAE\u50A7\u0B60\u3C65\u0615\u376A\u7CD1\u013E\u33EE\u760A\u4D80\u177C\u1CC0\u71C0\u7819\u2B30\u57E1\u2AEE\u46A3\u383E\u60CD\u486A\u5BB4\u40D7\u632A\u539E\u1BCE\u6BA1\u1420\u1B25\u0428\u083B\u6134\u4065\u6893\u40E0\u1AAF\u6638\u2BC8\u5D50\u03BC\u635D\u13AA\u5BE1\u538E\u183F\u3F4B\u208A\u0196\u221Ck\u6316\u41D6\u53A4\u15D0\u09BD\u1122\u5DC2\u642A\u15FC\u7659\u3B6D\u383F\u7085\u7BD7\u72F7\u0C30\u1094\u0CEE\u2E14\u6C60\u0821\u4443\u4634\u422D\u3D57\u3C98\u35AC\u02E4\u0555\u28A0\u0CE0\u31A0\u1B15\u2DCA\u7424\u33CB\u3AFA\u3F55\u6068\u2119\u0D30\u01F0\u6115\u4D46\u50F9\u2482\u1A34\u6F60\u4EE3\u1421\u483F\u1B48\u0646\u204C\u0541\u018D\u0202\u6DE0\u0687\u3A8C\u0DE0\u0626\u1E21\u118D\u04ED\u01B7\u558B\u4CBC\x92\u083C\u0610\u05AB\u5D56\u0960\u56B4\u6622\u5B70\u6722\u137A\u55B2\u1758\u6A65\u0154\u51FC\u0343\u030D\u16FC\u24DE\u1628\u3F60\u6435\u7026\u1036\u402D\u7C74\u4713\u7889\u4873\u128F\u6E7F\u5223\u3520\u5ECD\u2902\u5B26\u31C1h\u6BDB\u7E7B\xEC\u4970\u0274\u076D\u4EDA\u461E\u3C9A\u7A20\u4CDB\u0221\u6368\u0822\u685B\u5F56\u108B\u613D\u5104\u0AA0\u0ACF\u0F40\u4161\u74F9\u4526\u0E46\u2826\u2842\u5075\u20F6\u610D\u19DF\u626F\u046E\u6A13\u4620\u366E\u22A0\u38E1\u6727\u4FEE\u202A\u22DA\x9E\u4B11\u45C6\u18CE\u7726\u0790\u0296\u17FC\u6A21\u0420\u3314\u2C24\u1624\u42B0\u5E38\xCD\u18F6D\u315B\u0C36\u0D21\u0420\u5F21\u6A8B\u4620\u3F2E\u147A\u44A6\u502A\u1C86d\u03B2\u0728\u2ACF\u5BB4\u1504\u08DD\u1AD9\u01A0\u202E\u0160\u2043\u3A86\u7427\u7DAC\u122B\u467D\u0655\u4D7F\u11A0\u0D01\u3C20\u5224\u7D4A\u0734\u2321\u407D\u4039\u0100\u5878\u067D\u43AC\u1CDE\u0D8E\u55F8\u0508\u3820\u4826\u6DF8\u2D58\u1197\u346A\u58FA\u5144\u03DD\u4220\u1EA0\u2EE0\u72A2\u6023\u7C21\u1100\u54F6\u63D0\u2B76\u1661\u6858\u59CD\u3677\u4628\u3AEB\u3F36\u3B4C\u3CF8\u1CD1\u7923\u217F\u13CB\u3476\u4627\u7D61\u026C\u73EA\u6895\u4BE4\u2D60\u331C\u5D27\u5D20\u5A2F\u05F1\u0BD4\u7C93\u0EDD\u7430\u1B5A\u3558\u0800\u299D\u0AF8\u5EC1\u3F4A\u7C93\u7041\u4B2E\u3CD1\u7C29\u4C58\u60E4\xA1\u4653\u0814\u4CA0\u6B60\u6A21\u452A\u2822\u65EC>\u6D36\u617FA\u0956\u7310\u12C8\u019E\u5194\u307E\u0A5D\u2759\u1920\u748C\u3AFB\u4A4B\u3042\u40E2\u2862\u02AA\u7753\u2AC7\u436F\u1F8E\u40ED\u5CDB\u7002\u6EEC\u0874\u10A4\u4057\u1EA4\u5123\u43D1\u6640\u2512\u4583\u1F86\u53BC\u09A6\u4350\u6423\u742D\xBC\u0F25\u411A\u2192\u6B1A\u0A94\u1A39\u448C\u24F0\u0939\u37CA\u3520\u39C9\u3C2D\u3049\u606D\u1AB9\u0928\u013E\u02BC\u4891\u5844\u0986\u7AA3\u0BC0\u6033\u404F\u572C\u6028\u2197\xC9\u397B\u5260\u4610\u0D10\u3361\u3D0C\u011D\u26F3\u4DC5\u274E\u63A6\u3052\u407B\u01E2\u69EA\u2371\u6624\u6C4B\u405D\u3544\u235C\u08AB\u3150\u7D88\u6F63\u21A3\u1351\u62A1\u02B0\x83\u1176\u47C0\u5B62\u1222\u6040\u4220\u0E23\u6022\u0D75\u49B4\u0159\u6215\u7511\u1889\u6084\u62F9\u45C6\u379E\u7F20\u3AD1\u48D2\u3226\u1ABD\xA5\u2865\u46A1\u5D42\u0144\u16D8\u02B0\u5010\u1DB0\u609C\u71A8\u1423\u0822\u2D2D\u442C\u4135\u7B0E\u68F9\u5BCC\u12E7\u4EEB\u1C14\u2120\u7562\u2633\u4B35\u0326\u27A2\u0468\u106B\u1B13\u01B4\u0331\u72A0\u0951\u487F\u3B5A\u5189\u0F23\u0821\u6AE0\u427D\u60CD\u2B2C\u44D7\u4358\u239E\u409C\u1D28\u4260\u193A\u332C\u6A28\u6731\u7808\u0DE9\u1024J\u406B\u438A\u0224\u09BF\u236C\u4A20\u1AE0\u5A0D\u2B26\u47A5\u186E\u1675\u2D38\u758C\u11E0\u49DA\u01F5\u3464\u1350\u0A20\u2BD4\u39FC\u0C0A\u68E5\u718A\u645E\u65D0\u4B88\u4202\u2DD5\u10A4\u0237\u0F3B\u55E0\u237E\u4EE5\u2821\u2886\u640B\u6B22\u11B4\u2359\u705D\u4C54\u01D0\u0F8D\u260D\u1D30\u36B1\u6964\u1359\u34AD\u1904\u66E5\u4DB0\u0900\u3C2C\u49D2\u0228\u0104\u62E1\u0643\u3E20\u38AC\u4921\u7462\u2482\u48FF\u61D9\u1B9E\u32A2\u6599\u491D\u36DA\u7015\u411F\u124E\u0721\u0B23\u7EC0\u3B67\u02F1\u5D40\u372C\u58C8\u70AB\u7199\u4478\u07C9\u421F\u2060\u6260\u3022\u7825\u6C23\u4FEF\u3041\u7131i\u01A0\u0409\u02C8\u1006\u0CC0\u1D22\u64C2\u2C31\u4CF5\u4828\u5B2C\u5047\u1721\u50DB\u01AD\u3B57\u34B9\u63AC\u0CED\u2440\u5868\u65B8\u21C5\u7822\u4A49\u6F4F\u4080\u062Dn\u5BC6\u0480\u08D0\u15D0\u1EE0\u1620\u4CA2\u2224\u312E\u384B\u72AB\u1841\u32F0\u2155\u022D\u0E7D\u4F93\u05D2\u05D4\u2B89\u6619\u5AA6\u150D\u552AY\u485A\u42A1\u023C\u0BFB\u057D\u43B0\u5881\u255E\u61D9\u08CB\u16AC\u14E8\u782D\u349A\u7352\u411C\u4238\u219C\u37A1\u67DE\u5920\u79DE\u6E21\u1718\u4223\u42C4\u2F37U\u5892\u605E\u4051\u5318\u3557\u62A0\u3308\u4C4A\u1BC3\u6932\u5022\u3328\u39AA\u6440\u7537\u5137\u22CE\u46E2\u56C8\u0B94\u2798\u27A0\u7285\u7F66\u5029\u0427\u0773\u3466\u2293\u51B0\u627E\u73B0\u025A\u1D3B\u0821\u0F84\u3882\u6F64\u4224\u32E4\u4648\u5CBC\u1328\u3208\u635E\u2A30\u0284\u0640\u0690\u5CEC\u7C21\u26B9\u1BA1\u3EAA\u7336\u4027\u2881\u7636\u38B1\u3A8A\x90\u0538\u4631\u2060\u2770\u2073\u1E22\u230A\u2457\u0C80\u18DF\u01DB\u2D65\u111A\u0176\u47AE\u1090\u60A1\u6BA1\u4120\u14E7\u1563\u58B6\u50B2\u2F63\u6123\u43E6\u012E\u0B37\u6B21\u034C\u3880\u6C8C\u4F39\u1453\u2B45\u2826\u2CA9\u7491\u01DB\u7491\u41B4\u05E0\u0F9F\u1706\u0E50\u03E9\u7222\u44F0\u792E\u42E7\u64BB\u3743\u24A7\u2E0F\u7276\u10FD\u2060\u2D60\u1121\u5920\u4523\u0634\u092D\u6037\u1233\u110F\u7ECF\u234D\u7AD4\u3375\u042D\u443B\u1856\u5D21\u7222\u21D1\u6365\u45E1\u13C1\u218C\xCA\u431C\u3B6F\u723F\u4F8C\u31F8\u7321\u3B82\u2410\u1DAE\u0C4B\u702A\u2022\u5B9C\u5EB7\u4C5D\u457B\u7716\u11CA\u57F8\u5761\u7F83\u01E6\u1529\u073C;\u1049\u68C0\u0642\u3460\u540C\u0869\u66B9\u43DD\u3CF2\u4A4D\u64E6\u5F66\u7020\u5AAF\u7935\u0B2A\u31CD\u0C5F\u6157\u0D9D\u0252\u0E68\u482C\u0EA1\u0A65\u44A9\u323B\u32F2\u248B\u3027\u1884\u39DF\u2087\x7F\u2C80\u0F4A\u0D9E\u5C10\u3089\u2884\u7381\u125D\u489B\u2541\u71E9\u20CA\u02AF\u0BE0\u415C\u3D56\u19BA\u56A1\u39A4\u5DD2\u60A8\u14A4\u55DDE\u0254\u045C\u68D6\u55F0\u0C7E\u47F0\u1340\u5F21\u4FA5\u4730\u14EC\u677D\u2EDF\u4B3F\u2043\u018C\xE0\xDC\u0F29`\u0EFC\u1B54\u182B\u0AA9\u5F2C\u03AD\u2044\u673C\u4508\u40B2\u02D6\u2318\u1F28\u0466\u26BA\u2CBC\u283B\u47D5\u4043\u71F9\u6A25\u7038D\u61EC\u0643\u71B8\u0B1A\u1640\u1551\u0C8C\u4E20\u2D06\u7B29\u0433\u2542\u04F6\u30A4\u21A2\u02E4\u74A5\u6A81\u0AC0\u2608\u0B61\u6722\u7622\u3FC6\u4072\u3D4C\u634D\u465C\u111D\u6C04\u6512\u6681\u4802\u1220\u60D0\u6BE0\u1C22\u0822\u1929\xC0\u206F\u1636\u41A1\u59F0\u6260\u0275\u41FA\u1D88\u37AD\u7128\u31F7\u1568\u03ED\u444D\u2076\u4D1C\u1266\u01F6\u47C8\u10C0\u4AA3\u2EE0\u776C\u0E2A\u7C45\u7AC1#\u05C5\u7B28\u76CB\u5852\u02B9\u24B6\u077F\u0D67\u2EE0\u20F4\u7AE6\u6B92\u2AEE\u14BB\u3B31\u3E9C\u5E48\u402E\u6411\u346B\u451C\u34D5\u1420\u3D32\u521A\u6DB2\u6C80\u40EA\u2D30\u714B\u32C5\u2DC4\u2514\u2415\u2DA8\u30A0\u18D1\u5AA1\u3008\u1BD1\u784F\u1FA4\u2ED3\u08B1\u1A30\u01E8\u02D8\u01CF\u69E8\u2A60\u3ADA\u35A0\u4973\u1D61\u45C2\u3B24\u4D21\u0918\u0A2E]\u3416\u5273\u2921\u4321\u124E\u5141\u5662\u45C7\u6B63\u1835M\u6293\u7CC8\u7196\u7AF3\u0104\u4440\u2000\u4860\u0563\u1CF2\u1B73\u7440\u5379\u0CB9\u310A\xA5\u6535\u41D0\u4DC0\u09CD\u0A87\u0C80\u1525\u5F70\u1432\u2AEA\u7DB7\u6026\u7290\u6184\u6165\u28D0\u36D9\u4FFA\u4680\u390A\u39F0\u7982\u6BAF\u56A4\u0FE5\u0142\u4B7D\u26D7\u1859\u7B12\u09F3\u225E\u0F1E\u041C\u68DC\u6CFA\u33AF\u34CC\u6370\u4027\u4C69\u32E0\u0D30\u0380\u0528\u04B0\u0680\u109C\u6421\u6724\u1C22\u783B\u6039\u4462\u0980\u2075\u048A\u0AB3\u0A17\u4675\u08B4\u0E02\u7DE8\u0E2B\u3F63\u59CF\u6848\u388EAv\u55F3\u42F2\u338D\u08E8\u14B0\u5F12\u2A08\u2923\u7962\u230C\u3B37\u682A\u2082\u7048\u013E\u0300\u0138\u0C60\u074A\u2981\u5262\u1B3B\u6427\u04A4\u19FB\u1459&\u2C64\u7996\u0158\u76AA\u1C67\u4180\u0232\u7EBD\u5423\u0595\u3824\u1031\u3035\u786E\u042E@\u0884\u0A62\u41E0\u0E5D\u33A6\u6520\u2465\u3BB5\u71ED\u3FBE\u4C83\u18BE\u082B\u755B\u28C8\u52FF\u27F0\u43F6\u0E8A\u29B3\u5479\u0644\u5783\u57A9\u6AD3\u2837\u40CB\u79A8\u059B\u24A4\xF4\u3548\u7A71\u2420\u5F51\u2DC3\u6A28\u5A7D\u6053\u4392\u54E3\u38F8\u0277\u517F\u410D\u198D\u2D60\u32A1\u1A8A\u606D\u5024\u6970\u1028T\u0905\u2C62\u0241\u35B0\u0212\u0A58\u2F72\u4E31\u52BB\u796E\u4626\u62E8\u38B4\u7541\u7C8C\u5C8E\u39A5\u5815\u43EB\u59A3\u2648\u6CE0\u1923\u75B2\u50CB\u4260\u112F\u1150S\u757C\u31F4\u136C\u6A3A\u2060\u1C9A\u0515\u4020\u2A32\u242A\u122D\u5C85\u190A\u31C1\u0189\u45A8\u0498\u0666\u40E8\u23E0\u450D\u42A6\u452E\u743E\u7166\u6FBD\u5F54\u7120\u62CD\u7BEE\u10E0\u1166\u5398\u7482\u0DB3\u44A2\u54E0\u14ED\u0A5F\u5ACA\u7652\u16B1\u0477\u79E4\u1068\u2B70\u03C0\u1722\u7C20\u2B18\u6A16\u184F\u50A4\u2A84\u5F2E\u40A9\u1194\u04C4\u1096\u4898\u21F1\u28B6\u714C\u2E28\u10B7\u76B8\u1D58#\u0426\u62D8\u247B\u0ACC\u0BD0\u6A8F\u41FA\u1E30\u7554\u63D8\u1405\u2288\u6C3F\u35C7\u0469\u74F3\u4610\xB6\u34EF\u27C0\u3F0D\u1260\u45A2\u0EE5\u25C2\u1A88\u392E\u7031\u2067\u40D3\u20EB\u05D1\u04E0\u0393\u19B9\u1088\u77C1\u3C22\u6220\u6E03\u5AE2\u683E\u6B5E\u313E\u1136\u7BC5\u71A0\u0250\u3D08\u5996\u7788\u3D79\u1FAE\u7CA7\u5053\u0332\u0C30 )\u4E20\u6022\u4BEC7E\u3740\u3060\u60B2\u01CC\u5121\u02A6\u2994\u0332\u5C20\u0E20\u22F7\u0A24\u19A3\u68B6\u1152\u5849\u6860\u01FB\u24CD\u6928\u0220\u276C\u2B58\u2221\u0E80\u4023\u6724\u303C1\u36F2\u5D0E\u03E3\u2661\u4C20\u0A20\u0B62\u1E91\u3622\u70EB\u4021\u116E\u702B\u0CA4\u3470\xF6\u296D\u65C3\u116A\u11AC\u755E\u6153\u45C8\u1FC7\u5149/\u763A\u4058q\u7C40\xF1\u4DB3\u1446\u3732\u0252\u7F44\u3C86\u48ED\u632B\u3A60M\u1BA0\u1020  ",
    cell_18,
    cell_19;
  cell_18 = LZString.decompressFromUTF16(value_4);
  cell_19 = cell_18.split("|");
  cell = function (arg_10) {
    return cell_19[arg_10];
  };
})();
function decodeBase91(arg_11) {
  var base91Alphabet = 'L;"uX%jNGbW58=Ra.VKZ^1CJtp!/A<ovg?|z7&k(lq`d,w#i2[>{+T@IxFe]Pf9yM6c$}4*)03mQBUSEsnHDrOhY~_:',
    encodedText,
    encodedLength,
    outputBytes,
    bitAcc,
    bitCount,
    lastValue,
    charIndex;
  encodedText = "" + (arg_11 || "");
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
      lastValue += indexofMap * 91;
      bitAcc |= lastValue << bitCount;
      bitCount += (lastValue & 8191) > 88 ? 13 : 14;
      do {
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
  return buildDecodeToString(outputBytes);
}
function getDecodedString(decodeFn) {
  if (typeof decodedStringCache[decodeFn] === "undefined") {
    return (decodedStringCache[decodeFn] = decodeBase91(cell_2[decodeFn]));
  }
  return decodedStringCache[decodeFn];
}
// ── init block: data: "o#)jXTL", "T|g[kl<<8Vkv_tkpY^]TA" ──
decodedStringCache = {};
cell_2 = [
  "xjOmqs/ZHZxB,09<!!.b7s8*e^yc~aY.M{aB=7oK.y,IIkHll})B:S7thZ(N;",
  ":w@+W2^7Lc{5=7e7pgu<?O3={b",
  "0]&v(3G+1Mwv0//JIR!Q.+M#sKUUPa8(F)9+40&N[K9N^u",
  'EAN?QDS8YM"SrP6t92Q!mBE{{M9*!Rj',
  "Qwv+l[>+86)UGa|&9lM3<",
  '~3lj@TTJ?b*XZ"jt~V6@*I08e]~P`pv&uaKQi}7MLP%=sDb',
  "u@JBZ)Xol6=fRnctJ)xbO4++vPlVaRhl",
  "L[j?#fwZXb6#R&<zJ;",
  "o#)jXTL",
  "T|g[kl<<8Vkv_tkpY^]TA",
  "/65We0t#CZ:nvkOlFlQTF*:lhZ5^7uhq7&^W>*L",
  "!|9Ni&&iI^FUz>mk!a%I(@y;",
  'F9aBSnD<wx[4^2Y|A)hX"rk8d5(v!%',
  '?&rTYk{iBVLS/i0!0&WQmnk"e]t0$u',
  "s{vj&f^tvaUg42RlU6&vm9#osFBPBDM`>wh+,{TJ?K9R=P4v02x3aDL",
  'p#u>"mP#~VV0,)P`dmdgM2L',
  "N)m<|]5NHbST8ucJd}lQYiTQj",
  "u@jv2(]OwTha}]W",
  "G<~j&}Wtf96K#&Ozf]m{~]Lti81|2uAJB};",
  ";@bo#x4NRaH;PDlK])[GDnpZd^e*;",
  "{vwI|+;T%Z=e^D>|d&YAXh8#1M`tiHH|q&n{kHL",
  "f}9X$Tjhe^[31.mvT}rNx(,l#y!",
  'k}r<Alm#E86ci"hq`m`QX7L',
  "l<Gb}mSlTZbj,u",
  "@!1NMIL",
  "?{~{x{;Qf]#Al]1z.;",
  "?@mG92M#lV",
  "&FPv5FvZW^v9;7%&a;",
  "^8wvw&]44=tVI*m!%@JoNPrt#]O830r/ExN@t)uq^M*s;7y&?F9N",
  'Y*e{B9M#YeS;>[Xttbv[iH7o6yt0m[UZU&"',
  "L@OBS7H80^`4Upfz,6=B@yoopV{R_29o+{~3}EY;",
  "Bx;0tkz40e#4O7qZ|l@NCO`+`^HT+/{qZFNSYkL",
  "%zwWf0~#n88ff0+|Z#4)nnSjBGaEV02!tg}m1Fwyaa",
  "5#+IxEgs#cwBpX",
  "F]zgly5QX@{Bu*2|$v2[P2F<yGc[M/8!`&ybFrSenb",
  "u[oA8kMjQVY72]$V;bYAoOOF8Vd17u=kh2S[BISeX",
  "ZKt[](0eaa|Eb7lvD2;",
  "/l23;7f;(^_Ft)(vWF!0Wn;YO=I",
  'e&hNVIYJ"FX0*4Jq16]<"7^7gbnxb.;o',
  "Mj]TyP[;B5?E*[4p?|uUdxpN,]7|;",
  "Ibu%{#RGf5gv}/+|Y(to7@|tBxy+2D.(Rl;Q/@WGaaKQep!`blLSwH@+.y~U;",
  'O]9XAlot,6@s321q_T"',
  "Cb&NZD&Nm]P[.u`p{!LjC4Mjq9!u:nP7z{kI/zFQX",
  ',)?{B2^"',
  'IwcUeeo+"Pt0cn*pl2qo8Iyy/V,',
  "xbL@*>Uq{@g/WnZ|Vy_GR",
  "V!}%TT)<2FlN<.R^}J^<52TOVF}KSp?`[wr<pDo8X",
  "sjov+x*8_V/|_2|&pJ@I%IK7GI1Ihn(vv#jb[rU=.yCHak`pQ|yAp",
  "U{6GXmB8VcF*Rk)&L<toJk6<3VLbRnlK(bBUskTN}=&N)*<7zjSv^",
  "*v+Tskk+vPe[V.t|!<*N$|rhW9rm@=(K[F%W)ngK6P$U.7e`7P*N!]2h=1",
  "k8ZU1l4<hZ&t]RLK1ju<F#mKj",
  '@j7U=>|oNI2[4PU/]2ov4TpN89"fsD}Kbgi+}0O;',
  "D{}>*7<QPx9+P/=",
  '$3J+U>bnm9/WmnuV>6"{B7xs2KT3:[:Apbk+g3BjOZIR3PO/',
  "xjAUlz}tU5",
  "$jAW60up2F8f{e!7W)@Bfr1zh=XJ40)Z.FX>/)$J2FFgZR`!4@V/7]B|*Mt",
  "<@Q!1Or8.Kf",
  "<}8I{#:sayH>47nls3q{anRG0VcgE!Y|yb7U.9K*:9Iz%2~.4&YATea;",
  "U54)KFMm@MaED]4&qF%>_?~+XbGQ+PSlx62j",
  "`6)+Tx+lW6=0]a;os9Kg2*Ht.aE#dRyJJ@m<Z9;ZKZ<6tDW",
  "Q]_@q3T<FV,uB/4t>6V/?@BtBVAtN>uoRy.owHL",
  "d<$<`*.GvcBUkp_AE|DT09nqu",
  'F^sbg32"|ZNuenGvgFl/~?o+7bVEL',
  "l{Bv/Shh5]H*rPa(d}Jb",
  'zJp{@xIQG^~a(k"t*L',
  "(JE[}#9sW9OU0]5kJ)n@b9$z0V}AUPo7sxj+aI0t:^",
  "cwH%{QiZ4Z",
  "+Fqo<3*+955}p05!,v#A4T7t1ZH5(!zVF{G?07jK*Z",
  "o8X<JFCt#KLH2]nl,!mgZFIQoKDC6PG",
  'zm8U07~l"azBF.v7D&?o<D<<STl3?py&Y{Dmc#uZQV=EkR1A^#tb',
  ':uZg>Q*8e^FNp.Y.)ui[yPgKSxh*n4hl"83{)TM#dRI[l)]JNFCNK',
  "GJK{GIENEP0G;7~|sw2bA",
  "c@TN_?(=Vb8&{Rgo>&CB<",
  '"gI+UwGe^Ma/O2:AP|"QnDF=0e3XQR/JF2q/!S(Qd6<+;r3(~uRvZ]@"',
  "G[pjLm@+eV:pOPn/;F[g4IL`9GCWz*Tl7jQGkxMKN",
  "(VS)OF4q[FCurz:q.{l{tDg+/]>",
  "k9X<nIJi4MxX40ct",
  "DALje0sjFRo4y*N&M{#XVk}o_^Qx![;J`&5gbno+SaDae4R",
  "YAI3:?jeoKg|;2?J63(Ali3N}b?0b7dp",
  "T}e<nI}KP6o0Ek$ov@?QCB<Q]5~Fk=W^",
  "3wabN7Lh`9iB?==kwdqoTHqz^ZBsV%Z|H^]UV",
  "*9Jb>[yF56rU.P:7V&UmdyLt3V0X!%;v@}_j=DZ<SyV=B)R",
  "<j%T{/4Sh",
  "K>ST1aS#e",
  "zz!g(i[fv/wT0n8*Nd",
  'pz[i9"nf',
  "v}&jjhK",
  "nL/Xwm=N>/j?fW>",
  "<8ov.D:s`^GeN>fzpa%W",
  "h`AmCSrtBV}35HJ|aaQG",
  "_j~F)yCv",
  '{"4My~5v',
  "E6#2,{Zv",
  "[}`9*IA0",
  "s`aGL<n;",
  "jQAYJo/..qzXQ&ov60",
  "chxCLHouRs>oh04uaw",
  "+?oe+Wp7<",
  "N{Gk/D:",
  "1LxC",
  "?W$rJdLzzvJ.!,e`|LOA",
  "Q+I0:S_??,:jL$yg>_vr",
  "2/,0pnrhysH",
  'X]Ta4Yg]Ta4Yg]Ta4Yg]Zs&YSgj"*ZyX`Oho}+Pg}rmy}#l%N6I~3s(b0u',
  "7LI0mJAe",
  '*/j"SZ6&"*',
  "X]Ta4Yg]Ta4Yg]Ta",
  'Sgj"*ZBjP@q',
  "[QdrzwDv=.PdFHPgCCfcr",
  "lLI0mJAe",
  "TCI0+#,ZH@K2gD4F",
  "Js67>SE;",
  "/iM,/Z2aA",
  "w;yqKk~",
  "@ceH",
  "TxeH^>t<h",
  "1W)5|sabF",
  "7/hk!GJRF",
  "ZI:{3~vpM",
  "`:Sg?l{(L_?u&o^j",
  "5g:+",
  "bhPpt<vPr78",
  "ZgxlPpE61",
  "YVxlK<AT/,uEhf*",
  ";`xl;vt.078",
  "o0ClR",
  "vV.+sH4<z|D|+>",
  "NV%bej3Y1",
  "PwCl=bP4v{Z~:?",
  ".eUO_|cPly_u0m*E",
  "U=j4",
  "_WZ2>|OZGyg",
  "I=qcZ2,bR",
  "PzqcT|i[kvC,WA3",
  "~xqc~O>;myg",
  "?mrc!",
  "Oz;4E$Y|L^N^4M",
  "9z}_n%QPR",
  "~eptd_9a",
  "^,6KoI}9|",
  "FAIK2tz",
  "pp]@LK^rG>/QH+9ZYvX+0",
  "np)7K?89A<K=:u[{",
  "?K>:za7T",
  "H}{1=;r{xLs",
  "46z2Nr+{:~HW(l17",
  "lFR2*V9<uO7",
  "N.qt~1eRXn?S8hEF>=vr!bFT2>B,P;NBMg",
  "u4>:#)g",
  '"Zz21x+{:~s',
  "(|#rfkUVZ~9d{sAz.hC:",
  "H})1@_g",
  ".|@A209d;WF3MHP/3?J",
  "U=C*Iy7K",
  "{Yz2dH{RrWZMPc",
  "ZVrc/_ZYOuI6jl",
  'Dr8}qc3"8FC',
  "Dr8}qcl6#Jedmb(",
  "Q4Sh2d%(S)Z",
  'Q4Sh2dHomq"kaD*',
  "LfWXIDP;",
  "A>nHW@Tcrl0",
  '|SnHvi"uoW,',
  "iN`8F",
  "fO*e}mncE",
  "&ql)m`Hs9X_?n,",
  "&ql)m`Ek#.s9l:Fa7iX|RJaC&.^S%Y^%@gq7lH&r[^zS#",
  "{JbA(6g",
  "k}0_yp3",
  '%A&B<9di#LV^I(T#<Q"+vpdi=dn[,N=Z<G9cb_MQi',
  "FuXmc;flTd60Ut",
  '%A&B<9di#LV^I(T#<Q"+vpdi=dn[,N=Z<G9cb_3',
  "PnY.mFl;",
  "4iLa,w*p(]<",
  "9RtY%b@P)JD",
  "h<X)hz47}",
  "+~2G]oV",
  "@][8Uf./",
  "|UTvg+Mc9",
  "Kzph<;Nc9",
  "D&|/yrR#/(zwvXF",
  "HWTHY/1AWoGh^=$<`jS53].JZ*+8W$l<",
  'gz"),L5;',
  "@{ZQA{~b",
  'B8C|vMOE84m#9<UU]{$yCCsdOk,"l@*',
  "@UpklJ^AA}`",
  "7lnV36_hnf$4V0mP",
  "7lO~_/5/pi",
  "vKzZt|,g8k)kZB",
  "Y6Ee4gvE&D=",
  "/{}Z]Ma",
  ";?EeZW4zE",
  "6`!6Db~0",
  "Xkrjs}d",
  "egiH",
  '/FmR55Tuq("Kg%TOrkXc`6d',
  '/FmR55Tuq("Kg%TO47]Fb9sA',
  "/FmR55Tuq(:)DU$JX3Vji},v>UI`f=q",
  "/FmR55Tuq(B]{)`#V3Vji},v>UI`f=q",
  "/FmR55Tuq(6,a)UOVqXRI>dRc?@|5@@X",
  "jC(V.",
  "]P<Hz",
  "}~0h}tT@1",
  ">DuEL%X",
  "@VBH",
  ".x_U;hF0",
  "e$kNA]&<>e>",
  "|Pd+sjKe?LR^qX",
  "DX/]sj&<>e>",
  "Nl[oz5h=?LR^qX",
  "C,~Ogj,h{.V.~g?F4u",
  "/k[n(9m:s/RR^)l!$lgoyT6tR}uj);klo#G9eaGxeOyT@",
  "Tx(BlT@",
  "kXeONjaH",
  ">biLHQ1H",
  "?J|Sv?`",
  ",[nrkV$y",
  "3c%SV(ay",
  "b?}Bj&UH",
  "jHb6hwjw4dbY0",
  'nR:*"<e(ftGo0',
  "/~L*Q=dOo:^w0",
  "I}7{j57dE]Ei0",
  "gt&/!fcSS<6MtofYPu",
  "{d!U`H+}UCz",
  ";o{/]*X",
  ".JM2.6T9+",
  "sbIFCfX",
  "gtEU",
  "(l6)MyD5qC",
  "9A=LXb2ESZ",
  "KaxsSg1]+%;.0:;",
  "pphYleU70%;.0:;",
  "7Rhd$srE+%;.0:;",
  '|Gl?oUeE0"+k_G',
  "!;3d_5|",
  "gtEU5=S!qC",
  "bb9Kw*KyRg",
  "DDB{btuUR;",
  "!XdJW8v0cq?_Y",
  "RR0Hp7Ht*!",
  "!XAFMLfn%e?_Y",
  "kX5{944fH",
  "uR;F`",
  "oXf/#",
  "?=CJE7^eV",
  "oRar[bz",
  "Tgyl",
  "RR38+,G,K^_|ky]]T>`hd_z",
  "!XdJU{mKK^AbX~{`rY",
  "@?hB}tG,:f5wG@,%",
  "TgdJ+B{f?;|wZXX",
  "BX/l$.etRqMqlW",
  "DD>JIFw0DaFNOLx$",
  "QS3r17}O_qf",
  "_+WPI,37_q",
  "B_nyL7;[^O<4;B[#K!*nF7?OBWF?E",
  'TwByQ7|h%WQ]AGK"',
  "B_#6",
  "QS3r17y3VWd",
  "V^!=E_N;L>1cNV;B|h@![_2>V.[2H",
  '4WV="_oQK."lXp|3',
  '"6Y)n_=Yb.$',
  '|A]rqp~q1n.4vV:v"6y"Gq8W}cyDH',
  'Y/zom"Ye=l{cBK',
  'KKWom"cQK."lXp|3',
  's(P"^7Se=l{cBK',
  "3=V2di0`NDbD2>",
  "?OtV&8$?|hFB_*6d",
  "LaL3(F@$uhG",
  "NN6CtEKEgv,j|X??*J:fWq~",
  "PdP.{`~",
  "1fp)D;d(TtUE8I.",
  "6MO1((Y",
  "^E?)|(Y",
  "V$j+U()JN~U;54GA",
  "jf2P",
  "UBoxt(+o:~H",
  "1fp)ord(Tt",
  "+C/PA,d(l&M&Pi",
  "NN$)WUs($d1Dv",
  "oEz)WUod+;S@2N",
  "FAkfqGn`XO%_Q8^1",
  '//qbr="$gB#:lTdP',
  "U/q@r{RGG8~h/Q{Jv*",
  "$jq@d{f}0!#:lTdP",
  "mtY{.+5>g)(upl2",
  "0(rOfmAB]6<hZtt<",
  'N2U"@CS+k<Q<"D',
  "m/!OPu>Z]6Y6O|",
  "V]$Kj10",
  "AQy@Vw0",
  "]]$)kw)ZIU",
  "=cE2rK{`yiJi2v",
  "]h126@V",
  "7?+26@V",
  "hy9IyeV",
  "oPH=VqcS(",
  "?)pjF_x%}SJSjX",
  "9Z:O+=C",
  "um@j2YC",
  "cn/j2YC",
  "m}^|}=C",
  "ojhno~s$;",
  "<]LmN{0",
  "$/aO",
  "FW~MhZX}.N",
  "mtY{.+5>,SQGDCQ",
  '//qbr="$DSQGDCQ',
  "$jq@d{f},SQGDCQ",
  '0(rO%"=}D#,4V(',
  "tA+rFG;5eK`D)?",
  '!"&T1kLXX=Zu"fk]9Y',
  '"ARpJOt{Q~yNQ(R[vcF',
  '"ARpJOt{;wgySd7G',
  '"ARpJOt{Q~W8v"E+',
  'K3Z?0n"Y',
  "S>fNJOXw4=omtOl[{Y",
  "vcu)vZ%lR",
  "j4*J<kQ",
  '!"D/',
  "%?<WP",
  "eF:/q~=M4<",
  "5Vi9>scx47!H(+f",
  "o[RJ*kQ",
  "!X*3_",
  'LR?xB;"mc',
  "ek*3{JXS",
  "1D3De?T6V",
  "]t7r{<0J|^B^rX",
  "#DA3I",
  "[|j$F",
  "3xPT@JIoDAu",
  ">ty3DUAL",
  "gO*dq5;",
  "Pk~^j}FJTIeI^G",
  "Pw(hh7~msd#~/Su,q7EOz",
  "`}HA*[#;%RN",
  "^&oO",
  "d6elv]f",
  "<pG^0~%FT*",
  "NH;1",
  ";cdoW8(t",
  "AsgGSbB",
  "AmC#*",
  "iY)]",
  "oTlRw",
  "|nM7uY9~jK8",
  "zXT|joKe",
  "CwGi4)v",
  'GTo"w}*a]y"tKzk9uDV@A<U,|%',
  "32c@%J_mX*U",
  "i7)u",
  ">n;1=M5",
  "8A&19MhiTIDU}=d",
  'WA"Pw',
  "P+Bv<o`DpMSMv/",
  "C6Qc}kxLpMhto.5",
  "(,=RAD0?W7t",
  "L+^(WZ7y",
  'H"Oc.kg',
  "kGZ0:AI8/_7_0E",
  "E/?S*%QAf,emeu#6?^4gk`[S",
  "?cy9z81>(^s",
  "pi.d",
  "le%;L+B",
  ">nsP.@5",
  "ik73XW*S",
  'GT(lM@"mGFn]n&N!3*,LPVDS',
  "~$|i}L^::Gtx$bL.D<",
  "J$[i9q1?NZM]%q:X/D|ii@Xw",
  'yBxoyt7"s',
  "WMNJdL0",
  "~$rc",
  "gKdUek~w",
  "J$[i9q1?NZ[Y<",
  "R27WP^8]BC7r/",
  "5J:Wzq]=;iA",
  "8_x/s$T_x/s$T_x/s$T_x/s$${$ulZA6y,/~?A}I?QaW0@z:.QvPO23T1S|;FBjKx:DjT5)wb!p`lBC.?6;BC.?6;BC.?6;BC.?6;BC.?6/FQ,!C=^1)78k7iu?hv?Jo4UT5OwUc|^V|N/FfMPu)KTR29QlBC.?6;BC.?6;BC.?6;BC.?6(G[,hCIPBv=$T_x/s$T_x/s$T_x/s$",
  "X{_|.}s18x~",
  "?<3BbVi<3BbVi<3BbVi<3BbVV$VKov~nz5Bf&~jF&u;|G,._lu=rI:kipYd8[#[t!r!X39&~2T;|jUf$9B563BbVi<3BbVi<3BbVi<3BbVi<3BxF*Brsfv3_dK(um~3VLmqhK[E_WZio;fj@2LNf=R2n[y)rK]ti4:Nuo#Zl&n8#Zl&n8#Zl&n8#Zl&n/0O5hZFr#=1Vi<3BbVi<3BbVi<3BbV",
  "tA+rFG;5XOW_QAV",
  "F{)m",
  "`/8lx",
  "sdw|KCm2a",
  "SQB=],Pabk3k=9",
  "9tEUt@M]qN3a0Gl]Hhj/_8T9UC",
  "9tEUt@M]qN*z8{.4qbBrq",
  "sbrfO,aS~CqD|{%sku",
  "(l!Us=!OeK0iT{/T6jd",
  "LV9F7yW>~W~Z6sQs3JY2&8QS~CqD|{%sku",
  ')"GfmSX',
  ".J8P[h,>iWsrl3Knr1d",
  "hl%/`HB9+",
  ".JQU9GX",
  "{j[ORyD>$N2",
  "WPj}9GB+$}@@MuV1xJj}/GB+*P,zC{zo",
  'WPj}9GB+IKBi,35"Ftzd0|X',
  "TJG|J)8B+",
  "+~>R!PS^3",
  "(l!Us=!OXOW_AtU~",
  "~l!U5fi[K",
  'f"|)mSX',
  "EB&//=q`XOW_AtU~",
  "LV9FR{e*(C}DKzQsYtpU",
  "}?[)|Gzv",
  "5t`/0FM!za~r:lo",
  "ctpUt@MK+W3a0Gl]",
  'lbWP/G;5XO%_=35"31;O|',
  'LA;On^:L+WG3*{E1b".P',
  "Kn;OO,JjbN)au",
  ':O{},yKy<a;aLQ>"2lM2q',
  "5t`/0FaH2WQ[w5;1`u",
  "Lbj/n6<m+",
  ')"Kf<y|[lCD',
  "LtV)l{Cv",
  "BP&/Y{Cv",
  "feMA*",
  "bbrfEfCv",
  "lbWP36KylC",
  "Yt:M2a}[K",
  "x}Q~RdehS",
  "]>Z=e#W;|ct",
  "5&g+7P6J",
  "DbK;hP6J",
  "%?Xcxf1",
  "n7=cQWEop",
  "i:I;h",
  "(l&/KfS]qNb3n8^1sl`/]*X",
  '(l&/KfS]qNb3n8^1sl`/]*wkVZyh}{k"BVd',
  ')"~F1*XB.g^am{cT5u',
  ')"~F1*XB.g^am{cTfn|F!y3!2W=in?',
  "sb}P",
  "QNW5864ARu1]I>Uh>G&T|AljTKt<bAw",
  "Mv/1>acs",
  "un(5R]u]+V(J=",
  "dO>x8?V!7hT]=",
  "^lLEuHLVPKP)=",
  "mk*xO(D",
  "3KG.]7M/.,3@4hRI.a}eVuLNL]_Q:h4U_3C<0CsE{zV4CPO$",
  'x"F7Q^z*nK]',
  "nOV5bmF^nK",
  "In4J|AMLl",
  "#!%j",
  "&M5L*@Ps",
  'Lt%/=y7<xNQM9Qm"A1d',
  "LA;On^:L+WG3*{E1",
  ":O&/)yQSKNl8(3#tlbN2$@%S+",
  ">}M2d8j!kW[i`~QsYu",
  ">}[O;H&H#KQ[9Q;1",
  "LVS}",
  "tt&}!@z9e[%_Q8^1",
  'a^&L}0)I%@$.?y}"',
  "Mn&Lk0G;;e+vnQ0NXY",
  "h:c0J<(m!TVOf?Z",
  "F_iL(+eOj",
  "NKVHr5t1j",
  "!5@[|%GkNX",
  "rj3D|Nt*K",
  ">fT0e*E~WC9",
  "FZ;U",
  'q"6hO+xa!~$.?y}"',
  "yt,7Dgr>",
  "6ElfLkPConzMq*pE",
  "t^v{t+Raj",
  "g_DhC0%",
  "ansH",
  "pW+>v*9IJC",
  "h:c0J<(m/uQ;23Q",
  "nn&Uk,ba2uQ;23Q",
  "a^&L}0)I/uQ;23Q",
  "%VkH=b,I2$/8qV",
  "h:c0J<(mT",
  "ONZnX.poS]oD%+NW~XAT",
  '`gUFAk.1IS[ktY4zUN{C7:I<qx]v%+aW<fG"w{=~s*Lk:Ems&ZDF',
  "5g4Cx:0vt*|",
  "LX65tH*K",
  "dta9Vei~J",
  "tjasTG;K62i",
  "3|%t6U2g",
  ':6`A="9oP',
  ">}M2*ye*bNb3n8^1sl`/]*X",
  ".rCMRJ2P_v~",
  "_:1Z()CJ_v",
  '[_$"/0ztf',
  ",uV._Kv}",
  ",V^%",
  "z?y`KgX}",
  "bi&+EwbwMs&{9",
  "|Or~KTs`j6Hw9",
  "^XS2bYSsu>ux9",
  "tt&}!@z9+",
  "nbwU",
  "X?!U!.P`+WYN(3dn5td",
  "X?!U!.P`+WYNNAhsN2Kf|GX",
  "{jRc%)5v",
  "jjRc%)5v@h=i{l9$",
  "@o&}!@z95UR",
  "FAkfqGn`K",
  "e%kfqGn`YUR",
  "bbE@;H%HS<VD+QLL{jY2&8X",
  "Fb9r|",
  "$n|F_8@5K",
  "ml`/,yCv",
  "9tkfA)gv",
  "b}r|?lHp",
  "NN0.&=@r~u",
  "!8wb29.rD`2K<)1k",
  "wvBq",
  "2lFnu9bF^`A",
  "Jv0.FndCo",
  "64Fnt$j/#7;hkG8",
  'N*FnN+?"Ls1',
  '+4")i=Q$Ko2o)u',
  "]qanDm]Q+B!:<~",
  "l2`_WCD6<Q",
  "24Em{$H(",
  "e48mHN_Q+B!:<~",
  "iHvm$$Zqw79J%",
  "s_vm2cx`vQ>",
  "s_vm2ca=X:r.l#}",
  "rN0.=9V>x7gdlWE",
  "+h0.+bu5)`A",
  "bN5qk,f9}Z{Zqj",
  "+8iT~2/c",
  "4tGqPswc",
  "v}P.6bVFqO2KIxnw",
  "xkf.C$g/z>w",
  'Wn["}q~rlC)UX;/YjP=?{>Y_Lja5k,Wa&y',
  "KSj^uHy",
  "V!<Lq3@%^}g",
  "A6u?z$.0!}8p%gQ<n;1^",
  "ODHqNRy",
  'UBw:/7em"2<IS(%kIY|',
  "$DG@,+J_",
  "lY_LdU2Jofa/~",
  "[o$O;g26q`^p~",
  ",=u4c&u2!}!I~",
  "%*<LpO%r?M!&k4",
  "FRP.#2FfbKJ@BD",
  "z{/Hy?#rBf",
  "{NO2s9vc",
  "INE2v+HfbKJ@BD",
  'kv%299eR"7G8p',
  "`H%2{n$/%fL",
  "`H%2{nP,X@U|zx4",
  "=8_._",
  "pD$H",
  "|)P.m",
  "7N0.=9V>x7gdlWE",
  '/Nt2"S;ro',
  '"yVz"S;ro',
  "P}^bOnM",
  "rNGq",
  "JvGqms>fF",
  "5A/S^HRv",
  "gl*P.DgDTW*/u",
  "cb{)tzWVf$UDu",
  "y+9?gZ9W(C(ru",
  "lbs/#F%H+Wb3GlLs5u",
  "[d3qirXi+",
  "a+&}",
  'yd7?h"1VXgHO"!*"<tj}r"i+RP,zNAEsVt13qs"VB}X8J!R"yi5q@~f+Prc.z!>RXglq7GPuxO@@Y3V',
  "ik:3>cA5d",
  '/.;GWT;"WPx*cY%k@oR+',
  '/.;GWT;"WPx*il>"ttXP',
  'F+{pN.;1NJ(oL.RqpbjLyJ95XtS/VtiFa+&}|GJ]ca%%_3b~nbs/x*dY%Cu=3R+b/.;GWT;"WPx*A*p',
  'uk5P0Fi><aVjl35"HhQUFG2V~CM*!8cT:yv',
  "ktC)=ylv",
  "6j[)b*X",
  "pbciT6uYlCh}oQf~Pu",
  "4k;OFG9+$Njwr{T$,dpUGIe*(CqD`~n$bbci9=POK",
  "FtOU1m`ybNkNUp",
  "u?6)nMX",
  "jjRc%)5v@h=i{l9$S4`lU",
  "|A!Ul",
  "cbY2q",
  ')"5PEH+}UCz',
  ">j5P/G#LtED",
  "Gk;Oq",
  'TnF9L"ed)_Q@a8x',
  'p4K7+"QA',
  'Jm^e@N2dQfy8"kfyjx7A*+edDPm:m1pg6xn',
  ",d6)nMX",
  "Od5P9Ggv4Nhw${.49uCF1*K`YUR",
  "^(s/fItK.gD[n?",
  "Od5P9Ggv4Nhw${.49uCF1*K`Wp6_RsU~tBtfm6uY+",
  ')"|)FGdYK',
  "9AWPt@.9+",
  "r1|Loyo}<az",
  "LVS}p@dYf<%[vp",
  "zJ{}aB~vp",
  "rGs/Y",
  "zdEKX&OL*VYUg3>|7oX+",
  ",dpUY",
  "lAJ2qGBv",
  "TbWP(MX",
  "Tt[O|",
  "#ZnU",
  "zdEKX&P!NA}CVd",
  ",dpU%DM!3g(ru",
  'zrMGF1"Y@u5eqf,DaBO^',
  "llg/ks7Y^",
  "SSF*:(9Gs?EC&l",
  "SSF*:(9G^",
  "(BTx9C>Z@g6QYn*",
  "o~G[D",
  'zrMGF1"Y,gjZR4MYk|;',
  "[<8{bX5ye",
  "zrukGXaYR9n+)l_3cwT*XE<G2W#pd3;4lvrMP8O",
  "lo}^9CN&@g?!)46oUna(e1;Ymw2Hx1*",
  "SSFMi@WGn=",
  "lo1N:()&}9w?y3@5b<Q/Tf+Y>WW)6PF!",
  "=%Nd9C]ZIu5eqnn8jBO^",
  "=%a>:(HGzx3pcgUc[SG[*",
  "{d&/{FA9b<|Dn8!",
  ">O4f)yW>n`",
  "nb`/Y",
  "31`/]*z[%<,hu",
  'Kn8Pw6"v',
  'D1`AUNH"',
  "by_ATQD|@",
  "ox%AWGO5@",
  "ik&)O>^=yHm",
  'o[2iyNH"',
  "wQTe8nf(",
  "15O#mnf(",
  "DP?+*Y/",
  "J8I+dC)u0",
  "{Xa#m",
  'J6&/D)tOO`,a7{cTy"~F0M~v%CD',
  'bbrfEfcSICpm"Q21k"[OqG"v',
  "Tl`/0M~v%CD",
  ",dpU;FuOlC^aV8.4zJd",
  "Ftd/N8V}IW{JQA#TCBLUL",
  "Zn+FIfJjn`tSUp",
  "Ftd/N8V}IWsMA{/Tktwl%)29bC",
  'WPj/|Gq`"a6MXm<4SCd/Y',
  'WPj/|Gq`"a6MXmQsktP2.63S4N(rz3As',
  "YA%/{HwkrW~rvQ:t31s/,yX",
  "ydkf_8,>DCIjI!Y]~l8P",
  "7j8P4^Jjn`tSUp",
  'J6&/D)tOO`DKPR2"ktS}',
  "2k4fmS_5+",
  "UlEUt@M]apJ17p",
  "RJ[OyyNwBgGM!8cTpNQFD)sui;&<v",
  "2k[O&8Cv",
  "9tEU",
  "Tl`/WyS]RgD[u",
  ".Peds=%]+Wz",
  "Ftd/N8V}IWsMA{/Tktd",
  "Zn+FIfwkrW~rvQV",
  "7j8P4^wkrW~rvQV",
  "Tl`/XyP`bNZ_)?",
  ".PBGFGZ5za|Nu",
  "Ftd/N8V}IW#G`~;1/bWP",
  "Zn+FIf7<)ZZMT{S~",
  "7j8P4^7<)ZZMT{S~",
  "bbrfEfcS5ZGM*{S~5u",
  ":Od/hib!K",
  "xJs/0M~v%CD",
  "K?{/;FA9(C|Dh{[1",
  "9tWP;F>5i`",
  "ctj/v8MS3`o6u",
  ".Jj}r,QSgWl8LR/TUu",
  "(l!Us=!OeK}S$z<4`u",
  "(l!Us=!OeK5DKzo",
  ')"~F1*h+p`yaStO1bbj/9',
  "sbrfO,aS5ZGM*{S~",
  "sb2F%)7<)ZZMT{S~",
  ':O{},yKy<a;aLQ>"2lM2}]@>(C]3m{cT31BGFGZ5za|N@u',
  "sb2F%)$L|N*iPR(~Uu",
  "sb2F%)eX!Zc8u;E1Pu",
  "sb2F%)IVDCGMn8!",
  "EB&//=q`eK}S$z<4`u",
  ">}?)RycS3`HMT{S~fnVF,y>>n`",
  "C2%Otfwu",
  "c2@p~,*V+",
  "~l%/<HB9%<",
  "DNLrV.zv",
  "~F(?:v/&c",
  "TlWP",
  "Ftd/N8V}E`",
  "Zn+FIfX",
  "7j8P4^X",
  "U?d//G.v",
  "BP&/Y{cSkNG3cRR4`u",
  ')"iFD)^]mgaMO?',
  '{j[ORyX}bN|"iu',
  "66Dd",
  "W({/]*X}/_b3n8^1sl`/]*X",
  "^(j/u7Hu",
  "_j~F)y/9?W)a0G^1",
  "~lnU",
  ')"Kf<yFKIWz',
  'Ua;O5fi[XO%_=35"31;O|',
  "Yb9F9",
  "KBs/D)K`Fa(Zn?",
  "W({/]*X}/_VZA{V",
  "Ua;O5fi[eKW_3?",
  'Venuq$"enuq$"e~BIs?aciCfu`|No.fAI"ttpU}',
  'i;yXq$"enuq$"enuq$"enu!EouN}m6n`MUDOd~n$',
  '^dBGnMP`yab3Vq0"ktd',
  '^dBGU@s`+W)a3Qk"g/d',
  "^dBGU@s`+W)aV8uTCu",
  'i;M80MJJJp<wnuq$"enuq$"enuq$U2s/J)cu',
  '=($U.6<y8u<wnuq$"enuq$"enyCs?awz.IWXSv2IWXSv2IC6JZ.fRsU~m2%/K5[>n`Z[=3UV@|@v2IWXSv2IWXSv2IWXSv',
  'Venuq$"enuq$"e~BrR~l~rgKWXSv2IWXSv',
  "31`/]*}52!~",
  "2k5PJiD9n`",
  "8%EUADb!fNM3]?",
  "sbrfO,zv",
  "gAC))yW>n`",
  "8%EUADb!fNM3]?_~xJ/Yk{i[+W/.vQs$LbpU?fS]2WGMu",
  "dbrf|Ggv;DGMu",
  'RbLUEMysf<X.NA@~U"|)N8_5WzoSUpx1_PIFoylTDCxZ9p',
  'RbLUEMysf<X.NA@~MOf)yHP`qCUSi3a(U"|)N8_5WzoSUpo"(VciFGq`3g|D(Qs${d&/iI{KlCX.NA@~8}d/w6D9%<',
  "TlC)|",
  ",dpU_O<`bC",
  "7j8P4^JLbNgDm~o",
  "It<=|",
  "31&}O,99lC",
  ')"~F1*X',
  "K?{/;FcSVZ(Zu",
  "<1s/,y:$SZtSVqQsPu",
  'D"~F!yCvG<6M:ln$.b9r@IcSVZ(ZQVqs&j4f<yuu',
  "efl}Vyz@hK9~o3j1l,Mdr/i*IQ%e^a/+",
  "Ft!UL",
  "9n+FIff|}C&_vp",
  'D"~F!yCvG<6M:ln$+uy/Cf@5Wz)a.t$~tdS}]*P`qCk',
  "9n+FIfO<@<GM!8cT5u@Lk{_5+",
  '9n+FIf9+%<*i`~214%*Pw6Z9%<{G{~>"j2orj,yHFE',
  '!AEULG;5za:B"Qqs',
  "BlC)c%]SS<",
  "BlC)LGgv",
  "8%EULG;5za:BcRR4`u_L67`O$N<ju",
  'D"~F!yCv}ZGM)A@~2lIF)yCv5ZX2TqQsMO[Ot@M]WzQ[$zKn,Cor$',
  'e"53&@5T?',
  "eod/N8V}E`p<!8in~o[Uo@D9%<",
  'Rb9r@I#L+WnrYR(~U"Y2zSNwVZDw1?z48j{}GIa!Nz|8^6R4Yuu/%)x9%<5w..Asm2{}5*cSvWYNN?2(qApUt%&HfZyi3AT$BPkfO,;5t}',
  "Ftd/N8V}IWdju",
  "eod/N8V}E`,l(3>131rf@I]KSN<ju",
  "eod/N8V}E`fVXd<]xVj}/GgvkN73JA[1!gLUkfAv",
  'D"~F!yCvG<6M:ln$+uL|pr0XCF1*gvvW|8$z|$Zn+FIf0XG2@IN!2`f*RsQs3JY2&8qyv',
  "YBd/7yX",
  "u?*P",
  "{jiFq",
  "1l.P/GBv",
  "M79fI|3HkR3{RmD<!*;UOi:!iK}>GB_b5Vc=KFl@q[uDGm?",
  "?l*+h.H!2`J",
  'D"~F!yCvG<6M:ln$U?d/hi:$*Vt8QVS~z(`/GIgTap,h`~QsE<M20fD5qCso#ukk<1nkJI}[H!0gn.(FUL:dBB"*=_WgNR~FMP2[E',
  "9tWP42P`|Nsr]?",
  "9t6)RHKy+",
  ".Jj}r,.v",
  "?lT@@I]KSN<ju",
  "#p]j`",
  "MO[O/GgvkN73JA[1!gLUkfAv",
  'Od5P9Ggv4Nhw!pLs9J{}BB"*5C)J)?B"BP:f]*[9~`jw@~C1tBEU',
  "UBE|fTlv",
  "y4o3FGSKb<Z[;G9n5u",
  "zdpUGI|[lC%w3YI1=jd",
  "Ad}c>fNSWzp2;k>R8}[ODi.vK<xZA{Qsx1u",
  "Xa;On^X",
  'M79f8"h6%OU>+3m/p)F?ls5i=E!j;q3to,$}?N}W?PsMBz?',
  '<1{/Cf@5Wz:Bdzs$Lbj/m6LyAzg8]?="WjFfh)NS|Z*i_QR4bJRP1^)KUC{3N89R',
  "kSB0c",
  "H=>)~CB^L$oRgw3",
  "sZ{7EY$.bi",
  "rO/oksrp",
  "wZ{7S8:Yfi1nQ[tTDY@)}Cv.&i74?6%+",
  "9L|@&SW.g",
  "wZ{7S8U!fi1ns3OJh(Z",
  ";1Ox&S#p6.!n_3iTwx({o",
  '|=i)"}fp',
  ">/!)b~j",
  'wZ{7S8U!fi1n6c8T"/Z',
  "A/!)b~Y$@$SD^ehAeo!YR?i>6%?D/pK",
  "9n+FIfO<U<a[n?",
  "9n+FIfYuv",
  ">wB|k%{^gJSuE.P",
  ">wB|k%{^$ozEVt.c#onK[jP]Do",
  "mj8P4^O<@<GM!8cT5uxKDiD5f<z",
  "mj8P4^O<O`p2T{Y]+?&//=~vLa58;k%sw1ci.6_9%<",
  "mj8P4^O<@<GM!8cT5u_L^fgTf<z",
  "mj8P4^O<O`p2T{Y]+?&//=~vLa58;k%sw1ciCf)K$N<ju",
  ">}?)RycSLa|8*{E1,nVF,y>>n`",
  "TJ1qyG?i?",
  "??Rc9G;56J|8*{E19u",
  "QwwzY=_e+Fefe*(C1hs~>1=jQUSG[9~`kNny14ZX",
  "(l!Us=!OXONMNA!",
  'Venuq$"enuq$"enuq$"enuq$"enuq$Qwxp?yM!2`(re!~~qAWPU]N^IC0in8cTWeX',
  "Dnq/Z)zv",
  "=(72gKWXSv2IWXSv2IWXSv2IWXSv2IWXSvl(Ey2riM8{S~.^L|gyKyfZc8ZJ>|#MM8XyM!2`(r&v?",
  "oA%/%)P`|N8iH?",
  "=(72gKWXSv2IWXSv2IWXSv2IWXSv2IWXSvl(Ey2riM8{S~.^n|1*(D2reGhq<4,Cxp}",
  ",dpUP._5!Z(Z+p",
  "=(72gKWXSv2IWXSv2IWXSv2IWXSv2IWXSvl(Ey2riM8{S~.^n|gy>>IW*iZJ~~sl32/({<bC&_h{^E/X",
  "tA!Us=.9$NQa.t$~",
  '=(72gKWXSv2IWXSv2IWXSv2IWXSv2IWXSvl(l9bC6_)?="X?A)`bXV)ZW_(Q:t(l!Us=!Op+@zl35"@YWP|GGSu+',
  "i;_L^fgTf<1_[A>1bbN2gKWXSv2IWXSv2IWXSv2IWXSv2IX",
  "!j~Fc=_9#KIDKz<4OGd",
  'gt&/HyM!3g}S"QV',
  "{d&/{FKyAZL7u",
  "(nm[KAru",
  '{$Y2SIaHVZc8gYhTr26)b*MS8ZU6cR$V+1GP==i[kWkNUphTr26)b*AvK<+mD3k"f";OL(3k.g=:X',
  "pb_p",
  "bba|Z;_5+",
  'L1]2c=syap8B"QV',
  "{d&/Y",
  "bbE@;H%HfZ2MYRS~Vu",
  "w1wlrDX",
  "lA$/]*<`+",
  "ikM2yyX",
  "{dQU",
  "2l$/oyR}E`h",
  "tA+rFGq`FE",
  "bbBKK7b!7h58]?",
  "s2X+",
  "pbEU|6C}.gum93As",
  'Venuq$"enuq$"enuq$"enuq$$772c(.vV<hwc3k"N2nz?fs!S<~.#!~~qAWPU]N^ICdmc89$U2s/J)O<+W589QdVU?d//Gm7d',
  '=($U.6<y2ri&IY5$"enuq$"enuq$"enuq$"enu!EJ^M8K7,*Wz4Zd~21q+u/<H&H?+od{~KnYtA)P]N^ICdmc89$U2s/J)O<+W589QdVU?d//Gm7d',
  '=($U.6<y2ri&IY5$"enuq$"enuq$"enuq$"enu!EJ^M8K7,*Wz4Zd~21q+u/<H&H?+"KpRpn9@M8Xy}}n`/wTT34]1ciCfu`|No.1RU~/td.t',
  '=($U.6<y2ri&IY5$"enuq$"enuq$"enuq$"enu!EJ^M8K7,*Wz4Zd~21q+u/<H&H?+j?GlLsn7AGK7,*0U[;pp5"`uN}m6n`MU!fl3l]&+(p',
  '=($U.6<y2ri&IY5$"enuq$"enuq$"enuq$"enu!E~lnUNHX}qN4>BBI"Ftd.t',
  '=(|FY{JJJp<wnuq$"enuq$"enuq$"enu!EoAEUs=~v4<umS~rEuj~Fc=_9#KIDKz<4OGvd~iD5!Z{J=3%s,,Xd',
  'i;8q8IaHVZc8gY{sm2=mw6wkzaD[[q)E=(k2c(lVDCGMn8>EVenuq$"enuq$"enuq$"eX',
  "Tj[)b*`k3a!6uRZ(31}PEM<`xN^i9pV1zPM2DiYu",
  "0okfb*(Dd",
  "YBd/{HCv",
  "LtV)l{cSLa|8*{E19u",
  "ukGfyya!c_[i`~Qs)nEfA)*[$N2",
  ">}[O;H&H#KIDKz<4OGX3FGA9(C",
  ">}M2d8j!kWBhs~>1=jRcq*P`f<D",
  "Ul!Us=!ONzkZWtC1cVd",
  'b".P==i[kWkNUphTr26)b*AvLa58;k%sw1ciCf)K$N<ju',
  "OPj}yy<mVZ^Btz<4Ibs/D)X",
  "OPj}yy<mVZ^Btz<4w28Pl{Cv",
  'OPj}yy<mVZ63uR:"s0LFEfi[GR|D+QV',
  "OPj}yy<mVZk8,3D]L0LFEfi[GR|D+QV",
  "OPj}yy<mVZ)i(3R4LVs}|GX}/_AMyAAs",
  "PGhP~*bu",
  "Tb9FY",
  "Ftd/N8V}IWKNGlU~cVd",
  'WPj/|Gq`"a6Mjik"f"{}Y',
  '9tWP%D4!)ZkN+pR4_2^@"%&HfZyi3A!',
  'f"9rf.v}.gk!r~;"Lt;ORyZ>bNJ',
  "YA%/{Hl*$<4Z(3V",
  "tA!Us=3SJNqDc?",
  'tA!Us=3SJNqD*G`"5td',
  'e"+Fx2]`za3',
  ".Jj/p7b!tab_.{E1",
  'WPj/|Gq`"a6Mao(~e<820fD5K',
  "??Rc9G;5mhr[=3e|ZnM2/GX",
  "!A6)d8SHp`~[uRZ(",
  "{d!U`H+}UCcdvQI1!1[OCf_5+",
  "X?!U).H!2`J",
  "j2O@Yf[v",
  "db`/GIA9$C&_8t;1UuXSU",
  'QY!U])>5Nz3w@~I"X?pUK{%H%Nz',
  '<1{/Cf@5apN*"Qs$319FQ;X',
  '<1{/Cf@5Wz%_=3KnlAj}t@`yapN*"QV',
  "<1{/Cf@5Wz2|/%6`r${}/GZ5f<z",
  ">4I3*cX",
  "Q19Fu8KyS<z",
  "Tj[)b*C62Wtj!8cTMO{},yKy<a9Nnu}~;d%/GIM!/E2B8tpn21u",
  "|1v/A.W5b%T[u",
  "r2Hzx*i[K",
  "U?d//GX",
  'f"9r:FcSVZ(ZXm<4SCd/Y',
  "??Rc9G;5XOsr0G^1Hh|)N8B9e[YNgQ>1",
  "8%;@)zU5p",
  'tA+rFG;5XO!SLR:"*4+F9GX',
  "@%+rFG;5YUR",
  ",j&}",
  '!A6)d8SH+W*z(3k",nk2+7KYK',
  '#oEUt@M]lCNL>3I"FtS}',
  '/Pj/|Gq`"a6M+p?',
  "Jl.Pq",
  "Jl.PMI@>(C",
  '#p{}0*e*(CLMy?OL7"4f]*YS+',
  'tA!Us=3SgW"8s~:t31s/,yX',
  "1ld/oyX",
  "Ol5cY",
  '}ld/GII>O`p<Gl"TUu',
  ';%%/{H(".gD[ZJl].J=mqGf|~`2[vpY<PnSp',
  "r1?)m6gv",
  "Lt%/Yfzv",
  "v?$/Y",
  '@%!Us=Tv[D"8s~s$>w?)m699%<',
  "pN5Pkfb72WAw[As$&2{}GIu`Wp:B$~cT]b9rJi)M%NqDc?",
  "yo9F*~9g?",
  ".Jj/%)5v",
  "<1{/Cf@5ap0BcRs$ItQU==,>SN`j(3s$S48PSI<OGWjw+zI1312FU",
  "<1{/Cf@5ap0BcRs$ItQU==,>SN`j(3s$BohPyyAvIC0i!8cT]X",
  '#oj/B6uO._QMT{S~~o+r"=Bv0Z^i4BI"}?ciP',
  "[MSv",
  "Ltj}ewdYP<pmklfl",
  "%l}cv&au",
  'e"+F9',
  "Tj[)b*_ed/c^KyRg2Btzpnc@u",
  'D"+FkHu`*g`K.q<4ku',
  '^(LUJib7O`%w^3k"9uP/gy<`WzKS*{b~9JGfx6yHFE5w:m+nd//YJ)?("a*i]?K4`u`ULG_eKf|G(".gc8J8p',
  "??f)FGX",
  "tA+rFG;5=%7a]?",
  "gt`/]*D5)Zl[pRpn<u",
  "SNd@v.Hu",
  "9n+FIf:$SZtSVqQsPu",
  'D"~F!yCvG<6M:ln$]1/Y^fi[p`2B~3C1j2or$',
  "<1{/Cf@5WzQa.t$~",
  "9n+FIfNwVZDw[A%s`uqUDiD5f<jw7{3C/X",
  "~kx@?&+>3J0Lb,,qutEK;w:u",
  "32!U5G!YK",
  'Venuq$"enuq$"enuq$"ea{O1~JGfA)Yu0ZF7(3*CVenuq$"enuq$"enuq$"e7{.4Aegv]4Y)yXq$"enuq$"enuq$"enuv~e<IrAIPu_`%{1X%p<wnuq$"enuq$"enuB"BP:f]*[9~`)a${$~=jVpW5W+aO]Hv~2d"enuq$"enuq$"enuq$8}8Pc=iDQzDOu8*CVenuq$"enuq$"enuq$"eRRqs~lC)+]9+/Ps7;k>R66Ez.IWXSv2IWXSv2IWXSv2Iz>UC2[lQ!1LViFgyYu7Ps7UY5$"enuq$"enuq$"enuq$Yb}cXy{KAZ0)jv;Rhh=PfI9V_`QwG{2"[kE?JI[6%poZnuIR*Y`z.IWXSv2IWXSv2IWXSv2ISSxgIj]?jCZi.qI1jJJp<wnuq$"enuq$"enuq$LbWP0F7KIW(Zfq9$7}l/w*19UC7`C{7!Bej{S~Q2s/yHUW8u<wnuq$"enuq$"enuq$E<M2*y7<3gN[jvY<OwP=<KWXSv2IWXSv2IWXSv2I:$O`5j:l#tktXPU]`k_`QwS{$~nVciSG65RP4MPY5$"enuq$"enuq$"enuq${j[ORy@5za|Njvo">")vx/XgNz0B9Q*CVenuq$"enuq$"enu',
  'Venuq$"enuq$"enuq$"e%tO1e"+F$]("+WL7UY5$"enuq$"enuq$"enuq$S"GfD)JjbN)a[q9$otWP/GTW8u<wnuq$"enuq$"enuq$?Cj}P]9+b}s7UY5$"enuq$"enuq$/X',
  "YB[Oq",
  "LbWPaD[Df<",
  "4Z=P9",
  "dbrf|GgvzWGMjv*|;dLU(Me*bNM3l3Knr1=mw6SHS<z",
  "EBKfU@<OK",
  "{j[ORyX}bNNsdDD<3w}cU",
  "5tA).6T9+",
  "zdpUGI|[lC%w:G|scVK?",
  '*"|)b*X',
  "+?WPF=Tv",
  'gt6)4*,*AZ,a>nI"BVd',
  "Ftd/N8V}IW#GcR;1&2d",
  "X?!U0F_9$Nv2yAqsHhiF9GX",
  "ctj/v8<`$<|Dn80t2l$/]*X",
  "nb&/v8<`$<|Dn80tbbrfEfCv",
  "Ftd/N8V}E`3_cRuT2Pj}t@`ylC",
  '%h{}9Gm!!ZyaLQ>"2lM2MIy<xNQM{~#t319F{HD52`J',
  "^(N29GZ5f<z",
  "lbN29GZ5f<z",
  "~lA)9=<yfZZM(3V",
  'nb&/6H`y~WG3"Qqs',
  "%h{}9Gm!!Zya${S~Yt&}t@`yapeGcR;1&2wl%)f[xZQMTqo",
  '#YciCfu`|No.&t[1E<+F6Hj!x<D[vHREfYxp`m`y~WG3"Qqs',
  'pbEU`m`y~WG3"Qqs',
  "#YciCfu`|No.&t[1E<+F6Hj!x<D[vHREfYxp>2>5Nzb_c8As/J{}Y",
  "??FfMys!bC",
  "eod/N8V}E`fVXd*|^.S/(*_5+",
  'D"~F!yCvG<6M:ln$.b9r@I#L+WnrYR(~QYuj$',
  "9tWP}&>5i`",
  "VJpK0*e*(C",
  "VJpK(De*(C",
  "VJpKh.H!2`J",
  "Cl03e^^]?",
  'D"~F!yCvG<6M:ln$YbEU8I#L+WnrYR(~QYX+|6;5Wzj|?Gp',
  "ctj/v8p:[`o6u",
  "xJ*P",
  "utj/v8<`$<|Dn8T$Tj[)b*X",
  "VJpKK{b!3gED(3s$]1S}|6p`2WFNUpv~31>FriX",
  "e%kfqGn`K",
  'eod/N8V}E`2B$~t4Q1EU?fKyya<jRsq].P4f<y"9+`i*u',
  "utj/v8<`$<|Dn8T$Od5P9Ggv",
  "<1{/Cf@5Wzj|.dK4kuy/]*+T3a:BcRR4`uxFU@B9%<",
  ",dpUVrNS|Z*iu",
  "3wE?ycpub}G&Uv>R3wE?",
  ",dpUM.Dv3gM*u",
  "=io3C1X",
  ",dpUTmb`+",
  "3wE?",
  'yw5+Mw"5>!4$E.%LTjv',
  "LVfOFGn`a}",
  "RJj/|GzvX2RZMHYk",
  "LVfOFGn`7}",
  "RJj/|GzvX2RZ~BWg_X",
  "sbIFCf@5/E",
  "mjKfj,Cv",
  "&2;O16;52WlC3AAs5u",
  "&2;O16;52WXv~3C1j2%/oyX",
  "!A6)d8SH+Wb3GlLs*4S/CHb!K",
  "!A6)d8SH+Wb3GlLsjoOUo@!OK",
  "!A6)d8SH+Wb3GlLs^};)5",
  "!A6)d8SH+W>W3AAs",
  "!A6)d8SH+WAB~3C1j2%/V",
  "!A6)d8SH+WAB~3C1j2orV",
  '!A6)d8SH+WVZ%~I"Bl&/9',
  "K?{/;F59xNp2D3$~",
  "Lt%/=yh+DC6_6t$~<u",
  "!A6)d8SH+Ww[$zKn,C!U",
  '+?WPF=3S"WSaNA)1{C}P9GX',
  "+?WPF=3SK<<jlQ[1fn_)&8GHS<",
  "31s/,yX",
  "Lt*Pm6|9+",
  "vsGfqGX",
  "Hdd/hiD5za|NZJR1]bpU",
  'zdpUGIz9I`O[vp"~&2EUuHCvD}|w%tcT~J!U',
  '3k6GW"JjsRrHX?ytV,Jd|ciZBO~*)n6<alRd',
  'zdpUGIEmGW,i9p"~&2EUuHCvxghw%%JR|G)mF=%S$<D',
  "JZ{p6f]`bCX.]?#<r$Gf$@4`K",
  "#oEUt@M]lC,l8GQsPu",
  "8%6)d8SHp`{G(3>131rf@I{KSNjw[A%s`uqUDiD5f<z",
  '>wB|k%{^wh2|XGHY2"yS6./5yVYUAd',
  "9tEUt@M]lC",
  "#oEUt@M]lCwY`~QsYu",
  "8%6)d8SHp`{G(3>131rf@I{KSNjw[A%s`u3/oy_5Wp6_4B%s^dLU*yX",
  "K?{/;F8[n`",
  "K?{/;Fp`+",
  "K?{/;FZ9+WnrYR(~",
  'D"~F!yCvG<6M:ln$9J)v9Gu`bCl_UQs$?lyj$',
  'D"~F!yCvG<6M:ln$9J)v9Gu`bCl_UQs$,dpUJ/X',
  "9t6)*Hs!A<}DKzo",
  "zdpUGIuOlC%wLQ;1MOf)yHP`qCUSi3a(",
  "zdpUGI|[lC%w,oJ]cVd",
  "^%J2qGBv3`[wgoC1z2Vp}",
  "Tj[)b*O<f<GM!8cT8}[ODiC63aiMjv?",
  "Tb9F;F59xN7hD3o",
  "Tb9F;F8[GW58+p",
  "pGjLzDSu",
  "?bB|X&jLf%Z$E.U",
  "?bB|X&}[V%KqAd",
  'Venuq$"enuCR(l&/?H]mNz&onuq$"enuq$"enuf1EBVpcnqLTU+wnuq$"enuq$"eR*KncJ<2AIkLb}s7UY5$"enuq$"enuq$;Tj}#F~93aShhq9$[wE?W;jJJp<wnuq$"eX|5$"enuq$"evv+n)nv)&82Zfu<wnuq$"enuq$"ek{S~)nJ/}>xDQz2i;?~$ZYhP"=uYV<6MUY5$"enuq$"enuq$cwj}riKyRg9w"v/(R.E?W;9+waU6Tq>1]16)<KWXSv2IWXSv2IWXP/1*,[n`9wlv/(cw9Y^MTv2`iM8G^1G|@v2IWXSv2Iu%Jp<wnuq$"evv+n)nv)&8B5$<pmXmW(qtnz~i_5)ZZM(3}Vvufr.IWXSv2IWXSv2IO<O`W_.q9$5<=GfT@"1U+wnuq$"enuq$"e{kt4BV;O:FB9Xg^a${$~=jVpW57K1<M&I~2d"enuq$"enuq$"ek{S~)n#/$@Ym(C9w9v>RG|@v2IWXSv2Iu%Jp<wnu',
  "`tj}Y",
  "4b!Ub2P`|Nsr]?",
  "ad/9&.C5iQgUjiDLZj2|irv9?",
  'pb"}^wPSRVj|1tpY!1;@;JA@^!BKu',
  "sb2F%)7<O`6M.tS~6jd",
  "Lt2FtyZ9$N+.tz>1r1d",
  "!AEU^F>><a]ZNAd~311P",
  "!AEU^F<O(CD[u",
  "!AEU^FA9|<|D$zAs",
  "Ua;O?8i>eC",
  "(lS}|G~v",
  "7j;O/G;5?JX23AV~Yu",
  '5"GfqGq`)Z{J)?q]Yu',
  '"j~F)yCv(hi3oQf~Yu',
  "0o2FtyZ9UC2B^6As|upfyH[9~`D",
  "db2F%)NwS<Q[u",
  "!AEU^F>><a]ZNA)1J6EU",
  'b"j/w6f[WpeB(Qs$]1/YyH[>DC6MGv',
  '*"{}9',
  "vt?)9=.9apGB$~!",
  "!1&/]*FjrW0iRsC1cV;O*y^K+WDw7{T$lbWPt@z9f<",
  "0o2FtyZ9UC1h:lQs",
  ">(C)ZyNw$<a[QV@~tdkf9=FybNF",
  "K?{/;FN!2`f*u",
  'WPj/|Gq`"a6M6sAs:+Y2JiJjn`tSUp',
  "Lt%/=y*ZfZx.!8|s",
  'WPj/|Gq`"a6M[%Z(TlWPY',
  'e"KfqGZ>p`2[vp',
  'w"GfmS`k2`{G(3n$ItZrU@;5+',
  "q2pF$rxv",
  "Ltkfb*f[~Wj",
  "LtV)l{/9MNkN$zvn.J;O9GBv",
  "ItQUF=sy+",
  "/.uSk[yLP<u=X",
  "Rg*+$~Cv#Cg!u",
  "x6sUH.xDf<uPu",
  "{4)zY^8BmAc.u",
  "mj4f<y9+~WQw0AZ(y4p?",
  "ItQU",
  "`2~|1hmu",
  'WPj/|Gq`"a6MBHk"5twl%)29bC',
  '/Pj/|Gq`"a6M^6k"5t=mF=%S$<%wSt[1#p~FD)O<V<a[n?',
  ".Jj/p7cS5Z=a${$~=jd",
  "Lt%/=y7<bCqDgQ:tlb?)b*X",
  "K?{/;FT9~W*il30t9tEUt@M]lC",
  "TwE?ycpud",
  'Rb9r@IA9(C|Dh{[1=I[O/G:$fZkNRs5"ctS}0*]`xZl8O8Y]>"QU',
  ">wB|k%{^A%B|:o.qE2v",
  "qbIF#fe*bN5ZNAAsbJd",
  "9tEUT*1vf<iM9p",
  '+n$Uw*|v)Z+.MA7"#"M2|',
  "+nN}LG+W2WGMH*_T~J{}",
  "^(?)b*:$SZQ[Up",
  'RJj/p7Cv5ZH3x{C1qAWPGI[>+W^i~uk"5uVF|G~vKNl8(3n$bb)v|G7KDC&Mu',
  "ih|)N8B9#KdmS~X(=jS}",
  '9t&/HyM!3g}S"QV',
  "FtOUL",
  "??A)X;a!A<",
  '^dwl"^Cv',
  '^dwl"^cSICum+p!',
  '^(?)b*f|6`0B"Qqs',
  'RJj/p7Cv5ZH3x{C1qAWPGI[>+W^i~uk"5uVF|G~v2Ckjl3QsPu',
  "K?{/;F59xNp2D3$~6${}m6Av",
  "<1{/Cf@5ap~[uRZ(",
  'D"~F!yCvG<6M:ln$+u|FEfi[WpO[*{Qsw1/YDI,*%<{GUvx1zPM2Ji.v',
  '@od/c^f|6`0B"Qqs',
  '8%6)d8SHp`@z(3k"9uJ/=y`k2`R',
  "MO4f9=;5lC",
  ":O{},yKy<a;a1RU~/td",
  'f"9r:FA9(C|Dh{[1$+Irq',
  'f"9r:FA9~WqDcRD]Uu',
  "2lEU9GX",
  "~k|)SI:L~WqDcRD]Uu1jd8a!kWQMT{S~",
  'x"9r@I:L~WqDcRD]Uu1jd8a!kWQMT{S~',
  '!AEUK]dYV<Z[:vk",C{}Y',
  'tt&/U@"v',
  "r2k|,y~9n`|Dht;1cVd",
  "r1;pB6M]S<z",
  "YtBr]6B9f<",
  "31mfq",
  "OPz}yy<m$<,l(3>131rf|",
  "@oBFz,*5NzQ[$zKn,C!U5*P`xN^i(3s$!A6):fD5za:Bi3a(",
  '>(|@I=;5f<6M$,k"ttS}',
]; // ── function: data: "return this" ──
function buildPushName() {
  var lengthMap_3 = [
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
    cell_20,
    buildPushLength,
    i;
  cell_20 = void 0x0;
  buildPushLength = [];
  try {
    cell_20 = Object;
    buildPushLength.push("".__proto__.constructor.name);
  } catch (_QZOxK7U6) {}
  sFExf7: for (i = 0; i < lengthMap_3.length; i++)
    try {
      var j;
      cell_20 = lengthMap_3[i]();
      for (j = 0; j < buildPushLength.length; j++)
        if (typeof cell_20[buildPushLength[j]] === "undefined") continue sFExf7;
      return cell_20;
    } catch (_QZOxK7U7) {}
  return cell_20 || this;
}
buildTextDecoderUint8Array = buildPushName() || {};
cell_3 = buildTextDecoderUint8Array.TextDecoder;
cell_4 = buildTextDecoderUint8Array.Uint8Array;
cell_5 = buildTextDecoderUint8Array.Buffer;
buildFromCodePointFromCharCode = buildTextDecoderUint8Array.String || String;
lydCaM = buildTextDecoderUint8Array.Array || Array;
cell_6 = (function () {
  var lydcam = new lydCaM(128),
    cell_23,
    buildLengthPush;
  cell_23 = buildFromCodePointFromCharCode.fromCodePoint || buildFromCodePointFromCharCode.fromCharCode;
  buildLengthPush = [];
  return function (items) {
    var cell_24, cell_25, cell_26, i;
    cell_25 = void 0x0;
    cell_26 = items.length;
    buildLengthPush.length = 0;
    for (i = 0; i < cell_26;) {
      cell_25 = items[i++];
      cell_25 <= 127
        ? (cell_24 = cell_25)
        : cell_25 <= 223
          ? (cell_24 = ((cell_25 & 31) << 6) | (items[i++] & 63))
          : cell_25 <= 239
            ? (cell_24 = ((cell_25 & 15) << 12) | ((items[i++] & 63) << 6) | (items[i++] & 63))
            : buildFromCodePointFromCharCode.fromCodePoint
              ? (cell_24 =
                  ((cell_25 & 7) << 18) | ((items[i++] & 63) << 12) | ((items[i++] & 63) << 6) | (items[i++] & 63))
              : ((cell_24 = 63), (i += 3));
      buildLengthPush.push(lydcam[cell_24] || (lydcam[cell_24] = cell_23(cell_24)));
    }
    return buildLengthPush.join("");
  };
})(); // ── function: data: "utf-8" ──
function buildDecodeToString(arg_12) {
  return typeof cell_3 !== "undefined" && cell_3
    ? new cell_3().decode(new cell_4(arg_12))
    : typeof cell_5 !== "undefined" && cell_5
      ? cell_5.from(arg_12).toString("utf-8")
      : cell_6(arg_12);
}
function decodeBase91_2(arg_13, arg_2_2, arg_3_2) {
  function decodeBase91_3(arg_14) {
    var base91Alphabet = '*CoheYUGHsqDPxy.Zm;~+}gjSi2Qb!tuO/>9#NnLr|dB3`F"5T,&J)RI6pc@4E]vlX81:?<^M0a(7$WVwk=A[z{%f_K',
      encodedText,
      encodedLength,
      outputBytes,
      cell_28,
      cell_29,
      lastValue,
      charIndex;
    encodedText = "" + (arg_14 || "");
    encodedLength = encodedText.length;
    outputBytes = [];
    cell_28 = 0;
    cell_29 = 0;
    lastValue = -1;
    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
      var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
      if (indexofMap === -1) continue;
      if (lastValue < 0) {
        lastValue = indexofMap;
      } else {
        lastValue += indexofMap * 91;
        cell_28 |= lastValue << cell_29;
        cell_29 += (lastValue & 8191) > 88 ? 13 : 14;
        do {
          outputBytes.push(cell_28 & 255);
          cell_28 >>= 8;
          cell_29 -= 8;
        } while (cell_29 > 7);
        lastValue = -1;
      }
    }
    if (lastValue > -1) {
      outputBytes.push((cell_28 | (lastValue << cell_29)) & 255);
    }
    return buildDecodeToString(outputBytes);
  }
  function getDecodedString(decodeFn) {
    if (typeof decodedStringCache[decodeFn] === "undefined") {
      return (decodedStringCache[decodeFn] = decodeBase91_3(cell_2[decodeFn]));
    }
    return decodedStringCache[decodeFn];
  }
  switch (arg_13) {
    case "sH8F0b4":
      return arg_2_2 + arg_3_2;
    case "pl0FjrF":
      return arg_2_2 * arg_3_2;
  }
}
function helper() {}
// ── function: data: "value", "configurable" ──
function crbVfM(arg_15, _dP2KbVH0 = 1) {
  function decodeBase91_4(arg_16) {
    var base91Alphabet = 'Kdf&}u<+_1vw>xIzk.4|[5$pY%nD^qNgj:G]=AS;*7OLEP!B?a#FVcXCURZ(eWyob/@HTJth2~msQi9lM"r63)80`{,',
      encodedText,
      encodedLength,
      outputBytes,
      cell_30,
      cell_31,
      lastValue,
      charIndex;
    encodedText = "" + (arg_16 || "");
    encodedLength = encodedText.length;
    outputBytes = [];
    cell_30 = 0;
    cell_31 = 0;
    lastValue = -1;
    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
      var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
      if (indexofMap === -1) continue;
      if (lastValue < 0) {
        lastValue = indexofMap;
      } else {
        lastValue += indexofMap * 91;
        cell_30 |= lastValue << cell_31;
        cell_31 += (lastValue & 8191) > 88 ? 13 : 14;
        do {
          outputBytes.push(cell_30 & 255);
          cell_30 >>= 8;
          cell_31 -= 8;
        } while (cell_31 > 7);
        lastValue = -1;
      }
    }
    if (lastValue > -1) {
      outputBytes.push((cell_30 | (lastValue << cell_31)) & 255);
    }
    return buildDecodeToString(outputBytes);
  }
  function getDecodedString(decodeFn) {
    if (typeof decodedStringCache[decodeFn] === "undefined") {
      return (decodedStringCache[decodeFn] = decodeBase91_4(cell_2[decodeFn]));
    }
    return decodedStringCache[decodeFn];
  }
  Object.defineProperty(arg_15, "length", {
    ["value"]: _dP2KbVH0,
    ["configurable"]: false,
  });
  return arg_15;
}
// ── init block: chrome.storage.local.get, chrome.storage.local, chrome.storage | listens: DOMContentLoaded, click, click ──
document.addEventListener("DOMContentLoaded", () => {
  var cell_32, cell_33;
  function decodeBase91_5(arg_17) {
    var base91Alphabet = 'Xuvd?p+K}PU$V!otR<g`CEIk5Ylq|L9F/c"sTn~41](bxwBm.3zj[O2rhJD%AQZaWN_&6HiG8M@Sf)=7*y,{;^>:0#e',
      encodedText,
      encodedLength,
      outputBytes,
      cell_34,
      cell_35,
      lastValue,
      charIndex;
    encodedText = "" + (arg_17 || "");
    encodedLength = encodedText.length;
    outputBytes = [];
    cell_34 = 0;
    cell_35 = 0;
    lastValue = -1;
    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
      var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
      if (indexofMap === -1) continue;
      if (lastValue < 0) {
        lastValue = indexofMap;
      } else {
        lastValue += indexofMap * 91;
        cell_34 |= lastValue << cell_35;
        cell_35 += (lastValue & 8191) > 88 ? 13 : 14;
        do {
          outputBytes.push(cell_34 & 255);
          cell_34 >>= 8;
          cell_35 -= 8;
        } while (cell_35 > 7);
        lastValue = -1;
      }
    }
    if (lastValue > -1) {
      outputBytes.push((cell_34 | (lastValue << cell_35)) & 255);
    }
    return buildDecodeToString(outputBytes);
  }
  function getDecodedString(decodeFn) {
    if (typeof decodedStringCache[decodeFn] === "undefined") {
      return (decodedStringCache[decodeFn] = decodeBase91_5(cell_2[decodeFn]));
    }
    return decodedStringCache[decodeFn];
  }
  cell_32 = Object.create(null);
  cell_33 = void 0x0;
  function onClick(
    arg_18,
    arg_2_3,
    arg_3_3,
    _BE1nXB8 = {
      ["iLCO7g"]: 1,
      ["AxqNwz"]: 2,
    },
    callback,
    arg_5_2,
    callback_2,
    arg_7_2,
    arg_8_2,
  ) {
    if (!callback_2) {
      callback_2 = function () {
        var buildCapacityLength = function (arg_19) {
          this.capacity = arg_19;
          this.length = 0;
          this.map = {};
          this.head = null;
          this.tail = null;
        };
        buildCapacityLength.prototype.get = function (arg_20) {
          var mapMap = this.map[arg_20];
          return mapMap ? (this.remove(mapMap), this.insert(mapMap.key, mapMap.val), mapMap.val) : -1;
        };
        buildCapacityLength.prototype.put = function (arg_21, arg_2_4) {
          this.map[arg_21]
            ? (this.remove(this.map[arg_21]), this.insert(arg_21, arg_2_4))
            : this.length === this.capacity
              ? (this.remove(this.head), this.insert(arg_21, arg_2_4))
              : (this.insert(arg_21, arg_2_4), this.length++);
        };
        buildCapacityLength.prototype.remove = function (event) {
          var prevMap = event.prev,
            cell_36;
          cell_36 = event.next;
          if (cell_36) cell_36.prev = prevMap;
          if (prevMap) prevMap.next = cell_36;
          if (this.head === event) this.head = cell_36;
          if (this.tail === event) this.tail = prevMap;
          delete this.map[event.key];
        };
        buildCapacityLength.prototype.insert = function (arg_22, arg_2_5) {
          var list = new List(arg_22, arg_2_5);
          !this.tail
            ? ((this.tail = list), (this.head = list))
            : ((this.tail.next = list), (list.prev = this.tail), (this.tail = list));
          this.map[arg_22] = list;
        };
        console.log(buildCapacityLength);
      };
    }
    if (!arg_5_2) {
      arg_5_2 = function (arg_23) {
        if (typeof decodedStringCache[arg_23] === "undefined") {
          return (decodedStringCache[arg_23] = callback(cell_2[arg_23]));
        }
        return decodedStringCache[arg_23];
      };
    }
    if (!callback) {
      callback = function (arg_24) {
        var base91Alphabet =
            'V0;_{3}(@6^:OJ&Qlqjt]g2|PvHuBK7GY/f+4SDWR%E~aCsTh9=$>e)i!<wrnN5MdxkAzF?`pXU.o*18bI,L[mZc#"y',
          encodedText,
          encodedLength,
          outputBytes,
          cell_37,
          cell_38,
          lastValue,
          charIndex;
        encodedText = "" + (arg_24 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_37 = 0;
        cell_38 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_37 |= lastValue << cell_38;
            cell_38 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_37 & 255);
              cell_37 >>= 8;
              cell_38 -= 8;
            } while (cell_38 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_37 | (lastValue << cell_38)) & 255);
        }
        return buildDecodeToString(outputBytes);
      };
    }
    if ("vB6btO" in helper) {
      callback_2();
    }
    arg_7_2 = void 0x0;
    arg_8_2 = {
      ["k9fYRy"]: function (callback, arg_2_6) {
        if (!arg_2_6) {
          arg_2_6 = function (arg_25) {
            if (typeof decodedStringCache[arg_25] === "undefined") {
              return (decodedStringCache[arg_25] = callback(cell_2[arg_25]));
            }
            return decodedStringCache[arg_25];
          };
        }
        if (!callback) {
          callback = function (arg_26) {
            var base91Alphabet =
                ':w@58t<.A!Cn]3BL,I1v/xG|a2h4*Y7krK`NpPb=)uc{Fl6S+0yqszeVT?JEX9%[fi&$WU>_joHODd#^;~Q("Mgm}ZR',
              encodedText,
              encodedLength,
              outputBytes,
              cell_39,
              cell_40,
              lastValue,
              charIndex;
            encodedText = "" + (arg_26 || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            cell_39 = 0;
            cell_40 = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                cell_39 |= lastValue << cell_40;
                cell_40 += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(cell_39 & 255);
                  cell_39 >>= 8;
                  cell_40 -= 8;
                } while (cell_40 > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((cell_39 | (lastValue << cell_40)) & 255);
            }
            return buildDecodeToString(outputBytes);
          };
        }
        const getelementbyidMap = document.getElementById("hitting-status");
        if (!getelementbyidMap) {
          return;
        }
        chrome.storage.local.get(["extensionEnabled"], (extensionenabled) => {
          function decodeBase91_6(arg_27) {
            var base91Alphabet =
                'uaeiNf6jrLcYXs7_$*.,AbP>hmx4|3%B05gF&TH!/p<C=Ul8[2qd9?yzMQ:VtDOk@REI+#)Ko{^v"SWGnZwJ~}(;`1]',
              encodedText,
              encodedLength,
              outputBytes,
              cell_41,
              cell_42,
              lastValue,
              charIndex;
            encodedText = "" + (arg_27 || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            cell_41 = 0;
            cell_42 = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                cell_41 |= lastValue << cell_42;
                cell_42 += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(cell_41 & 255);
                  cell_41 >>= 8;
                  cell_42 -= 8;
                } while (cell_42 > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((cell_41 | (lastValue << cell_42)) & 255);
            }
            return buildDecodeToString(outputBytes);
          }
          function getDecodedString(decodeFn) {
            if (typeof decodedStringCache[decodeFn] === "undefined") {
              return (decodedStringCache[decodeFn] = decodeBase91_6(cell_2[decodeFn]));
            }
            return decodedStringCache[decodeFn];
          }
          const extensionenabledMap = extensionenabled.extensionEnabled !== false;
          getelementbyidMap.innerHTML =
            '\n                <i class="fas fa-circle"></i> ' +
            (extensionenabledMap ? "Active" : "Inactive") +
            "\n            ";
          getelementbyidMap.className = "status-indicator " + (extensionenabledMap ? "active" : "not-connected");
        });
      },
      ["gpVm5p"]: function (callback, arg_2_7) {
        if (!arg_2_7) {
          arg_2_7 = function (arg_28) {
            if (typeof decodedStringCache[arg_28] === "undefined") {
              return (decodedStringCache[arg_28] = callback(cell_2[arg_28]));
            }
            return decodedStringCache[arg_28];
          };
        }
        if (!callback) {
          callback = function (arg_29) {
            var base91Alphabet =
                '~BPjDFAhSfHUdtQcEI@<KeyWb^x{|saq)z_w2&6Vo(T;%nXm/g#=.v,C*iu]G}`p4"9JZR7[NM?YkL>lO+0r13:58!$',
              encodedText,
              encodedLength,
              outputBytes,
              cell_43,
              cell_44,
              lastValue,
              charIndex;
            encodedText = "" + (arg_29 || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            cell_43 = 0;
            cell_44 = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                cell_43 |= lastValue << cell_44;
                cell_44 += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(cell_43 & 255);
                  cell_43 >>= 8;
                  cell_44 -= 8;
                } while (cell_44 > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((cell_43 | (lastValue << cell_44)) & 255);
            }
            return buildDecodeToString(outputBytes);
          };
        }
        chrome.storage.local.get(["hitLogs"], (hitlogs) => {
          function decodeBase91_7(arg_30) {
            var base91Alphabet =
                '}OfnLHMFCDkNiJVY+v8Rwh0]r!/<dZ(g{9P6$3SBj;7I|Xxp.c5:bEW1y%[eqU=u_A`,~)aot@z2>?G*sl"#T^m4&KQ',
              encodedText,
              encodedLength,
              outputBytes,
              cell_45,
              cell_46,
              lastValue,
              charIndex;
            encodedText = "" + (arg_30 || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            cell_45 = 0;
            cell_46 = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                cell_45 |= lastValue << cell_46;
                cell_46 += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(cell_45 & 255);
                  cell_45 >>= 8;
                  cell_46 -= 8;
                } while (cell_46 > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((cell_45 | (lastValue << cell_46)) & 255);
            }
            return buildDecodeToString(outputBytes);
          }
          function getDecodedString(decodeFn) {
            if (typeof decodedStringCache[decodeFn] === "undefined") {
              return (decodedStringCache[decodeFn] = decodeBase91_7(cell_2[decodeFn]));
            }
            return decodedStringCache[decodeFn];
          }
          if (hitlogs.hitLogs && Array.isArray(hitlogs.hitLogs)) {
            hitlogs.hitLogs.forEach((event) => {
              if (getelementbyidMap_8) {
                function decodeBase91_8(arg_31) {
                  var base91Alphabet =
                      'M#y`?>1Puq+n*TmVdt,4kGrDNRg9SOYvl_hC3:5is6ZzLBwHe/8UQ.!oc[=W%f~{7|axjK)0IA]EpbJX$<";2^@(F&}',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    cell_47,
                    cell_48,
                    lastValue,
                    charIndex;
                  encodedText = "" + (arg_31 || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  cell_47 = 0;
                  cell_48 = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (indexofMap === -1) continue;
                    if (lastValue < 0) {
                      lastValue = indexofMap;
                    } else {
                      lastValue += indexofMap * 91;
                      cell_47 |= lastValue << cell_48;
                      cell_48 += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(cell_47 & 255);
                        cell_47 >>= 8;
                        cell_48 -= 8;
                      } while (cell_48 > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((cell_47 | (lastValue << cell_48)) & 255);
                  }
                  return buildDecodeToString(outputBytes);
                }
                function getDecodedString(decodeFn) {
                  if (typeof decodedStringCache[decodeFn] === "undefined") {
                    return (decodedStringCache[decodeFn] = decodeBase91_8(cell_2[decodeFn]));
                  }
                  return decodedStringCache[decodeFn];
                }
                const createelementMap = document.createElement("div");
                createelementMap.className = "hit-log";
                createelementMap.setAttribute("data-type", event.type);
                createelementMap.textContent = event.message;
                getelementbyidMap_8.appendChild(createelementMap);
              }
              if (getelementbyidMap_9) {
                function decodeBase91_9(arg_32) {
                  var base91Alphabet =
                      'J&axlMRZCw4o3[Kzp>vYFsGN9!=+XDPOctWrQjUBEbIL<SV$nkgeH;8?`7/d}A6uy^.q%T5mfi),2_#]@|:~"*1(0{h',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    cell_49,
                    cell_50,
                    lastValue,
                    charIndex;
                  encodedText = "" + (arg_32 || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  cell_49 = 0;
                  cell_50 = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (indexofMap === -1) continue;
                    if (lastValue < 0) {
                      lastValue = indexofMap;
                    } else {
                      lastValue += indexofMap * 91;
                      cell_49 |= lastValue << cell_50;
                      cell_50 += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(cell_49 & 255);
                        cell_49 >>= 8;
                        cell_50 -= 8;
                      } while (cell_50 > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((cell_49 | (lastValue << cell_50)) & 255);
                  }
                  return buildDecodeToString(outputBytes);
                }
                function getDecodedString(decodeFn) {
                  if (typeof decodedStringCache[decodeFn] === "undefined") {
                    return (decodedStringCache[decodeFn] = decodeBase91_9(cell_2[decodeFn]));
                  }
                  return decodedStringCache[decodeFn];
                }
                const createelementMap = document.createElement("div");
                createelementMap.className = "hit-log";
                createelementMap.setAttribute("data-type", event.type);
                createelementMap.textContent = event.message;
                if (event.type === "trying") {
                  function decodeBase91_10(arg_33) {
                    var base91Alphabet =
                        'zFrUAB|"Ed0ZW$%,]b#XVjMR^x+wlh978@ST}2)v{1(&3Ns*oC`pfOkc>~aL6m5=<4nDIgQu;tGYJK/e!?iHy[P.:q_',
                      encodedText,
                      encodedLength,
                      outputBytes,
                      cell_51,
                      cell_52,
                      lastValue,
                      charIndex;
                    encodedText = "" + (arg_33 || "");
                    encodedLength = encodedText.length;
                    outputBytes = [];
                    cell_51 = 0;
                    cell_52 = 0;
                    lastValue = -1;
                    for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                      var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                      if (indexofMap === -1) continue;
                      if (lastValue < 0) {
                        lastValue = indexofMap;
                      } else {
                        lastValue += indexofMap * 91;
                        cell_51 |= lastValue << cell_52;
                        cell_52 += (lastValue & 8191) > 88 ? 13 : 14;
                        do {
                          outputBytes.push(cell_51 & 255);
                          cell_51 >>= 8;
                          cell_52 -= 8;
                        } while (cell_52 > 7);
                        lastValue = -1;
                      }
                    }
                    if (lastValue > -1) {
                      outputBytes.push((cell_51 | (lastValue << cell_52)) & 255);
                    }
                    return buildDecodeToString(outputBytes);
                  }
                  function getDecodedString(decodeFn) {
                    if (typeof decodedStringCache[decodeFn] === "undefined") {
                      return (decodedStringCache[decodeFn] = decodeBase91_10(cell_2[decodeFn]));
                    }
                    return decodedStringCache[decodeFn];
                  }
                  const matchMap = event.message.match(new RegExp("Trying Card: (.*)", ""));
                  if (matchMap && matchMap[1]) {
                    function decodeBase91_11(arg_34) {
                      var base91Alphabet =
                          'geT/cCv{9m:i|O?hf=oR~>x5<.4^X(#r2q}zBP7$F*Z60[Y@Sls&E%uD]3dpKAMWLn`8!bt)I+j_1HayV;wkJ"G,QNU',
                        encodedText,
                        encodedLength,
                        outputBytes,
                        cell_53,
                        cell_54,
                        lastValue,
                        charIndex;
                      encodedText = "" + (arg_34 || "");
                      encodedLength = encodedText.length;
                      outputBytes = [];
                      cell_53 = 0;
                      cell_54 = 0;
                      lastValue = -1;
                      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                        if (indexofMap === -1) continue;
                        if (lastValue < 0) {
                          lastValue = indexofMap;
                        } else {
                          lastValue += indexofMap * 91;
                          cell_53 |= lastValue << cell_54;
                          cell_54 += (lastValue & 8191) > 88 ? 13 : 14;
                          do {
                            outputBytes.push(cell_53 & 255);
                            cell_53 >>= 8;
                            cell_54 -= 8;
                          } while (cell_54 > 7);
                          lastValue = -1;
                        }
                      }
                      if (lastValue > -1) {
                        outputBytes.push((cell_53 | (lastValue << cell_54)) & 255);
                      }
                      return buildDecodeToString(outputBytes);
                    }
                    function getDecodedString(decodeFn) {
                      if (typeof decodedStringCache[decodeFn] === "undefined") {
                        return (decodedStringCache[decodeFn] = decodeBase91_11(cell_2[decodeFn]));
                      }
                      return decodedStringCache[decodeFn];
                    }
                    const value_5 = matchMap[1],
                      createelementMap = document.createElement("button");
                    createelementMap.className = "copy-card-btn";
                    createelementMap.innerHTML = '<i class="fas fa-copy"></i>';
                    createelementMap.title = "Copy card";
                    createelementMap.addEventListener("click", (event) => {
                      function decodeBase91_12(arg_35) {
                        var base91Alphabet =
                            'uVKJDtmPsAZTqfBxGN51X(+n7]Me&}izr>=Fp/yC?"lgvwjL.HO^2#R30|o4{$k`W%QE,S;)@*Y<:8_bhI9Ua[d~6!c',
                          encodedText,
                          encodedLength,
                          outputBytes,
                          cell_55,
                          cell_56,
                          lastValue,
                          charIndex;
                        encodedText = "" + (arg_35 || "");
                        encodedLength = encodedText.length;
                        outputBytes = [];
                        cell_55 = 0;
                        cell_56 = 0;
                        lastValue = -1;
                        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                          if (indexofMap === -1) continue;
                          if (lastValue < 0) {
                            lastValue = indexofMap;
                          } else {
                            lastValue += indexofMap * 91;
                            cell_55 |= lastValue << cell_56;
                            cell_56 += (lastValue & 8191) > 88 ? 13 : 14;
                            do {
                              outputBytes.push(cell_55 & 255);
                              cell_55 >>= 8;
                              cell_56 -= 8;
                            } while (cell_56 > 7);
                            lastValue = -1;
                          }
                        }
                        if (lastValue > -1) {
                          outputBytes.push((cell_55 | (lastValue << cell_56)) & 255);
                        }
                        return buildDecodeToString(outputBytes);
                      }
                      function getDecodedString(decodeFn) {
                        if (typeof decodedStringCache[decodeFn] === "undefined") {
                          return (decodedStringCache[decodeFn] = decodeBase91_12(cell_2[decodeFn]));
                        }
                        return decodedStringCache[decodeFn];
                      }
                      event.stopPropagation();
                      cell_33 = [value_5];
                      onClick("iLCO7g");
                    });
                    createelementMap.appendChild(createelementMap);
                  }
                }
                getelementbyidMap_9.appendChild(createelementMap);
              }
            });
            if (getelementbyidMap_8) {
              function decodeBase91_13(arg_36) {
                var base91Alphabet =
                    '+~^>$@igMrxAY,(Z9w)F4Lyq"2R5z0Ep<|/lj;?eN{f&IaW6hb.B8:mdCKsTv%JuDGk`7!PV1=#nc}HQ3t][SUO*_oX',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  cell_57,
                  cell_58,
                  lastValue,
                  charIndex;
                encodedText = "" + (arg_36 || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                cell_57 = 0;
                cell_58 = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (indexofMap === -1) continue;
                  if (lastValue < 0) {
                    lastValue = indexofMap;
                  } else {
                    lastValue += indexofMap * 91;
                    cell_57 |= lastValue << cell_58;
                    cell_58 += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(cell_57 & 255);
                      cell_57 >>= 8;
                      cell_58 -= 8;
                    } while (cell_58 > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((cell_57 | (lastValue << cell_58)) & 255);
                }
                return buildDecodeToString(outputBytes);
              }
              function getDecodedString(decodeFn) {
                if (typeof decodedStringCache[decodeFn] === "undefined") {
                  return (decodedStringCache[decodeFn] = decodeBase91_13(cell_2[decodeFn]));
                }
                return decodedStringCache[decodeFn];
              }
              getelementbyidMap_8.scrollTop = getelementbyidMap_8.scrollHeight;
            }
            if (getelementbyidMap_9) {
              function decodeBase91_14(arg_37) {
                var base91Alphabet =
                    'ux+#1z8_~45!.7*/3vF)@A|2(w$X^]B[`M6HiE&"CPn=Lf{o}D>OS;akZU?psTqjQbJ:yIKNV9mYdhlR%Gc0gW,r<te',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  cell_59,
                  cell_60,
                  lastValue,
                  charIndex;
                encodedText = "" + (arg_37 || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                cell_59 = 0;
                cell_60 = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (indexofMap === -1) continue;
                  if (lastValue < 0) {
                    lastValue = indexofMap;
                  } else {
                    lastValue += indexofMap * 91;
                    cell_59 |= lastValue << cell_60;
                    cell_60 += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(cell_59 & 255);
                      cell_59 >>= 8;
                      cell_60 -= 8;
                    } while (cell_60 > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((cell_59 | (lastValue << cell_60)) & 255);
                }
                return buildDecodeToString(outputBytes);
              }
              function getDecodedString(decodeFn) {
                if (typeof decodedStringCache[decodeFn] === "undefined") {
                  return (decodedStringCache[decodeFn] = decodeBase91_14(cell_2[decodeFn]));
                }
                return decodedStringCache[decodeFn];
              }
              getelementbyidMap_9.scrollTop = getelementbyidMap_9.scrollHeight;
            }
          }
        });
      },
      ["iLCO7g"]: function (callback, arg_2_8) {
        if (!arg_2_8) {
          arg_2_8 = function (arg_38) {
            if (typeof decodedStringCache[arg_38] === "undefined") {
              return (decodedStringCache[arg_38] = callback(cell_2[arg_38]));
            }
            return decodedStringCache[arg_38];
          };
        }
        if (!callback) {
          callback = function (arg_39) {
            var base91Alphabet =
                'gLKJfmTIcHredkPoUGsOlWQNnaMFxu3yv=>z4(+/*]^<#w;_:70S~85.%q,ED1jXVZCRb@2i&6YB9At[)?{!`$|}h"p',
              encodedText,
              encodedLength,
              outputBytes,
              cell_61,
              cell_62,
              lastValue,
              charIndex;
            encodedText = "" + (arg_39 || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            cell_61 = 0;
            cell_62 = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                cell_61 |= lastValue << cell_62;
                cell_62 += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(cell_61 & 255);
                  cell_61 >>= 8;
                  cell_62 -= 8;
                } while (cell_62 > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((cell_61 | (lastValue << cell_62)) & 255);
            }
            return buildDecodeToString(outputBytes);
          };
        }
        var [_YNJrD28] = cell_33;
        navigator.clipboard
          .writeText(_YNJrD28)
          .then(() => {
            function decodeBase91_15(arg_40) {
              var base91Alphabet =
                  'U#Cq,lZEg|)[4L(/:^xcK;`*zNB}!A"f7d613nh%awviMjYP~G&S?D+<_u]WObo.XRQyIJ9m@$>VepTH5kt=Fsr08{2',
                encodedText,
                encodedLength,
                outputBytes,
                cell_63,
                cell_64,
                lastValue,
                charIndex;
              encodedText = "" + (arg_40 || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              cell_63 = 0;
              cell_64 = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  cell_63 |= lastValue << cell_64;
                  cell_64 += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(cell_63 & 255);
                    cell_63 >>= 8;
                    cell_64 -= 8;
                  } while (cell_64 > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((cell_63 | (lastValue << cell_64)) & 255);
              }
              return buildDecodeToString(outputBytes);
            }
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = decodeBase91_15(cell_2[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            RkGovN("success", "Card Copied", "Card information copied to clipboard");
          })
          .catch((arg_41) => {
            function decodeBase91_16(arg_42) {
              var base91Alphabet =
                  '3QiAtnOlRBKIgqJfaod1");7&MhNYW<+m/*X,UZ#v4uy=^>zTj.}0%[5VG6Sb:$`CL@ekH~9Px2Dc_E{pw](sF?!|r8',
                encodedText,
                encodedLength,
                outputBytes,
                cell_65,
                cell_66,
                lastValue,
                charIndex;
              encodedText = "" + (arg_42 || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              cell_65 = 0;
              cell_66 = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  cell_65 |= lastValue << cell_66;
                  cell_66 += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(cell_65 & 255);
                    cell_65 >>= 8;
                    cell_66 -= 8;
                  } while (cell_66 > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((cell_65 | (lastValue << cell_66)) & 255);
              }
              return buildDecodeToString(outputBytes);
            }
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = decodeBase91_16(cell_2[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            console.error("Failed to copy card information: ", arg_41);
            RkGovN("error", "Copy Failed", "Failed to copy card information");
          });
      },
      ["l5Yscc"]: function (callback, arg_2_9) {
        if (!arg_2_9) {
          arg_2_9 = function (arg_43) {
            if (typeof decodedStringCache[arg_43] === "undefined") {
              return (decodedStringCache[arg_43] = callback(cell_2[arg_43]));
            }
            return decodedStringCache[arg_43];
          };
        }
        if (!callback) {
          callback = function (arg_44) {
            var base91Alphabet =
                '07/y"~u9_1vd[M:],=ac.TrpPgU<e@bK%4ns&N!LwR|x(5iX`}t3WGm>EkZOz*QHDq?#ClV;6BSjh8+JoYAf2^{$F)I',
              encodedText,
              encodedLength,
              outputBytes,
              cell_67,
              cell_68,
              lastValue,
              charIndex;
            encodedText = "" + (arg_44 || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            cell_67 = 0;
            cell_68 = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                cell_67 |= lastValue << cell_68;
                cell_68 += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(cell_67 & 255);
                  cell_67 >>= 8;
                  cell_68 -= 8;
                } while (cell_68 > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((cell_67 | (lastValue << cell_68)) & 255);
            }
            return buildDecodeToString(outputBytes);
          };
        }
        if (getelementbyidMap_8) {
          function decodeBase91_17(arg_45) {
            var base91Alphabet =
                'V%70E)!G*yJD=]#|hF^L`s.}pH5X&t/IaQx[2{<?i,;"b1YR>4mqlU(cTz:j6NCKZWu+$k3rgo8nvB@Ow_9~AMeSdfP',
              encodedText,
              encodedLength,
              outputBytes,
              cell_69,
              cell_70,
              lastValue,
              charIndex;
            encodedText = "" + (arg_45 || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            cell_69 = 0;
            cell_70 = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                cell_69 |= lastValue << cell_70;
                cell_70 += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(cell_69 & 255);
                  cell_69 >>= 8;
                  cell_70 -= 8;
                } while (cell_70 > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((cell_69 | (lastValue << cell_70)) & 255);
            }
            return buildDecodeToString(outputBytes);
          }
          function getDecodedString(decodeFn) {
            if (typeof decodedStringCache[decodeFn] === "undefined") {
              return (decodedStringCache[decodeFn] = decodeBase91_17(cell_2[decodeFn]));
            }
            return decodedStringCache[decodeFn];
          }
          getelementbyidMap_8.innerHTML = "";
        }
        if (getelementbyidMap_9) {
          getelementbyidMap_9.innerHTML = "";
        }
        chrome.storage.local.remove(["hitLogs"], () => {
          function decodeBase91_18(arg_46) {
            var base91Alphabet =
                'LQaDYjZMgmHfFtkCOJUioTrIbNWlPBd5euq<spS;GAv&nc8?_X@)V.,|hE3K[$(%*"~!#2w=^xy1/]z7{0:49>6}+`R',
              encodedText,
              encodedLength,
              outputBytes,
              cell_71,
              cell_72,
              lastValue,
              charIndex;
            encodedText = "" + (arg_46 || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            cell_71 = 0;
            cell_72 = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                cell_71 |= lastValue << cell_72;
                cell_72 += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(cell_71 & 255);
                  cell_71 >>= 8;
                  cell_72 -= 8;
                } while (cell_72 > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((cell_71 | (lastValue << cell_72)) & 255);
            }
            return buildDecodeToString(outputBytes);
          }
          function getDecodedString(decodeFn) {
            if (typeof decodedStringCache[decodeFn] === "undefined") {
              return (decodedStringCache[decodeFn] = decodeBase91_18(cell_2[decodeFn]));
            }
            return decodedStringCache[decodeFn];
          }
          RkGovN("success", "Logs Cleared", "Hit logs have been cleared");
        });
      },
      ["AxqNwz"]: function () {
        var [_QZOxK7U60, _lydCaM46] = cell_33;
        if (getelementbyidMap_33) {
          function decodeBase91_19(arg_47) {
            var base91Alphabet =
                'aXb1<BpERyZr*NuK$4j,f;&)[_^!h3]v7:6x`9+UtTl8w5?|/@="#z20({~.>}moDkiFcnSMQJWOeYCHIgsVGPdLAq%',
              encodedText,
              encodedLength,
              outputBytes,
              cell_73,
              cell_74,
              lastValue,
              charIndex;
            encodedText = "" + (arg_47 || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            cell_73 = 0;
            cell_74 = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                cell_73 |= lastValue << cell_74;
                cell_74 += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(cell_73 & 255);
                  cell_73 >>= 8;
                  cell_74 -= 8;
                } while (cell_74 > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((cell_73 | (lastValue << cell_74)) & 255);
            }
            return buildDecodeToString(outputBytes);
          }
          function getDecodedString(decodeFn) {
            if (typeof decodedStringCache[decodeFn] === "undefined") {
              return (decodedStringCache[decodeFn] = decodeBase91_19(cell_2[decodeFn]));
            }
            return decodedStringCache[decodeFn];
          }
          if ("tT4oRx" in helper) {
            decodeBase91_20();
          }
          function decodeBase91_20() {
            module.exports = async (
              _QZOxK7U63 = () => {
                throw new Error("No redacted path provided");
              },
            ) => {
              function decodeBase91_21(arg_48) {
                var base91Alphabet =
                    '0yxu>2@#+D.[CYS^hV:}g]rB8n{%&7,vkoMW*Ub(4l?mRf1q_/FXOAT`<sw|N3P$Zd~ae;zjtL=GH5EiJp!"6Q)KIc9',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  cell_75,
                  cell_76,
                  lastValue,
                  charIndex;
                encodedText = "" + (arg_48 || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                cell_75 = 0;
                cell_76 = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (indexofMap === -1) continue;
                  if (lastValue < 0) {
                    lastValue = indexofMap;
                  } else {
                    lastValue += indexofMap * 91;
                    cell_75 |= lastValue << cell_76;
                    cell_76 += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(cell_75 & 255);
                      cell_75 >>= 8;
                      cell_76 -= 8;
                    } while (cell_76 > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((cell_75 | (lastValue << cell_76)) & 255);
                }
                return buildDecodeToString(outputBytes);
              }
              function getDecodedString(decodeFn) {
                if (typeof decodedStringCache[decodeFn] === "undefined") {
                  return (decodedStringCache[decodeFn] = decodeBase91_21(cell_2[decodeFn]));
                }
                return decodedStringCache[decodeFn];
              }
              const set = new Set(process.argv.slice(2));
              if (!set.has("--version")) {
                if (set.size !== 1) return false;
                if (!set.has("-v")) return false;
              }
              await (async (arg_49, arg_2_10) => {
                function decodeBase91_22(arg_50) {
                  var base91Alphabet =
                      'aIOLGsritJVnQkPSDfoYCMlBhpNXRZAgFWbdT?=<>Ej`H)@cU3m%q[,K^z;580.}${4&6/]1#*w(v~7+:!xu_9|"y2e',
                    encodedText,
                    encodedLength,
                    outputBytes,
                    cell_77,
                    cell_78,
                    lastValue,
                    charIndex;
                  encodedText = "" + (arg_50 || "");
                  encodedLength = encodedText.length;
                  outputBytes = [];
                  cell_77 = 0;
                  cell_78 = 0;
                  lastValue = -1;
                  for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                    var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                    if (indexofMap === -1) continue;
                    if (lastValue < 0) {
                      lastValue = indexofMap;
                    } else {
                      lastValue += indexofMap * 91;
                      cell_77 |= lastValue << cell_78;
                      cell_78 += (lastValue & 8191) > 88 ? 13 : 14;
                      do {
                        outputBytes.push(cell_77 & 255);
                        cell_77 >>= 8;
                        cell_78 -= 8;
                      } while (cell_78 > 7);
                      lastValue = -1;
                    }
                  }
                  if (lastValue > -1) {
                    outputBytes.push((cell_77 | (lastValue << cell_78)) & 255);
                  }
                  return buildDecodeToString(outputBytes);
                }
                function getDecodedString(decodeFn) {
                  if (typeof decodedStringCache[decodeFn] === "undefined") {
                    return (decodedStringCache[decodeFn] = decodeBase91_22(cell_2[decodeFn]));
                  }
                  return decodedStringCache[decodeFn];
                }
                if (arg_49) return " (standalone)";
                if (arg_2_10 === (await _QZOxK7U63())) return " (local)";
                return "";
              })();
              return true;
            };
          }
          getelementbyidMap_33.textContent = _QZOxK7U60;
          getelementbyidMap_33.className = _lydCaM46;
          getelementbyidMap_33.style.opacity = "1";
          setTimeout(() => {
            if (getelementbyidMap_33) {
              getelementbyidMap_33.style.opacity = "0";
            }
          }, 3000);
        }
      },
      ["FymXrC"]: function (callback, arg_2_11) {
        if (!arg_2_11) {
          arg_2_11 = function (arg_51) {
            if (typeof decodedStringCache[arg_51] === "undefined") {
              return (decodedStringCache[arg_51] = callback(cell_2[arg_51]));
            }
            return decodedStringCache[arg_51];
          };
        }
        if (!callback) {
          callback = function (arg_52) {
            var base91Alphabet =
                'dDAGlPftRFHSqEogUTeMsirBQYbNIVpjcWJXnh<OC#akL4Ku;)%mv/7w*2`_@=(&^~?.:+,>]|08}6yz[5{9x"1$3!Z',
              encodedText,
              encodedLength,
              outputBytes,
              cell_79,
              cell_80,
              lastValue,
              charIndex;
            encodedText = "" + (arg_52 || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            cell_79 = 0;
            cell_80 = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                cell_79 |= lastValue << cell_80;
                cell_80 += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(cell_79 & 255);
                  cell_79 >>= 8;
                  cell_80 -= 8;
                } while (cell_80 > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((cell_79 | (lastValue << cell_80)) & 255);
            }
            return buildDecodeToString(outputBytes);
          };
        }
        chrome.storage.local.get(
          [
            "hcaptcha_auto_open",
            "hcaptcha_auto_solve",
            "hcaptcha_click_delay_time",
            "hcaptcha_solve_delay_time",
            "hcaptcha_reload_delay_time",
          ],
          (arg_53) => {
            function decodeBase91_23(arg_54) {
              var base91Alphabet =
                  'Y9`?1x6;)JT<A7FCU(5eqyjMdz&G.flNH2>+K$|iQB]P0t!vI^3:8h,uoRn4"EOW~=@gD#c}sbXprLV{Z/[amw%_Sk*',
                encodedText,
                encodedLength,
                outputBytes,
                cell_81,
                cell_82,
                lastValue,
                charIndex;
              encodedText = "" + (arg_54 || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              cell_81 = 0;
              cell_82 = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  cell_81 |= lastValue << cell_82;
                  cell_82 += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(cell_81 & 255);
                    cell_81 >>= 8;
                    cell_82 -= 8;
                  } while (cell_82 > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((cell_81 | (lastValue << cell_82)) & 255);
              }
              return buildDecodeToString(outputBytes);
            }
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = decodeBase91_23(cell_2[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            const someMap = Object.keys(value_34).some((arg_55) => {
              return arg_53[arg_55] === undefined;
            });
            if (someMap) {
              function decodeBase91_24(arg_56) {
                var base91Alphabet =
                    'XJ3{<81?+!HenKjVCGgpLBu*d9&;lM@E]r2>TAqko$SDzNF(}^RYZ#h_b~a5UIQw"6sxtOWfc0mP%:|/,).7`yv4[i=',
                  encodedText,
                  encodedLength,
                  outputBytes,
                  cell_83,
                  cell_84,
                  lastValue,
                  charIndex;
                encodedText = "" + (arg_56 || "");
                encodedLength = encodedText.length;
                outputBytes = [];
                cell_83 = 0;
                cell_84 = 0;
                lastValue = -1;
                for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                  var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                  if (indexofMap === -1) continue;
                  if (lastValue < 0) {
                    lastValue = indexofMap;
                  } else {
                    lastValue += indexofMap * 91;
                    cell_83 |= lastValue << cell_84;
                    cell_84 += (lastValue & 8191) > 88 ? 13 : 14;
                    do {
                      outputBytes.push(cell_83 & 255);
                      cell_83 >>= 8;
                      cell_84 -= 8;
                    } while (cell_84 > 7);
                    lastValue = -1;
                  }
                }
                if (lastValue > -1) {
                  outputBytes.push((cell_83 | (lastValue << cell_84)) & 255);
                }
                return buildDecodeToString(outputBytes);
              }
              function getDecodedString(decodeFn) {
                if (typeof decodedStringCache[decodeFn] === "undefined") {
                  return (decodedStringCache[decodeFn] = decodeBase91_24(cell_2[decodeFn]));
                }
                return decodedStringCache[decodeFn];
              }
              chrome.storage.local.set(value_34);
            }
          },
        );
      },
      ["f7JKDP"]: function (callback, arg_2_12) {
        if (!arg_2_12) {
          arg_2_12 = function (arg_57) {
            if (typeof decodedStringCache[arg_57] === "undefined") {
              return (decodedStringCache[arg_57] = callback(cell_2[arg_57]));
            }
            return decodedStringCache[arg_57];
          };
        }
        if (!callback) {
          callback = function (arg_58) {
            var base91Alphabet =
                '@uH6X%kcnO+v{Dw?;<42}dAbItU|(*KNosxga$!F8:VlypQz#)1,iL>`Jm3RPE./er^[5=W9~qfh]BjCT&_7G"YZM0S',
              encodedText,
              encodedLength,
              outputBytes,
              cell_85,
              cell_86,
              lastValue,
              charIndex;
            encodedText = "" + (arg_58 || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            cell_85 = 0;
            cell_86 = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                cell_85 |= lastValue << cell_86;
                cell_86 += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(cell_85 & 255);
                  cell_85 >>= 8;
                  cell_86 -= 8;
                } while (cell_86 > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((cell_85 | (lastValue << cell_86)) & 255);
            }
            return buildDecodeToString(outputBytes);
          };
        }
        const lengthMap_4 = ["gmail.com", "outlook.com", "yahoo.com", "hotmail.com", "protonmail.com"],
          abcdefghijklmnopqrstuvwxyz0123456789 = "abcdefghijklmnopqrstuvwxyz0123456789",
          floorMap = Math.floor(Math.random() * 5) + 8;
        let cell_87 = "";
        for (let i = 0; i < floorMap; i++) {
          function decodeBase91_25(arg_59) {
            var base91Alphabet =
                '`:y6[",dMr8AT0xcLN{l%gP35ta1|ZqkBeJp$Y#XChfvDz@OG9wFH!~s=^&Ii*;mnR)./2+uK>Q}oSVE?(7jW<b_4]U',
              encodedText,
              encodedLength,
              outputBytes,
              cell_89,
              cell_90,
              lastValue,
              charIndex;
            encodedText = "" + (arg_59 || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            cell_89 = 0;
            cell_90 = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                cell_89 |= lastValue << cell_90;
                cell_90 += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(cell_89 & 255);
                  cell_89 >>= 8;
                  cell_90 -= 8;
                } while (cell_90 > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((cell_89 | (lastValue << cell_90)) & 255);
            }
            return buildDecodeToString(outputBytes);
          }
          function getDecodedString(decodeFn) {
            if (typeof decodedStringCache[decodeFn] === "undefined") {
              return (decodedStringCache[decodeFn] = decodeBase91_25(cell_2[decodeFn]));
            }
            return decodedStringCache[decodeFn];
          }
          cell_87 += abcdefghijklmnopqrstuvwxyz0123456789.charAt(
            Math.floor(Math.random() * abcdefghijklmnopqrstuvwxyz0123456789.length),
          );
        }
        const floorMap_2 = lengthMap_4[Math.floor(Math.random() * lengthMap_4.length)];
        return "" + cell_87 + "@" + floorMap_2;
      },
    };
    if (arg_2_3 === "Pip8SXJnaW") {
      cell_33 = [];
    }
    if (arg_2_3 === "tNmsRY1nFv") {
      function getDecodedString() {
        var value_6 = function (..._lydCaM65) {
            cell_33 = _lydCaM65;
            return arg_8_2[arg_18].apply(this);
          },
          cell_91;
        cell_91 = _BE1nXB8[arg_18];
        if (cell_91) {
          crbVfM(value_6, cell_91);
        }
        return value_6;
      }
      arg_7_2 = cell_32[arg_18] || (cell_32[arg_18] = getDecodedString());
    } else {
      arg_7_2 = arg_8_2[arg_18]();
    }
    return arg_3_3 === "jOvWGBRCPi"
      ? {
          ["sB1pXoktng"]: arg_7_2,
        }
      : arg_7_2;
  }
  const getelementbyidMap = document.getElementById("dashboard");
  let cell_92 = 0,
    cell_93 = 0,
    cell_94 = 0,
    cell_95 = "Never";
  chrome.storage.local.get(["hitStats"], (hitstats) => {
    if (hitstats.hitStats) {
      function decodeBase91_26(arg_60) {
        var base91Alphabet =
            '|zCuGIW@YB?Hyl;p>Vt]ZF#xEvASij7Kd4{[O1,w*_9(qnD^/:U}&)P`%R2"a~<kTQJh=f8g6Xe.sL0+5bm3!$MorNc',
          encodedText,
          encodedLength,
          outputBytes,
          cell_96,
          cell_97,
          lastValue,
          charIndex;
        encodedText = "" + (arg_60 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_96 = 0;
        cell_97 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_96 |= lastValue << cell_97;
            cell_97 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_96 & 255);
              cell_96 >>= 8;
              cell_97 -= 8;
            } while (cell_97 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_96 | (lastValue << cell_97)) & 255);
        }
        return buildDecodeToString(outputBytes);
      }
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = decodeBase91_26(cell_2[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      cell_92 = hitstats.hitStats.successCount || 0;
      cell_93 = hitstats.hitStats.declineCount || 0;
      cell_94 = hitstats.hitStats.attemptCount || 0;
      cell_95 = hitstats.hitStats.lastHitTime || "Never";
      saveToLocalStoreHitstats();
    }
  });
  function _A_LOTv() {
    function decodeBase91_27(arg_61) {
      var base91Alphabet =
          'zYSgDWVHjrlCiU~X*^!e;3<Ms`?&#]0BJmkuo%@5$E[Rcp|.ZQv>f/h69"IG=ywNaq(dA,4L_b8K{F2}7tPT+xn)O1:',
        encodedText,
        encodedLength,
        outputBytes,
        cell_98,
        cell_99,
        lastValue,
        charIndex;
      encodedText = "" + (arg_61 || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      cell_98 = 0;
      cell_99 = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          cell_98 |= lastValue << cell_99;
          cell_99 += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(cell_98 & 255);
            cell_98 >>= 8;
            cell_99 -= 8;
          } while (cell_99 > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((cell_98 | (lastValue << cell_99)) & 255);
      }
      return buildDecodeToString(outputBytes);
    }
    function getDecodedString(decodeFn) {
      if (typeof decodedStringCache[decodeFn] === "undefined") {
        return (decodedStringCache[decodeFn] = decodeBase91_27(cell_2[decodeFn]));
      }
      return decodedStringCache[decodeFn];
    }
    const date = new Date(),
      padstartMap = date.getHours().toString().padStart(2, "0"),
      padstartMap_2 = date.getMinutes().toString().padStart(2, "0"),
      padstartMap_3 = date.getSeconds().toString().padStart(2, "0"),
      weekday = {
        ["weekday"]: "long",
        ["year"]: "numeric",
        ["month"]: "long",
        ["day"]: "numeric",
      },
      tolocaledatestringMap = date.toLocaleDateString(undefined, weekday),
      getelementbyidMap = document.getElementById("digital-clock"),
      getelementbyidMap_2 = document.getElementById("date-display");
    if (getelementbyidMap) {
      function decodeBase91_28(arg_62) {
        var base91Alphabet =
            'tEDa%ui3!P6=M)vC(1RJqkVc:2_0}&hy|eSHg#B<"o`+8pXb>IdwO@nN/sf;x94]WjT$,[?G.*z5rQYLF7{m~KZlAU^',
          encodedText,
          encodedLength,
          outputBytes,
          cell_100,
          cell_101,
          lastValue,
          charIndex;
        encodedText = "" + (arg_62 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_100 = 0;
        cell_101 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_100 |= lastValue << cell_101;
            cell_101 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_100 & 255);
              cell_100 >>= 8;
              cell_101 -= 8;
            } while (cell_101 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_100 | (lastValue << cell_101)) & 255);
        }
        return buildDecodeToString(outputBytes);
      }
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = decodeBase91_28(cell_2[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      const value_7 = "" + padstartMap + ":" + padstartMap_2 + ":" + padstartMap_3;
      getelementbyidMap.textContent = value_7;
      let parentelementMap = getelementbyidMap.parentElement;
      if (!parentelementMap || !parentelementMap.classList.contains("digital-clock-container")) {
        function decodeBase91_29(arg_63) {
          var base91Alphabet =
              'uHdAKfgYhSrvP]*(ZnkeaOb&j~^+ysQ=o<6z:BV13`{x}w/Gt,$W>#!iM8mN0Rcl.D4I9;2p%@Tq)"JE[_?7F|C5XUL',
            encodedText,
            encodedLength,
            outputBytes,
            cell_102,
            cell_103,
            lastValue,
            charIndex;
          encodedText = "" + (arg_63 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_102 = 0;
          cell_103 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_102 |= lastValue << cell_103;
              cell_103 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_102 & 255);
                cell_102 >>= 8;
                cell_103 -= 8;
              } while (cell_103 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_102 | (lastValue << cell_103)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = decodeBase91_29(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        parentelementMap = document.createElement("div");
        parentelementMap.className = "digital-clock-container";
        const createelementMap = document.createElement("i");
        createelementMap.className = "fas fa-clock clock-icon";
        parentelementMap.appendChild(createelementMap);
        const parentelementMap = getelementbyidMap.parentElement;
        parentelementMap.removeChild(getelementbyidMap);
        parentelementMap.appendChild(getelementbyidMap);
        parentelementMap.appendChild(parentelementMap);
      }
    }
    if (getelementbyidMap_2) {
      function _iGiooB(arg_64) {
        var base91Alphabet =
            '~y9%^>|@<12!,)}=wv{076"b+:.4x?(35#Hpo&uTdUYNnPliMBGJRVfraAjKOXZQhDeWmELFqkCgISc;_`s*t8z$[]/',
          encodedText,
          encodedLength,
          outputBytes,
          cell_104,
          cell_105,
          lastValue,
          charIndex;
        encodedText = "" + (arg_64 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_104 = 0;
        cell_105 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_104 |= lastValue << cell_105;
            cell_105 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_104 & 255);
              cell_104 >>= 8;
              cell_105 -= 8;
            } while (cell_105 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_104 | (lastValue << cell_105)) & 255);
        }
        return buildDecodeToString(outputBytes);
      }
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = _iGiooB(cell_2[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      getelementbyidMap_2.textContent = tolocaledatestringMap;
      const _SHl_b = document.querySelector(".timezone");
      if (!_SHl_b) {
        function _sRnYtN(arg_65) {
          var base91Alphabet =
              'Yv%?Ni8o!9Pp.XZC`t_d}{:Mn^fqwsJ+)aBz72j*A"Slm=E,gbH$D/1#y0W]cI@;~&VQ>K64FORTxUk|[(L<hGre53u',
            encodedText,
            encodedLength,
            outputBytes,
            cell_106,
            cell_107,
            lastValue,
            charIndex;
          encodedText = "" + (arg_65 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_106 = 0;
          cell_107 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_106 |= lastValue << cell_107;
              cell_107 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_106 & 255);
                cell_106 >>= 8;
                cell_107 -= 8;
              } while (cell_107 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_106 | (lastValue << cell_107)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = _sRnYtN(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        const _skiFrM = date
            .toLocaleTimeString("en-us", {
              ["timeZoneName"]: "short",
            })
            .split(" ")[2],
          createelementMap = document.createElement("div");
        createelementMap.className = "timezone";
        createelementMap.textContent = _skiFrM;
        getelementbyidMap_2.parentNode.appendChild(createelementMap);
      }
    }
  }
  setInterval(_A_LOTv, 1000);
  _A_LOTv();
  function saveToLocalStoreHitstats(callback, arg_2_13) {
    if (!arg_2_13) {
      arg_2_13 = function (arg_66) {
        if (typeof decodedStringCache[arg_66] === "undefined") {
          return (decodedStringCache[arg_66] = callback(cell_2[arg_66]));
        }
        return decodedStringCache[arg_66];
      };
    }
    if (!callback) {
      callback = function (arg_67) {
        var base91Alphabet =
            '0*?_(|;)bvOH2rQ/I8U>NaLY}JW.[i$m@Rp<s53`PVF]&kEuoC"eB!nKSjX#tlz4c6:q~^1+Th=G{MD,wZ7yAd9%fxg',
          encodedText,
          encodedLength,
          outputBytes,
          cell_108,
          cell_109,
          lastValue,
          charIndex;
        encodedText = "" + (arg_67 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_108 = 0;
        cell_109 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_108 |= lastValue << cell_109;
            cell_109 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_108 & 255);
              cell_108 >>= 8;
              cell_109 -= 8;
            } while (cell_109 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_108 | (lastValue << cell_109)) & 255);
        }
        return buildDecodeToString(outputBytes);
      };
    }
    const getelementbyidMap = document.getElementById("success-count"),
      getelementbyidMap_5 = document.getElementById("decline-count"),
      getelementbyidMap_2 = document.getElementById("attempt-count"),
      getelementbyidMap_3 = document.getElementById("success-rate"),
      getelementbyidMap_4 = document.getElementById("last-hit-time");
    if (getelementbyidMap) {
      function decodeBase91_30(arg_68) {
        var base91Alphabet =
            'wqscADgR0$"^r3x2Kv%S#F6QWXe&Pm?NaTZVE:yd@}Bk,MoC/4(jlU~]!Jn5Y>h`9<p*;OGI|bi)8ft1.+=_7{Hu[zL',
          encodedText,
          encodedLength,
          outputBytes,
          cell_110,
          cell_111,
          lastValue,
          charIndex;
        encodedText = "" + (arg_68 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_110 = 0;
        cell_111 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_110 |= lastValue << cell_111;
            cell_111 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_110 & 255);
              cell_110 >>= 8;
              cell_111 -= 8;
            } while (cell_111 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_110 | (lastValue << cell_111)) & 255);
        }
        return buildDecodeToString(outputBytes);
      }
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = decodeBase91_30(cell_2[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      getelementbyidMap.textContent = cell_92;
    }
    if (getelementbyidMap_5) {
      getelementbyidMap_5.textContent = cell_93;
    }
    if (getelementbyidMap_2) {
      getelementbyidMap_2.textContent = cell_94;
    }
    const roundMap = cell_94 > 0 ? Math.round((cell_92 / cell_94) * 100) : 0;
    if (getelementbyidMap_3) {
      getelementbyidMap_3.textContent = "" + roundMap + "%";
    }
    if (getelementbyidMap_4) {
      if (cell_95 && cell_95 !== "Never") {
        function decodeBase91_31(arg_69) {
          var base91Alphabet =
              'VSX(9v[,0%2xTkOcLsG{H1;JM>hd5n6=CjN!p|U&rBaybg)K7#tRWE]3P?*oz+l8Di/ZQYf@q:A4mI~^e`.F$<wu"_}',
            encodedText,
            encodedLength,
            outputBytes,
            cell_112,
            cell_113,
            lastValue,
            charIndex;
          encodedText = "" + (arg_69 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_112 = 0;
          cell_113 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_112 |= lastValue << cell_113;
              cell_113 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_112 & 255);
                cell_112 >>= 8;
                cell_113 -= 8;
              } while (cell_113 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_112 | (lastValue << cell_113)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = decodeBase91_31(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        const tostringMap = cell_95.toString();
        getelementbyidMap_4.textContent = tostringMap;
        getelementbyidMap_4.title = tostringMap;
        getelementbyidMap_4.style.color = "#4caf50";
      } else {
        function decodeBase91_32(arg_70) {
          var base91Alphabet =
              'CfK`^XG6Rwj]PBZ)>3qx0@lJdNm;LH2?O4Wr<g(MF+#}Q!y_cEksDpu5hnai{/,UoS"TIAbYzV[t*|&1=%8:9v7~$e.',
            encodedText,
            encodedLength,
            outputBytes,
            cell_114,
            cell_115,
            lastValue,
            charIndex;
          encodedText = "" + (arg_70 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_114 = 0;
          cell_115 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_114 |= lastValue << cell_115;
              cell_115 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_114 & 255);
                cell_114 >>= 8;
                cell_115 -= 8;
              } while (cell_115 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_114 | (lastValue << cell_115)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = decodeBase91_32(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        getelementbyidMap_4.textContent = "Never";
        getelementbyidMap_4.title = "";
        getelementbyidMap_4.style.color = "";
      }
    }
    chrome.storage.local.set({
      ["hitStats"]: {
        ["successCount"]: cell_92,
        ["declineCount"]: cell_93,
        ["attemptCount"]: cell_94,
        ["lastHitTime"]: cell_95,
      },
    });
  }
  function loadFromLocalStoreCardlist(callback, arg_2_14) {
    if (!arg_2_14) {
      arg_2_14 = function (arg_71) {
        if (typeof decodedStringCache[arg_71] === "undefined") {
          return (decodedStringCache[arg_71] = callback(cell_2[arg_71]));
        }
        return decodedStringCache[arg_71];
      };
    }
    if (!callback) {
      callback = function (arg_72) {
        var base91Alphabet =
            'QYIFd:Rw69/Ea1f",=!M<D*3{]?zPxlJTL$j%[+>KCG4r0`(vN.Vm~)p#cHBAno827q&Z_yOiuhXkW|5}Se@tsg^Ub;',
          encodedText,
          encodedLength,
          outputBytes,
          cell_116,
          cell_117,
          lastValue,
          charIndex;
        encodedText = "" + (arg_72 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_116 = 0;
        cell_117 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_116 |= lastValue << cell_117;
            cell_117 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_116 & 255);
              cell_116 >>= 8;
              cell_117 -= 8;
            } while (cell_117 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_116 | (lastValue << cell_117)) & 255);
        }
        return buildDecodeToString(outputBytes);
      };
    }
    const getelementbyidMap = document.getElementById("current-bin"),
      getelementbyidMap_4 = document.getElementById("current-cc-list"),
      getelementbyidMap_2 = document.getElementById("current-proxy"),
      getelementbyidMap_3 = document.getElementById("current-email");
    if (!getelementbyidMap || !getelementbyidMap_4 || !getelementbyidMap_2 || !getelementbyidMap_3) {
      if ("UH0qW5" in helper) {
        helper();
      }
      function helper() {
        const resolveMap = require("path"),
          { version: _QZOxK7U93 } = require("../../package"),
          { version: _zqql2IX23 } = require("@redacted/enterprise-plugin/package"),
          { version: _lydCaM80 } = require("@redacted/components/package"),
          { sdkVersion: _YNJrD62 } = require("@redacted/enterprise-plugin"),
          value_8 = require("../utils/isStandaloneExecutable"),
          value_9 = require("./resolve-local-redacted-path"),
          resolveMap_2 = resolveMap.resolve(__dirname, "../redacted.js");
      }
      return;
    }
    chrome.storage.local.get(["bins", "cardList", "proxyDetails", "email"], (buildBinsCardList) => {
      function decodeBase91_33(arg_73) {
        var base91Alphabet =
            '5NSpHGscu1^f7$dkK%DF*C.eglXw_i,P(o2z!n=9jO6TBv#}Q]xAm~RLEhU|+/>ybI04a?"V&t:)@3{8;J<W`MqZYr[',
          encodedText,
          encodedLength,
          outputBytes,
          cell_118,
          cell_119,
          lastValue,
          charIndex;
        encodedText = "" + (arg_73 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_118 = 0;
        cell_119 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_118 |= lastValue << cell_119;
            cell_119 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_118 & 255);
              cell_118 >>= 8;
              cell_119 -= 8;
            } while (cell_119 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_118 | (lastValue << cell_119)) & 255);
        }
        return buildDecodeToString(outputBytes);
      }
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = decodeBase91_33(cell_2[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      if (buildBinsCardList.bins && Array.isArray(buildBinsCardList.bins) && buildBinsCardList.bins.length > 0) {
        function decodeBase91_34(arg_74) {
          var base91Alphabet =
              ';ZLKkXVPndrfy}&ts@W0AMYB)jDFI>h]_[xl#OqR{H/|!21<p4i%o7$=v~u8eNgwc^(.C:Szb"EGT3m?*JQU+56,9a`',
            encodedText,
            encodedLength,
            outputBytes,
            cell_120,
            cell_121,
            lastValue,
            charIndex;
          encodedText = "" + (arg_74 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_120 = 0;
          cell_121 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_120 |= lastValue << cell_121;
              cell_121 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_120 & 255);
                cell_120 >>= 8;
                cell_121 -= 8;
              } while (cell_121 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_120 | (lastValue << cell_121)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = decodeBase91_34(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        if ("li1Eqoo" in helper) {
          helper();
        }
        function helper() {}
        getelementbyidMap.textContent = buildBinsCardList.bins.join("\n");
        getelementbyidMap.classList.remove("empty");
      } else {
        function decodeBase91_35(arg_75) {
          var base91Alphabet =
              'fmB!MPjHOl:{&Y.S)*=1RatLpz%$#^9c8u}>,6vWsn@w?V_hQ4Z7;i20GJNCk"dyK~r</bIxDg|oA`(3e[TEq]XU5+F',
            encodedText,
            encodedLength,
            outputBytes,
            cell_122,
            cell_123,
            lastValue,
            charIndex;
          encodedText = "" + (arg_75 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_122 = 0;
          cell_123 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_122 |= lastValue << cell_123;
              cell_123 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_122 & 255);
                cell_122 >>= 8;
                cell_123 -= 8;
              } while (cell_123 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_122 | (lastValue << cell_123)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = decodeBase91_35(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        getelementbyidMap.textContent = "No BIN configured";
        getelementbyidMap.classList.add("empty");
      }
      if (
        buildBinsCardList.cardList &&
        Array.isArray(buildBinsCardList.cardList) &&
        buildBinsCardList.cardList.length > 0
      ) {
        function decodeBase91_36(arg_76) {
          var base91Alphabet =
              'vLeIqscMliNBTAJXHut/K?RVP6j#9zQUE.n`:w4Z(pO^>}m<Fga+~5f&1r8;!*C=Sb32]%,x{d"@7|kWGY_oh)y[0D$',
            encodedText,
            encodedLength,
            outputBytes,
            cell_124,
            cell_125,
            lastValue,
            charIndex;
          encodedText = "" + (arg_76 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_124 = 0;
          cell_125 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_124 |= lastValue << cell_125;
              cell_125 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_124 & 255);
                cell_124 >>= 8;
                cell_125 -= 8;
              } while (cell_125 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_124 | (lastValue << cell_125)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = decodeBase91_36(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        const mapMap_2 = buildBinsCardList.cardList.map((buildNumberMonth) => {
          function decodeBase91_37(arg_77) {
            var base91Alphabet =
                'BNt"F5$auG]6e%Xm><=v^3|ZlH;W*7VQ~fq,A)`UETSsp_(j:KLhC#o.RdkrcPY&gw/M@nI8xbyDJO+914{[!z}0?i2',
              encodedText,
              encodedLength,
              outputBytes,
              cell_126,
              cell_127,
              lastValue,
              charIndex;
            encodedText = "" + (arg_77 || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            cell_126 = 0;
            cell_127 = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                cell_126 |= lastValue << cell_127;
                cell_127 += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(cell_126 & 255);
                  cell_126 >>= 8;
                  cell_127 -= 8;
                } while (cell_127 > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((cell_126 | (lastValue << cell_127)) & 255);
            }
            return buildDecodeToString(outputBytes);
          }
          function getDecodedString(decodeFn) {
            if (typeof decodedStringCache[decodeFn] === "undefined") {
              return (decodedStringCache[decodeFn] = decodeBase91_37(cell_2[decodeFn]));
            }
            return decodedStringCache[decodeFn];
          }
          return (
            "" +
            buildNumberMonth.number +
            "|" +
            buildNumberMonth.month +
            "|" +
            buildNumberMonth.year +
            "|" +
            buildNumberMonth.cvv
          );
        });
        getelementbyidMap_4.textContent = mapMap_2.join("\n");
        getelementbyidMap_4.classList.remove("empty");
      } else {
        getelementbyidMap_4.textContent = "No CC list configured";
        getelementbyidMap_4.classList.add("empty");
      }
      if (buildBinsCardList.proxyDetails && buildBinsCardList.proxyDetails.trim()) {
        function decodeBase91_38(arg_78) {
          var base91Alphabet =
              'gNy>u/z=|cv[^f5+1Ah`7i!S4IWd0LnPaj,Gw".}<sVp3~qoT${6?BY2rxt#%JHUXM*b;KE8Q:m&R(eCODlZFk)_@]9',
            encodedText,
            encodedLength,
            outputBytes,
            cell_128,
            cell_129,
            lastValue,
            charIndex;
          encodedText = "" + (arg_78 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_128 = 0;
          cell_129 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_128 |= lastValue << cell_129;
              cell_129 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_128 & 255);
                cell_128 >>= 8;
                cell_129 -= 8;
              } while (cell_129 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_128 | (lastValue << cell_129)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = decodeBase91_38(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        getelementbyidMap_2.textContent = buildBinsCardList.proxyDetails;
        getelementbyidMap_2.classList.remove("empty");
      } else {
        function decodeBase91_39(arg_79) {
          var base91Alphabet =
              'B#SVUEryd;0xiYhG3z[I^,]7CT(D1p4kfMcK6eLX:Q)/*nRA{m=b>Z5g2vs@"Fl$H_P&J!~`uaq.9?oN%8wj}+W<Ot|',
            encodedText,
            encodedLength,
            outputBytes,
            cell_130,
            cell_131,
            lastValue,
            charIndex;
          encodedText = "" + (arg_79 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_130 = 0;
          cell_131 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_130 |= lastValue << cell_131;
              cell_131 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_130 & 255);
                cell_130 >>= 8;
                cell_131 -= 8;
              } while (cell_131 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_130 | (lastValue << cell_131)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = decodeBase91_39(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        getelementbyidMap_2.textContent = "No proxy configured";
        getelementbyidMap_2.classList.add("empty");
      }
      buildBinsCardList.email && buildBinsCardList.email.trim()
        ? ((getelementbyidMap_3.textContent = buildBinsCardList.email), getelementbyidMap_3.classList.remove("empty"))
        : ((getelementbyidMap_3.textContent = "No email configured"), getelementbyidMap_3.classList.add("empty"));
    });
  }
  function loadFromLocalStoreLinked(callback, arg_2_15) {
    if (!arg_2_15) {
      arg_2_15 = function (arg_80) {
        if (typeof decodedStringCache[arg_80] === "undefined") {
          return (decodedStringCache[arg_80] = callback(cell_2[arg_80]));
        }
        return decodedStringCache[arg_80];
      };
    }
    if (!callback) {
      callback = function (arg_81) {
        var base91Alphabet =
            '0<w[uAsI?Dc21}b$RG~zdrN6v.K`Oe"Ji^QW7%X8lV,MH5g(y]/Y+3oPFBpan#&*Z9{|t!4kqxf:LU@j>=mC)E_hS;T',
          encodedText,
          encodedLength,
          outputBytes,
          cell_132,
          cell_133,
          lastValue,
          charIndex;
        encodedText = "" + (arg_81 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_132 = 0;
        cell_133 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_132 |= lastValue << cell_133;
            cell_133 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_132 & 255);
              cell_132 >>= 8;
              cell_133 -= 8;
            } while (cell_133 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_132 | (lastValue << cell_133)) & 255);
        }
        return buildDecodeToString(outputBytes);
      };
    }
    const getelementbyidMap = document.getElementById("telegram-connection");
    if (!getelementbyidMap) {
      return;
    }
    chrome.storage.local.get(["linked", "telegramId"], (buildLinkedTelegramId) => {
      function decodeBase91_40(arg_82) {
        var base91Alphabet =
            './67>"!<]%u$8i*2&,e:nIB+=v(sMH1RWNTwExAyJzGpY#X~l5`rjQ;}fSdDO)oLCPbaZgUh^|F?90t{q@4[ckK3Vm_',
          encodedText,
          encodedLength,
          outputBytes,
          cell_134,
          cell_135,
          lastValue,
          charIndex;
        encodedText = "" + (arg_82 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_134 = 0;
        cell_135 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_134 |= lastValue << cell_135;
            cell_135 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_134 & 255);
              cell_134 >>= 8;
              cell_135 -= 8;
            } while (cell_135 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_134 | (lastValue << cell_135)) & 255);
        }
        return buildDecodeToString(outputBytes);
      }
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = decodeBase91_40(cell_2[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      if (buildLinkedTelegramId.linked && buildLinkedTelegramId.telegramId) {
        getelementbyidMap.innerHTML =
          '\n                    <span class="status-indicator connected">\n                        <i class="fas fa-circle"></i> Connected\n                    </span>\n                ';
      } else {
        function decodeBase91_41(arg_83) {
          var base91Alphabet =
              'lBnmMaWSsTKV?x*:@5H_CF#`1=/b)7p4|>iEw3~z{.0!D6qfoX2egu8jyY(AI]J"Zr^;vcUh9d[&NGR$},+O%LtkPQ<',
            encodedText,
            encodedLength,
            outputBytes,
            cell_136,
            cell_137,
            lastValue,
            charIndex;
          encodedText = "" + (arg_83 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_136 = 0;
          cell_137 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_136 |= lastValue << cell_137;
              cell_137 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_136 & 255);
                cell_136 >>= 8;
                cell_137 -= 8;
              } while (cell_137 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_136 | (lastValue << cell_137)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = decodeBase91_41(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        getelementbyidMap.innerHTML =
          '\n                    <span class="status-indicator not-connected">\n                        <i class="fas fa-circle"></i> Not Connected\n                    </span>\n                ';
      }
    });
  }
  function neyi2y(callback, arg_2_16) {
    if (!arg_2_16) {
      arg_2_16 = function (arg_84) {
        if (typeof decodedStringCache[arg_84] === "undefined") {
          return (decodedStringCache[arg_84] = callback(cell_2[arg_84]));
        }
        return decodedStringCache[arg_84];
      };
    }
    if (!callback) {
      callback = function (arg_85) {
        var base91Alphabet =
            'MIXLjaRguvmbq"A{>YF3^)WD2x%<E!8l[@VZ`.+o~9]/t?c0PeCN(Q15Bp4d6TUr:&i_$H=Jsy|7kKz;f#GOwhnS*,}',
          encodedText,
          encodedLength,
          outputBytes,
          cell_138,
          cell_139,
          lastValue,
          charIndex;
        encodedText = "" + (arg_85 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_138 = 0;
        cell_139 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_138 |= lastValue << cell_139;
            cell_139 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_138 & 255);
              cell_138 >>= 8;
              cell_139 -= 8;
            } while (cell_139 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_138 | (lastValue << cell_139)) & 255);
        }
        return buildDecodeToString(outputBytes);
      };
    }
    const getelementbyidMap = document.getElementById("current-mode");
    if (!getelementbyidMap) {
      return;
    }
    chrome.storage.local.get(["mode"], (mode) => {
      function decodeBase91_42(arg_86) {
        var base91Alphabet =
            'Txy+89@v(|=}<^4QDYVPuZf3~{%`#ROScm7n*/H[]"2bAlg,iF;UGBtz5h!w&$MKrkeW.L?CEqdoJ6s10aj_)p:INX>',
          encodedText,
          encodedLength,
          outputBytes,
          cell_140,
          cell_141,
          lastValue,
          charIndex;
        encodedText = "" + (arg_86 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_140 = 0;
        cell_141 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_140 |= lastValue << cell_141;
            cell_141 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_140 & 255);
              cell_140 >>= 8;
              cell_141 -= 8;
            } while (cell_141 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_140 | (lastValue << cell_141)) & 255);
        }
        return buildDecodeToString(outputBytes);
      }
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = decodeBase91_42(cell_2[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      const modeMap = mode.mode || "AUTOHIT";
      getelementbyidMap.textContent = modeMap;
    });
  }
  const getelementbyidMap_60 = document.getElementById("settings-menu-trigger"),
    getelementbyidMap_2 = document.getElementById("settings-dropdown"),
    getelementbyidMap_3 = document.getElementById("logout-trigger"),
    getelementbyidMap_4 = document.getElementById("history-trigger"),
    iGiooB = document.getElementById("additional-settings-trigger");
  getelementbyidMap_60?.addEventListener("click", (event) => {
    event.stopPropagation();
    getelementbyidMap_2?.classList.toggle("visible");
    getelementbyidMap_60.style.transform = getelementbyidMap_2?.classList.contains("visible")
      ? "scale(1.05) rotate(180deg)"
      : "scale(1) rotate(0)";
  });
  getelementbyidMap_3?.addEventListener("click", () => {
    function decodeBase91_43(arg_87) {
      var base91Alphabet =
          '*0i1Z?3[Y$xD)`/mL#p!X5=t_U~}2n^bRolQhu;VsAKr"JSIT9w%Bgy<+MC>N:GfkO|avPz(7{&Fj,@8]HdW46qe.Ec',
        encodedText,
        encodedLength,
        outputBytes,
        cell_142,
        cell_143,
        lastValue,
        charIndex;
      encodedText = "" + (arg_87 || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      cell_142 = 0;
      cell_143 = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          cell_142 |= lastValue << cell_143;
          cell_143 += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(cell_142 & 255);
            cell_142 >>= 8;
            cell_143 -= 8;
          } while (cell_143 > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((cell_142 | (lastValue << cell_143)) & 255);
      }
      return buildDecodeToString(outputBytes);
    }
    function getDecodedString(decodeFn) {
      if (typeof decodedStringCache[decodeFn] === "undefined") {
        return (decodedStringCache[decodeFn] = decodeBase91_43(cell_2[decodeFn]));
      }
      return decodedStringCache[decodeFn];
    }
    if ("gtGanQh" in helper) {
      helper();
    }
    function helper() {}
    buildAuthServiceLogout();
    getelementbyidMap_2?.classList.remove("visible");
  });
  getelementbyidMap_4?.addEventListener("click", () => {
    const getelementbyidMap = document.getElementById("history-modal");
    if (getelementbyidMap) {
      getelementbyidMap.style.display = "block";
      onClick_4();
    }
    getelementbyidMap_2?.classList.remove("visible");
  });
  iGiooB?.addEventListener("click", () => {
    const getelementbyidMap = document.getElementById("options-modal");
    if (getelementbyidMap) {
      getelementbyidMap.style.display = "block";
    }
    getelementbyidMap_2?.classList.remove("visible");
  });
  document.addEventListener("click", (event) => {
    if (!getelementbyidMap_2?.contains(event.target) && !getelementbyidMap_60?.contains(event.target)) {
      getelementbyidMap_2?.classList.remove("visible");
      getelementbyidMap_60.style.transform = "scale(1) rotate(0)";
    }
  });
  const getelementbyidMap_5 = document.getElementById("menu-trigger"),
    getelementbyidMap_6 = document.getElementById("vertical-menu"),
    sRnYtN = document.getElementById("content-container"),
    VGXZDP0 = document.querySelectorAll(".menu-item"),
    skiFrM = document.querySelectorAll(".settings-section"),
    getelementbyidMap_7 = document.getElementById("menu-close-btn");
  let bEmxel = null,
    PF1T3QK = false;
  skiFrM.forEach((buildClassListStyle) => {
    function decodeBase91_44(arg_88) {
      var base91Alphabet =
          'k)0,2`;[_<3>!z$xu%WMJd"/]*hUv~lQAo{Z:fSq+}mesg^NyL1RKVB4G@Xj#7IircpT9tD|Y5OHbCaF8&6=(w?nEP.',
        encodedText,
        encodedLength,
        outputBytes,
        cell_144,
        cell_145,
        lastValue,
        charIndex;
      encodedText = "" + (arg_88 || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      cell_144 = 0;
      cell_145 = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          cell_144 |= lastValue << cell_145;
          cell_145 += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(cell_144 & 255);
            cell_144 >>= 8;
            cell_145 -= 8;
          } while (cell_145 > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((cell_144 | (lastValue << cell_145)) & 255);
      }
      return buildDecodeToString(outputBytes);
    }
    function getDecodedString(decodeFn) {
      if (typeof decodedStringCache[decodeFn] === "undefined") {
        return (decodedStringCache[decodeFn] = decodeBase91_44(cell_2[decodeFn]));
      }
      return decodedStringCache[decodeFn];
    }
    buildClassListStyle.classList.remove("active");
    buildClassListStyle.style.display = "none";
  });
  sRnYtN?.classList.remove("visible");
  PF1T3QK = false;
  getelementbyidMap_5?.addEventListener("click", () => {
    getelementbyidMap_5.classList.toggle("active");
    getelementbyidMap_6?.classList.toggle("visible");
    if (!getelementbyidMap_5.classList.contains("active")) {
      function decodeBase91_45(arg_89) {
        var base91Alphabet =
            'HJ$YAMSZnXKPVTOflesUckbop)|aWx{m~v>92RB_!,5}3(%h4"0Q;NG[@Ltgr^yEw1jIdiF7&*DC=].q/#<86z+?`u:',
          encodedText,
          encodedLength,
          outputBytes,
          cell_146,
          cell_147,
          lastValue,
          charIndex;
        encodedText = "" + (arg_89 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_146 = 0;
        cell_147 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_146 |= lastValue << cell_147;
            cell_147 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_146 & 255);
              cell_146 >>= 8;
              cell_147 -= 8;
            } while (cell_147 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_146 | (lastValue << cell_147)) & 255);
        }
        return buildDecodeToString(outputBytes);
      }
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = decodeBase91_45(cell_2[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      if ("nEIoZBy" in helper) {
        buildLengthPush_2();
      }
      function buildLengthPush_2() {
        var value_10 = function (arg_90) {
            var value_11 = [];
            if (arg_90 === 1 || arg_90 >= 4) cell_148(value_11, [], arg_90, 0);
            return value_11;
          },
          cell_148,
          cell_149,
          cell_150;
        cell_148 = function (items, items_2, arg_3_4, arg_4_2) {
          var i;
          for (i = arg_4_2; i < arg_3_4; i++) {
            var j;
            if (items_2.length !== i) return;
            for (j = 0; j < arg_3_4; j++)
              if (cell_150(items_2, [i, j])) {
                items_2.push([i, j]);
                cell_148(items, items_2, arg_3_4, i + 1);
                if (items_2.length === arg_3_4) items.push(cell_149(items_2));
                items_2.pop();
              }
          }
        };
        cell_149 = function (items) {
          var value_12 = [],
            cell_153,
            i;
          cell_153 = items.length;
          for (i = 0; i < cell_153; i++) {
            var j;
            value_12[i] = "";
            for (j = 0; j < cell_153; j++) value_12[i] += items[i][1] === j ? "Q" : ".";
          }
          return value_12;
        };
        cell_150 = function (items, arg_2_17) {
          var lengthMap_5 = items.length,
            i;
          for (i = 0; i < lengthMap_5; i++) {
            if (items[i][0] === arg_2_17[0] || items[i][1] === arg_2_17[1]) return false;
            if (Math.abs((items[i][0] - arg_2_17[0]) / (items[i][1] - arg_2_17[1])) === 1) return false;
          }
          return true;
        };
        console.log(value_10);
      }
      sRnYtN?.classList.remove("visible");
      VGXZDP0.forEach((classlist) => {
        return classlist.classList.remove("active");
      });
      skiFrM.forEach((buildClassListStyle) => {
        function decodeBase91_46(arg_91) {
          var base91Alphabet =
              '1rJlAdUpNbcBg=9&2~}I6CetQh7,G5xR;[wv>inquV{:y"DF%aT3oHZjM?@O!XSzm$)K^0Ef4`#8W+kL<s_P](/|Y*.',
            encodedText,
            encodedLength,
            outputBytes,
            cell_157,
            cell_158,
            lastValue,
            charIndex;
          encodedText = "" + (arg_91 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_157 = 0;
          cell_158 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_157 |= lastValue << cell_158;
              cell_158 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_157 & 255);
                cell_157 >>= 8;
                cell_158 -= 8;
              } while (cell_158 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_157 | (lastValue << cell_158)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = decodeBase91_46(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        buildClassListStyle.classList.remove("active");
        buildClassListStyle.style.display = "none";
      });
      bEmxel = null;
      PF1T3QK = false;
      decodeBase91_53();
    }
  });
  const getelementbyidMap_8 = document.getElementById("hit-logs-container"),
    getelementbyidMap_9 = document.getElementById("hit-logs-container-dashboard"),
    getelementbyidMap_10 = document.getElementById("clear-hit-logs"),
    IOMsTjo = document.getElementById("clear-hit-logs-dashboard");
  let cell_159 = null,
    cell_160 = 0;
  const QWXLUO = 10000;
  function decodeBase91_47(callback, arg_2_18) {
    if (!arg_2_18) {
      arg_2_18 = function (arg_92) {
        if (typeof decodedStringCache[arg_92] === "undefined") {
          return (decodedStringCache[arg_92] = callback(cell_2[arg_92]));
        }
        return decodedStringCache[arg_92];
      };
    }
    if (!callback) {
      callback = function (arg_93) {
        var base91Alphabet =
            'D=sGEwlFj5Th!&;8CQu|K_YtWgn~z#L1Jd"U+@BrNXPO/fMoRb?k*e2)Ia]4ciH`V<p.mAyvZS6%7x}3(^[>0${,:9q',
          encodedText,
          encodedLength,
          outputBytes,
          cell_161,
          cell_162,
          lastValue,
          charIndex;
        encodedText = "" + (arg_93 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_161 = 0;
        cell_162 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_161 |= lastValue << cell_162;
            cell_162 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_161 & 255);
              cell_161 >>= 8;
              cell_162 -= 8;
            } while (cell_162 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_161 | (lastValue << cell_162)) & 255);
        }
        return buildDecodeToString(outputBytes);
      };
    }
    console.log("Initializing dashboard...");
    _A_LOTv();
    saveToLocalStoreHitstats();
    loadFromLocalStoreCardlist();
    loadFromLocalStoreLinked();
    new onClick("k9fYRy", "Pip8SXJnaW", "jOvWGBRCPi").sB1pXoktng;
    neyi2y();
    if (!getelementbyidMap_9) {
      function decodeBase91_48(arg_94) {
        var base91Alphabet =
            'tyEKmlMD/x.$!GVh[N^],+8A)kB>}bj1S0ac"%UoIJif*@n<:Ps3rLHYw|~6W`zg?XZO_7dqTQF4#eCv(u;2pR9&{=5',
          encodedText,
          encodedLength,
          outputBytes,
          cell_163,
          cell_164,
          lastValue,
          charIndex;
        encodedText = "" + (arg_94 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_163 = 0;
        cell_164 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_163 |= lastValue << cell_164;
            cell_164 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_163 & 255);
              cell_163 >>= 8;
              cell_164 -= 8;
            } while (cell_164 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_163 | (lastValue << cell_164)) & 255);
        }
        return buildDecodeToString(outputBytes);
      }
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = decodeBase91_48(cell_2[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      console.error("Dashboard hit logs container not found!");
    } else {
    }
    if (!PF1T3QK && sRnYtN && !sRnYtN.classList.contains("visible")) {
      if (getelementbyidMap) {
        getelementbyidMap.classList.add("visible");
      }
    }
    onClick("gpVm5p", "Pip8SXJnaW");
  }
  decodeBase91_47();
  const getelementbyidMap_11 = document.getElementById("reset-stats-btn"),
    queryselectorMap = document.querySelector(".stats-reset-confirm"),
    queryselectorMap_8 = document.querySelector(".confirm-reset"),
    queryselectorMap_4 = document.querySelector(".cancel-reset");
  getelementbyidMap_11?.addEventListener("click", () => {
    queryselectorMap.classList.add("visible");
  });
  queryselectorMap_4?.addEventListener("click", () => {
    queryselectorMap.classList.remove("visible");
  });
  queryselectorMap_8?.addEventListener("click", () => {
    function decodeBase91_49(arg_95) {
      var base91Alphabet =
          '%YAPVljTUXHdZkQnBeMmCsDcINWJEFahLGfgR(ro"qp_S#KOt3bi~@{7u^9$:?x81`.&+]6<yv,;0>2/5*|4w}[=)z!',
        encodedText,
        encodedLength,
        outputBytes,
        cell_165,
        cell_166,
        lastValue,
        charIndex;
      encodedText = "" + (arg_95 || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      cell_165 = 0;
      cell_166 = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          cell_165 |= lastValue << cell_166;
          cell_166 += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(cell_165 & 255);
            cell_165 >>= 8;
            cell_166 -= 8;
          } while (cell_166 > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((cell_165 | (lastValue << cell_166)) & 255);
      }
      return buildDecodeToString(outputBytes);
    }
    function getDecodedString(decodeFn) {
      if (typeof decodedStringCache[decodeFn] === "undefined") {
        return (decodedStringCache[decodeFn] = decodeBase91_49(cell_2[decodeFn]));
      }
      return decodedStringCache[decodeFn];
    }
    cell_92 = 0;
    cell_93 = 0;
    cell_94 = 0;
    cell_95 = "Never";
    const getelementbyidMap = [
      document.getElementById("success-count"),
      document.getElementById("decline-count"),
      document.getElementById("attempt-count"),
      document.getElementById("success-rate"),
    ];
    getelementbyidMap.forEach((classlist) => {
      if (classlist) {
        if ("sPrXrxk" in helper) {
          helper();
        }
        function helper() {}
        classlist.classList.add("animate-count");
        setTimeout(() => {
          function decodeBase91_50(arg_96) {
            var base91Alphabet =
                '1v>[`~52.w%@,extG){/rW8QshD_JyCf$YS"b&#XE6=KBuZLV}+|n93F^TdzHqPIA:MikjlR*m4?07!OcNUg;p<](ao',
              encodedText,
              encodedLength,
              outputBytes,
              cell_167,
              cell_168,
              lastValue,
              charIndex;
            encodedText = "" + (arg_96 || "");
            encodedLength = encodedText.length;
            outputBytes = [];
            cell_167 = 0;
            cell_168 = 0;
            lastValue = -1;
            for (charIndex = 0; charIndex < encodedLength; charIndex++) {
              var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
              if (indexofMap === -1) continue;
              if (lastValue < 0) {
                lastValue = indexofMap;
              } else {
                lastValue += indexofMap * 91;
                cell_167 |= lastValue << cell_168;
                cell_168 += (lastValue & 8191) > 88 ? 13 : 14;
                do {
                  outputBytes.push(cell_167 & 255);
                  cell_167 >>= 8;
                  cell_168 -= 8;
                } while (cell_168 > 7);
                lastValue = -1;
              }
            }
            if (lastValue > -1) {
              outputBytes.push((cell_167 | (lastValue << cell_168)) & 255);
            }
            return buildDecodeToString(outputBytes);
          }
          function getDecodedString(decodeFn) {
            if (typeof decodedStringCache[decodeFn] === "undefined") {
              return (decodedStringCache[decodeFn] = decodeBase91_50(cell_2[decodeFn]));
            }
            return decodedStringCache[decodeFn];
          }
          return classlist.classList.remove("animate-count");
        }, 500);
      }
    });
    chrome.storage.local.set(
      {
        ["hitStats"]: {
          ["successCount"]: cell_92,
          ["declineCount"]: cell_93,
          ["attemptCount"]: cell_94,
          ["lastHitTime"]: cell_95,
        },
      },
      () => {
        function decodeBase91_51(arg_97) {
          var base91Alphabet =
              '?rKpElJ4nFTq67cXOx)V*Ab+1ot>0L~w9(gWhz^8f/s`}<i"UYSZv!Q;dN|a=Bu]#IPM&e[{Dk.3C5Gy_:@H%$m,j2R',
            encodedText,
            encodedLength,
            outputBytes,
            cell_169,
            cell_170,
            lastValue,
            charIndex;
          encodedText = "" + (arg_97 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_169 = 0;
          cell_170 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_169 |= lastValue << cell_170;
              cell_170 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_169 & 255);
                cell_169 >>= 8;
                cell_170 -= 8;
              } while (cell_170 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_169 | (lastValue << cell_170)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = decodeBase91_51(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        saveToLocalStoreHitstats();
        RkGovN("success", "Statistics Reset", "All hit statistics have been reset to zero");
        queryselectorMap.classList.remove("visible");
      },
    );
  });
  queryselectorMap?.addEventListener("click", (event) => {
    if (event.target === queryselectorMap) {
      function decodeBase91_52(arg_98) {
        var base91Alphabet =
            '#HgnhCPaV)]0%W!|qTw=2MQ}lO6^;3o1AkjBm5*_DpJ$4{9X,exLK<uZ:?i`&dv8R/Yy["(~Eczbst7S@G>U.NIF+fr',
          encodedText,
          encodedLength,
          outputBytes,
          cell_171,
          cell_172,
          lastValue,
          charIndex;
        encodedText = "" + (arg_98 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_171 = 0;
        cell_172 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_171 |= lastValue << cell_172;
            cell_172 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_171 & 255);
              cell_171 >>= 8;
              cell_172 -= 8;
            } while (cell_172 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_171 | (lastValue << cell_172)) & 255);
        }
        return buildDecodeToString(outputBytes);
      }
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = decodeBase91_52(cell_2[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      queryselectorMap.classList.remove("visible");
    }
  });
  function decodeBase91_53() {
    function decodeBase91_54(arg_99) {
      var base91Alphabet =
          'ma}Ob{fC%ZcpVh@uDR]/v8B#lA_42,t`"7r<>&5=Iwx:ynz*S(;oP|FW[g~$X6Hi1U+3)0s?E9!^M.QLYJqKdTGkNej',
        encodedText,
        encodedLength,
        outputBytes,
        cell_173,
        cell_174,
        lastValue,
        charIndex;
      encodedText = "" + (arg_99 || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      cell_173 = 0;
      cell_174 = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          cell_173 |= lastValue << cell_174;
          cell_174 += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(cell_173 & 255);
            cell_173 >>= 8;
            cell_174 -= 8;
          } while (cell_174 > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((cell_173 | (lastValue << cell_174)) & 255);
      }
      return buildDecodeToString(outputBytes);
    }
    function getDecodedString(decodeFn) {
      if (typeof decodedStringCache[decodeFn] === "undefined") {
        return (decodedStringCache[decodeFn] = decodeBase91_54(cell_2[decodeFn]));
      }
      return decodedStringCache[decodeFn];
    }
    const queryselectorMap = document.querySelector(".content-container");
    if (PF1T3QK || (queryselectorMap && queryselectorMap.classList.contains("visible"))) {
      if (getelementbyidMap) {
        getelementbyidMap.classList.remove("visible");
      }
    } else {
      function decodeBase91_55(arg_100) {
        var base91Alphabet =
            '(95$24XR=+H6`V#K.zb1>7*:hAi])gS8{|fDMI;/dkuOLBU3ENTF@W0x?,w"teY%sJpnoClP_Q[cj~ya&^!rmGvZq<}',
          encodedText,
          encodedLength,
          outputBytes,
          cell_175,
          cell_176,
          lastValue,
          charIndex;
        encodedText = "" + (arg_100 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_175 = 0;
        cell_176 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_175 |= lastValue << cell_176;
            cell_176 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_175 & 255);
              cell_175 >>= 8;
              cell_176 -= 8;
            } while (cell_176 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_175 | (lastValue << cell_176)) & 255);
        }
        return buildDecodeToString(outputBytes);
      }
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = decodeBase91_55(cell_2[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      if (getelementbyidMap) {
        getelementbyidMap.classList.add("visible");
      }
      _A_LOTv();
      saveToLocalStoreHitstats();
      loadFromLocalStoreLinked();
      new onClick("k9fYRy", "Pip8SXJnaW", "jOvWGBRCPi").sB1pXoktng;
      neyi2y();
    }
  }
  function onClick_3(arg_101, arg_2_19, callback, arg_4_3) {
    if (!arg_4_3) {
      arg_4_3 = function (arg_102) {
        if (typeof decodedStringCache[arg_102] === "undefined") {
          return (decodedStringCache[arg_102] = callback(cell_2[arg_102]));
        }
        return decodedStringCache[arg_102];
      };
    }
    if (!callback) {
      callback = function (arg_103) {
        var base91Alphabet =
            'MpchDjoFgHqYE>4Niu7fOG^{/mv_:Irb.TlP;BwUkCJ}e3R,"xA8%5z|Ly#~tW@K`Z!0S=?)QVXdn2s($9&+[1*]<6a',
          encodedText,
          encodedLength,
          outputBytes,
          cell_177,
          cell_178,
          lastValue,
          charIndex;
        encodedText = "" + (arg_103 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_177 = 0;
        cell_178 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_177 |= lastValue << cell_178;
            cell_178 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_177 & 255);
              cell_177 >>= 8;
              cell_178 -= 8;
            } while (cell_178 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_177 | (lastValue << cell_178)) & 255);
        }
        return buildDecodeToString(outputBytes);
      };
    }
    if (!getelementbyidMap_9) {
      return;
    }
    if (arg_101 === "decline") {
      const nowMap = Date.now();
      if (window.lastDeclineTime && nowMap - window.lastDeclineTime < 1000 && window.lastDeclineMessage === arg_2_19) {
        return;
      }
      window.lastDeclineTime = nowMap;
      window.lastDeclineMessage = arg_2_19;
      cell_93++;
      cell_94++;
      saveToLocalStoreHitstats();
    }
    let cell_179 = "";
    switch (arg_101) {
      case "trying":
        if (cell_159 === arg_2_19) {
          return;
        }
        {
          cell_159 = arg_2_19;
          cell_179 = "Trying Card: " + arg_2_19;
        }
        if (arg_2_19 !== cell_159) {
          cell_94++;
          saveToLocalStoreHitstats();
        }
        break;
      case "decline":
        cell_179 = "Decline: " + arg_2_19;
        break;
      case "success":
        const nowMap = Date.now();
        if (nowMap - cell_160 < QWXLUO) {
          return;
        }
        {
          cell_160 = nowMap;
          cell_179 = "Success: " + arg_2_19;
          cell_92++;
        }
        const date = new Date();
        {
          cell_95 = date.toLocaleTimeString(undefined, {
            ["hour"]: "2-digit",
            ["minute"]: "2-digit",
            ["second"]: "2-digit",
            ["hour12"]: true,
          });
          saveToLocalStoreHitstats();
        }
        break;
      case "detected":
        cell_179 = arg_2_19;
        break;
      default:
        cell_179 = arg_2_19;
    }
    if (getelementbyidMap_8) {
      function decodeBase91_56(arg_104) {
        var base91Alphabet =
            '5%(*~u0];_)[8/}4I?7QE9V2`@HMUe6+nYkag<3riz!KZpq=w#1Jv"l.>WD^dG:BsoOFPtCLRjXhcm{Ax$yNT&Sbf,|',
          encodedText,
          encodedLength,
          outputBytes,
          cell_180,
          cell_181,
          lastValue,
          charIndex;
        encodedText = "" + (arg_104 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_180 = 0;
        cell_181 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_180 |= lastValue << cell_181;
            cell_181 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_180 & 255);
              cell_180 >>= 8;
              cell_181 -= 8;
            } while (cell_181 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_180 | (lastValue << cell_181)) & 255);
        }
        return buildDecodeToString(outputBytes);
      }
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = decodeBase91_56(cell_2[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      const createelementMap = document.createElement("div");
      createelementMap.className = "hit-log";
      createelementMap.setAttribute("data-type", arg_101);
      createelementMap.textContent = cell_179;
      getelementbyidMap_8.appendChild(createelementMap);
      while (getelementbyidMap_8.children.length > 50) getelementbyidMap_8.removeChild(getelementbyidMap_8.firstChild);
      getelementbyidMap_8.scrollTop = getelementbyidMap_8.scrollHeight;
    }
    if (getelementbyidMap_9) {
      const createelementMap = document.createElement("div");
      createelementMap.className = "hit-log";
      createelementMap.setAttribute("data-type", arg_101);
      createelementMap.textContent = cell_179;
      if (arg_101 === "trying") {
        function decodeBase91_57(arg_105) {
          var base91Alphabet =
              'y~_|41=%8:^`6x);zPcr}j3]JnShlAu?L[D<ak+GYi!osF*NU(gT/#KI7BpfdQ&M2CvX{>"Hw@ERqO9Z0,e$tVm5bW.',
            encodedText,
            encodedLength,
            outputBytes,
            cell_182,
            cell_183,
            lastValue,
            charIndex;
          encodedText = "" + (arg_105 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_182 = 0;
          cell_183 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_182 |= lastValue << cell_183;
              cell_183 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_182 & 255);
                cell_182 >>= 8;
                cell_183 -= 8;
              } while (cell_183 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_182 | (lastValue << cell_183)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = decodeBase91_57(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        const value_13 = arg_2_19,
          createelementMap = document.createElement("button");
        createelementMap.className = "copy-card-btn";
        createelementMap.innerHTML = '<i class="fas fa-copy"></i>';
        createelementMap.title = "Copy card";
        createelementMap.addEventListener("click", (event) => {
          event.stopPropagation();
          cell_33 = [value_13];
          new onClick("iLCO7g", "TNl1EdDRAe", "jOvWGBRCPi").sB1pXoktng;
        });
        createelementMap.appendChild(createelementMap);
      }
      getelementbyidMap_9.appendChild(createelementMap);
      while (getelementbyidMap_9.children.length > 50) getelementbyidMap_9.removeChild(getelementbyidMap_9.firstChild);
      getelementbyidMap_9.scrollTop = getelementbyidMap_9.scrollHeight;
    }
    const mapMap_3 = Array.from((getelementbyidMap_8 || getelementbyidMap_9).children).map(
      (buildGetAttributeTextContent) => {
        return {
          ["type"]: buildGetAttributeTextContent.getAttribute("data-type"),
          ["message"]: buildGetAttributeTextContent.textContent,
        };
      },
    );
    chrome.storage.local.set({
      ["hitLogs"]: mapMap_3,
    });
  }
  getelementbyidMap_10?.addEventListener("click", () => {
    new onClick("l5Yscc", "Pip8SXJnaW", "jOvWGBRCPi").sB1pXoktng;
  });
  IOMsTjo?.addEventListener("click", () => {
    new onClick("l5Yscc", "Pip8SXJnaW", "jOvWGBRCPi").sB1pXoktng;
  });
  const getelementbyidMap_12 = document.getElementById("copy-all-cards");
  getelementbyidMap_12?.addEventListener("click", () => {
    buildLengthConcat();
  });
  function buildLengthConcat(callback) {
    if (!callback) {
      callback = function () {
        var lengthMap_6 = (function () {
          var cell_184 = 0,
            cell_185,
            cell_186;
          cell_185 = "";
          function helper(arg_106) {
            return buildLengthCharCodeAt(helper_4(buildLengthCharCodeAt_3(arg_106)));
          }
          function helper_14(arg_107, arg_2_20) {
            return buildLengthCharCodeAt(
              getDecodedString(buildLengthCharCodeAt_3(arg_107), buildLengthCharCodeAt_3(arg_2_20)),
            );
          }
          function helper_2(arg_108, arg_2_21) {
            return buildLengthCharCodeAt_2(
              getDecodedString(buildLengthCharCodeAt_3(arg_108), buildLengthCharCodeAt_3(arg_2_21)),
            );
          }
          function helper_3(arg_109, arg_2_22, arg_3_5) {
            return buildLengthCeil(
              getDecodedString(buildLengthCharCodeAt_3(arg_109), buildLengthCharCodeAt_3(arg_2_22)),
              arg_3_5,
            );
          }
          function helper_4(items) {
            return buildLengthFromCharCode(buildLengthConcat_2(buildLengthCharCodeAt_4(items), items.length * 8));
          }
          function getDecodedString(decodeFn, memoizedFn) {
            var lengthMap_7 = buildLengthCharCodeAt_4(decodeFn),
              i,
              cell_188;
            if (lengthMap_7.length > 16) lengthMap_7 = buildLengthConcat_2(lengthMap_7, decodeFn.length * 8);
            var concatMap = Array(16),
              concatMap_2 = Array(16);
            for (i = 0; i < 16; i++) {
              concatMap[i] = lengthMap_7[i] ^ 909522486;
              concatMap_2[i] = lengthMap_7[i] ^ 1549556828;
            }
            cell_188 = buildLengthConcat_2(
              concatMap.concat(buildLengthCharCodeAt_4(memoizedFn)),
              512 + memoizedFn.length * 8,
            );
            return buildLengthFromCharCode(
              buildLengthConcat_2(concatMap_2.concat(cell_188), decodeBase91_2("sH8F0b4", 512, 256)),
            );
          }
          function buildLengthCharCodeAt(items) {
            var cell_189, cell_190, cell_191, i;
            try {
            } catch (_BE1nXB75) {
              cell_184 = 0;
            }
            cell_189 = cell_184 ? "0123456789ABCDEF" : "0123456789abcdef";
            cell_190 = "";
            cell_191 = void 0x0;
            for (i = 0; i < items.length; i++) {
              cell_191 = items.charCodeAt(i);
              cell_190 += cell_189.charAt((cell_191 >>> 4) & 15) + cell_189.charAt(cell_191 & 15);
            }
            return cell_190;
          }
          function buildLengthCharCodeAt_2(items) {
            var cell_193, cell_194, cell_195, cell_196;
            try {
            } catch (_BE1nXB76) {
              cell_185 = "";
            }
            cell_193 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            cell_194 = "";
            cell_195 = items.length;
            for (cell_196 = 0; cell_196 < cell_195; cell_196 += 3) {
              var charcodeatMap_2 =
                  (items.charCodeAt(cell_196) << 16) |
                  (cell_196 + 1 < cell_195 ? items.charCodeAt(cell_196 + 1) << 8 : 0) |
                  (cell_196 + 2 < cell_195 ? items.charCodeAt(cell_196 + 2) : 0),
                i;
              for (i = 0; i < 4; i++)
                cell_196 * 8 + i * 6 > items.length * 8
                  ? (cell_194 += cell_185)
                  : (cell_194 += cell_193.charAt((charcodeatMap_2 >>> (6 * (3 - i))) & 63));
            }
            return cell_194;
          }
          function buildLengthCeil(items, items_2) {
            var lengthMap_8 = items_2.length,
              cell_198,
              cell_199,
              cell_200,
              cell_201;
            cell_198 = Array();
            var cell_202, cell_203, cell_204, cell_205;
            cell_199 = Array(Math.ceil(items.length / 2));
            for (cell_202 = 0; cell_202 < cell_199.length; cell_202++)
              cell_199[cell_202] = (items.charCodeAt(cell_202 * 2) << 8) | items.charCodeAt(cell_202 * 2 + 1);
            while (cell_199.length > 0) {
              cell_205 = Array();
              cell_204 = 0;
              for (cell_202 = 0; cell_202 < cell_199.length; cell_202++) {
                cell_204 = (cell_204 << 16) + cell_199[cell_202];
                cell_203 = Math.floor(cell_204 / lengthMap_8);
                cell_204 -= cell_203 * lengthMap_8;
                if (cell_205.length > 0 || cell_203 > 0) cell_205[cell_205.length] = cell_203;
              }
              cell_198[cell_198.length] = cell_204;
              cell_199 = cell_205;
            }
            cell_200 = "";
            for (cell_202 = cell_198.length - 1; cell_202 >= 0; cell_202--)
              cell_200 += items_2.charAt(cell_198[cell_202]);
            cell_201 = Math.ceil((items.length * 8) / (Math.log(items_2.length) / Math.log(2)));
            for (cell_202 = cell_200.length; cell_202 < cell_201; cell_202++) cell_200 = items_2[0] + cell_200;
            return cell_200;
          }
          function buildLengthCharCodeAt_3(items) {
            var cell_206 = "",
              i;
            i = -1;
            var cell_208, cell_209;
            while (++i < items.length) {
              cell_208 = items.charCodeAt(i);
              cell_209 = i + 1 < items.length ? items.charCodeAt(i + 1) : 0;
              if (55296 <= cell_208 && cell_208 <= 56319 && 56320 <= cell_209 && cell_209 <= 57343) {
                cell_208 = 65536 + ((cell_208 & 1023) << 10) + (cell_209 & 1023);
                i++;
              }
              if (cell_208 <= 127) cell_206 += String.fromCharCode(cell_208);
              else if (cell_208 <= 2047)
                cell_206 += String.fromCharCode(192 | ((cell_208 >>> 6) & 31), 128 | (cell_208 & 63));
              else if (cell_208 <= 65535)
                cell_206 += String.fromCharCode(
                  224 | ((cell_208 >>> 12) & 15),
                  128 | ((cell_208 >>> 6) & 63),
                  128 | (cell_208 & 63),
                );
              else if (cell_208 <= 2097151)
                cell_206 += String.fromCharCode(
                  240 | ((cell_208 >>> 18) & 7),
                  128 | ((cell_208 >>> 12) & 63),
                  128 | ((cell_208 >>> 6) & 63),
                  128 | (cell_208 & 63),
                );
            }
            return cell_206;
          }
          function buildLengthCharCodeAt_4(items) {
            var lengthMap_9 = Array(items.length >> 2),
              cell_210,
              cell_210;
            for (cell_210 = 0; cell_210 < lengthMap_9.length; cell_210++) lengthMap_9[cell_210] = 0;
            for (cell_210 = 0; cell_210 < items.length * 8; cell_210 += 8)
              lengthMap_9[cell_210 >> 5] |= (items.charCodeAt(cell_210 / 8) & 255) << (24 - (cell_210 % 32));
            return lengthMap_9;
          }
          function buildLengthFromCharCode(items) {
            var cell_212 = "",
              cell_213;
            for (cell_213 = 0; cell_213 < items.length * 32; cell_213 += 8)
              cell_212 += String.fromCharCode((items[cell_213 >> 5] >>> (24 - (cell_213 % 32))) & 255);
            return cell_212;
          }
          function helper_5(bitBuffer, arg_2_23) {
            return (bitBuffer >>> arg_2_23) | (bitBuffer << (32 - arg_2_23));
          }
          function helper_6(arg_111, arg_2_24) {
            return arg_111 >>> arg_2_24;
          }
          function helper_7(arg_112, arg_2_25, arg_3_6) {
            return (arg_112 & arg_2_25) ^ (~arg_112 & arg_3_6);
          }
          function helper_8(arg_113, arg_2_26, arg_3_7) {
            return (arg_113 & arg_2_26) ^ (arg_113 & arg_3_7) ^ (arg_2_26 & arg_3_7);
          }
          function helper_9(arg_114) {
            return helper_5(arg_114, 2) ^ helper_5(arg_114, 13) ^ helper_5(arg_114, 22);
          }
          function helper_10(arg_115) {
            return helper_5(arg_115, 6) ^ helper_5(arg_115, 11) ^ helper_5(arg_115, 25);
          }
          function helper_11(arg_116) {
            return helper_5(arg_116, 7) ^ helper_5(arg_116, 18) ^ helper_6(arg_116, 3);
          }
          function helper_12(arg_117) {
            return helper_5(arg_117, 17) ^ helper_5(arg_117, 19) ^ helper_6(arg_117, 10);
          }
          cell_186 = new Array(
            1116352408,
            1899447441,
            -1245643825,
            -373957723,
            961987163,
            1508970993,
            -1841331548,
            -1424204075,
            -670586216,
            310598401,
            607225278,
            1426881987,
            1925078388,
            -2132889090,
            -1680079193,
            -1046744716,
            -459576895,
            -272742522,
            264347078,
            604807628,
            770255983,
            1249150122,
            1555081692,
            1996064986,
            -1740746414,
            -1473132947,
            -1341970488,
            -1084653625,
            -958395405,
            -710438585,
            113926993,
            338241895,
            666307205,
            773529912,
            1294757372,
            1396182291,
            1695183700,
            1986661051,
            -2117940946,
            -1838011259,
            -1564481375,
            -1474664885,
            -1035236496,
            -949202525,
            -778901479,
            -694614492,
            -200395387,
            275423344,
            430227734,
            506948616,
            659060556,
            883997877,
            958139571,
            1322822218,
            1537002063,
            1747873779,
            1955562222,
            2024104815,
            -2067236844,
            -1933114872,
            -1866530822,
            -1538233109,
            -1090935817,
            -965641998,
          );
          function buildLengthConcat_2(items, arg_2_27) {
            var array_2 = new Array(
                1779033703,
                -1150833019,
                1013904242,
                -1521486534,
                1359893119,
                -1694144372,
                528734635,
                1541459225,
              ),
              cell_214;
            cell_214 = new Array(64);
            var cell_215,
              cell_216,
              cell_217,
              cell_218,
              cell_219,
              cell_220,
              cell_221,
              cell_222,
              cell_223,
              i,
              cell_225,
              cell_226;
            items[arg_2_27 >> 5] |= 128 << (24 - (arg_2_27 % 32));
            items[(((arg_2_27 + 64) >> 9) << 4) + 15] = arg_2_27;
            for (cell_223 = 0; cell_223 < items.length; cell_223 += 16) {
              cell_215 = array_2[0];
              cell_216 = array_2[1];
              cell_217 = array_2[2];
              cell_218 = array_2[3];
              cell_219 = array_2[4];
              cell_220 = array_2[5];
              cell_221 = array_2[6];
              cell_222 = array_2[7];
              for (i = 0; i < 64; i++) {
                i < 16
                  ? (cell_214[i] = items[i + cell_223])
                  : (cell_214[i] = helper_13(
                      helper_13(helper_13(helper_12(cell_214[i - 2]), cell_214[i - 7]), helper_11(cell_214[i - 15])),
                      cell_214[i - 16],
                    ));
                cell_225 = helper_13(
                  helper_13(
                    helper_13(helper_13(cell_222, helper_10(cell_219)), helper_7(cell_219, cell_220, cell_221)),
                    cell_186[i],
                  ),
                  cell_214[i],
                );
                cell_226 = helper_13(helper_9(cell_215), helper_8(cell_215, cell_216, cell_217));
                cell_222 = cell_221;
                cell_221 = cell_220;
                cell_220 = cell_219;
                cell_219 = helper_13(cell_218, cell_225);
                cell_218 = cell_217;
                cell_217 = cell_216;
                cell_216 = cell_215;
                cell_215 = helper_13(cell_225, cell_226);
              }
              array_2[0] = helper_13(cell_215, array_2[0]);
              array_2[1] = helper_13(cell_216, array_2[1]);
              array_2[2] = helper_13(cell_217, array_2[2]);
              array_2[3] = helper_13(cell_218, array_2[3]);
              array_2[4] = helper_13(cell_219, array_2[4]);
              array_2[5] = helper_13(cell_220, array_2[5]);
              array_2[6] = helper_13(cell_221, array_2[6]);
              array_2[7] = helper_13(cell_222, array_2[7]);
            }
            return array_2;
          }
          function helper_13(arg_118, arg_2_28) {
            var value_14 = (arg_118 & 65535) + (arg_2_28 & 65535),
              cell_227;
            cell_227 = (arg_118 >> 16) + (arg_2_28 >> 16) + (value_14 >> 16);
            return (cell_227 << 16) | (value_14 & 65535);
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
        console.log(lengthMap_6);
      };
    }
    if ("EA9MOql" in helper) {
      callback();
    }
    if (!getelementbyidMap_9) {
      return;
    }
    const queryselectorallMap = getelementbyidMap_9.querySelectorAll('.hit-log[data-type="trying"]');
    if (queryselectorallMap.length === 0) {
      RkGovN("error", "No Cards Found", "There are no card entries to copy");
      return;
    }
    const pushMap_2 = [];
    queryselectorallMap.forEach((textcontent) => {
      const matchMap_2 = textcontent.textContent.match(new RegExp("Trying Card: (.*)", ""));
      if (matchMap_2 && matchMap_2[1]) {
        pushMap_2.push(matchMap_2[1]);
      }
    });
    if (pushMap_2.length === 0) {
      RkGovN("error", "No Cards Found", "There are no card entries to copy");
      return;
    }
    const joinMap = [...new Set(pushMap_2)],
      joinMap_2 = joinMap.join("\n");
    navigator.clipboard
      .writeText(joinMap_2)
      .then(() => {
        function decodeBase91_58(arg_119) {
          var base91Alphabet =
              'wbAnkFDfm]95xHL4RdC_K>IpESQ#hs/!;jg*~y3<ZvaXcu6&|8T)^eV{%O@G=[z}P0$r:2NiJt?Y(7+`U"l1q,B.WMo',
            encodedText,
            encodedLength,
            outputBytes,
            cell_228,
            cell_229,
            lastValue,
            charIndex;
          encodedText = "" + (arg_119 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_228 = 0;
          cell_229 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_228 |= lastValue << cell_229;
              cell_229 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_228 & 255);
                cell_228 >>= 8;
                cell_229 -= 8;
              } while (cell_229 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_228 | (lastValue << cell_229)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = decodeBase91_58(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        RkGovN("success", "Cards Copied", "" + joinMap.length + " card(s) copied to clipboard");
      })
      .catch((arg_120) => {
        console.error("Failed to copy cards: ", arg_120);
        RkGovN("error", "Copy Failed", "Failed to copy cards to clipboard");
      });
  }
  document.addEventListener("click", (event) => {
    if (event.target.closest(".menu-item")) {
      setTimeout(decodeBase91_53, 100);
    }
  });
  chrome.runtime.onMessage.addListener((event, arg_2_29, arg_3_8) => {
    function decodeBase91_59(arg_121) {
      var base91Alphabet =
          'OJ;rlx^e*N/!_:BSu=my"QE8YDobHZG[Mkcv453.%&6~$2`f1P9Cp#|]?w7n<gWz}R+FI@,X0)(d{>stKLiTaAUVqhj',
        encodedText,
        encodedLength,
        outputBytes,
        cell_230,
        cell_231,
        lastValue,
        charIndex;
      encodedText = "" + (arg_121 || "");
      encodedLength = encodedText.length;
      outputBytes = [];
      cell_230 = 0;
      cell_231 = 0;
      lastValue = -1;
      for (charIndex = 0; charIndex < encodedLength; charIndex++) {
        var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
        if (indexofMap === -1) continue;
        if (lastValue < 0) {
          lastValue = indexofMap;
        } else {
          lastValue += indexofMap * 91;
          cell_230 |= lastValue << cell_231;
          cell_231 += (lastValue & 8191) > 88 ? 13 : 14;
          do {
            outputBytes.push(cell_230 & 255);
            cell_230 >>= 8;
            cell_231 -= 8;
          } while (cell_231 > 7);
          lastValue = -1;
        }
      }
      if (lastValue > -1) {
        outputBytes.push((cell_230 | (lastValue << cell_231)) & 255);
      }
      return buildDecodeToString(outputBytes);
    }
    function getDecodedString(decodeFn) {
      if (typeof decodedStringCache[decodeFn] === "undefined") {
        return (decodedStringCache[decodeFn] = decodeBase91_59(cell_2[decodeFn]));
      }
      return decodedStringCache[decodeFn];
    }
    if (!getelementbyidMap_9) {
      if ("utedBnP" in helper) {
        helper();
      }
      function helper() {}
      return;
    }
    switch (event.type) {
      case "CARD_BEING_TRIED":
        if (event.card) {
          const numberMap =
            "" + event.card.number + "|" + event.card.month + "|" + event.card.year + "|" + event.card.cvv;
          onClick_3("trying", numberMap);
        }
        break;
      case "CARD_TRYING":
        if (event.cardString) {
          onClick_3("trying", event.cardString);
        }
        break;
      case "PAYMENT_DECLINED":
        if (event.payload && event.payload.declineCode) {
          onClick_3("decline", event.payload.declineCode);
        }
        break;
      case "DECLINE_CODE":
        if (event.code) {
          onClick_3("decline", event.code);
        }
        break;
      case "PAYMENT_SUCCESS":
        onClick_3("success", "Payment completed successfully!");
        break;
      case "BILLING_CHECKOUT_DETECTED":
        onClick_3("detected", "Billing Checkout Detected!");
        break;
      case "INVOICE_DETECTED":
        onClick_3("detected", "Invoice Detected!");
        break;
    }
  });
  decodeBase91_53();
  VGXZDP0.forEach((buildAddEventListenerClassList) => {
    if (!buildAddEventListenerClassList) {
      return;
    }
    buildAddEventListenerClassList.addEventListener("click", () => {
      const value_15 = buildAddEventListenerClassList?.getAttribute("data-section");
      if (!value_15) {
        return;
      }
      const getelementbyidMap = document.getElementById("" + value_15 + "-section");
      if (!getelementbyidMap) {
        return;
      }
      VGXZDP0.forEach((arg_122) => {
        return arg_122?.classList?.remove("active");
      });
      buildAddEventListenerClassList.classList.add("active");
      skiFrM.forEach((buildClassListStyle) => {
        if (!buildClassListStyle) {
          return;
        }
        buildClassListStyle.classList.remove("active");
        buildClassListStyle.style.display = "none";
      });
      if (sRnYtN && getelementbyidMap) {
        if (window.innerWidth <= 768) {
          getelementbyidMap_6?.classList.add("visible");
          getelementbyidMap_5?.classList.add("active");
        }
        sRnYtN.classList.add("visible");
        getelementbyidMap.style.display = "block";
        setTimeout(() => {
          getelementbyidMap.classList.add("active");
        }, 10);
        bEmxel = getelementbyidMap;
        PF1T3QK = true;
        decodeBase91_53();
      }
    });
  });
  document.addEventListener("click", (event) => {
    const targetMap =
      getelementbyidMap_5?.contains(event.target) ||
      getelementbyidMap_6?.contains(event.target) ||
      sRnYtN?.contains(event.target) ||
      event.target.closest(".modal");
    if (!targetMap) {
      function decodeBase91_60(arg_123) {
        var base91Alphabet =
            'vw"$<(@&#13F2pq[cOBTHz}8nUyI^o|fA;kSsWEXCPtxgRD5?+/%=:Leb4m_l*KM{,r`GQ]~uj0h)i!a6>JN7Y9.ZdV',
          encodedText,
          encodedLength,
          outputBytes,
          cell_232,
          cell_233,
          lastValue,
          charIndex;
        encodedText = "" + (arg_123 || "");
        encodedLength = encodedText.length;
        outputBytes = [];
        cell_232 = 0;
        cell_233 = 0;
        lastValue = -1;
        for (charIndex = 0; charIndex < encodedLength; charIndex++) {
          var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
          if (indexofMap === -1) continue;
          if (lastValue < 0) {
            lastValue = indexofMap;
          } else {
            lastValue += indexofMap * 91;
            cell_232 |= lastValue << cell_233;
            cell_233 += (lastValue & 8191) > 88 ? 13 : 14;
            do {
              outputBytes.push(cell_232 & 255);
              cell_232 >>= 8;
              cell_233 -= 8;
            } while (cell_233 > 7);
            lastValue = -1;
          }
        }
        if (lastValue > -1) {
          outputBytes.push((cell_232 | (lastValue << cell_233)) & 255);
        }
        return buildDecodeToString(outputBytes);
      }
      function getDecodedString(decodeFn) {
        if (typeof decodedStringCache[decodeFn] === "undefined") {
          return (decodedStringCache[decodeFn] = decodeBase91_60(cell_2[decodeFn]));
        }
        return decodedStringCache[decodeFn];
      }
      getelementbyidMap_5?.classList.remove("active");
      getelementbyidMap_6?.classList.remove("visible");
      sRnYtN?.classList.remove("visible");
      VGXZDP0.forEach((classlist) => {
        return classlist.classList.remove("active");
      });
      skiFrM.forEach((buildClassListStyle) => {
        function decodeBase91_61(arg_124) {
          var base91Alphabet =
              '/7(|9.b0U5+}TIEQ3gxafF@Ldm8lNw*R#Zv2q{JS&AcXGz1BD!$`u,i_~PkVM?"4K<;Oyh)YsH[oCe6>tW=n^%p:j]r',
            encodedText,
            encodedLength,
            outputBytes,
            cell_234,
            cell_235,
            lastValue,
            charIndex;
          encodedText = "" + (arg_124 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_234 = 0;
          cell_235 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_234 |= lastValue << cell_235;
              cell_235 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_234 & 255);
                cell_234 >>= 8;
                cell_235 -= 8;
              } while (cell_235 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_234 | (lastValue << cell_235)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = decodeBase91_61(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        buildClassListStyle.classList.remove("active");
        buildClassListStyle.style.display = "none";
      });
      bEmxel = null;
      PF1T3QK = false;
      decodeBase91_53();
    }
  });
  const getelementbyidMap_13 = document.getElementById("extension-toggle-input"),
    getelementbyidMap_14 = document.getElementById("toggle-status-label"),
    getelementbyidMap_15 = document.getElementById("bin-input"),
    getelementbyidMap_16 = document.getElementById("card-list-input"),
    getelementbyidMap_17 = document.getElementById("telegram-id-input"),
    gikwot = document.getElementById("email-input"),
    HTL9IA = document.getElementById("telegram-toggle-input"),
    getelementbyidMap_18 = document.getElementById("screenshot-toggle"),
    getelementbyidMap_19 = document.getElementById("screenshot-telegram-toggle"),
    LAiQtgJ = document.getElementById("music-toggle-input"),
    getelementbyidMap_20 = document.getElementById("background-audio"),
    getelementbyidMap_21 = document.getElementById("proxy-input");
  chrome.storage.local.get(["extensionEnabled"], (extensionenabled) => {
    const extensionenabledMap = extensionenabled.extensionEnabled !== false;
    if (getelementbyidMap_13) {
      getelementbyidMap_13.checked = extensionenabledMap;
    }
    if (getelementbyidMap_14) {
      getelementbyidMap_14.textContent = extensionenabledMap ? "Hitting ✅" : "Start Hitting When? ❌";
    }
  });
  if (getelementbyidMap_13 && getelementbyidMap_14) {
    getelementbyidMap_13.addEventListener("change", () => {
      const checkedMap = getelementbyidMap_13.checked;
      chrome.storage.local.set({
        ["extensionEnabled"]: checkedMap,
      });
      getelementbyidMap_14.textContent = checkedMap ? "Hitting ✅" : "Start Hitting When? ❌";
    });
  }
  const getelementbyidMap_22 = document.getElementById("bin-toggle"),
    getelementbyidMap_23 = document.getElementById("cc-toggle"),
    getelementbyidMap_24 = document.getElementById("telegram-toggle"),
    getelementbyidMap_25 = document.getElementById("email-toggle"),
    getelementbyidMap_26 = document.getElementById("proxy-toggle"),
    getelementbyidMap_27 = document.getElementById("bin-section"),
    cM_Tsn = document.getElementById("cc-section"),
    getelementbyidMap_28 = document.getElementById("telegram-section"),
    CZOiPi = document.getElementById("email-section"),
    getelementbyidMap_29 = document.getElementById("proxy-section"),
    getelementbyidMap_30 = document.getElementById("toggle-buttons"),
    queryselectorMap_2 = getelementbyidMap_30 ? getelementbyidMap_30.querySelector(".slider") : null,
    LdOaZqs = document.getElementById("otp-input"),
    getelementbyidMap_31 = document.getElementById("save-settings"),
    getelementbyidMap_32 = document.getElementById("send-otp"),
    kmtkolO = document.getElementById("verify-otp"),
    getelementbyidMap_33 = document.getElementById("status-message"),
    getelementbyidMap_34 = document.getElementById("history-button"),
    getelementbyidMap_35 = document.getElementById("history-modal"),
    getelementbyidMap_36 = document.getElementById("history-list"),
    getelementbyidMap_37 = document.getElementById("clear-all-history"),
    agKket = document.getElementById("logout-button"),
    FEZnhd = document.getElementById("login-section"),
    awjgsp = document.querySelectorAll(".settings-section:not(#login-section)"),
    getelementbyidMap_38 = document.getElementById("login-username"),
    getelementbyidMap_39 = document.getElementById("login-password"),
    Sf_FCzz = document.getElementById("login-button"),
    aUkSaWb = document.getElementById("options-button"),
    getelementbyidMap_40 = document.getElementById("options-modal"),
    queryselectorMap_3 = getelementbyidMap_40 ? getelementbyidMap_40.querySelector(".close-options-button") : null;
  if (aUkSaWb && getelementbyidMap_40) {
    aUkSaWb.addEventListener("click", () => {
      getelementbyidMap_40.style.display = "block";
    });
  }
  if (queryselectorMap_3 && getelementbyidMap_40) {
    queryselectorMap_3.addEventListener("click", () => {
      getelementbyidMap_40.style.display = "none";
    });
  }
  window.addEventListener("click", (event) => {
    if ("FSbNlD" in helper) {
      buildCapacityLength_2();
    }
    function buildCapacityLength_2() {
      var buildCapacityLength_3 = function (arg_125) {
        this.capacity = arg_125;
        this.length = 0;
        this.map = {};
        this.head = null;
        this.tail = null;
      };
      buildCapacityLength_3.prototype.get = function (arg_126) {
        var mapMap_4 = this.map[arg_126];
        return mapMap_4 ? (this.remove(mapMap_4), this.insert(mapMap_4.key, mapMap_4.val), mapMap_4.val) : -1;
      };
      buildCapacityLength_3.prototype.put = function (arg_127, arg_2_30) {
        this.map[arg_127]
          ? (this.remove(this.map[arg_127]), this.insert(arg_127, arg_2_30))
          : this.length === this.capacity
            ? (this.remove(this.head), this.insert(arg_127, arg_2_30))
            : (this.insert(arg_127, arg_2_30), this.length++);
      };
      buildCapacityLength_3.prototype.remove = function (event) {
        var prevMap = event.prev,
          cell_236;
        cell_236 = event.next;
        if (cell_236) cell_236.prev = prevMap;
        if (prevMap) prevMap.next = cell_236;
        if (this.head === event) this.head = cell_236;
        if (this.tail === event) this.tail = prevMap;
        delete this.map[event.key];
      };
      buildCapacityLength_3.prototype.insert = function (arg_128, arg_2_31) {
        var list = new List(arg_128, arg_2_31);
        !this.tail
          ? ((this.tail = list), (this.head = list))
          : ((this.tail.next = list), (list.prev = this.tail), (this.tail = list));
        this.map[arg_128] = list;
      };
      console.log(buildCapacityLength_3);
    }
    if (getelementbyidMap_40 && event.target === getelementbyidMap_40) {
      if ("S3B0uJb" in helper) {
        buildLengthSubstr();
      }
      function buildLengthSubstr() {
        var value_16 = function (arg_129, arg_2_32) {
            return buildSubstrLength({}, arg_129, arg_2_32);
          },
          buildSubstrLength;
        buildSubstrLength = function (arg_130, items, substr) {
          var value_17 = {},
            i,
            cell_238,
            j;
          if (arg_130[items + substr] !== undefined) return arg_130[items + substr];
          if (items === substr) return true;
          for (i = 0; i < items.length; i++) {
            if (value_17[items[i]] === undefined) value_17[items[i]] = 0;
            if (value_17[substr[i]] === undefined) value_17[substr[i]] = 0;
            value_17[items[i]]++;
            value_17[substr[i]]--;
          }
          for (cell_238 in value_17)
            if (value_17[cell_238] !== 0) {
              arg_130[items + substr] = false;
              return false;
            }
          for (j = 1; j < items.length; j++)
            if (
              (buildSubstrLength(arg_130, items.substr(0, j), substr.substr(0, j)) &&
                buildSubstrLength(arg_130, items.substr(j), substr.substr(j))) ||
              (buildSubstrLength(arg_130, items.substr(0, j), substr.substr(substr.length - j)) &&
                buildSubstrLength(arg_130, items.substr(j), substr.substr(0, substr.length - j)))
            ) {
              arg_130[items + substr] = true;
              return true;
            }
          arg_130[items + substr] = false;
          return false;
        };
        console.log(value_16);
      }
      getelementbyidMap_40.style.display = "none";
    }
  });
  function buildDisabledLength() {
    if (getelementbyidMap_17) {
      getelementbyidMap_17.disabled = true;
    }
    if (LdOaZqs) {
      LdOaZqs.disabled = true;
    }
    if (getelementbyidMap_15) {
      if ("UWurDt" in helper) {
        buildLengthIndexOf();
      }
      function buildLengthIndexOf() {
        var lengthMap_10 = (function () {
          var cell_240 = 0,
            cell_241,
            cell_242;
          cell_241 = "";
          function helper(arg_131) {
            return buildLengthCharCodeAt_5(helper_11(buildLengthCharCodeAt_7(arg_131)));
          }
          function getDecodedString(decodeFn, arg_132) {
            return buildLengthCharCodeAt_5(
              decodeBase91_62(buildLengthCharCodeAt_7(decodeFn), buildLengthCharCodeAt_7(arg_132)),
            );
          }
          function getDecodedString_2_3(decodeFn, arg_133) {
            return buildLengthCharCodeAt_6(
              decodeBase91_62(buildLengthCharCodeAt_7(decodeFn), buildLengthCharCodeAt_7(arg_133)),
            );
          }
          function getDecodedString_3_2(decodeFn, arg_134, arg_2_33) {
            return buildLengthCeil_2(
              decodeBase91_62(buildLengthCharCodeAt_7(decodeFn), buildLengthCharCodeAt_7(arg_134)),
              arg_2_33,
            );
          }
          function helper_11(items) {
            return buildLengthFromCharCode_2(buildLengthConcat_3(buildLengthCharCodeAt_8(items), items.length * 8));
          }
          function decodeBase91_62(items, items_2) {
            var cell_243, i, cell_245;
            function decodeBase91_63(arg_135) {
              var base91Alphabet =
                  'nSoclemrqGbPhZ9xV}DR@T]F&`Mp<8gu{v=H;#"J>NICjUQ|B?LzfEtwyA!W/dKki2+%OX~)Y0*s,$5741.3[6:(^_a',
                encodedText,
                encodedLength,
                outputBytes,
                cell_246,
                cell_247,
                lastValue,
                charIndex;
              encodedText = "" + (arg_135 || "");
              encodedLength = encodedText.length;
              outputBytes = [];
              cell_246 = 0;
              cell_247 = 0;
              lastValue = -1;
              for (charIndex = 0; charIndex < encodedLength; charIndex++) {
                var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
                if (indexofMap === -1) continue;
                if (lastValue < 0) {
                  lastValue = indexofMap;
                } else {
                  lastValue += indexofMap * 91;
                  cell_246 |= lastValue << cell_247;
                  cell_247 += (lastValue & 8191) > 88 ? 13 : 14;
                  do {
                    outputBytes.push(cell_246 & 255);
                    cell_246 >>= 8;
                    cell_247 -= 8;
                  } while (cell_247 > 7);
                  lastValue = -1;
                }
              }
              if (lastValue > -1) {
                outputBytes.push((cell_246 | (lastValue << cell_247)) & 255);
              }
              return buildDecodeToString(outputBytes);
            }
            function getDecodedString(decodeFn) {
              if (typeof decodedStringCache[decodeFn] === "undefined") {
                return (decodedStringCache[decodeFn] = decodeBase91_63(cell_2[decodeFn]));
              }
              return decodedStringCache[decodeFn];
            }
            cell_243 = buildLengthCharCodeAt_8(items);
            if (cell_243.length > 16) cell_243 = buildLengthConcat_3(cell_243, items.length * 8);
            var concatMap_3 = Array(16),
              concatMap_4 = Array(16);
            for (i = 0; i < 16; i++) {
              concatMap_3[i] = cell_243[i] ^ 909522486;
              concatMap_4[i] = cell_243[i] ^ 1549556828;
            }
            cell_245 = buildLengthConcat_3(
              concatMap_3.concat(buildLengthCharCodeAt_8(items_2)),
              512 + items_2.length * 8,
            );
            return buildLengthFromCharCode_2(
              buildLengthConcat_3(concatMap_4.concat(cell_245), decodeBase91_2("sH8F0b4", 512, 256)),
            );
          }
          function buildLengthCharCodeAt_5(items) {
            var cell_248, cell_249, cell_250, i;
            try {
            } catch (_BE1nXB88) {
              cell_240 = 0;
            }
            cell_248 = cell_240 ? "0123456789ABCDEF" : "0123456789abcdef";
            cell_249 = "";
            cell_250 = void 0x0;
            for (i = 0; i < items.length; i++) {
              cell_250 = items.charCodeAt(i);
              cell_249 += cell_248.charAt((cell_250 >>> 4) & 15) + cell_248.charAt(cell_250 & 15);
            }
            return cell_249;
          }
          function buildLengthCharCodeAt_6(items) {
            var cell_252, cell_253, cell_254, cell_255;
            try {
            } catch (_BE1nXB89) {
              cell_241 = "";
            }
            cell_252 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            cell_253 = "";
            cell_254 = items.length;
            for (cell_255 = 0; cell_255 < cell_254; cell_255 += 3) {
              var charcodeatMap_3 =
                  (items.charCodeAt(cell_255) << 16) |
                  (cell_255 + 1 < cell_254 ? items.charCodeAt(cell_255 + 1) << 8 : 0) |
                  (cell_255 + 2 < cell_254 ? items.charCodeAt(cell_255 + 2) : 0),
                i;
              for (i = 0; i < 4; i++)
                cell_255 * 8 + i * 6 > items.length * 8
                  ? (cell_253 += cell_241)
                  : (cell_253 += cell_252.charAt((charcodeatMap_3 >>> (6 * (3 - i))) & 63));
            }
            return cell_253;
          }
          function buildLengthCeil_2(items, items_2) {
            var lengthMap_11 = items_2.length,
              cell_257,
              cell_258,
              cell_259,
              cell_260;
            cell_257 = Array();
            var cell_261, cell_262, cell_263, cell_264;
            cell_258 = Array(Math.ceil(items.length / 2));
            for (cell_261 = 0; cell_261 < cell_258.length; cell_261++)
              cell_258[cell_261] = (items.charCodeAt(cell_261 * 2) << 8) | items.charCodeAt(cell_261 * 2 + 1);
            while (cell_258.length > 0) {
              cell_264 = Array();
              cell_263 = 0;
              for (cell_261 = 0; cell_261 < cell_258.length; cell_261++) {
                cell_263 = (cell_263 << 16) + cell_258[cell_261];
                cell_262 = Math.floor(cell_263 / lengthMap_11);
                cell_263 -= cell_262 * lengthMap_11;
                if (cell_264.length > 0 || cell_262 > 0) cell_264[cell_264.length] = cell_262;
              }
              cell_257[cell_257.length] = cell_263;
              cell_258 = cell_264;
            }
            cell_259 = "";
            for (cell_261 = cell_257.length - 1; cell_261 >= 0; cell_261--)
              cell_259 += items_2.charAt(cell_257[cell_261]);
            cell_260 = Math.ceil((items.length * 8) / (Math.log(items_2.length) / Math.log(2)));
            for (cell_261 = cell_259.length; cell_261 < cell_260; cell_261++) cell_259 = items_2[0] + cell_259;
            return cell_259;
          }
          function buildLengthCharCodeAt_7(items) {
            var cell_265 = "",
              i;
            i = -1;
            var cell_267, cell_268;
            while (++i < items.length) {
              cell_267 = items.charCodeAt(i);
              cell_268 = i + 1 < items.length ? items.charCodeAt(i + 1) : 0;
              if (55296 <= cell_267 && cell_267 <= 56319 && 56320 <= cell_268 && cell_268 <= 57343) {
                cell_267 = 65536 + ((cell_267 & 1023) << 10) + (cell_268 & 1023);
                i++;
              }
              if (cell_267 <= 127) cell_265 += String.fromCharCode(cell_267);
              else if (cell_267 <= 2047)
                cell_265 += String.fromCharCode(192 | ((cell_267 >>> 6) & 31), 128 | (cell_267 & 63));
              else if (cell_267 <= 65535)
                cell_265 += String.fromCharCode(
                  224 | ((cell_267 >>> 12) & 15),
                  128 | ((cell_267 >>> 6) & 63),
                  128 | (cell_267 & 63),
                );
              else if (cell_267 <= 2097151)
                cell_265 += String.fromCharCode(
                  240 | ((cell_267 >>> 18) & 7),
                  128 | ((cell_267 >>> 12) & 63),
                  128 | ((cell_267 >>> 6) & 63),
                  128 | (cell_267 & 63),
                );
            }
            return cell_265;
          }
          function buildLengthCharCodeAt_8(items) {
            var lengthMap_12 = Array(items.length >> 2),
              cell_269,
              cell_269;
            for (cell_269 = 0; cell_269 < lengthMap_12.length; cell_269++) lengthMap_12[cell_269] = 0;
            for (cell_269 = 0; cell_269 < items.length * 8; cell_269 += 8)
              lengthMap_12[cell_269 >> 5] |= (items.charCodeAt(cell_269 / 8) & 255) << (24 - (cell_269 % 32));
            return lengthMap_12;
          }
          function buildLengthFromCharCode_2(items) {
            var cell_271 = "",
              cell_272;
            for (cell_272 = 0; cell_272 < items.length * 32; cell_272 += 8)
              cell_271 += String.fromCharCode((items[cell_272 >> 5] >>> (24 - (cell_272 % 32))) & 255);
            return cell_271;
          }
          function helper_2(bitBuffer, arg_2_34) {
            return (bitBuffer >>> arg_2_34) | (bitBuffer << (32 - arg_2_34));
          }
          function helper_3(arg_137, arg_2_35) {
            return arg_137 >>> arg_2_35;
          }
          function helper_4(arg_138, arg_2_36, arg_3_9) {
            return (arg_138 & arg_2_36) ^ (~arg_138 & arg_3_9);
          }
          function helper_5(arg_139, arg_2_37, arg_3_10) {
            return (arg_139 & arg_2_37) ^ (arg_139 & arg_3_10) ^ (arg_2_37 & arg_3_10);
          }
          function helper_6(arg_140) {
            return helper_2(arg_140, 2) ^ helper_2(arg_140, 13) ^ helper_2(arg_140, 22);
          }
          function helper_7(arg_141) {
            return helper_2(arg_141, 6) ^ helper_2(arg_141, 11) ^ helper_2(arg_141, 25);
          }
          function helper_8(arg_142) {
            return helper_2(arg_142, 7) ^ helper_2(arg_142, 18) ^ helper_3(arg_142, 3);
          }
          function helper_9(arg_143) {
            return helper_2(arg_143, 17) ^ helper_2(arg_143, 19) ^ helper_3(arg_143, 10);
          }
          cell_242 = new Array(
            1116352408,
            1899447441,
            -1245643825,
            -373957723,
            961987163,
            1508970993,
            -1841331548,
            -1424204075,
            -670586216,
            310598401,
            607225278,
            1426881987,
            1925078388,
            -2132889090,
            -1680079193,
            -1046744716,
            -459576895,
            -272742522,
            264347078,
            604807628,
            770255983,
            1249150122,
            1555081692,
            1996064986,
            -1740746414,
            -1473132947,
            -1341970488,
            -1084653625,
            -958395405,
            -710438585,
            113926993,
            338241895,
            666307205,
            773529912,
            1294757372,
            1396182291,
            1695183700,
            1986661051,
            -2117940946,
            -1838011259,
            -1564481375,
            -1474664885,
            -1035236496,
            -949202525,
            -778901479,
            -694614492,
            -200395387,
            275423344,
            430227734,
            506948616,
            659060556,
            883997877,
            958139571,
            1322822218,
            1537002063,
            1747873779,
            1955562222,
            2024104815,
            -2067236844,
            -1933114872,
            -1866530822,
            -1538233109,
            -1090935817,
            -965641998,
          );
          function buildLengthConcat_3(items, arg_2_38) {
            var array_3 = new Array(
                1779033703,
                -1150833019,
                1013904242,
                -1521486534,
                1359893119,
                -1694144372,
                528734635,
                1541459225,
              ),
              cell_273;
            cell_273 = new Array(64);
            var cell_274,
              cell_275,
              cell_276,
              cell_277,
              cell_278,
              cell_279,
              cell_280,
              cell_281,
              cell_282,
              i,
              cell_284,
              cell_285;
            items[arg_2_38 >> 5] |= 128 << (24 - (arg_2_38 % 32));
            items[(((arg_2_38 + 64) >> 9) << 4) + 15] = arg_2_38;
            for (cell_282 = 0; cell_282 < items.length; cell_282 += 16) {
              cell_274 = array_3[0];
              cell_275 = array_3[1];
              cell_276 = array_3[2];
              cell_277 = array_3[3];
              cell_278 = array_3[4];
              cell_279 = array_3[5];
              cell_280 = array_3[6];
              cell_281 = array_3[7];
              for (i = 0; i < 64; i++) {
                i < 16
                  ? (cell_273[i] = items[i + cell_282])
                  : (cell_273[i] = helper_10(
                      helper_10(helper_10(helper_9(cell_273[i - 2]), cell_273[i - 7]), helper_8(cell_273[i - 15])),
                      cell_273[i - 16],
                    ));
                cell_284 = helper_10(
                  helper_10(
                    helper_10(helper_10(cell_281, helper_7(cell_278)), helper_4(cell_278, cell_279, cell_280)),
                    cell_242[i],
                  ),
                  cell_273[i],
                );
                cell_285 = helper_10(helper_6(cell_274), helper_5(cell_274, cell_275, cell_276));
                cell_281 = cell_280;
                cell_280 = cell_279;
                cell_279 = cell_278;
                cell_278 = helper_10(cell_277, cell_284);
                cell_277 = cell_276;
                cell_276 = cell_275;
                cell_275 = cell_274;
                cell_274 = helper_10(cell_284, cell_285);
              }
              array_3[0] = helper_10(cell_274, array_3[0]);
              array_3[1] = helper_10(cell_275, array_3[1]);
              array_3[2] = helper_10(cell_276, array_3[2]);
              array_3[3] = helper_10(cell_277, array_3[3]);
              array_3[4] = helper_10(cell_278, array_3[4]);
              array_3[5] = helper_10(cell_279, array_3[5]);
              array_3[6] = helper_10(cell_280, array_3[6]);
              array_3[7] = helper_10(cell_281, array_3[7]);
            }
            return array_3;
          }
          function helper_10(arg_144, arg_2_39) {
            var value_18 = (arg_144 & 65535) + (arg_2_39 & 65535),
              cell_286;
            cell_286 = (arg_144 >> 16) + (arg_2_39 >> 16) + (value_18 >> 16);
            return (cell_286 << 16) | (value_18 & 65535);
          }
          return {
            hex: helper,
            b64: getDecodedString_2_3,
            any: getDecodedString_3_2,
            hex_hmac: getDecodedString,
            b64_hmac: getDecodedString_2_3,
            any_hmac: getDecodedString_3_2,
          };
        })();
        console.log(lengthMap_10);
      }
      getelementbyidMap_15.disabled = true;
    }
    if (getelementbyidMap_16) {
      getelementbyidMap_16.disabled = true;
    }
    if (gikwot) {
      gikwot.disabled = true;
    }
  }
  function buildForEachValues(arg_145) {
    const telegram = {
      ["bin"]: getelementbyidMap_27,
      ["cc"]: cM_Tsn,
      ["telegram"]: getelementbyidMap_28,
      ["email"]: CZOiPi,
      ["proxy"]: getelementbyidMap_29,
    };
    getelementbyidMap_22?.classList.remove("active");
    getelementbyidMap_23?.classList.remove("active");
    getelementbyidMap_24?.classList.remove("active");
    getelementbyidMap_25?.classList.remove("active");
    getelementbyidMap_26?.classList.remove("active");
    Object.values(telegram).forEach((arg_146) => {
      arg_146?.classList.remove("active-section");
    });
    if (arg_145 === "bin") {
      getelementbyidMap_22?.classList.add("active");
      getelementbyidMap_27?.classList.add("active-section");
      buildClientWidthTransform(0);
    } else {
      if (arg_145 === "cc") {
        getelementbyidMap_23?.classList.add("active");
        cM_Tsn?.classList.add("active-section");
        buildClientWidthTransform(1);
      } else {
        if (arg_145 === "telegram") {
          getelementbyidMap_24?.classList.add("active");
          getelementbyidMap_28?.classList.add("active-section");
          buildClientWidthTransform(2);
        } else {
          if (arg_145 === "email") {
            getelementbyidMap_25?.classList.add("active");
            CZOiPi?.classList.add("active-section");
            buildClientWidthTransform(3);
          } else {
            if (arg_145 === "proxy") {
              getelementbyidMap_26?.classList.add("active");
              getelementbyidMap_29?.classList.add("active-section");
              buildClientWidthTransform(4);
            }
          }
        }
      }
    }
  }
  function buildClientWidthTransform(arg_147) {
    if (queryselectorMap_2 && getelementbyidMap_30) {
      const value_19 = 5,
        clientwidthMap = getelementbyidMap_30.clientWidth / value_19;
      queryselectorMap_2.style.transform = "translateX(" + arg_147 * clientwidthMap + "px)";
    }
  }
  function RkGovN(arg_148, arg_2_40, arg_3_11) {
    const queryselectorMap =
        document.querySelector(".overlay-container") ||
        (() => {
          if ("CorYpP" in helper) {
            helper();
          }
          function helper() {}
          const createelementMap = document.createElement("div");
          createelementMap.className = "overlay-container";
          document.body.appendChild(createelementMap);
          return createelementMap;
        })(),
      queryselectorallMap = queryselectorMap.querySelectorAll(".overlay-log");
    if (queryselectorallMap.length >= 5) {
      queryselectorallMap[0].remove();
    }
    const createelementMap = document.createElement("div");
    createelementMap.className = "overlay-log";
    let success =
      '\n            <div class="header ' +
      arg_148 +
      '">\n                <i class="fas ' +
      (arg_148 === "success" ? "fa-check-circle" : arg_148 === "error" ? "fa-circle-xmark" : "fa-circle-info") +
      '"></i>\n                <span>' +
      arg_2_40 +
      '</span>\n            </div>\n            <div class="content">\n                ' +
      arg_3_11 +
      "\n            </div>\n        ";
    createelementMap.innerHTML = success;
    queryselectorMap.appendChild(createelementMap);
    setTimeout(() => {
      createelementMap.classList.add("visible");
    }, 100);
    const error = arg_148 === "error" ? 0x1770 : 0xfa0;
    setTimeout(() => {
      createelementMap.classList.remove("visible");
      setTimeout(() => {
        createelementMap.remove();
        if (queryselectorMap.children.length === 0) {
          queryselectorMap.remove();
        }
      }, 300);
    }, error);
  }
  function buildAuthServiceLogout() {
    if (!window.AuthService || typeof window.AuthService.logout !== "function") {
      console.error("AuthService not available for logout");
      spcjyFj();
      RkGovN("success", "Logged Out", "You have been logged out successfully");
      UiDjbnK();
      return;
    }
    window.AuthService.logout().then(() => {
      spcjyFj();
      RkGovN("success", "Logged Out", "You have been successfully logged out and sensitive data has been cleared");
      UiDjbnK();
    });
  }
  function spcjyFj() {
    chrome.storage.local.get(null, (arg_149) => {
      const value_20 = {},
        includesMap = ["bins", "cardList", "proxyDetails"];
      Object.keys(arg_149).forEach((arg_150) => {
        if (!includesMap.includes(arg_150)) {
          value_20[arg_150] = arg_149[arg_150];
        }
      });
      chrome.storage.local.clear(() => {
        chrome.storage.local.set(value_20, () => {});
      });
    });
    sessionStorage.clear();
  }
  getelementbyidMap_22 === null || getelementbyidMap_22 === void 0
    ? void 0
    : getelementbyidMap_22.addEventListener("click", () => {
        buildForEachValues("bin");
      });
  getelementbyidMap_23 === null || getelementbyidMap_23 === void 0
    ? void 0
    : getelementbyidMap_23.addEventListener("click", () => {
        buildForEachValues("cc");
      });
  getelementbyidMap_24 === null || getelementbyidMap_24 === void 0
    ? void 0
    : getelementbyidMap_24.addEventListener("click", () => {
        buildForEachValues("telegram");
      });
  getelementbyidMap_25 === null || getelementbyidMap_25 === void 0
    ? void 0
    : getelementbyidMap_25.addEventListener("click", () => {
        buildForEachValues("email");
      });
  getelementbyidMap_26 === null || getelementbyidMap_26 === void 0
    ? void 0
    : getelementbyidMap_26.addEventListener("click", () => {
        buildForEachValues("proxy");
      });
  Sf_FCzz === null || Sf_FCzz === void 0 ? void 0 : Sf_FCzz.addEventListener("click", () => {});
  agKket === null || agKket === void 0 ? void 0 : agKket.addEventListener("click", buildAuthServiceLogout);
  const getelementbyidMap_41 = document.getElementById("save-email");
  getelementbyidMap_41?.addEventListener("click", () => {
    const value_21 = gikwot?.value?.trim() || "";
    if (!value_21) {
      RkGovN("error", "Input Required", "Please enter your email address.");
      return;
    }
    if (!new RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", "").test(value_21)) {
      RkGovN("error", "Email Error", "Please enter a valid email address.");
      return;
    }
    chrome.storage.local.set(
      {
        ["email"]: value_21,
      },
      () => {
        RkGovN("success", "Email Settings Saved", "Email address updated successfully");
        loadFromLocalStoreCardlist();
      },
    );
  });
  getelementbyidMap_31?.addEventListener("click", () => {
    chrome.storage.local.get(["authenticated", "linkTime", "linked"], (buildAuthenticatedLinkTime) => {
      if (!buildAuthenticatedLinkTime.authenticated) {
        RkGovN("error", "Authentication Required", "Please authenticate before saving settings.");
        chrome.storage.local.set({
          ["authenticated"]: false,
        });
        buildDisabledLength();
        return;
      }
      const nowMap = Date.now(),
        linktimeMap = buildAuthenticatedLinkTime.linkTime || 0,
        linkedMap = buildAuthenticatedLinkTime.linked || false,
        value_22 = decodeBase91_2("pl0FjrF", 24, 0xe10) * 1000,
        value_23 = getelementbyidMap_17?.value.trim() || "",
        splitMap = getelementbyidMap_15?.value.trim() || "",
        splitMap_2 = getelementbyidMap_16?.value.trim() || "",
        value_24 = gikwot?.value.trim() || "",
        value_25 = getelementbyidMap_21?.value.trim() || "";
      if (value_23) {
        if (!linkedMap || nowMap - linktimeMap > value_22) {
          RkGovN(
            "error",
            "Telegram Link Expired",
            "Your Telegram link has expired or is not linked. Please re-link your Telegram account.",
          );
          return;
        }
        chrome.storage.local.set(
          {
            ["telegramId"]: value_23,
            ["linkTime"]: nowMap,
          },
          () => {
            RkGovN("success", "Telegram Settings Saved", "Telegram ID updated successfully");
          },
        );
      }
      const value_26 = splitMap !== "",
        value_27 = splitMap_2 !== "",
        value_28 = value_24 !== "";
      if (!value_26 && !value_27 && !value_28 && !value_25) {
        RkGovN("error", "Input Required", "Please enter a BIN, card list, email, or proxy settings.");
        return;
      }
      if (value_26) {
        const filterMap = splitMap
          .split("\n")
          .map((trim) => {
            return trim.trim();
          })
          .filter((arg_151) => {
            return arg_151 && new RegExp("^\\d+(\\|\\d{1,2}\\|\\d{2,4}(\\|\\d{3,4})?)?$", "").test(arg_151);
          });
        if (filterMap.length === 0) {
          RkGovN(
            "error",
            "BIN Error",
            "Please enter valid BINs in one of these formats:\n- BIN\n- BIN|MM|YY\n- BIN|MM|YY|CVV",
          );
          return;
        }
        chrome.storage.local.set(
          {
            ["bins"]: filterMap,
          },
          () => {
            chrome.runtime.sendMessage(
              {
                ["type"]: "set_bin",
                ["bins"]: filterMap,
              },
              (status) => {
                status && status.status === "success"
                  ? (RkGovN(
                      "success",
                      "BINs Saved",
                      "" + filterMap.length + " BIN" + (filterMap.length > 1 ? "s" : "") + " saved successfully",
                    ),
                    loadFromLocalStoreCardlist())
                  : RkGovN("error", "BIN Error", "Failed to update BINs in background script");
              },
            );
          },
        );
      }
      if (value_27) {
        function decodeBase91_64(arg_152) {
          var base91Alphabet =
              'j:pZK{Xgov7a(^3=`$_.i58|Gcf&UQH90hMBAWduTJ+b2n#mr6w/!YxkVOR1L[P%IFEq>C?SeD,4@)"y~}s]t;<N*lz',
            encodedText,
            encodedLength,
            outputBytes,
            cell_287,
            cell_288,
            lastValue,
            charIndex;
          encodedText = "" + (arg_152 || "");
          encodedLength = encodedText.length;
          outputBytes = [];
          cell_287 = 0;
          cell_288 = 0;
          lastValue = -1;
          for (charIndex = 0; charIndex < encodedLength; charIndex++) {
            var indexofMap = base91Alphabet.indexOf(encodedText[charIndex]);
            if (indexofMap === -1) continue;
            if (lastValue < 0) {
              lastValue = indexofMap;
            } else {
              lastValue += indexofMap * 91;
              cell_287 |= lastValue << cell_288;
              cell_288 += (lastValue & 8191) > 88 ? 13 : 14;
              do {
                outputBytes.push(cell_287 & 255);
                cell_287 >>= 8;
                cell_288 -= 8;
              } while (cell_288 > 7);
              lastValue = -1;
            }
          }
          if (lastValue > -1) {
            outputBytes.push((cell_287 | (lastValue << cell_288)) & 255);
          }
          return buildDecodeToString(outputBytes);
        }
        function getDecodedString(decodeFn) {
          if (typeof decodedStringCache[decodeFn] === "undefined") {
            return (decodedStringCache[decodeFn] = decodeBase91_64(cell_2[decodeFn]));
          }
          return decodedStringCache[decodeFn];
        }
        if ("d0Aa4h" in helper) {
          helper();
        }
        function helper() {
          const resolveMap = require("path"),
            { version: _dP2KbVH136 } = require("../../package"),
            { version: _QZOxK7U177 } = require("@redacted/enterprise-plugin/package"),
            { version: _zqql2IX73 } = require("@redacted/components/package"),
            { sdkVersion: _lydCaM130 } = require("@redacted/enterprise-plugin"),
            value_29 = require("../utils/isStandaloneExecutable"),
            value_30 = require("./resolve-local-redacted-path"),
            resolveMap_2 = resolveMap.resolve(__dirname, "../redacted.js");
        }
        const filterMap = splitMap_2
          .split("\n")
          .map((trim) => {
            return trim.trim();
          })
          .filter((arg_153) => {
            return arg_153;
          });
        if (filterMap.length > 20) {
          RkGovN("error", "Card List Error", "Maximum of 20 cards allowed.");
          return;
        }
        const everyMap = filterMap.every((arg_154) => {
          return new RegExp("^\\d{12,19}\\|\\d{1,2}\\|\\d{2,4}\\|\\d{3,4}$", "").test(arg_154);
        });
        if (!everyMap) {
          RkGovN("error", "Card List Error", "Invalid card format. Use card_number|month|year|cvv.");
          return;
        }
        const mapMap_5 = filterMap.map((split) => {
          const [_dP2KbVH137, _QZOxK7U178, _zqql2IX74, _lydCaM131] = split.split("|");
          return {
            ["number"]: _dP2KbVH137,
            ["month"]: _QZOxK7U178,
            ["year"]: _zqql2IX74,
            ["cvv"]: _lydCaM131,
          };
        });
        chrome.runtime.sendMessage(
          {
            ["type"]: "set_cardList",
            ["cardList"]: mapMap_5,
          },
          (status) => {
            status.status === "Card list set successfully"
              ? (RkGovN("success", "Card List Saved", "Number of Cards: " + filterMap.length),
                loadFromLocalStoreCardlist())
              : RkGovN("error", "Card List Error", "Error setting card list: " + status.status);
          },
        );
      }
      if (value_28) {
        chrome.storage.local.set(
          {
            ["email"]: value_24,
          },
          () => {
            RkGovN("success", "Email Saved", "Email: " + value_24);
            chrome.runtime.sendMessage({
              ["type"]: "UPDATE_EMAIL",
              ["email"]: value_24,
            });
          },
        );
      }
      chrome.storage.local.get(["proxyDetails"], (proxydetails) => {
        const proxydetailsMap = proxydetails.proxyDetails || "";
        if (value_25 !== proxydetailsMap) {
          value_25
            ? chrome.storage.local.set(
                {
                  ["proxyDetails"]: value_25,
                },
                () => {
                  chrome.runtime.sendMessage({
                    ["type"]: "UPDATE_PROXY_SETTINGS",
                  });
                  RkGovN("success", "Proxy Settings Updated", "Proxy configuration has been saved");
                  loadFromLocalStoreCardlist();
                },
              )
            : chrome.storage.local.remove("proxyDetails", () => {
                chrome.runtime.sendMessage({
                  ["type"]: "UPDATE_PROXY_SETTINGS",
                });
                RkGovN("success", "Proxy Settings Removed", "Proxy configuration has been cleared");
                loadFromLocalStoreCardlist();
              });
        }
      });
    });
  });
  if (getelementbyidMap_34 && getelementbyidMap_35) {
    const ajzZxGj = getelementbyidMap_35.querySelector(".close-history-button");
    getelementbyidMap_34.addEventListener("click", () => {
      getelementbyidMap_35.style.display = "block";
      onClick_4();
    });
    if (ajzZxGj) {
      ajzZxGj.addEventListener("click", () => {
        getelementbyidMap_35.style.display = "none";
      });
    }
    window.addEventListener("click", (event) => {
      if ("g489fsL" in helper) {
        buildValFloor();
      }
      function buildValFloor() {
        var cell_289;
        function helper() {}
        cell_289 = function (arg_155, arg_2_41) {
          var cell_290 = 0,
            cell_291,
            cell_292,
            cell_293,
            buildValNext,
            buildValNext_2;
          cell_291 = 0;
          cell_292 = new helper(0);
          cell_293 = cell_292;
          buildValNext = arg_155;
          buildValNext_2 = arg_2_41;
          while (buildValNext !== null || buildValNext_2 !== null) {
            cell_291 = (buildValNext ? buildValNext.val : 0) + (buildValNext_2 ? buildValNext_2.val : 0) + cell_290;
            cell_290 = Math.floor(cell_291 / 10);
            cell_293.next = new helper(cell_291 % 10);
            cell_293 = cell_293.next;
            buildValNext = buildValNext ? buildValNext.next : null;
            buildValNext_2 = buildValNext_2 ? buildValNext_2.next : null;
          }
          if (cell_290) cell_293.next = new helper(cell_290);
          return cell_292.next;
        };
        console.log(cell_289);
      }
      if (event.target === getelementbyidMap_35) {
        getelementbyidMap_35.style.display = "none";
      }
    });
  }
  function onClick_4() {
    chrome.storage.local.get(
      {
        ["paymentHistory"]: [],
      },
      (paymenthistory) => {
        const paymenthistoryMap = paymenthistory.paymentHistory;
        if (!getelementbyidMap_36) {
          return;
        }
        if (paymenthistoryMap.length === 0) {
          getelementbyidMap_36.innerHTML = "<p>No payment history found.</p>";
        } else {
          getelementbyidMap_36.innerHTML = "";
          paymenthistoryMap.forEach((buildAmountBusinessUrl, arg_2_42) => {
            const createelementMap = document.createElement("div");
            createelementMap.className = "history-item";
            createelementMap.innerHTML =
              "\n                        <p><strong>Amount:</strong> " +
              buildAmountBusinessUrl.amount +
              "</p>\n                        <p><strong>Business URL:</strong> " +
              buildAmountBusinessUrl.businessUrl +
              "</p>\n                        <p><strong>Card:</strong> " +
              buildAmountBusinessUrl.cardDetails +
              "</p>\n                        <p><strong>Customer Email:</strong> " +
              buildAmountBusinessUrl.customerEmail +
              '</p>\n                        <button class="remove-history" data-index="' +
              arg_2_42 +
              '">Remove</button>\n                    ';
            getelementbyidMap_36.appendChild(createelementMap);
          });
          const queryselectorallMap = getelementbyidMap_36.querySelectorAll(".remove-history");
          queryselectorallMap.forEach((addeventlistener) => {
            addeventlistener.addEventListener("click", (event) => {
              const getattributeMap = parseInt(event.target.getAttribute("data-index") || "0");
              iikauR(getattributeMap);
            });
          });
        }
      },
    );
  }
  function PQWzsj(items) {
    const getelementbyidMap = document.getElementById("history-list");
    if (!getelementbyidMap) {
      return;
    }
    getelementbyidMap.innerHTML = "";
    if (items.length === 0) {
      if ("QmUnUI" in helper) {
        buildLengthPush_3();
      }
      function buildLengthPush_3() {
        var value_31 = function (arg_156) {
            var value_32 = [];
            if (arg_156 === 1 || arg_156 >= 4) cell_294(value_32, [], arg_156, 0);
            return value_32;
          },
          cell_294,
          cell_295,
          cell_296;
        cell_294 = function (items, items_2, arg_3_12, arg_4_4) {
          var i;
          for (i = arg_4_4; i < arg_3_12; i++) {
            var j;
            if (items_2.length !== i) return;
            for (j = 0; j < arg_3_12; j++)
              if (cell_296(items_2, [i, j])) {
                items_2.push([i, j]);
                cell_294(items, items_2, arg_3_12, i + 1);
                if (items_2.length === arg_3_12) items.push(cell_295(items_2));
                items_2.pop();
              }
          }
        };
        cell_295 = function (items) {
          var value_33 = [],
            cell_299,
            i;
          cell_299 = items.length;
          for (i = 0; i < cell_299; i++) {
            var j;
            value_33[i] = "";
            for (j = 0; j < cell_299; j++) value_33[i] += items[i][1] === j ? "Q" : ".";
          }
          return value_33;
        };
        cell_296 = function (items, arg_2_43) {
          var lengthMap_13 = items.length,
            i;
          for (i = 0; i < lengthMap_13; i++) {
            if (items[i][0] === arg_2_43[0] || items[i][1] === arg_2_43[1]) return false;
            if (Math.abs((items[i][0] - arg_2_43[0]) / (items[i][1] - arg_2_43[1])) === 1) return false;
          }
          return true;
        };
        console.log(value_31);
      }
      getelementbyidMap.innerHTML = '<div class="history-empty">No payment history available.</div>';
      return;
    }
    items.forEach((buildAmountDate, arg_2_44) => {
      try {
        let cell_303 = "N/A";
        if (buildAmountDate.amount && buildAmountDate.amount !== "N/A") {
          const amountMap = Number(buildAmountDate.amount);
          !isNaN(amountMap) ? (cell_303 = "$" + (amountMap / 100).toFixed(2)) : (cell_303 = buildAmountDate.amount);
        }
        let cell_304 = "Unknown Date";
        if (buildAmountDate.date) {
          cell_304 = new Date(buildAmountDate.date).toLocaleString("en-US", {
            ["year"]: "numeric",
            ["month"]: "short",
            ["day"]: "numeric",
            ["hour"]: "2-digit",
            ["minute"]: "2-digit",
          });
        } else {
          if (buildAmountDate.timestamp) {
            cell_304 = new Date(buildAmountDate.timestamp).toLocaleString("en-US", {
              ["year"]: "numeric",
              ["month"]: "short",
              ["day"]: "numeric",
              ["hour"]: "2-digit",
              ["minute"]: "2-digit",
            });
          }
        }
        const currencyMap = buildAmountDate.currency ? buildAmountDate.currency.toUpperCase() : "USD",
          businessurlMap =
            buildAmountDate.businessUrl && buildAmountDate.businessUrl !== "N/A"
              ? buildAmountDate.businessUrl
              : "Not available",
          customeremailMap =
            buildAmountDate.customerEmail && buildAmountDate.customerEmail !== "N/A"
              ? buildAmountDate.customerEmail
              : "Not available",
          carddetailsMap = buildAmountDate.cardDetails || "N/A",
          createelementMap = document.createElement("div");
        createelementMap.classList.add("history-item");
        createelementMap.innerHTML =
          '\n                    <p><span class="label">Amount:</span> <span class="value">' +
          cell_303 +
          " " +
          currencyMap +
          '</span></p>\n                    <p><span class="label">Business:</span> <span class="value">' +
          businessurlMap +
          '</span></p>\n                    <p><span class="label">Email:</span> <span class="value">' +
          customeremailMap +
          '</span></p>\n                    <p><span class="label">Card:</span> <span class="value">' +
          carddetailsMap +
          '</span></p>\n                    <div class="date">' +
          cell_304 +
          '</div>\n                    <button class="remove-history" data-index="' +
          arg_2_44 +
          '"><i class="fas fa-times"></i></button>\n                ';
        getelementbyidMap.appendChild(createelementMap);
      } catch (_CUJ2RIa51) {
        console.error("Error displaying history record:", _CUJ2RIa51, "Record:", buildAmountDate);
      }
    });
    const queryselectorallMap = getelementbyidMap.querySelectorAll(".remove-history");
    queryselectorallMap.forEach((addeventlistener) => {
      addeventlistener.addEventListener("click", (event) => {
        const getattributeMap = parseInt(event.target.closest(".remove-history").getAttribute("data-index"), 10);
        iikauR(getattributeMap);
      });
    });
  }
  function iikauR(arg_157) {
    chrome.storage.local.get("paymentHistory", (paymenthistory) => {
      const paymenthistoryMap = paymenthistory.paymentHistory || [];
      if (arg_157 >= 0 && arg_157 < paymenthistoryMap.length) {
        paymenthistoryMap.splice(arg_157, 1);
        chrome.storage.local.set(
          {
            ["paymentHistory"]: paymenthistoryMap,
          },
          () => {
            PQWzsj(paymenthistoryMap);
          },
        );
      }
    });
  }
  document.addEventListener("click", (event) => {
    if (event.target.classList.contains("remove-history")) {
      const getattributeMap = parseInt(event.target.getAttribute("data-index") || "0");
      iikauR(getattributeMap);
    }
  });
  const APP0fh = document.getElementById("clear-all-history");
  APP0fh?.addEventListener("click", () => {
    const queryselectorMap = document.querySelector(".history-reset-confirm");
    queryselectorMap.classList.add("visible");
  });
  const NUE3PG = document.querySelector(".cancel-history-reset");
  NUE3PG?.addEventListener("click", () => {
    const queryselectorMap = document.querySelector(".history-reset-confirm");
    queryselectorMap.classList.remove("visible");
  });
  const queryselectorMap_5 = document.querySelector(".confirm-history-reset");
  queryselectorMap_5?.addEventListener("click", () => {
    chrome.storage.local.set(
      {
        ["paymentHistory"]: [],
      },
      () => {
        PQWzsj([]);
        const queryselectorMap = document.querySelector(".history-reset-confirm");
        queryselectorMap.classList.remove("visible");
        RkGovN("success", "History Cleared", "All payment history has been cleared");
      },
    );
  });
  const value_34 = {
    ["hcaptcha_auto_open"]: true,
    ["hcaptcha_auto_solve"]: true,
    ["hcaptcha_click_delay_time"]: 300,
    ["hcaptcha_solve_delay_time"]: 3000,
    ["hcaptcha_reload_delay_time"]: 0,
  };
  function loadFromLocalStoreCardlist_2() {
    onClick("FymXrC", "Pip8SXJnaW");
    chrome.storage.local.get(
      [
        "bins",
        "cardList",
        "proxyDetails",
        "email",
        "telegramId",
        "mode",
        "telegramEnabled",
        "screenshotEnabled",
        "sendScreenshotsToTelegram",
        "blurEmailInScreenshots",
        "paymentHistory",
        "musicEnabled",
        "customMusic",
        "customMusicName",
        "playMusic",
        "stripeBgColor",
        "screenshotNameFormat",
        "paymentAgentRemove",
        "linked",
        "autofillDelay",
        "dashboardBlurEnabled",
        "hcaptcha_auto_open",
        "hcaptcha_auto_solve",
        "hcaptcha_click_delay_time",
        "hcaptcha_solve_delay_time",
        "hcaptcha_reload_delay_time",
      ],
      (buildExtensionEnabledCardList) => {
        if (chrome.runtime.lastError) {
          if ("esPwlu" in helper) {
            buildFromCharCodeLength();
          }
          function buildFromCharCodeLength() {
            (function (buildVersionEncode) {
              var fromcharcodeMap = String.fromCharCode,
                cell_305,
                cell_306,
                cell_307;
              function buildLengthCharCodeAt_9(items) {
                var pushMap_3 = [],
                  i,
                  cell_309,
                  cell_310,
                  cell_311;
                i = 0;
                cell_309 = items.length;
                cell_310 = void 0x0;
                cell_311 = void 0x0;
                while (i < cell_309) {
                  cell_310 = items.charCodeAt(i++);
                  cell_310 >= 55296 && cell_310 <= 56319 && i < cell_309
                    ? ((cell_311 = items.charCodeAt(i++)),
                      (cell_311 & 0xfc00) == 56320
                        ? pushMap_3.push(((cell_310 & 1023) << 10) + (cell_311 & 1023) + 65536)
                        : (pushMap_3.push(cell_310), i--))
                    : pushMap_3.push(cell_310);
                }
                return pushMap_3;
              }
              function helper(items) {
                var lengthMap_14 = items.length,
                  i,
                  cell_313,
                  cell_314;
                i = -1;
                cell_313 = void 0x0;
                cell_314 = "";
                while (++i < lengthMap_14) {
                  cell_313 = items[i];
                  if (cell_313 > 65535) {
                    cell_313 -= 65536;
                    cell_314 += fromcharcodeMap(((cell_313 >>> 10) & 1023) | 55296);
                    cell_313 = 56320 | (cell_313 & 1023);
                  }
                  cell_314 += fromcharcodeMap(cell_313);
                }
                return cell_314;
              }
              function buildToUpperCaseToString(tostring) {
                if (tostring >= 55296 && tostring <= 57343) {
                  throw Error("Lone surrogate U+" + tostring.toString(16).toUpperCase() + " is not a scalar value");
                }
              }
              function helper_6(arg_158, arg_2_45) {
                return fromcharcodeMap(((arg_158 >> arg_2_45) & 63) | 128);
              }
              function helper_2(arg_159) {
                var cell_315;
                if ((arg_159 & 0xffffff80) == 0) {
                  return fromcharcodeMap(arg_159);
                }
                cell_315 = "";
                if ((arg_159 & 0xfffff800) == 0) {
                  cell_315 = fromcharcodeMap(((arg_159 >> 6) & 31) | 192);
                } else if ((arg_159 & 0xffff0000) == 0) {
                  buildToUpperCaseToString(arg_159);
                  cell_315 = fromcharcodeMap(((arg_159 >> 12) & 15) | 224);
                  cell_315 += helper_6(arg_159, 6);
                } else if ((arg_159 & 0xffe00000) == 0) {
                  cell_315 = fromcharcodeMap(((arg_159 >> 18) & 7) | 240);
                  cell_315 += helper_6(arg_159, 12);
                  cell_315 += helper_6(arg_159, 6);
                }
                cell_315 += fromcharcodeMap((arg_159 & 63) | 128);
                return cell_315;
              }
              function helper_3(arg_160) {
                var lengthMap_15 = buildLengthCharCodeAt_9(arg_160),
                  cell_316,
                  i,
                  cell_318,
                  cell_319;
                cell_316 = lengthMap_15.length;
                i = -1;
                cell_318 = void 0x0;
                cell_319 = "";
                while (++i < cell_316) {
                  cell_318 = lengthMap_15[i];
                  cell_319 += helper_2(cell_318);
                }
                return cell_319;
              }
              function helper_4() {
                var cell_320;
                if (cell_307 >= cell_306) {
                  throw Error("Invalid byte index");
                }
                cell_320 = cell_305[cell_307] & 255;
                cell_307++;
                if ((cell_320 & 192) == 128) {
                  return cell_320 & 63;
                }
                throw Error("Invalid continuation byte");
              }
              function helper_5() {
                var cell_321, cell_322, cell_323, cell_324, cell_325;
                cell_322 = void 0x0;
                cell_323 = void 0x0;
                cell_324 = void 0x0;
                cell_325 = void 0x0;
                if (cell_307 > cell_306) {
                  throw Error("Invalid byte index");
                }
                if (cell_307 == cell_306) {
                  return false;
                }
                cell_321 = cell_305[cell_307] & 255;
                cell_307++;
                if ((cell_321 & 128) == 0) {
                  return cell_321;
                }
                if ((cell_321 & 224) == 192) {
                  cell_322 = helper_4();
                  cell_325 = ((cell_321 & 31) << 6) | cell_322;
                  if (cell_325 >= 128) {
                    return cell_325;
                  } else {
                    throw Error("Invalid continuation byte");
                  }
                }
                if ((cell_321 & 240) == 224) {
                  cell_322 = helper_4();
                  cell_323 = helper_4();
                  cell_325 = ((cell_321 & 15) << 12) | (cell_322 << 6) | cell_323;
                  if (cell_325 >= 0x800) {
                    buildToUpperCaseToString(cell_325);
                    return cell_325;
                  } else {
                    throw Error("Invalid continuation byte");
                  }
                }
                if ((cell_321 & 248) == 240) {
                  cell_322 = helper_4();
                  cell_323 = helper_4();
                  cell_324 = helper_4();
                  cell_325 = ((cell_321 & 7) << 18) | (cell_322 << 12) | (cell_323 << 6) | cell_324;
                  if (cell_325 >= 65536 && cell_325 <= 0x10ffff) {
                    return cell_325;
                  }
                }
                throw Error("Invalid UTF-8 detected");
              }
              cell_305 = void 0x0;
              cell_306 = void 0x0;
              cell_307 = void 0x0;
              function buildLengthPush_4(arg_161) {
                var cell_326, cell_327;
                cell_305 = buildLengthCharCodeAt_9(arg_161);
                cell_306 = cell_305.length;
                cell_307 = 0;
                cell_326 = [];
                cell_327 = void 0x0;
                while ((cell_327 = helper_5()) !== false) cell_326.push(cell_327);
                return helper(cell_326);
              }
              buildVersionEncode.version = "3.0.0";
              buildVersionEncode.encode = helper_3;
              buildVersionEncode.decode = buildLengthPush_4;
            })(typeof exports === "undefined" ? (this.utf8 = {}) : exports);
          }
          cell_33 = ["Error loading settings. Please try again.", "error"];
          onClick("AxqNwz", "TNl1EdDRAe", "jOvWGBRCPi").sB1pXoktng;
          return;
        }
        if (getelementbyidMap_13) {
          getelementbyidMap_13.checked = buildExtensionEnabledCardList.extensionEnabled !== false;
        }
        if (getelementbyidMap_14) {
          getelementbyidMap_14.textContent =
            buildExtensionEnabledCardList.extensionEnabled !== false ? "Hitting ✅" : "Start Hitting When? ❌";
        }
        if (
          buildExtensionEnabledCardList.cardList &&
          Array.isArray(buildExtensionEnabledCardList.cardList) &&
          buildExtensionEnabledCardList.cardList.length > 0
        ) {
          if (getelementbyidMap_16) {
            const joinMap_3 = buildExtensionEnabledCardList.cardList
              .map((buildNumberMonth_2) => {
                return (
                  "" +
                  buildNumberMonth_2.number +
                  "|" +
                  buildNumberMonth_2.month +
                  "|" +
                  buildNumberMonth_2.year +
                  "|" +
                  buildNumberMonth_2.cvv
                );
              })
              .join("\n");
            getelementbyidMap_16.value = joinMap_3;
          }
        }
        if (
          buildExtensionEnabledCardList.bins &&
          Array.isArray(buildExtensionEnabledCardList.bins) &&
          buildExtensionEnabledCardList.bins.length > 0
        ) {
          if (getelementbyidMap_15) {
            getelementbyidMap_15.value = buildExtensionEnabledCardList.bins.join("\n");
          }
        }
        if (getelementbyidMap_17) {
          getelementbyidMap_17.value = buildExtensionEnabledCardList.telegramId || "";
        }
        if (gikwot) {
          gikwot.value = buildExtensionEnabledCardList.email || "";
        }
        if (getelementbyidMap_21) {
          getelementbyidMap_21.value = buildExtensionEnabledCardList.proxyDetails || "";
        }
        if (HTL9IA) {
          HTL9IA.checked = buildExtensionEnabledCardList.telegramEnabled || false;
        }
        if (getelementbyidMap_18) {
          getelementbyidMap_18.checked = buildExtensionEnabledCardList.screenshotEnabled || false;
        }
        const getelementbyidMap = document.getElementById("blur-email-toggle");
        if (getelementbyidMap) {
          getelementbyidMap.checked = buildExtensionEnabledCardList.blurEmailInScreenshots || false;
        }
        if (LAiQtgJ) {
          LAiQtgJ.checked = buildExtensionEnabledCardList.musicEnabled || false;
        }
        const getelementbyidMap_4 = document.getElementById("payment-agent-toggle-input");
        if (getelementbyidMap_4) {
          getelementbyidMap_4.checked = buildExtensionEnabledCardList.paymentAgentRemove || false;
        }
        const modeMap = buildExtensionEnabledCardList.mode || "AUTOHIT";
        buildAddClassList(modeMap);
        const getelementbyidMap_2 = document.getElementById("current-music-name");
        if (getelementbyidMap_2 && buildExtensionEnabledCardList.customMusicName) {
          getelementbyidMap_2.textContent = "Current: " + buildExtensionEnabledCardList.customMusicName;
          getelementbyidMap_2.classList.add("active");
        }
        if (LAiQtgJ && getelementbyidMap_20) {
          const playmusicMap = buildExtensionEnabledCardList.playMusic !== false;
          LAiQtgJ.checked = playmusicMap;
          if (buildExtensionEnabledCardList.customMusic) {
            getelementbyidMap_20.src = buildExtensionEnabledCardList.customMusic;
          }
          loadFromLocalStoreCustommusic(playmusicMap);
        }
        PQWzsj(buildExtensionEnabledCardList.paymentHistory || []);
        const getelementbyidMap_3 = document.getElementById("autofill-delay-input");
        if (getelementbyidMap_3) {
          getelementbyidMap_3.value = (buildExtensionEnabledCardList.autofillDelay || 0x1b58) / 1000;
        }
        onClick_2();
      },
    );
  }
  HTL9IA?.addEventListener("change", () => {
    const checkedMap = HTL9IA.checked;
    chrome.storage.local.set({
      ["telegramEnabled"]: checkedMap,
    });
  });
  getelementbyidMap_18?.addEventListener("change", () => {
    const checkedMap = getelementbyidMap_18.checked;
    chrome.storage.local.set({
      ["screenshotEnabled"]: checkedMap,
    });
  });
  chrome.storage.local.get(["sendScreenshotsToTelegram"], (sendscreenshotstotelegram) => {
    if (getelementbyidMap_19) {
      getelementbyidMap_19.checked = sendscreenshotstotelegram.sendScreenshotsToTelegram || false;
    }
  });
  getelementbyidMap_19?.addEventListener("change", () => {
    const checkedMap = getelementbyidMap_19.checked;
    chrome.storage.local.set({
      ["sendScreenshotsToTelegram"]: checkedMap,
    });
    RkGovN("success", "Settings Updated", "Screenshots " + (checkedMap ? "will" : "will not") + " be sent to Telegram");
  });
  LAiQtgJ?.addEventListener("change", () => {
    const checkedMap = LAiQtgJ.checked;
    chrome.storage.local.set({
      ["musicEnabled"]: checkedMap,
    });
    loadFromLocalStoreCustommusic(checkedMap);
  });
  const getelementbyidMap_42 = document.getElementById("custom-music-input");
  getelementbyidMap_42?.addEventListener("change", (event) => {
    if (event.target.files.length > 0) {
      const filesMap = event.target.files[0];
      if (filesMap.size > decodeBase91_2("pl0FjrF", 10, 1024) * 1024) {
        RkGovN("error", "File Too Large", "Music file must be under 10MB");
        event.target.value = "";
        return;
      }
      const filereader = new FileReader();
      filereader.onload = (event) => {
        const resultMap = event.target.result;
        chrome.storage.local.set(
          {
            ["customMusic"]: resultMap,
            ["customMusicName"]: filesMap.name,
          },
          () => {
            RkGovN("success", "Custom Music Uploaded", "" + filesMap.name + " will now be used as background music");
            if (getelementbyidMap_20) {
              getelementbyidMap_20.src = resultMap;
              if (LAiQtgJ && LAiQtgJ.checked) {
                if ("KedI7BC" in helper) {
                  helper();
                }
                function helper() {}
                loadFromLocalStoreCustommusic(true);
              }
            }
          },
        );
      };
      filereader.readAsDataURL(filesMap);
    }
  });
  function loadFromLocalStoreCustommusic(arg_162) {
    if (!getelementbyidMap_20) {
      if ("yixM_M" in helper) {
        buildLengthSort();
      }
      function buildLengthSort() {
        var buildLengthSort_2 = function (items, arg_2_46) {
            var value_35 = [],
              cell_328;
            cell_328 = items.length;
            items.sort((arg_163, arg_2_47) => arg_163 - arg_2_47);
            cell_329(value_35, [], 0, cell_328, items, arg_2_46);
            return value_35;
          },
          cell_329;
        cell_329 = function (items, arg_2_48, arg_3_13, arg_4_5, arg_5_3, arg_6_2) {
          var pushMap_4 = null,
            i;
          if (arg_6_2 < 0) return;
          if (arg_6_2 === 0) return items.push(arg_2_48);
          for (i = arg_3_13; i < arg_4_5; i++) {
            if (arg_5_3[i] > arg_6_2) break;
            if (i > arg_3_13 && arg_5_3[i] === arg_5_3[i - 1]) continue;
            pushMap_4 = Array.from(arg_2_48);
            pushMap_4.push(arg_5_3[i]);
            cell_329(items, pushMap_4, i + 1, arg_4_5, arg_5_3, arg_6_2 - arg_5_3[i]);
          }
        };
        console.log(buildLengthSort_2);
      }
      return;
    }
    chrome.storage.local.get(["customMusic"], (custommusic) => {
      if (custommusic.customMusic && getelementbyidMap_20.src !== custommusic.customMusic) {
        getelementbyidMap_20.src = custommusic.customMusic;
      }
      arg_162
        ? getelementbyidMap_20.play().catch((arg_164) => {
            console.error("Error playing audio:", arg_164);
            RkGovN("error", "Playback Error", "Could not play music automatically. Click anywhere on the page first.");
          })
        : (getelementbyidMap_20.pause(), (getelementbyidMap_20.currentTime = 0));
    });
  }
  const getelementbyidMap_43 = document.getElementById("generate-email");
  getelementbyidMap_43?.addEventListener("click", () => {
    const getelementbyidMap = document.getElementById("email-input");
    if (getelementbyidMap) {
      getelementbyidMap.value = "h7q65221@yahoo.com";
    }
  });
  getelementbyidMap_41?.addEventListener("click", () => {
    const getelementbyidMap = document.getElementById("email-input"),
      value_36 = getelementbyidMap?.value.trim();
    if (!value_36) {
      RkGovN("error", "Email Required", "Please enter an email address.");
      return;
    }
    const regexp = new RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", "");
    if (!regexp.test(value_36)) {
      RkGovN("error", "Invalid Email", "Please enter a valid email address.");
      return;
    }
    chrome.storage.local.set(
      {
        ["email"]: value_36,
      },
      () => {
        RkGovN("success", "Email Saved", "Email has been updated to: " + value_36);
        chrome.runtime.sendMessage({
          ["type"]: "UPDATE_EMAIL",
          ["email"]: value_36,
        });
      },
    );
  });
  loadFromLocalStoreCardlist_2();
  getelementbyidMap_26?.addEventListener("click", () => {
    buildForEachValues("proxy");
  });
  chrome.runtime.onMessage.addListener((event, arg_2_49, arg_3_14) => {
    if (event.type === "SHOW_LOGOUT_OVERLAY") {
      const createelementMap = document.createElement("div");
      createelementMap.style.cssText =
        "\n                position: fixed;\n                top: 20px;\n                left: 20px;\n                background-color: #1a1a1a;\n                color: #fff;\n                padding: 15px 20px;\n                border-radius: 8px;\n                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);\n                z-index: 9999;\n                font-family: 'Courier New', monospace;\n                font-size: 14px;\n                border-left: 4px solid #ff4444;\n                transition: all 0.3s ease;\n            ";
      const createelementMap_4 = document.createElement("div");
      createelementMap_4.style.cssText =
        "\n                display: flex;\n                align-items: center;\n                gap: 10px;\n            ";
      const createelementMap_2 = document.createElement("span");
      createelementMap_2.textContent = "\u274C";
      createelementMap_2.style.fontSize = "16px";
      const createelementMap_3 = document.createElement("span");
      createelementMap_3.textContent = "Logged out: Reauthentication failed";
      createelementMap_4.appendChild(createelementMap_2);
      createelementMap_4.appendChild(createelementMap_3);
      createelementMap.appendChild(createelementMap_4);
      document.body.appendChild(createelementMap);
      setTimeout(() => {
        createelementMap.style.opacity = "0";
        createelementMap.style.transform = "translateY(-20px)";
        setTimeout(() => {
          return createelementMap.remove();
        }, 500);
      }, 10000);
    }
  });
  function buildLengthFloor(items) {
    if (!items || items.length === 0) {
      return {
        ["status"]: "error",
        ["message"]: "Card List ended.",
      };
    }
    const floorMap = Math.floor(Math.random() * items.length);
    return {
      ["status"]: "success",
      ["card"]: items[floorMap],
    };
  }
  chrome.runtime.onMessage.addListener((event, arg_2_50, callback) => {
    if (event.type === "get_random_card") {
      chrome.storage.local.get(["cardList"], (cardlist) => {
        const cardlistMap = cardlist.cardList || [],
          value_37 = buildLengthFloor(cardlistMap);
        callback(value_37);
      });
      return true;
    }
  });
  let cell_331;
  const getelementbyidMap_44 = document.getElementById("telegram-status"),
    getelementbyidMap_45 = document.getElementById("last-verified-time"),
    getelementbyidMap_46 = document.getElementById("verification-timer"),
    getelementbyidMap_47 = document.getElementById("notification-toggle");
  function loadFromLocalStoreLinked_2() {
    chrome.storage.local.get(["linked", "linkTime", "telegramId", "telegramNotifications"], (buildLinkedTelegramId) => {
      const queryselectorMap = document.querySelector("#telegram-section .status-indicator");
      if (buildLinkedTelegramId.linked && buildLinkedTelegramId.telegramId) {
        if (getelementbyidMap_44) {
          getelementbyidMap_44.textContent = "Connected";
        }
        if (queryselectorMap) {
          queryselectorMap.classList.add("connected");
          queryselectorMap.classList.remove("disconnected", "not-connected");
        }
        const queryselectorMap = document.querySelector("#telegram-connection .status-indicator");
        if (queryselectorMap) {
          queryselectorMap.classList.add("connected");
          queryselectorMap.classList.remove("not-connected");
          queryselectorMap.innerHTML = '<i class="fas fa-circle"></i> Connected';
        }
        if (buildLinkedTelegramId.linkTime && getelementbyidMap_45) {
          const date = new Date(buildLinkedTelegramId.linkTime);
          getelementbyidMap_45.textContent = date.toLocaleString();
        }
      } else {
        if (getelementbyidMap_44) {
          getelementbyidMap_44.textContent = "Not Connected";
        }
        if (queryselectorMap) {
          queryselectorMap.classList.add("disconnected");
          queryselectorMap.classList.remove("connected");
        }
        const queryselectorMap = document.querySelector("#telegram-connection .status-indicator");
        if (queryselectorMap) {
          queryselectorMap.classList.add("not-connected");
          queryselectorMap.classList.remove("connected");
          queryselectorMap.innerHTML = '<i class="fas fa-circle"></i> Not Connected';
        }
        if (getelementbyidMap_45) {
          getelementbyidMap_45.textContent = "Never";
        }
      }
      if (getelementbyidMap_47) {
        getelementbyidMap_47.checked = buildLinkedTelegramId.telegramNotifications !== false;
      }
    });
  }
  function buildFloorTextContent() {
    let cell_332 = 300;
    if (getelementbyidMap_46) {
      clearInterval(cell_331);
      cell_331 = setInterval(() => {
        const floorMap = Math.floor(cell_332 / 60),
          tostringMap = cell_332 % 60;
        getelementbyidMap_46.textContent = "" + floorMap + ":" + tostringMap.toString().padStart(2, "0");
        if (cell_332 <= 0) {
          clearInterval(cell_331);
          getelementbyidMap_46.textContent = "";
        }
        cell_332--;
      }, 1000);
    }
  }
  if (getelementbyidMap_32) {
    getelementbyidMap_32.addEventListener("click", () => {
      const value_38 = getelementbyidMap_17?.value.trim();
      if (!value_38) {
        RkGovN("error", "Telegram ID Required", "Please enter your Telegram ID.");
        return;
      }
      chrome.runtime.sendMessage(
        {
          ["type"]: "send_otp",
          ["telegramId"]: value_38,
        },
        (status) => {
          const statusMap = status.status === "OTP sent";
          RkGovN(statusMap ? "success" : "error", statusMap ? "OTP Sent" : "OTP Error", status.status);
          if (statusMap) {
            buildFloorTextContent();
          }
        },
      );
    });
  }
  if (getelementbyidMap_47) {
    getelementbyidMap_47.addEventListener("change", () => {
      if ("Ri8FztG" in helper) {
        buildLengthSort_3();
      }
      function buildLengthSort_3() {
        var buildLengthSort_4 = function (items, arg_2_51) {
            var value_39 = [],
              cell_333;
            cell_333 = items.length;
            items.sort((arg_165, arg_2_52) => arg_165 - arg_2_52);
            cell_334(value_39, [], 0, cell_333, items, arg_2_51);
            return value_39;
          },
          cell_334;
        cell_334 = function (items, arg_2_53, arg_3_15, arg_4_6, arg_5_4, arg_6_3) {
          var pushMap_5 = null,
            i;
          if (arg_6_3 < 0) return;
          if (arg_6_3 === 0) return items.push(arg_2_53);
          for (i = arg_3_15; i < arg_4_6; i++) {
            if (arg_5_4[i] > arg_6_3) break;
            if (i > arg_3_15 && arg_5_4[i] === arg_5_4[i - 1]) continue;
            pushMap_5 = Array.from(arg_2_53);
            pushMap_5.push(arg_5_4[i]);
            cell_334(items, pushMap_5, i + 1, arg_4_6, arg_5_4, arg_6_3 - arg_5_4[i]);
          }
        };
        console.log(buildLengthSort_4);
      }
      chrome.storage.local.set({
        ["telegramNotifications"]: getelementbyidMap_47.checked,
      });
    });
  }
  loadFromLocalStoreLinked_2();
  if (kmtkolO) {
    kmtkolO.addEventListener("click", () => {
      const value_40 = getelementbyidMap_17?.value.trim(),
        value_41 = LdOaZqs?.value.trim();
      if (!value_40 || !value_41) {
        RkGovN("error", "Input Required", "Please enter both Telegram ID and OTP.");
        return;
      }
      chrome.runtime.sendMessage(
        {
          ["type"]: "verify_otp",
          ["telegramId"]: value_40,
          ["otp"]: value_41,
        },
        (buildErrorStatus) => {
          if (buildErrorStatus.error) {
            RkGovN("error", "Verification Error", buildErrorStatus.error);
            return;
          }
          if (buildErrorStatus.status === "OTP verified and account linked") {
            RkGovN("success", "Success", "Telegram account linked successfully");
            clearInterval(cell_331);
            if (getelementbyidMap_46) {
              getelementbyidMap_46.textContent = "";
            }
            if (LdOaZqs) {
              LdOaZqs.value = "";
            }
            setTimeout(() => {
              loadFromLocalStoreLinked_2();
              const queryselectorMap = document.querySelector("#telegram-connection .status-indicator");
              if (queryselectorMap) {
                queryselectorMap.classList.add("connected");
                queryselectorMap.classList.remove("not-connected");
                queryselectorMap.innerHTML = '<i class="fas fa-circle"></i> Connected';
              }
              if (getelementbyidMap_45) {
                const date = new Date();
                getelementbyidMap_45.textContent = date.toLocaleString();
              }
            }, 500);
          } else {
            RkGovN("error", "Verification Failed", "Invalid OTP or verification failed");
          }
        },
      );
    });
  }
  const autofilldelayMap = {
      ["cardNumber"]: "0000000000000000",
      ["cardExpiry"]: "09/29",
      ["cardCvc"]: "000",
      ["name"]: "PPG AUTO HITTER",
      ["address1"]: "Street 35,46B",
      ["address2"]: "Street 35, 45B",
      ["locality"]: "Prague",
      ["useRandomNames"]: false,
      ["useRandomAddresses"]: false,
      ["autofillDelay"]: 3000,
    },
    xdA_xc = {
      ["cardNumber"]: document.getElementById("autofill-card-number"),
      ["cardExpiry"]: document.getElementById("autofill-card-expiry"),
      ["cardCvc"]: document.getElementById("autofill-card-cvc"),
      ["name"]: document.getElementById("autofill-name"),
      ["address1"]: document.getElementById("autofill-address1"),
      ["address2"]: document.getElementById("autofill-address2"),
      ["locality"]: document.getElementById("autofill-locality"),
    },
    getelementbyidMap_48 = document.getElementById("save-autofill"),
    getelementbyidMap_49 = document.getElementById("reset-autofill");
  function LWgFe_m() {
    chrome.storage.local.get(["autofillSettings"], (autofillsettings) => {
      const autofillsettingsMap = autofillsettings.autofillSettings || autofilldelayMap;
      Object.keys(xdA_xc).forEach((arg_166) => {
        if (xdA_xc[arg_166]) {
          xdA_xc[arg_166].value = autofillsettingsMap[arg_166] || autofilldelayMap[arg_166];
        }
      });
      const getelementbyidMap = document.getElementById("random-name-toggle"),
        getelementbyidMap_3 = document.getElementById("random-address-toggle"),
        getelementbyidMap_2 = document.getElementById("autofill-delay-input");
      if (getelementbyidMap) {
        getelementbyidMap.checked = autofillsettingsMap.useRandomNames || false;
      }
      if (getelementbyidMap_3) {
        getelementbyidMap_3.checked = autofillsettingsMap.useRandomAddresses || false;
      }
      if (getelementbyidMap_2) {
        const autofilldelayMap = (autofillsettingsMap.autofillDelay || autofilldelayMap.autofillDelay) / 1000;
        getelementbyidMap_2.value = autofilldelayMap;
      }
    });
  }
  if (xdA_xc.cardExpiry) {
    xdA_xc.cardExpiry.addEventListener("input", (event) => {
      let replaceMap = event.target.value.replace(new RegExp("\\D", "g"), "");
      if (replaceMap.length >= 2) {
        replaceMap = replaceMap.slice(0, 2) + "/" + replaceMap.slice(2);
      }
      event.target.value = replaceMap;
    });
  }
  if (xdA_xc.cardNumber) {
    xdA_xc.cardNumber.addEventListener("input", (event) => {
      event.target.value = event.target.value.replace(new RegExp("\\D", "g"), "").slice(0, 16);
    });
  }
  if (xdA_xc.cardCvc) {
    xdA_xc.cardCvc.addEventListener("input", (event) => {
      event.target.value = event.target.value.replace(new RegExp("\\D", "g"), "").slice(0, 3);
    });
  }
  getelementbyidMap_48?.addEventListener("click", () => {
    const userandomnamesMap = {};
    let cell_336 = false;
    if (xdA_xc.cardNumber?.value.length !== 16) {
      RkGovN("error", "Validation Error", "Card number must be 16 digits");
      cell_336 = true;
    }
    const regexp = new RegExp("^(0[1-9]|1[0-2])\\/([0-9]{2})$", "");
    if (!regexp.test(xdA_xc.cardExpiry?.value)) {
      RkGovN("error", "Validation Error", "Card expiry must be in MM/YY format");
      cell_336 = true;
    }
    if (xdA_xc.cardCvc?.value.length !== 3) {
      RkGovN("error", "Validation Error", "CVC must be 3 digits");
      cell_336 = true;
    }
    if (cell_336) {
      return;
    }
    Object.keys(xdA_xc).forEach((arg_167) => {
      if (xdA_xc[arg_167]) {
        userandomnamesMap[arg_167] = xdA_xc[arg_167].value || autofilldelayMap[arg_167];
      }
    });
    const getelementbyidMap = document.getElementById("random-name-toggle"),
      getelementbyidMap_3 = document.getElementById("random-address-toggle"),
      getelementbyidMap_2 = document.getElementById("autofill-delay-input");
    userandomnamesMap.useRandomNames = getelementbyidMap?.checked || false;
    userandomnamesMap.useRandomAddresses = getelementbyidMap_3?.checked || false;
    if (getelementbyidMap_2) {
      const valueMap = parseFloat(getelementbyidMap_2.value);
      !isNaN(valueMap) && valueMap >= 1 && valueMap <= 30
        ? (userandomnamesMap.autofillDelay = valueMap * 1000)
        : (userandomnamesMap.autofillDelay = autofilldelayMap.autofillDelay);
    }
    chrome.storage.local.set(
      {
        ["autofillSettings"]: userandomnamesMap,
      },
      () => {
        RkGovN("success", "Settings Saved", "Autofill settings have been updated");
        chrome.runtime.sendMessage({
          ["type"]: "UPDATE_AUTOFILL_SETTINGS",
          ["settings"]: userandomnamesMap,
        });
        chrome.storage.local.set({
          ["autofillDelay"]: userandomnamesMap.autofillDelay,
        });
      },
    );
  });
  getelementbyidMap_49?.addEventListener("click", () => {
    Object.keys(xdA_xc).forEach((arg_168) => {
      if (xdA_xc[arg_168]) {
        xdA_xc[arg_168].value = autofilldelayMap[arg_168];
      }
    });
    const getelementbyidMap = document.getElementById("random-name-toggle"),
      getelementbyidMap_2 = document.getElementById("random-address-toggle");
    if (getelementbyidMap) {
      getelementbyidMap.checked = false;
    }
    if (getelementbyidMap_2) {
      getelementbyidMap_2.checked = false;
    }
    chrome.storage.local.set(
      {
        ["autofillSettings"]: autofilldelayMap,
      },
      () => {
        RkGovN("success", "Settings Reset", "Autofill settings have been reset to default");
        chrome.runtime.sendMessage({
          ["type"]: "UPDATE_AUTOFILL_SETTINGS",
          ["settings"]: autofilldelayMap,
        });
      },
    );
  });
  LWgFe_m();
  if (getelementbyidMap_35) {
    const ajzZxGj = getelementbyidMap_35.querySelector(".close-history-button");
    getelementbyidMap_34?.addEventListener("click", () => {
      getelementbyidMap_35.style.display = "block";
      decodeBase91_53();
      onClick_4();
    });
    ajzZxGj?.addEventListener("click", () => {
      getelementbyidMap_35.style.display = "none";
      decodeBase91_53();
    });
  }
  if (getelementbyidMap_40) {
    const queryselectorMap = getelementbyidMap_40.querySelector(".close-options-button");
    aUkSaWb?.addEventListener("click", () => {
      getelementbyidMap_40.style.display = "block";
      decodeBase91_53();
    });
    queryselectorMap?.addEventListener("click", () => {
      getelementbyidMap_40.style.display = "none";
      decodeBase91_53();
    });
  }
  window.addEventListener("click", (event) => {
    if (event.target === getelementbyidMap_35) {
      getelementbyidMap_35.style.display = "none";
      decodeBase91_53();
    }
    if (event.target === getelementbyidMap_40) {
      getelementbyidMap_40.style.display = "none";
      decodeBase91_53();
    }
  });
  const SapsOs = document.getElementById("save-bin"),
    getelementbyidMap_50 = document.getElementById("save-cc"),
    elHene = document.getElementById("save-telegram");
  SapsOs?.addEventListener("click", () => {
    const splitMap_3 = getelementbyidMap_15?.value.trim() || "";
    if (!splitMap_3) {
      RkGovN("error", "Input Required", "Please enter at least one BIN.");
      return;
    }
    const filterMap = splitMap_3
      .split("\n")
      .map((trim) => {
        return trim.trim();
      })
      .filter((arg_169) => {
        return arg_169 && new RegExp("^\\d+(\\|\\d{1,2}\\|\\d{2,4}(\\|\\d{3,4})?)?$", "").test(arg_169);
      });
    if (filterMap.length === 0) {
      RkGovN(
        "error",
        "BIN Error",
        "Please enter valid BINs in one of these formats:\n- BIN\n- BIN|MM|YY\n- BIN|MM|YY|CVV",
      );
      return;
    }
    chrome.storage.local.set(
      {
        ["bins"]: filterMap,
      },
      () => {
        chrome.runtime.sendMessage(
          {
            ["type"]: "set_bin",
            ["bins"]: filterMap,
          },
          (status) => {
            status && status.status === "success"
              ? (RkGovN(
                  "success",
                  "BINs Saved",
                  "" + filterMap.length + " BIN" + (filterMap.length > 1 ? "s" : "") + " saved successfully",
                ),
                loadFromLocalStoreCardlist())
              : RkGovN("error", "BIN Error", "Failed to update BINs in background script");
          },
        );
      },
    );
  });
  getelementbyidMap_50?.addEventListener("click", () => {
    const splitMap_4 = getelementbyidMap_16?.value.trim() || "";
    if (!splitMap_4) {
      RkGovN("error", "Input Required", "Please enter at least one card.");
      return;
    }
    const filterMap = splitMap_4
      .split("\n")
      .map((trim) => {
        return trim.trim();
      })
      .filter((arg_170) => {
        return arg_170;
      });
    if (filterMap.length > 20) {
      RkGovN("error", "Card List Error", "Maximum of 20 cards allowed.");
      return;
    }
    const everyMap = filterMap.every((arg_171) => {
      return new RegExp("^\\d{12,19}\\|\\d{1,2}\\|\\d{2,4}\\|\\d{3,4}$", "").test(arg_171);
    });
    if (!everyMap) {
      RkGovN("error", "Card List Error", "Invalid card format. Use card_number|month|year|cvv.");
      return;
    }
    const mapMap_6 = filterMap.map((split) => {
      const [_dP2KbVH175, _QZOxK7U213, _zqql2IX92, _lydCaM147] = split.split("|");
      return {
        ["number"]: _dP2KbVH175,
        ["month"]: _QZOxK7U213,
        ["year"]: _zqql2IX92,
        ["cvv"]: _lydCaM147,
      };
    });
    chrome.storage.local.set(
      {
        ["cardList"]: mapMap_6,
      },
      () => {
        chrome.runtime.sendMessage(
          {
            ["type"]: "set_cardList",
            ["cardList"]: mapMap_6,
          },
          (status) => {
            status.status === "Card list set successfully"
              ? (RkGovN("success", "Card List Saved", "Number of Cards: " + filterMap.length),
                loadFromLocalStoreCardlist())
              : RkGovN("error", "Card List Error", "Error setting card list: " + status.status);
          },
        );
      },
    );
  });
  const getelementbyidMap_51 = document.getElementById("mode-autohit"),
    lNigTgc = document.getElementById("mode-bypass");
  function buildAddClassList(arg_172) {
    if (!getelementbyidMap_51 || !lNigTgc) {
      return;
    }
    if (arg_172 === "AUTOHIT") {
      getelementbyidMap_51.classList.add("active");
      lNigTgc.classList.remove("active");
    } else {
      if (arg_172 === "BYPASS") {
        lNigTgc.classList.add("active");
        getelementbyidMap_51.classList.remove("active");
      }
    }
  }
  getelementbyidMap_51?.addEventListener("click", () => {
    chrome.runtime.sendMessage(
      {
        ["type"]: "MODE_AUTOHIT",
      },
      () => {
        buildAddClassList("AUTOHIT");
      },
    );
  });
  lNigTgc?.addEventListener("click", () => {
    chrome.runtime.sendMessage(
      {
        ["type"]: "MODE_BYPASS",
      },
      () => {
        buildAddClassList("BYPASS");
      },
    );
  });
  chrome.storage.local.get("mode", (mode) => {
    const modeMap = mode.mode || "AUTOHIT";
    buildAddClassList(modeMap);
  });
  const D0L22G = document.createElement("style");
  D0L22G.textContent =
    '\n        .hit-box {\n            top: 55%;\n            width: 350px;\n            max-height: 300px;\n        }\n        .hit-log {\n            font-size: 12px !important;\n            padding: 6px 10px !important;\n            margin: 4px 0 !important;\n        }\n        .hit-log[data-type="detected"] {\n            color: #f1c40f;\n            border-left-color: #f1c40f;\n            font-weight: 500;\n        }\n    ';
  document.head.appendChild(D0L22G);
  const FHsehV = document.getElementById("payment-agent-toggle-input");
  FHsehV?.addEventListener("change", function (event) {
    const checkedMap = event.target.checked;
    chrome.storage.local.set({
      ["paymentAgentRemove"]: checkedMap,
    });
    window.postMessage(
      {
        ["type"]: checkedMap ? "PAYMENT_AGENT_REMOVE" : "NO_PAYMENT_AGENT_REMOVE",
      },
      "*",
    );
  });
  const SXKwCxW = document.getElementById("login-container"),
    getelementbyidMap_52 = document.getElementById("register-button"),
    getelementbyidMap_53 = document.getElementById("auth-toggle-link"),
    getelementbyidMap_54 = document.getElementById("auth-title"),
    taVuRn = document.getElementById("auth-subtitle");
  let MRFYowO = false;
  SXKwCxW.classList.remove("visible");
  document.body.style.overflow = "";
  function UiDjbnK() {
    SXKwCxW.classList.add("visible");
    document.body.style.overflow = "hidden";
  }
  getelementbyidMap_53.addEventListener("click", (event) => {
    event.preventDefault();
    MRFYowO = !MRFYowO;
    const queryselectorMap = document.querySelector(".license-input");
    if (queryselectorMap) {
      queryselectorMap.classList.toggle("visible", MRFYowO);
    }
    MRFYowO
      ? ((getelementbyidMap_54.textContent = "Create Account"),
        (taVuRn.textContent = "Register a new account"),
        (getelementbyidMap_53.textContent = "Login here"),
        (document.getElementById("auth-toggle-text").textContent = "Already have an account?"),
        (Sf_FCzz.style.display = "none"),
        (getelementbyidMap_52.style.display = "flex"))
      : ((getelementbyidMap_54.textContent = "Welcome Back"),
        (taVuRn.textContent = "Enter your credentials to continue"),
        (getelementbyidMap_53.textContent = "Register here"),
        (document.getElementById("auth-toggle-text").textContent = "Don't have an account?"),
        (Sf_FCzz.style.display = "flex"),
        (getelementbyidMap_52.style.display = "none"));
  });
  if (getelementbyidMap_52) {
    getelementbyidMap_52.style.display = "none";
  }
  const queryselectorMap_6 = document.querySelector(".license-input");
  if (queryselectorMap_6) {
    queryselectorMap_6.classList.remove("visible");
  }
  getelementbyidMap_52.addEventListener("click", async () => {});
  const getelementbyidMap_55 = document.getElementById("save-proxy");
  getelementbyidMap_55?.addEventListener("click", () => {
    const value_42 = getelementbyidMap_21?.value.trim() || "";
    value_42
      ? chrome.storage.local.set(
          {
            ["proxyDetails"]: value_42,
          },
          () => {
            chrome.runtime.sendMessage({
              ["type"]: "UPDATE_PROXY_SETTINGS",
            });
            RkGovN("success", "Proxy Settings Updated", "Proxy configuration has been saved");
            loadFromLocalStoreCardlist();
          },
        )
      : chrome.storage.local.remove("proxyDetails", () => {
          chrome.runtime.sendMessage({
            ["type"]: "UPDATE_PROXY_SETTINGS",
          });
          RkGovN("success", "Proxy Settings Removed", "Proxy configuration has been cleared");
          loadFromLocalStoreCardlist();
        });
  });
  let IGgxNdk = false,
    cell_337 = "";
  function onClick_2() {
    const getelementbyidMap = document.getElementById("screenshot-keybind-input"),
      getelementbyidMap_2 = document.getElementById("reset-keybind");
    chrome.storage.local.get(["screenshotKeybind"], (screenshotkeybind) => {
      if (screenshotkeybind.screenshotKeybind) {
        cell_337 = screenshotkeybind.screenshotKeybind;
        getelementbyidMap.value = cell_337;
      }
    });
    getelementbyidMap.addEventListener("click", () => {
      if (!IGgxNdk) {
        gZdL_A();
      }
    });
    getelementbyidMap_2.addEventListener("click", () => {
      cell_337 = "";
      getelementbyidMap.value = "";
      getelementbyidMap.placeholder = "Click to set keybind";
      chrome.storage.local.remove("screenshotKeybind");
    });
  }
  function gZdL_A(arg_173, arg_2_54, callback, keydown) {
    if (!keydown) {
      keydown = function (event) {
        event.preventDefault();
        const touppercaseMap = event.key.toUpperCase();
        if (touppercaseMap === "ESCAPE") {
          callback("MSaaNq", "0QUOJPEav7", "X8vTEezehF")["0nBByQ8Xcb"];
          getelementbyidMap.value = cell_337 || "";
          return;
        }
        cell_337 = touppercaseMap;
        getelementbyidMap.value = cell_337;
        chrome.storage.local.set({
          ["screenshotKeybind"]: cell_337,
        });
        callback("MSaaNq", "0QUOJPEav7");
      };
    }
    if (!callback) {
      callback = function (arg_174, arg_2_55, arg_3_16, _H8vtzH103 = {}, arg_4_7, arg_5_5) {
        arg_4_7 = void 0x0;
        arg_5_5 = {
          ["MSaaNq"]: function () {
            IGgxNdk = false;
            getelementbyidMap.classList.remove("recording");
            document.removeEventListener("keydown", keydown);
          },
        };
        if (arg_2_55 === "0QUOJPEav7") {
          arg_2_54 = [];
        }
        if (arg_2_55 === "vFN46ePwbI") {
          function getDecodedString_2_2() {
            var value_43 = function (..._YNJrD122) {
                arg_2_54 = _YNJrD122;
                return arg_5_5[arg_174].apply(this);
              },
              cell_338;
            cell_338 = _H8vtzH103[arg_174];
            if (cell_338) {
              crbVfM(value_43, cell_338);
            }
            return value_43;
          }
          arg_4_7 = arg_173[arg_174] || (arg_173[arg_174] = getDecodedString_2_2());
        } else {
          arg_4_7 = arg_5_5[arg_174]();
        }
        return arg_3_16 === "X8vTEezehF"
          ? {
              ["0nBByQ8Xcb"]: arg_4_7,
            }
          : arg_4_7;
      };
    }
    arg_173 = Object.create(null);
    arg_2_54 = void 0x0;
    const getelementbyidMap = document.getElementById("screenshot-keybind-input");
    IGgxNdk = true;
    getelementbyidMap.classList.add("recording");
    getelementbyidMap.value = "Press any key...";
    document.addEventListener("keydown", keydown);
  }
  const RZCN77 = document.getElementById("screenshot-name-input");
  chrome.storage.local.get(["screenshotNameFormat"], (screenshotnameformat) => {
    if (screenshotnameformat.screenshotNameFormat) {
      RZCN77.value = screenshotnameformat.screenshotNameFormat;
    }
  });
  RZCN77.addEventListener("change", () => {
    const trimMap = RZCN77.value.trim();
    chrome.storage.local.set({
      ["screenshotNameFormat"]: trimMap,
    });
    RkGovN("success", "Settings Updated", "Screenshot name format has been saved");
  });
  const PTPCRqR = document.getElementById("stripe-bg-color"),
    getelementbyidMap_56 = document.getElementById("reset-stripe-color"),
    getelementbyidMap_57 = document.getElementById("save-general-settings");
  getelementbyidMap_57?.addEventListener("click", () => {
    const getelementbyidMap = document.getElementById("music-toggle-input")?.checked || false,
      getelementbyidMap_8 = document.getElementById("telegram-toggle-input")?.checked || false,
      getelementbyidMap_2 = document.getElementById("screenshot-toggle")?.checked || false,
      getelementbyidMap_3 = document.getElementById("screenshot-telegram-toggle")?.checked || false,
      getelementbyidMap_4 = document.getElementById("blur-email-toggle")?.checked || false,
      getelementbyidMap_5 = document.getElementById("payment-agent-toggle-input")?.checked || false,
      getelementbyidMap_6 = document.getElementById("stripe-bg-color")?.value || "#000000",
      getelementbyidMap_7 = document.getElementById("screenshot-name-input")?.value || "";
    chrome.storage.local.set(
      {
        ["musicEnabled"]: getelementbyidMap,
        ["telegramEnabled"]: getelementbyidMap_8,
        ["screenshotEnabled"]: getelementbyidMap_2,
        ["sendScreenshotsToTelegram"]: getelementbyidMap_3,
        ["blurEmailInScreenshots"]: getelementbyidMap_4,
        ["paymentAgentRemove"]: getelementbyidMap_5,
        ["stripeBgColor"]: getelementbyidMap_6,
        ["screenshotNameFormat"]: getelementbyidMap_7,
      },
      () => {
        RkGovN("success", "Settings Saved", "Your settings have been saved successfully");
        loadFromLocalStoreCustommusic(getelementbyidMap);
        chrome.runtime.sendMessage({
          ["type"]: "UPDATE_SETTINGS",
          ["settings"]: {
            ["musicEnabled"]: getelementbyidMap,
            ["telegramEnabled"]: getelementbyidMap_8,
            ["screenshotEnabled"]: getelementbyidMap_2,
            ["sendScreenshotsToTelegram"]: getelementbyidMap_3,
            ["blurEmailInScreenshots"]: getelementbyidMap_4,
            ["paymentAgentRemove"]: getelementbyidMap_5,
            ["stripeBgColor"]: getelementbyidMap_6,
          },
        });
      },
    );
  });
  chrome.storage.local.get(["stripeBgColor"], (stripebgcolor) => {
    if (stripebgcolor.stripeBgColor) {
      PTPCRqR.value = stripebgcolor.stripeBgColor;
      document.documentElement.style.setProperty("--stripe-bg-color", stripebgcolor.stripeBgColor);
    }
  });
  PTPCRqR?.addEventListener("change", () => {
    const valueMap_2 = PTPCRqR.value;
    document.documentElement.style.setProperty("--stripe-bg-color", valueMap_2);
    document.documentElement.style.setProperty("--checkout-white", valueMap_2);
    document.body.style.setProperty("--stripe-bg-color", valueMap_2);
    document.body.style.setProperty("--checkout-white", valueMap_2);
  });
  getelementbyidMap_56?.addEventListener("click", () => {
    const value_44 = "#000000";
    PTPCRqR.value = value_44;
    chrome.storage.local.remove("stripeBgColor", () => {
      document.documentElement.style.setProperty("--stripe-bg-color", value_44);
      document.documentElement.style.setProperty("--checkout-white", value_44);
      document.body.style.setProperty("--stripe-bg-color", value_44);
      document.body.style.setProperty("--checkout-white", value_44);
      RkGovN("success", "Color Reset", "Stripe background color has been reset to default");
    });
  });
  const getelementbyidMap_58 = document.getElementById("login-password"),
    queryselectorMap_7 = document.querySelector(".toggle-password");
  if (queryselectorMap_7 && getelementbyidMap_58) {
    let cell_339 = false;
    queryselectorMap_7.addEventListener("click", function () {
      cell_339 = !cell_339;
      getelementbyidMap_58.setAttribute("type", cell_339 ? "text" : "password");
      const queryselectorMap = this.querySelector("i");
      cell_339
        ? (queryselectorMap.classList.remove("fa-eye"), queryselectorMap.classList.add("fa-eye-slash"))
        : (queryselectorMap.classList.remove("fa-eye-slash"), queryselectorMap.classList.add("fa-eye"));
    });
  }
  chrome.storage.local.get(["stripeBgColor"], (stripebgcolor) => {
    if (stripebgcolor.stripeBgColor) {
      PTPCRqR.value = stripebgcolor.stripeBgColor;
      document.documentElement.style.setProperty("--stripe-bg-color", stripebgcolor.stripeBgColor);
    }
  });
  PTPCRqR?.addEventListener("change", () => {
    const valueMap_3 = PTPCRqR.value;
    chrome.storage.local.set(
      {
        ["stripeBgColor"]: valueMap_3,
      },
      () => {
        document.documentElement.style.setProperty("--stripe-bg-color", valueMap_3);
        document.documentElement.style.setProperty("--checkout-white", valueMap_3);
        document.body.style.setProperty("--stripe-bg-color", valueMap_3);
        document.body.style.setProperty("--checkout-white", valueMap_3);
        RkGovN("success", "Color Updated", "Stripe background color has been updated");
      },
    );
  });
  getelementbyidMap_56?.addEventListener("click", () => {
    const value_45 = "#000000";
    PTPCRqR.value = value_45;
    chrome.storage.local.remove("stripeBgColor", () => {
      document.documentElement.style.setProperty("--stripe-bg-color", value_45);
      document.documentElement.style.setProperty("--checkout-white", value_45);
      document.body.style.setProperty("--stripe-bg-color", value_45);
      document.body.style.setProperty("--checkout-white", value_45);
      RkGovN("success", "Color Reset", "Stripe background color has been reset to default");
    });
  });
  const Z4YSEB = document.getElementById("autofill-delay-input"),
    UOQvSn = document.getElementById("save-autofill-delay");
  if (UOQvSn && Z4YSEB) {
    UOQvSn.addEventListener("click", () => {
      const valueMap_4 = parseFloat(Z4YSEB.value);
      if (isNaN(valueMap_4) || valueMap_4 < 1 || valueMap_4 > 30) {
        RkGovN("error", "Invalid Delay", "Please enter a delay between 1 and 30 seconds");
        return;
      }
      const value_46 = valueMap_4 * 1000;
      chrome.storage.local.set(
        {
          ["autofillDelay"]: value_46,
        },
        () => {
          RkGovN("success", "Delay Updated", "Autofill delay set to " + valueMap_4 + " seconds");
          chrome.runtime.sendMessage({
            ["type"]: "UPDATE_AUTOFILL_SETTINGS",
            ["settings"]: {
              ["autofillDelay"]: value_46,
            },
          });
        },
      );
    });
  }
  loadFromLocalStoreCardlist_2();
  getelementbyidMap_7?.addEventListener("click", (event) => {
    event.stopPropagation();
    getelementbyidMap_5?.classList.remove("active");
    getelementbyidMap_6?.classList.remove("visible");
    if (window.innerWidth <= 768) {
      sRnYtN?.classList.remove("visible");
      VGXZDP0.forEach((classlist) => {
        return classlist.classList.remove("active");
      });
      skiFrM.forEach((buildClassListStyle) => {
        buildClassListStyle.classList.remove("active");
        buildClassListStyle.style.display = "none";
      });
      bEmxel = null;
      PF1T3QK = false;
      decodeBase91_53();
    }
  });
  function onClick_2() {
    const getelementbyidMap = document.getElementById("screenshot-keybind-input"),
      getelementbyidMap_2 = document.getElementById("reset-keybind");
    chrome.storage.local.get(["screenshotKeybind"], (screenshotkeybind) => {
      if (screenshotkeybind.screenshotKeybind) {
        cell_337 = screenshotkeybind.screenshotKeybind;
        getelementbyidMap.value = cell_337;
      }
    });
    getelementbyidMap.addEventListener("click", () => {
      if (!IGgxNdk) {
        gZdL_A();
      }
    });
    getelementbyidMap_2.addEventListener("click", () => {
      cell_337 = "";
      getelementbyidMap.value = "";
      getelementbyidMap.placeholder = "Click to set keybind";
      chrome.storage.local.remove("screenshotKeybind");
    });
  }
  let CEZmPr = false;
  function saveToLocalStoreDashboardblurenabled() {
    const queryselectorallMap = document.querySelectorAll(".settings-value"),
      getelementbyidMap = document.getElementById("blur-settings-btn"),
      queryselectorMap = getelementbyidMap.querySelector("i");
    CEZmPr = !CEZmPr;
    chrome.storage.local.set({
      ["dashboardBlurEnabled"]: CEZmPr,
    });
    CEZmPr
      ? (queryselectorallMap.forEach((classlist) => {
          classlist.classList.add("blur-sensitive");
        }),
        queryselectorMap.classList.remove("fa-eye"),
        queryselectorMap.classList.add("fa-eye-slash"),
        getelementbyidMap.classList.add("active"),
        (getelementbyidMap.title = "Show Sensitive Information"))
      : (queryselectorallMap.forEach((classlist) => {
          classlist.classList.remove("blur-sensitive");
        }),
        queryselectorMap.classList.remove("fa-eye-slash"),
        queryselectorMap.classList.add("fa-eye"),
        getelementbyidMap.classList.remove("active"),
        (getelementbyidMap.title = "Blur Sensitive Information"));
  }
  const getelementbyidMap_59 = document.getElementById("blur-settings-btn");
  if (getelementbyidMap_59) {
    getelementbyidMap_59.addEventListener("click", saveToLocalStoreDashboardblurenabled);
  }
  chrome.storage.local.get(["dashboardBlurEnabled"], (dashboardblurenabled) => {
    CEZmPr = dashboardblurenabled.dashboardBlurEnabled || false;
    if (CEZmPr) {
      const queryselectorallMap = document.querySelectorAll(".settings-value"),
        getelementbyidMap = document.getElementById("blur-settings-btn");
      if (getelementbyidMap) {
        const queryselectorMap = getelementbyidMap.querySelector("i");
        queryselectorallMap.forEach((classlist) => {
          classlist.classList.add("blur-sensitive");
        });
        queryselectorMap.classList.remove("fa-eye");
        queryselectorMap.classList.add("fa-eye-slash");
        getelementbyidMap.classList.add("active");
        getelementbyidMap.title = "Show Sensitive Information";
      }
    }
  });
  document.addEventListener("auth:stateChanged", (detail) => {
    if (!detail.detail.isAuthenticated) {
      spcjyFj();
    }
  });
  function TJDWQi() {
    chrome.storage.onChanged.addListener((arg_175, arg_2_56) => {
      const keysMap = Object.keys(value_34);
      let cell_340 = false;
      const value_47 = {};
      for (const value_48 of keysMap)
        if (arg_175[value_48] && (arg_175[value_48].newValue === undefined || arg_175[value_48].newValue === null)) {
          cell_340 = true;
          value_47[value_48] = value_34[value_48];
        }
      if (cell_340) {
        chrome.storage.local.set(value_47, () => {
          RkGovN("info", "hCaptcha Settings", "Default settings restored automatically");
        });
      }
    });
  }
  document.addEventListener("DOMContentLoaded", () => {
    onClick("FymXrC", "Pip8SXJnaW");
    TJDWQi();
  });
});
