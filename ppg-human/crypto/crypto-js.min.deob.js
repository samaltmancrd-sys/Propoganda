// Restored from scripts/crypto/crypto-js.min.js (PPG V2 extension bundle)
/*
 *
 * MODULE    : Vendored crypto-js library (minified release)
 * SOURCE    : recovered from obfuscated bundle (7-pass pipeline + humanize pass)
 * VENDORED  : third-party library code — internal names kept intact, only annotated
 * BEHAVIOR  : no direct chrome.* usage
 *
 * OVERVIEW  : This module is part of the PPG V2 browser extension, recovered from an obfuscated bundle. Reconstructed behaviour: it performs cryptographic operations, converts text to numbers, escapes/unescapes URL components. All identifiers have been renamed from machine-generated names; the original -> readable mapping ships alongside this file (.map.json).
 * DATA      : Key constants/strings observed in this module: crypto, toString, Malformed UTF-8 data, string, ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_.
 */
!(
  /*
   * SUMMARY: Performs cryptographic operations. Takes 2 arguments (t, e).
   */
  (function (t, e) {
    "object" == typeof exports
      ? (module.exports = exports = e())
      : "function" == typeof define && define.amd
        ? define([], e)
        : (t.CryptoJS = e());
  })(
    this,
    /*
     * SUMMARY: Performs cryptographic operations, then converts text to numbers and escapes/unescapes URL components. Returns computed values.
     */
    function () {
      var n,
        o,
        s,
        a,
        h,
        t,
        e,
        l,
        r,
        i,
        c,
        f,
        d,
        u,
        p,
        S,
        x,
        b,
        A,
        H,
        z,
        _,
        v,
        g,
        y,
        B,
        w,
        k,
        m,
        C,
        D,
        E,
        R,
        M,
        F,
        P,
        W,
        O,
        I,
        U =
          U ||
          /*
           * SUMMARY: Performs cryptographic operations, then converts text to numbers and escapes/unescapes URL components. Takes one argument (_h). Returns computed values.
           */
          (function (_h) {
            var _i;
            if (
              ("undefined" != typeof window && window.crypto && (_i = window.crypto),
              "undefined" != typeof self && self.crypto && (_i = self.crypto),
              !(_i =
                !(_i =
                  !(_i = "undefined" != typeof globalThis && globalThis.crypto ? globalThis.crypto : _i) &&
                  "undefined" != typeof window &&
                  window.msCrypto
                    ? window.msCrypto
                    : _i) &&
                "undefined" != typeof global &&
                global.crypto
                  ? global.crypto
                  : _i) && "function" == typeof require)
            )
              try {
                _i = require("crypto");
              } catch (caughtError) {}
            var _r =
              Object.create ||
              function (callArgument) {
                return ((_e.prototype = callArgument), (callArgument = new _e()), (_e.prototype = null), callArgument);
              };
            function _e() {}
            var _t = {},
              _n = (_t.lib = {}),
              _o = (_n.Base = {
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
                 */
                extend: function (callArgument) {
                  var callArgumentAlt = _r(this);
                  return (
                    callArgument && callArgumentAlt.mixIn(callArgument),
                    (callArgumentAlt.hasOwnProperty("init") && this.init !== callArgumentAlt.init) ||
                      (callArgumentAlt.init = function () {
                        callArgumentAlt.$super.init.apply(this, arguments);
                      }),
                    ((callArgumentAlt.init.prototype = callArgumentAlt).$super = this),
                    callArgumentAlt
                  );
                },
                create: function () {
                  var extendValue = this.extend();
                  return (extendValue.init.apply(extendValue, arguments), extendValue);
                },
                init: function () {},
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgument).
                 */
                mixIn: function (callArgument) {
                  for (var callArgumentAlt in callArgument)
                    callArgument.hasOwnProperty(callArgumentAlt) &&
                      (this[callArgumentAlt] = callArgument[callArgumentAlt]);
                  callArgument.hasOwnProperty("toString") && (this.toString = callArgument.toString);
                },
                clone: function () {
                  return this.init.prototype.extend(this);
                },
              }),
              _l = (_n.WordArray = _o.extend({
                /*
                 * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, callArgumentAlt).
                 */
                init: function (callArgument, callArgumentAlt) {
                  callArgument = this.words = callArgument || [];
                  /* 4 => nibble (half byte) width */
                  this.sigBytes = null != callArgumentAlt ? callArgumentAlt : 4 * callArgument.length;
                },
                toString: function (callArgument) {
                  return (callArgument || _c).stringify(this);
                },
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
                 */
                concat: function (callArgument) {
                  var words = this.words,
                    wordsAlt = callArgument.words,
                    sigBytes = this.sigBytes,
                    sigBytesAlt = callArgument.sigBytes;
                  if ((this.clamp(), sigBytes % 4))
                    for (var i = 0; i < sigBytesAlt; i++) {
                      /* 255 => lowest byte mask (0xFF) */
                      /* 24 => hours per day */
                      /* 8 => bits per byte */
                      var callArgumentAlt = (wordsAlt[i >>> 2] >>> (24 - (i % 4) * 8)) & 255;
                      words[(sigBytes + i) >>> 2] |= callArgumentAlt << (24 - ((sigBytes + i) % 4) * 8);
                    }
                  else
                    for (var loopCounter = 0; loopCounter < sigBytesAlt; loopCounter += 4)
                      words[(sigBytes + loopCounter) >>> 2] = wordsAlt[loopCounter >>> 2];
                  return ((this.sigBytes += sigBytesAlt), this);
                },
                /*
                 * SUMMARY: Runs a block of module logic.
                 */
                clamp: function () {
                  var words = this.words,
                    sigBytes = this.sigBytes;
                  /* 32 => crypto digest length (bytes) */
                  words[sigBytes >>> 2] &= 4294967295 << (32 - (sigBytes % 4) * 8);
                  words.length = _h.ceil(sigBytes / 4);
                },
                clone: function () {
                  var callArgument = _o.clone.call(this);
                  return ((callArgument.words = this.words.slice(0)), callArgument);
                },
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (loopCounter). Returns computed values.
                 */
                random: function (loopCounter) {
                  for (var emptyList = [], loopCounterAlt = 0; loopCounterAlt < loopCounter; loopCounterAlt += 4)
                    emptyList.push(
                      /*
                       * SUMMARY: Runs a block of module logic. Returns computed values.
                       */
                      (function () {
                        if (_i) {
                          if ("function" == typeof _i.getRandomValues)
                            try {
                              return _i.getRandomValues(new Uint32Array(1))[0];
                            } catch (caughtError) {}
                          if ("function" == typeof _i.randomBytes)
                            try {
                              return _i.randomBytes(4).readInt32LE();
                            } catch (caughtError) {}
                        }
                        throw new Error("Native crypto module could not be used to get secure random number.");
                      })(),
                    );
                  return new _l.init(emptyList, loopCounter);
                },
              })),
              _s = (_t.enc = {}),
              _c = (_s.Hex = {
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns a result.
                 */
                stringify: function (callArgument) {
                  for (
                    var words = callArgument.words, sigBytes = callArgument.sigBytes, emptyList = [], i = 0;
                    i < sigBytes;
                    i++
                  ) {
                    var callArgumentAlt = (words[i >>> 2] >>> (24 - (i % 4) * 8)) & 255;
                    /* 16 => hexadecimal representation width */
                    emptyList.push((callArgumentAlt >>> 4).toString(16));
                    /* 15 => numeric constant used in the surrounding arithmetic (emptyList.push((15 & callArgumentAlt).toString(16));) */
                    emptyList.push((15 & callArgumentAlt).toString(16));
                  }
                  return emptyList.join("");
                },
                /*
                 * SUMMARY: Converts text to numbers. Takes one argument (callArgument). Returns computed values.
                 */
                parse: function (callArgument) {
                  for (
                    var loopCounter = callArgument.length, emptyList = [], loopCounterAlt = 0;
                    loopCounterAlt < loopCounter;
                    loopCounterAlt += 2
                  )
                    emptyList[loopCounterAlt >>> 3] |=
                      parseInt(callArgument.substr(loopCounterAlt, 2), 16) << (24 - (loopCounterAlt % 8) * 4);
                  return new _l.init(emptyList, loopCounter / 2);
                },
              }),
              _a = (_s.Latin1 = {
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns a result.
                 */
                stringify: function (callArgument) {
                  for (
                    var words = callArgument.words, sigBytes = callArgument.sigBytes, emptyList = [], i = 0;
                    i < sigBytes;
                    i++
                  ) {
                    var charCode = (words[i >>> 2] >>> (24 - (i % 4) * 8)) & 255;
                    emptyList.push(String.fromCharCode(charCode));
                  }
                  return emptyList.join("");
                },
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
                 */
                parse: function (callArgument) {
                  for (var loopCounter = callArgument.length, emptyList = [], i = 0; i < loopCounter; i++)
                    emptyList[i >>> 2] |= (255 & callArgument.charCodeAt(i)) << (24 - (i % 4) * 8);
                  return new _l.init(emptyList, loopCounter);
                },
              }),
              _f = (_s.Utf8 = {
                /*
                 * SUMMARY: Escapes/unescapes URL components. Takes one argument (callArgument). Returns computed values.
                 */
                stringify: function (callArgument) {
                  try {
                    return decodeURIComponent(escape(_a.stringify(callArgument)));
                  } catch (caughtError) {
                    throw new Error("Malformed UTF-8 data");
                  }
                },
                parse: function (callArgument) {
                  return _a.parse(unescape(encodeURIComponent(callArgument)));
                },
              }),
              _d = (_n.BufferedBlockAlgorithm = _o.extend({
                reset: function () {
                  this._data = new _l.init();
                  this._nDataBytes = 0;
                },
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgument).
                 */
                _append: function (callArgument) {
                  "string" == typeof callArgument && (callArgument = _f.parse(callArgument));
                  this._data.concat(callArgument);
                  this._nDataBytes += callArgument.sigBytes;
                },
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
                 */
                _process: function (callArgument) {
                  var spliceValue,
                    _data = this._data,
                    words = _data.words,
                    sigBytes = _data.sigBytes,
                    blockSize = this.blockSize,
                    computedNumber = sigBytes / (4 * blockSize),
                    computedNumberAlt =
                      (computedNumber = callArgument
                        ? _h.ceil(computedNumber)
                        : _h.max((0 | computedNumber) - this._minBufferSize, 0)) * blockSize,
                    sigBytes = _h.min(4 * computedNumberAlt, sigBytes);
                  if (computedNumberAlt) {
                    for (var loopCounter = 0; loopCounter < computedNumberAlt; loopCounter += blockSize)
                      this._doProcessBlock(words, loopCounter);
                    spliceValue = words.splice(0, computedNumberAlt);
                    _data.sigBytes -= sigBytes;
                  }
                  return new _l.init(spliceValue, sigBytes);
                },
                clone: function () {
                  var callArgument = _o.clone.call(this);
                  return ((callArgument._data = this._data.clone()), callArgument);
                },
                _minBufferSize: 0,
              })),
              _u =
                ((_n.Hasher = _d.extend({
                  cfg: _o.extend(),
                  init: function (callArgument) {
                    this.cfg = this.cfg.extend(callArgument);
                    this.reset();
                  },
                  reset: function () {
                    _d.reset.call(this);
                    this._doReset();
                  },
                  update: function (callArgument) {
                    return (this._append(callArgument), this._process(), this);
                  },
                  finalize: function (callArgument) {
                    return (callArgument && this._append(callArgument), this._doFinalize());
                  },
                  blockSize: 16,
                  /*
                   * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
                   */
                  _createHelper: function (callArgument) {
                    return function (callArgumentAlt, callArgumentNext) {
                      return new callArgument.init(callArgumentNext).finalize(callArgumentAlt);
                    };
                  },
                  /*
                   * SUMMARY: Performs cryptographic operations. Takes one argument (callArgument). Returns computed values.
                   */
                  _createHmacHelper: function (callArgument) {
                    return function (callArgumentAlt, callArgumentNext) {
                      return new _u.HMAC.init(callArgument, callArgumentNext).finalize(callArgumentAlt);
                    };
                  },
                })),
                (_t.algo = {}));
            return _t;
          })(Math);
      function K(callArgument, callArgumentAlt, callArgumentNext) {
        return (callArgument & callArgumentAlt) | (~callArgument & callArgumentNext);
      }
      function X(callArgument, callArgumentAlt, callArgumentNext) {
        return (callArgument & callArgumentNext) | (callArgumentAlt & ~callArgumentNext);
      }
      function L(callArgument, loopCounter) {
        return (callArgument << loopCounter) | (callArgument >>> (32 - loopCounter));
      }
      /*
       * SUMMARY: Runs a block of module logic. Takes 4 arguments (callArgument, loopCounter, loopCounterAlt, callArgumentAlt).
       */
      function j(callArgument, loopCounter, loopCounterAlt, callArgumentAlt) {
        var _prevBlock,
          collectedList = this._iv;
        collectedList ? ((_prevBlock = collectedList.slice(0)), (this._iv = void 0)) : (_prevBlock = this._prevBlock);
        callArgumentAlt.encryptBlock(_prevBlock, 0);
        for (var i = 0; i < loopCounterAlt; i++) callArgument[loopCounter + i] ^= _prevBlock[i];
      }
      /*
       * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
       */
      function T(callArgument) {
        var callArgumentAlt, callArgumentNext, callArgumentVariant;
        return (
          255 == ((callArgument >> 24) & 255)
            ? ((callArgumentNext = (callArgument >> 8) & 255),
              (callArgumentVariant = 255 & callArgument),
              255 === (callArgumentAlt = (callArgument >> 16) & 255)
                ? ((callArgumentAlt = 0),
                  255 === callArgumentNext
                    ? ((callArgumentNext = 0),
                      255 === callArgumentVariant ? (callArgumentVariant = 0) : ++callArgumentVariant)
                    : ++callArgumentNext)
                : ++callArgumentAlt,
              (callArgument = 0),
              (callArgument += callArgumentAlt << 16),
              (callArgument += callArgumentNext << 8),
              (callArgument += callArgumentVariant))
            : (callArgument += 1 << 24),
          callArgument
        );
      }
      /*
       * SUMMARY: Runs a block of module logic.
       */
      function q() {
        for (var callArgument = this._X, callArgumentAlt = this._C, loopCounter = 0; loopCounter < 8; loopCounter++)
          O[loopCounter] = callArgumentAlt[loopCounter];
        /* 1295307597 => large offset constant used by the obfuscated arithmetic */
        callArgumentAlt[0] = (callArgumentAlt[0] + 1295307597 + this._b) | 0;
        /* 3545052371 => large offset constant used by the obfuscated arithmetic */
        callArgumentAlt[1] = (callArgumentAlt[1] + 3545052371 + (callArgumentAlt[0] >>> 0 < O[0] >>> 0 ? 1 : 0)) | 0;
        /* 886263092 => large offset constant used by the obfuscated arithmetic */
        callArgumentAlt[2] = (callArgumentAlt[2] + 886263092 + (callArgumentAlt[1] >>> 0 < O[1] >>> 0 ? 1 : 0)) | 0;
        callArgumentAlt[3] = (callArgumentAlt[3] + 1295307597 + (callArgumentAlt[2] >>> 0 < O[2] >>> 0 ? 1 : 0)) | 0;
        callArgumentAlt[4] = (callArgumentAlt[4] + 3545052371 + (callArgumentAlt[3] >>> 0 < O[3] >>> 0 ? 1 : 0)) | 0;
        /* 5 => crypto hashing output length (bytes) */
        callArgumentAlt[5] = (callArgumentAlt[5] + 886263092 + (callArgumentAlt[4] >>> 0 < O[4] >>> 0 ? 1 : 0)) | 0;
        /* 6 => base64 bits per character */
        callArgumentAlt[6] = (callArgumentAlt[6] + 1295307597 + (callArgumentAlt[5] >>> 0 < O[5] >>> 0 ? 1 : 0)) | 0;
        /* 7 => days per week */
        callArgumentAlt[7] = (callArgumentAlt[7] + 3545052371 + (callArgumentAlt[6] >>> 0 < O[6] >>> 0 ? 1 : 0)) | 0;
        this._b = callArgumentAlt[7] >>> 0 < O[7] >>> 0 ? 1 : 0;
        for (loopCounter = 0; loopCounter < 8; loopCounter++) {
          /* 65535 => numeric constant used in the surrounding arithmetic (var joinedText = callArgument[loopCounter] + callArgumentAlt[loopCounter], loopCounterAlt ) */
          var joinedText = callArgument[loopCounter] + callArgumentAlt[loopCounter],
            loopCounterAlt = 65535 & joinedText,
            loopCounterNext = joinedText >>> 16;
          /* 4294901760 => large offset constant used by the obfuscated arithmetic */
          /* 17 => numeric constant used in the surrounding arithmetic (I[loopCounter] = ((loopCounterAlt  loopCounterAlt >>> 17) + loopCounterAlt  loopCounterN) */
          I[loopCounter] =
            (((((loopCounterAlt * loopCounterAlt) >>> 17) + loopCounterAlt * loopCounterNext) >>> 15) +
              loopCounterNext * loopCounterNext) ^
            ((((4294901760 & joinedText) * joinedText) | 0) + (((65535 & joinedText) * joinedText) | 0));
        }
        callArgument[0] = (I[0] + ((I[7] << 16) | (I[7] >>> 16)) + ((I[6] << 16) | (I[6] >>> 16))) | 0;
        callArgument[1] = (I[1] + ((I[0] << 8) | (I[0] >>> 24)) + I[7]) | 0;
        callArgument[2] = (I[2] + ((I[1] << 16) | (I[1] >>> 16)) + ((I[0] << 16) | (I[0] >>> 16))) | 0;
        callArgument[3] = (I[3] + ((I[2] << 8) | (I[2] >>> 24)) + I[1]) | 0;
        callArgument[4] = (I[4] + ((I[3] << 16) | (I[3] >>> 16)) + ((I[2] << 16) | (I[2] >>> 16))) | 0;
        callArgument[5] = (I[5] + ((I[4] << 8) | (I[4] >>> 24)) + I[3]) | 0;
        callArgument[6] = (I[6] + ((I[5] << 16) | (I[5] >>> 16)) + ((I[4] << 16) | (I[4] >>> 16))) | 0;
        callArgument[7] = (I[7] + ((I[6] << 8) | (I[6] >>> 24)) + I[5]) | 0;
      }
      return (
        (F = (M = U).lib),
        (n = F.Base),
        (o = F.WordArray),
        ((M = M.x64 = {}).Word = n.extend({
          init: function (callArgument, callArgumentAlt) {
            this.high = callArgument;
            this.low = callArgumentAlt;
          },
        })),
        (M.WordArray = n.extend({
          /*
           * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, callArgumentAlt).
           */
          init: function (callArgument, callArgumentAlt) {
            callArgument = this.words = callArgument || [];
            this.sigBytes = null != callArgumentAlt ? callArgumentAlt : 8 * callArgument.length;
          },
          /*
           * SUMMARY: Runs a block of module logic. Returns computed values.
           */
          toX32: function () {
            for (var words = this.words, loopCounter = words.length, emptyList = [], i = 0; i < loopCounter; i++) {
              var callArgument = words[i];
              emptyList.push(callArgument.high);
              emptyList.push(callArgument.low);
            }
            return o.create(emptyList, this.sigBytes);
          },
          /*
           * SUMMARY: Runs a block of module logic. Returns a result.
           */
          clone: function () {
            for (
              var callArgument = n.clone.call(this),
                callArgumentAlt = (callArgument.words = this.words.slice(0)),
                loopCounter = callArgumentAlt.length,
                i = 0;
              i < loopCounter;
              i++
            )
              callArgumentAlt[i] = callArgumentAlt[i].clone();
            return callArgument;
          },
        })),
        "function" == typeof ArrayBuffer &&
          ((P = U.lib.WordArray),
          (s = P.init),
          ((P.init =
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgument).
             */
            function (callArgument) {
              if (
                (callArgument =
                  (callArgument =
                    callArgument instanceof ArrayBuffer ? new Uint8Array(callArgument) : callArgument) instanceof
                    Int8Array ||
                  ("undefined" != typeof Uint8ClampedArray && callArgument instanceof Uint8ClampedArray) ||
                  callArgument instanceof Int16Array ||
                  callArgument instanceof Uint16Array ||
                  callArgument instanceof Int32Array ||
                  callArgument instanceof Uint32Array ||
                  callArgument instanceof Float32Array ||
                  callArgument instanceof Float64Array
                    ? new Uint8Array(callArgument.buffer, callArgument.byteOffset, callArgument.byteLength)
                    : callArgument) instanceof Uint8Array
              ) {
                for (var byteLength = callArgument.byteLength, emptyList = [], i = 0; i < byteLength; i++)
                  emptyList[i >>> 2] |= callArgument[i] << (24 - (i % 4) * 8);
                s.call(this, emptyList, byteLength);
              } else s.apply(this, arguments);
            }).prototype = P)),
        /*
         * SUMMARY: Runs a block of module logic. Returns computed values.
         */
        (function () {
          var callArgument = U,
            wordArray = callArgument.lib.WordArray,
            callArgument = callArgument.enc;
          callArgument.Utf16 = callArgument.Utf16BE = {
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns a result.
             */
            stringify: function (callArgumentAlt) {
              for (
                var words = callArgumentAlt.words, sigBytes = callArgumentAlt.sigBytes, emptyList = [], loopCounter = 0;
                loopCounter < sigBytes;
                loopCounter += 2
              ) {
                var charCode = (words[loopCounter >>> 2] >>> (16 - (loopCounter % 4) * 8)) & 65535;
                emptyList.push(String.fromCharCode(charCode));
              }
              return emptyList.join("");
            },
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
             */
            parse: function (callArgumentAlt) {
              for (var loopCounter = callArgumentAlt.length, emptyList = [], i = 0; i < loopCounter; i++)
                emptyList[i >>> 1] |= callArgumentAlt.charCodeAt(i) << (16 - (i % 2) * 16);
              return wordArray.create(emptyList, 2 * loopCounter);
            },
          };
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
           */
          function callbackFn(callArgumentAlt) {
            /* 4278255360 => large offset constant used by the obfuscated arithmetic */
            /* 16711935 => large offset constant used by the obfuscated arithmetic */
            return ((callArgumentAlt << 8) & 4278255360) | ((callArgumentAlt >>> 8) & 16711935);
          }
          callArgument.Utf16LE = {
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns a result.
             */
            stringify: function (callArgumentAlt) {
              for (
                var words = callArgumentAlt.words, sigBytes = callArgumentAlt.sigBytes, emptyList = [], loopCounter = 0;
                loopCounter < sigBytes;
                loopCounter += 2
              ) {
                var charCode = callbackFn((words[loopCounter >>> 2] >>> (16 - (loopCounter % 4) * 8)) & 65535);
                emptyList.push(String.fromCharCode(charCode));
              }
              return emptyList.join("");
            },
            /*
             * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentAlt). Returns computed values.
             */
            parse: function (callArgumentAlt) {
              for (var loopCounter = callArgumentAlt.length, emptyList = [], i = 0; i < loopCounter; i++)
                emptyList[i >>> 1] |= callbackFn(callArgumentAlt.charCodeAt(i) << (16 - (i % 2) * 16));
              return wordArray.create(emptyList, 2 * loopCounter);
            },
          };
        })(),
        (a = (w = U).lib.WordArray),
        (w.enc.Base64 = {
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns a result.
           */
          stringify: function (callArgument) {
            var words = callArgument.words,
              sigBytes = callArgument.sigBytes,
              _map = this._map;
            callArgument.clamp();
            /* 63 => numeric constant used in the surrounding arithmetic (for (var emptyList = [], loopCounter = 0; loopCounter < sigBytes; loopCounter += 3) for (v) */
            for (var emptyList = [], loopCounter = 0; loopCounter < sigBytes; loopCounter += 3)
              for (
                var callArgumentAlt =
                    (((words[loopCounter >>> 2] >>> (24 - (loopCounter % 4) * 8)) & 255) << 16) |
                    (((words[(loopCounter + 1) >>> 2] >>> (24 - ((loopCounter + 1) % 4) * 8)) & 255) << 8) |
                    ((words[(loopCounter + 2) >>> 2] >>> (24 - ((loopCounter + 2) % 4) * 8)) & 255),
                  i = 0;
                i < 4 && loopCounter + 0.75 * i < sigBytes;
                i++
              )
                emptyList.push(_map.charAt((callArgumentAlt >>> (6 * (3 - i))) & 63));
            /* 64 => numeric constant used in the surrounding arithmetic (var charAtValue = _map.charAt(64);) */
            var charAtValue = _map.charAt(64);
            if (charAtValue) for (; emptyList.length % 4;) emptyList.push(charAtValue);
            return emptyList.join("");
          },
          _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
        }),
        (h = (F = U).lib.WordArray),
        (F.enc.Base64url = {
          /*
           * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, destructured). Returns a result.
           */
          stringify: function (callArgument, callArgumentAlt = !0) {
            var words = callArgument.words,
              sigBytes = callArgument.sigBytes,
              _safe_map = callArgumentAlt ? this._safe_map : this._map;
            callArgument.clamp();
            for (var emptyList = [], loopCounter = 0; loopCounter < sigBytes; loopCounter += 3)
              for (
                var callArgumentNext =
                    (((words[loopCounter >>> 2] >>> (24 - (loopCounter % 4) * 8)) & 255) << 16) |
                    (((words[(loopCounter + 1) >>> 2] >>> (24 - ((loopCounter + 1) % 4) * 8)) & 255) << 8) |
                    ((words[(loopCounter + 2) >>> 2] >>> (24 - ((loopCounter + 2) % 4) * 8)) & 255),
                  i = 0;
                i < 4 && loopCounter + 0.75 * i < sigBytes;
                i++
              )
                emptyList.push(_safe_map.charAt((callArgumentNext >>> (6 * (3 - i))) & 63));
            var charAtValue = _safe_map.charAt(64);
            if (charAtValue) for (; emptyList.length % 4;) emptyList.push(charAtValue);
            return emptyList.join("");
          },
          /*
           * SUMMARY: Runs a block of module logic. Takes 2 arguments (collectedList, destructured). Returns computed values.
           */
          parse: function (collectedList, callArgument = !0) {
            var callArgumentAlt = collectedList.length,
              _safe_map = callArgument ? this._safe_map : this._map;
            if (!(callArgumentNext = this._reverseMap))
              for (var callArgumentNext = (this._reverseMap = []), i = 0; i < _safe_map.length; i++)
                callArgumentNext[_safe_map.charCodeAt(i)] = i;
            callArgument = _safe_map.charAt(64);
            return (
              !callArgument ||
                (-1 !== (callArgument = collectedList.indexOf(callArgument)) && (callArgumentAlt = callArgument)),
              /*
               * SUMMARY: Runs a block of module logic. Takes 3 arguments (callArgumentVariant, loopCounter, callArgumentExtra). Returns computed values.
               */
              (function (callArgumentVariant, loopCounter, callArgumentExtra) {
                for (var emptyList = [], loopCounterAlt = 0, i = 0; i < loopCounter; i++) {
                  var callArgumentSecond, callArgumentThird;
                  i % 4 &&
                    ((callArgumentSecond = callArgumentExtra[callArgumentVariant.charCodeAt(i - 1)] << ((i % 4) * 2)),
                    (callArgumentThird = callArgumentExtra[callArgumentVariant.charCodeAt(i)] >>> (6 - (i % 4) * 2)),
                    (callArgumentThird = callArgumentSecond | callArgumentThird),
                    (emptyList[loopCounterAlt >>> 2] |= callArgumentThird << (24 - (loopCounterAlt % 4) * 8)),
                    loopCounterAlt++);
                }
                return h.create(emptyList, loopCounterAlt);
              })(collectedList, callArgumentAlt, callArgumentNext)
            );
          },
          _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
          _safe_map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",
        }),
        /*
         * SUMMARY: Performs cryptographic operations. Takes one argument (callArgument). Returns computed values.
         */
        (function (callArgument) {
          var callArgumentAlt = U,
            callArgumentNext = callArgumentAlt.lib,
            wordArray = callArgumentNext.WordArray,
            hasher = callArgumentNext.Hasher,
            callArgumentNext = callArgumentAlt.algo,
            _A = [];
          !(
            /*
             * SUMMARY: Runs a block of module logic.
             */
            (function () {
              /* 4294967296 => large offset constant used by the obfuscated arithmetic */
              for (var i = 0; i < 64; i++) _A[i] = (4294967296 * callArgument.abs(callArgument.sin(i + 1))) | 0;
            })()
          );
          callArgumentNext = callArgumentNext.MD5 = hasher.extend({
            /*
             * SUMMARY: Runs a block of module logic.
             */
            _doReset: function () {
              /* 271733878 => large offset constant used by the obfuscated arithmetic */
              /* 2562383102 => large offset constant used by the obfuscated arithmetic */
              /* 4023233417 => large offset constant used by the obfuscated arithmetic */
              /* 1732584193 => large offset constant used by the obfuscated arithmetic */
              this._hash = new wordArray.init([1732584193, 4023233417, 2562383102, 271733878]);
            },
            /*
             * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentVariant, loopCounter).
             */
            _doProcessBlock: function (callArgumentVariant, loopCounter) {
              for (var i = 0; i < 16; i++) {
                var joinedText = loopCounter + i,
                  callArgumentExtra = callArgumentVariant[joinedText];
                callArgumentVariant[joinedText] =
                  (16711935 & ((callArgumentExtra << 8) | (callArgumentExtra >>> 24))) |
                  (4278255360 & ((callArgumentExtra << 24) | (callArgumentExtra >>> 8)));
              }
              /* 22 => numeric constant used in the surrounding arithmetic (var words = this._hash.words, callArgumentSecond = callArgumentVariant[loopCounter + 0], c) */
              /* 10 => decimal radix */
              /* 13 => base91 bits added per short encoding step */
              /* 12 => bits per base91 digit pair (avg) */
              /* 11 => numeric constant used in the surrounding arithmetic (var words = this._hash.words, callArgumentSecond = callArgumentVariant[loopCounter + 0], c) */
              /* 9 => numeric constant used in the surrounding arithmetic (var words = this._hash.words, callArgumentSecond = callArgumentVariant[loopCounter + 0], c) */
              /* 14 => base91 bits added per long encoding step */
              var words = this._hash.words,
                callArgumentSecond = callArgumentVariant[loopCounter + 0],
                callArgumentThird = callArgumentVariant[loopCounter + 1],
                callArgumentFourth = callArgumentVariant[loopCounter + 2],
                callArgumentFifth = callArgumentVariant[loopCounter + 3],
                callArgumentOther = callArgumentVariant[loopCounter + 4],
                callArgumentBackup = callArgumentVariant[loopCounter + 5],
                callArgumentAgain = callArgumentVariant[loopCounter + 6],
                callArgumentMore = callArgumentVariant[loopCounter + 7],
                _p = callArgumentVariant[loopCounter + 8],
                _2 = callArgumentVariant[loopCounter + 9],
                _y = callArgumentVariant[loopCounter + 10],
                _v = callArgumentVariant[loopCounter + 11],
                _g = callArgumentVariant[loopCounter + 12],
                _B = callArgumentVariant[loopCounter + 13],
                _w = callArgumentVariant[loopCounter + 14],
                _k = callArgumentVariant[loopCounter + 15],
                _m = _H(
                  (_m = words[0]),
                  (_b = words[1]),
                  (_x = words[2]),
                  (_S = words[3]),
                  callArgumentSecond,
                  7,
                  _A[0],
                ),
                _S = _H(_S, _m, _b, _x, callArgumentThird, 12, _A[1]),
                _x = _H(_x, _S, _m, _b, callArgumentFourth, 17, _A[2]),
                _b = _H(_b, _x, _S, _m, callArgumentFifth, 22, _A[3]);
              _m = _H(_m, _b, _x, _S, callArgumentOther, 7, _A[4]);
              _S = _H(_S, _m, _b, _x, callArgumentBackup, 12, _A[5]);
              _x = _H(_x, _S, _m, _b, callArgumentAgain, 17, _A[6]);
              _b = _H(_b, _x, _S, _m, callArgumentMore, 22, _A[7]);
              _m = _H(_m, _b, _x, _S, _p, 7, _A[8]);
              _S = _H(_S, _m, _b, _x, _2, 12, _A[9]);
              _x = _H(_x, _S, _m, _b, _y, 17, _A[10]);
              _b = _H(_b, _x, _S, _m, _v, 22, _A[11]);
              _m = _H(_m, _b, _x, _S, _g, 7, _A[12]);
              _S = _H(_S, _m, _b, _x, _B, 12, _A[13]);
              _x = _H(_x, _S, _m, _b, _w, 17, _A[14]);
              _m = _z(_m, (_b = _H(_b, _x, _S, _m, _k, 22, _A[15])), _x, _S, callArgumentThird, 5, _A[16]);
              _S = _z(_S, _m, _b, _x, callArgumentAgain, 9, _A[17]);
              /* 18 => numeric constant used in the surrounding arithmetic (_x = _z(_x, _S, _m, _b, _v, 14, _A[18]);) */
              _x = _z(_x, _S, _m, _b, _v, 14, _A[18]);
              /* 19 => numeric constant used in the surrounding arithmetic (_b = _z(_b, _x, _S, _m, callArgumentSecond, 20, _A[19]);) */
              /* 20 => numeric constant used in the surrounding arithmetic (_b = _z(_b, _x, _S, _m, callArgumentSecond, 20, _A[19]);) */
              _b = _z(_b, _x, _S, _m, callArgumentSecond, 20, _A[19]);
              _m = _z(_m, _b, _x, _S, callArgumentBackup, 5, _A[20]);
              /* 21 => numeric constant used in the surrounding arithmetic (_S = _z(_S, _m, _b, _x, _y, 9, _A[21]);) */
              _S = _z(_S, _m, _b, _x, _y, 9, _A[21]);
              _x = _z(_x, _S, _m, _b, _k, 14, _A[22]);
              /* 23 => numeric constant used in the surrounding arithmetic (_b = _z(_b, _x, _S, _m, callArgumentOther, 20, _A[23]);) */
              _b = _z(_b, _x, _S, _m, callArgumentOther, 20, _A[23]);
              _m = _z(_m, _b, _x, _S, _2, 5, _A[24]);
              /* 25 => numeric constant used in the surrounding arithmetic (_S = _z(_S, _m, _b, _x, _w, 9, _A[25]);) */
              _S = _z(_S, _m, _b, _x, _w, 9, _A[25]);
              /* 26 => numeric constant used in the surrounding arithmetic (_x = _z(_x, _S, _m, _b, callArgumentFifth, 14, _A[26]);) */
              _x = _z(_x, _S, _m, _b, callArgumentFifth, 14, _A[26]);
              /* 27 => numeric constant used in the surrounding arithmetic (_b = _z(_b, _x, _S, _m, _p, 20, _A[27]);) */
              _b = _z(_b, _x, _S, _m, _p, 20, _A[27]);
              /* 28 => numeric constant used in the surrounding arithmetic (_m = _z(_m, _b, _x, _S, _B, 5, _A[28]);) */
              _m = _z(_m, _b, _x, _S, _B, 5, _A[28]);
              /* 29 => numeric constant used in the surrounding arithmetic (_S = _z(_S, _m, _b, _x, callArgumentFourth, 9, _A[29]);) */
              _S = _z(_S, _m, _b, _x, callArgumentFourth, 9, _A[29]);
              /* 30 => approximate days per month */
              _x = _z(_x, _S, _m, _b, callArgumentMore, 14, _A[30]);
              /* 31 => numeric constant used in the surrounding arithmetic (_m = _C(_m, _b = _z(_b, _x, _S, _m, _g, 20, _A[31]), _x, _S, callArgumentBackup, 4, _A[32]) */
              _m = _C(_m, (_b = _z(_b, _x, _S, _m, _g, 20, _A[31])), _x, _S, callArgumentBackup, 4, _A[32]);
              /* 33 => numeric constant used in the surrounding arithmetic (_S = _C(_S, _m, _b, _x, _p, 11, _A[33]);) */
              _S = _C(_S, _m, _b, _x, _p, 11, _A[33]);
              /* 34 => numeric constant used in the surrounding arithmetic (_x = _C(_x, _S, _m, _b, _v, 16, _A[34]);) */
              _x = _C(_x, _S, _m, _b, _v, 16, _A[34]);
              /* 35 => numeric constant used in the surrounding arithmetic (_b = _C(_b, _x, _S, _m, _w, 23, _A[35]);) */
              _b = _C(_b, _x, _S, _m, _w, 23, _A[35]);
              /* 36 => alphanumeric base-36 radix */
              _m = _C(_m, _b, _x, _S, callArgumentThird, 4, _A[36]);
              /* 37 => numeric constant used in the surrounding arithmetic (_S = _C(_S, _m, _b, _x, callArgumentOther, 11, _A[37]);) */
              _S = _C(_S, _m, _b, _x, callArgumentOther, 11, _A[37]);
              /* 38 => numeric constant used in the surrounding arithmetic (_x = _C(_x, _S, _m, _b, callArgumentMore, 16, _A[38]);) */
              _x = _C(_x, _S, _m, _b, callArgumentMore, 16, _A[38]);
              /* 39 => numeric constant used in the surrounding arithmetic (_b = _C(_b, _x, _S, _m, _y, 23, _A[39]);) */
              _b = _C(_b, _x, _S, _m, _y, 23, _A[39]);
              /* 40 => numeric constant used in the surrounding arithmetic (_m = _C(_m, _b, _x, _S, _B, 4, _A[40]);) */
              _m = _C(_m, _b, _x, _S, _B, 4, _A[40]);
              /* 41 => numeric constant used in the surrounding arithmetic (_S = _C(_S, _m, _b, _x, callArgumentSecond, 11, _A[41]);) */
              _S = _C(_S, _m, _b, _x, callArgumentSecond, 11, _A[41]);
              /* 42 => numeric constant used in the surrounding arithmetic (_x = _C(_x, _S, _m, _b, callArgumentFifth, 16, _A[42]);) */
              _x = _C(_x, _S, _m, _b, callArgumentFifth, 16, _A[42]);
              /* 43 => numeric constant used in the surrounding arithmetic (_b = _C(_b, _x, _S, _m, callArgumentAgain, 23, _A[43]);) */
              _b = _C(_b, _x, _S, _m, callArgumentAgain, 23, _A[43]);
              /* 44 => numeric constant used in the surrounding arithmetic (_m = _C(_m, _b, _x, _S, _2, 4, _A[44]);) */
              _m = _C(_m, _b, _x, _S, _2, 4, _A[44]);
              /* 45 => numeric constant used in the surrounding arithmetic (_S = _C(_S, _m, _b, _x, _g, 11, _A[45]);) */
              _S = _C(_S, _m, _b, _x, _g, 11, _A[45]);
              /* 46 => numeric constant used in the surrounding arithmetic (_x = _C(_x, _S, _m, _b, _k, 16, _A[46]);) */
              _x = _C(_x, _S, _m, _b, _k, 16, _A[46]);
              /* 47 => numeric constant used in the surrounding arithmetic (_m = _D(_m, _b = _C(_b, _x, _S, _m, callArgumentFourth, 23, _A[47]), _x, _S, callArgumentS) */
              /* 48 => numeric constant used in the surrounding arithmetic (_m = _D(_m, _b = _C(_b, _x, _S, _m, callArgumentFourth, 23, _A[47]), _x, _S, callArgumentS) */
              _m = _D(
                _m,
                (_b = _C(_b, _x, _S, _m, callArgumentFourth, 23, _A[47])),
                _x,
                _S,
                callArgumentSecond,
                6,
                _A[48],
              );
              /* 49 => numeric constant used in the surrounding arithmetic (_S = _D(_S, _m, _b, _x, callArgumentMore, 10, _A[49]);) */
              _S = _D(_S, _m, _b, _x, callArgumentMore, 10, _A[49]);
              /* 50 => numeric constant used in the surrounding arithmetic (_x = _D(_x, _S, _m, _b, _w, 15, _A[50]);) */
              _x = _D(_x, _S, _m, _b, _w, 15, _A[50]);
              /* 51 => numeric constant used in the surrounding arithmetic (_b = _D(_b, _x, _S, _m, callArgumentBackup, 21, _A[51]);) */
              _b = _D(_b, _x, _S, _m, callArgumentBackup, 21, _A[51]);
              /* 52 => numeric constant used in the surrounding arithmetic (_m = _D(_m, _b, _x, _S, _g, 6, _A[52]);) */
              _m = _D(_m, _b, _x, _S, _g, 6, _A[52]);
              /* 53 => numeric constant used in the surrounding arithmetic (_S = _D(_S, _m, _b, _x, callArgumentFifth, 10, _A[53]);) */
              _S = _D(_S, _m, _b, _x, callArgumentFifth, 10, _A[53]);
              /* 54 => numeric constant used in the surrounding arithmetic (_x = _D(_x, _S, _m, _b, _y, 15, _A[54]);) */
              _x = _D(_x, _S, _m, _b, _y, 15, _A[54]);
              /* 55 => numeric constant used in the surrounding arithmetic (_b = _D(_b, _x, _S, _m, callArgumentThird, 21, _A[55]);) */
              _b = _D(_b, _x, _S, _m, callArgumentThird, 21, _A[55]);
              /* 56 => numeric constant used in the surrounding arithmetic (_m = _D(_m, _b, _x, _S, _p, 6, _A[56]);) */
              _m = _D(_m, _b, _x, _S, _p, 6, _A[56]);
              /* 57 => numeric constant used in the surrounding arithmetic (_S = _D(_S, _m, _b, _x, _k, 10, _A[57]);) */
              _S = _D(_S, _m, _b, _x, _k, 10, _A[57]);
              /* 58 => numeric constant used in the surrounding arithmetic (_x = _D(_x, _S, _m, _b, callArgumentAgain, 15, _A[58]);) */
              _x = _D(_x, _S, _m, _b, callArgumentAgain, 15, _A[58]);
              /* 59 => numeric constant used in the surrounding arithmetic (_b = _D(_b, _x, _S, _m, _B, 21, _A[59]);) */
              _b = _D(_b, _x, _S, _m, _B, 21, _A[59]);
              /* 60 => seconds per minute */
              _m = _D(_m, _b, _x, _S, callArgumentOther, 6, _A[60]);
              /* 61 => numeric constant used in the surrounding arithmetic (_S = _D(_S, _m, _b, _x, _v, 10, _A[61]);) */
              _S = _D(_S, _m, _b, _x, _v, 10, _A[61]);
              /* 62 => numeric constant used in the surrounding arithmetic (_x = _D(_x, _S, _m, _b, callArgumentFourth, 15, _A[62]);) */
              _x = _D(_x, _S, _m, _b, callArgumentFourth, 15, _A[62]);
              _b = _D(_b, _x, _S, _m, _2, 21, _A[63]);
              words[0] = (words[0] + _m) | 0;
              words[1] = (words[1] + _b) | 0;
              words[2] = (words[2] + _x) | 0;
              words[3] = (words[3] + _S) | 0;
            },
            /*
             * SUMMARY: Runs a block of module logic. Returns a result.
             */
            _doFinalize: function () {
              var _data = this._data,
                words = _data.words,
                computedNumber = 8 * this._nDataBytes,
                computedNumberAlt = 8 * _data.sigBytes;
              /* 128 => high-bit boundary (2^7) */
              words[computedNumberAlt >>> 5] |= 128 << (24 - (computedNumberAlt % 32));
              var floorValue = callArgument.floor(computedNumber / 4294967296),
                computedNumber = computedNumber;
              words[15 + (((64 + computedNumberAlt) >>> 9) << 4)] =
                (16711935 & ((floorValue << 8) | (floorValue >>> 24))) |
                (4278255360 & ((floorValue << 24) | (floorValue >>> 8)));
              words[14 + (((64 + computedNumberAlt) >>> 9) << 4)] =
                (16711935 & ((computedNumber << 8) | (computedNumber >>> 24))) |
                (4278255360 & ((computedNumber << 24) | (computedNumber >>> 8)));
              _data.sigBytes = 4 * (words.length + 1);
              this._process();
              for (var words = this._hash, wordsAlt = words.words, i = 0; i < 4; i++) {
                var callArgumentVariant = wordsAlt[i];
                wordsAlt[i] =
                  (16711935 & ((callArgumentVariant << 8) | (callArgumentVariant >>> 24))) |
                  (4278255360 & ((callArgumentVariant << 24) | (callArgumentVariant >>> 8)));
              }
              return words;
            },
            /*
             * SUMMARY: Runs a block of module logic. Returns computed values.
             */
            clone: function () {
              var callArgumentVariant = hasher.clone.call(this);
              return ((callArgumentVariant._hash = this._hash.clone()), callArgumentVariant);
            },
          });
          /*
           * SUMMARY: Runs a block of module logic. Takes 6 arguments (loopCounter, loopCounterAlt, callArgumentVariant, callArgumentExtra, loopCounterNext, loopCounterVariant). Returns computed values.
           */
          function _H(
            loopCounter,
            loopCounterAlt,
            callArgumentVariant,
            callArgumentExtra,
            loopCounterNext,
            loopCounterVariant,
            loopCounterExtra,
          ) {
            loopCounterExtra =
              loopCounter +
              ((loopCounterAlt & callArgumentVariant) | (~loopCounterAlt & callArgumentExtra)) +
              loopCounterNext +
              loopCounterExtra;
            return (
              ((loopCounterExtra << loopCounterVariant) | (loopCounterExtra >>> (32 - loopCounterVariant))) +
              loopCounterAlt
            );
          }
          /*
           * SUMMARY: Runs a block of module logic. Takes 6 arguments (loopCounter, loopCounterAlt, callArgumentVariant, callArgumentExtra, loopCounterNext, loopCounterVariant). Returns computed values.
           */
          function _z(
            loopCounter,
            loopCounterAlt,
            callArgumentVariant,
            callArgumentExtra,
            loopCounterNext,
            loopCounterVariant,
            loopCounterExtra,
          ) {
            loopCounterExtra =
              loopCounter +
              ((loopCounterAlt & callArgumentExtra) | (callArgumentVariant & ~callArgumentExtra)) +
              loopCounterNext +
              loopCounterExtra;
            return (
              ((loopCounterExtra << loopCounterVariant) | (loopCounterExtra >>> (32 - loopCounterVariant))) +
              loopCounterAlt
            );
          }
          /*
           * SUMMARY: Runs a block of module logic. Takes 6 arguments (loopCounter, loopCounterAlt, callArgumentVariant, callArgumentExtra, loopCounterNext, loopCounterVariant). Returns computed values.
           */
          function _C(
            loopCounter,
            loopCounterAlt,
            callArgumentVariant,
            callArgumentExtra,
            loopCounterNext,
            loopCounterVariant,
            loopCounterExtra,
          ) {
            loopCounterExtra =
              loopCounter +
              (loopCounterAlt ^ callArgumentVariant ^ callArgumentExtra) +
              loopCounterNext +
              loopCounterExtra;
            return (
              ((loopCounterExtra << loopCounterVariant) | (loopCounterExtra >>> (32 - loopCounterVariant))) +
              loopCounterAlt
            );
          }
          /*
           * SUMMARY: Runs a block of module logic. Takes 6 arguments (loopCounter, loopCounterAlt, callArgumentVariant, callArgumentExtra, loopCounterNext, loopCounterVariant). Returns computed values.
           */
          function _D(
            loopCounter,
            loopCounterAlt,
            callArgumentVariant,
            callArgumentExtra,
            loopCounterNext,
            loopCounterVariant,
            loopCounterExtra,
          ) {
            loopCounterExtra =
              loopCounter +
              (callArgumentVariant ^ (loopCounterAlt | ~callArgumentExtra)) +
              loopCounterNext +
              loopCounterExtra;
            return (
              ((loopCounterExtra << loopCounterVariant) | (loopCounterExtra >>> (32 - loopCounterVariant))) +
              loopCounterAlt
            );
          }
          callArgumentAlt.MD5 = hasher._createHelper(callArgumentNext);
          callArgumentAlt.HmacMD5 = hasher._createHmacHelper(callArgumentNext);
        })(Math),
        (P = (M = U).lib),
        (t = P.WordArray),
        (e = P.Hasher),
        (P = M.algo),
        (l = []),
        (P = P.SHA1 =
          e.extend({
            /*
             * SUMMARY: Runs a block of module logic.
             */
            _doReset: function () {
              /* 3285377520 => large offset constant used by the obfuscated arithmetic */
              this._hash = new t.init([1732584193, 4023233417, 2562383102, 271733878, 3285377520]);
            },
            /*
             * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, loopCounter).
             */
            _doProcessBlock: function (callArgument, loopCounter) {
              /* 80 => numeric constant used in the surrounding arithmetic (for (var words = this._hash.words, loopCounterAlt = words[0], loopCounterNext = words[1], ) */
              for (
                var words = this._hash.words,
                  loopCounterAlt = words[0],
                  loopCounterNext = words[1],
                  loopCounterVariant = words[2],
                  loopCounterExtra = words[3],
                  loopCounterSecond = words[4],
                  i = 0;
                i < 80;
                i++
              ) {
                i < 16
                  ? (l[i] = 0 | callArgument[loopCounter + i])
                  : ((joinedText = l[i - 3] ^ l[i - 8] ^ l[i - 14] ^ l[i - 16]),
                    (l[i] = (joinedText << 1) | (joinedText >>> 31)));
                var joinedText = ((loopCounterAlt << 5) | (loopCounterAlt >>> 27)) + loopCounterSecond + l[i];
                /* 1859775393 => large offset constant used by the obfuscated arithmetic */
                /* 1518500249 => large offset constant used by the obfuscated arithmetic */
                joinedText +=
                  i < 20
                    ? 1518500249 + ((loopCounterNext & loopCounterVariant) | (~loopCounterNext & loopCounterExtra))
                    : i < 40
                      ? 1859775393 + (loopCounterNext ^ loopCounterVariant ^ loopCounterExtra)
                      : i < 60
                        ? ((loopCounterNext & loopCounterVariant) |
                            (loopCounterNext & loopCounterExtra) |
                            (loopCounterVariant & loopCounterExtra)) -
                          1894007588
                        : (loopCounterNext ^ loopCounterVariant ^ loopCounterExtra) - 899497514;
                loopCounterSecond = loopCounterExtra;
                loopCounterExtra = loopCounterVariant;
                loopCounterVariant = (loopCounterNext << 30) | (loopCounterNext >>> 2);
                loopCounterNext = loopCounterAlt;
                loopCounterAlt = joinedText;
              }
              words[0] = (words[0] + loopCounterAlt) | 0;
              words[1] = (words[1] + loopCounterNext) | 0;
              words[2] = (words[2] + loopCounterVariant) | 0;
              words[3] = (words[3] + loopCounterExtra) | 0;
              words[4] = (words[4] + loopCounterSecond) | 0;
            },
            /*
             * SUMMARY: Runs a block of module logic. Returns computed values.
             */
            _doFinalize: function () {
              var _data = this._data,
                words = _data.words,
                computedNumber = 8 * this._nDataBytes,
                computedNumberAlt = 8 * _data.sigBytes;
              return (
                (words[computedNumberAlt >>> 5] |= 128 << (24 - (computedNumberAlt % 32))),
                (words[14 + (((64 + computedNumberAlt) >>> 9) << 4)] = Math.floor(computedNumber / 4294967296)),
                (words[15 + (((64 + computedNumberAlt) >>> 9) << 4)] = computedNumber),
                (_data.sigBytes = 4 * words.length),
                this._process(),
                this._hash
              );
            },
            clone: function () {
              var callArgument = e.clone.call(this);
              return ((callArgument._hash = this._hash.clone()), callArgument);
            },
          })),
        (M.SHA1 = e._createHelper(P)),
        (M.HmacSHA1 = e._createHmacHelper(P)),
        /*
         * SUMMARY: Performs cryptographic operations. Takes one argument (callArgument). Returns computed values.
         */
        (function (callArgument) {
          var callArgumentAlt = U,
            callArgumentNext = callArgumentAlt.lib,
            wordArray = callArgumentNext.WordArray,
            hasher = callArgumentNext.Hasher,
            callArgumentNext = callArgumentAlt.algo,
            emptyList = [],
            emptyListAlt = [];
          !(
            /*
             * SUMMARY: Runs a block of module logic. Returns computed values.
             */
            (function () {
              function callbackFn(loopCounter) {
                return (4294967296 * (loopCounter - (0 | loopCounter))) | 0;
              }
              for (var i = 2, j = 0; j < 64;) {
                !(
                  /*
                   * SUMMARY: Runs a block of module logic. Takes one argument (loopCounter). Returns a result.
                   */
                  (function (loopCounter) {
                    for (var sqrtValue = callArgument.sqrt(loopCounter), i = 2; i <= sqrtValue; i++)
                      if (!(loopCounter % i)) return;
                    return 1;
                  })(i)
                ) ||
                  (j < 8 && (emptyList[j] = callbackFn(callArgument.pow(i, 0.5))),
                  (emptyListAlt[j] = callbackFn(callArgument.pow(i, 1 / 3))),
                  j++);
                i++;
              }
            })()
          );
          var _3 = [],
            callArgumentNext = (callArgumentNext.SHA256 = hasher.extend({
              _doReset: function () {
                this._hash = new wordArray.init(emptyList.slice(0));
              },
              /*
               * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentVariant, loopCounter).
               */
              _doProcessBlock: function (callArgumentVariant, loopCounter) {
                for (
                  var words = this._hash.words,
                    loopCounterAlt = words[0],
                    loopCounterNext = words[1],
                    loopCounterVariant = words[2],
                    loopCounterExtra = words[3],
                    loopCounterSecond = words[4],
                    loopCounterThird = words[5],
                    loopCounterFourth = words[6],
                    loopCounterFifth = words[7],
                    i = 0;
                  i < 64;
                  i++
                ) {
                  i < 16
                    ? (_3[i] = 0 | callArgumentVariant[loopCounter + i])
                    : ((loopCounterOther = _3[i - 15]),
                      (joinedText = _3[i - 2]),
                      (_3[i] =
                        (((loopCounterOther << 25) | (loopCounterOther >>> 7)) ^
                          ((loopCounterOther << 14) | (loopCounterOther >>> 18)) ^
                          (loopCounterOther >>> 3)) +
                        _3[i - 7] +
                        (((joinedText << 15) | (joinedText >>> 17)) ^
                          ((joinedText << 13) | (joinedText >>> 19)) ^
                          (joinedText >>> 10)) +
                        _3[i - 16]));
                  var loopCounterOther =
                      (loopCounterAlt & loopCounterNext) ^
                      (loopCounterAlt & loopCounterVariant) ^
                      (loopCounterNext & loopCounterVariant),
                    joinedText =
                      loopCounterFifth +
                      (((loopCounterSecond << 26) | (loopCounterSecond >>> 6)) ^
                        ((loopCounterSecond << 21) | (loopCounterSecond >>> 11)) ^
                        ((loopCounterSecond << 7) | (loopCounterSecond >>> 25))) +
                      ((loopCounterSecond & loopCounterThird) ^ (~loopCounterSecond & loopCounterFourth)) +
                      emptyListAlt[i] +
                      _3[i],
                    loopCounterFifth = loopCounterFourth,
                    loopCounterFourth = loopCounterThird,
                    loopCounterThird = loopCounterSecond,
                    loopCounterSecond = (loopCounterExtra + joinedText) | 0,
                    loopCounterExtra = loopCounterVariant,
                    loopCounterVariant = loopCounterNext,
                    loopCounterNext = loopCounterAlt,
                    loopCounterAlt =
                      (joinedText +
                        ((((loopCounterAlt << 30) | (loopCounterAlt >>> 2)) ^
                          ((loopCounterAlt << 19) | (loopCounterAlt >>> 13)) ^
                          ((loopCounterAlt << 10) | (loopCounterAlt >>> 22))) +
                          loopCounterOther)) |
                      0;
                }
                words[0] = (words[0] + loopCounterAlt) | 0;
                words[1] = (words[1] + loopCounterNext) | 0;
                words[2] = (words[2] + loopCounterVariant) | 0;
                words[3] = (words[3] + loopCounterExtra) | 0;
                words[4] = (words[4] + loopCounterSecond) | 0;
                words[5] = (words[5] + loopCounterThird) | 0;
                words[6] = (words[6] + loopCounterFourth) | 0;
                words[7] = (words[7] + loopCounterFifth) | 0;
              },
              /*
               * SUMMARY: Runs a block of module logic. Returns computed values.
               */
              _doFinalize: function () {
                var _data = this._data,
                  words = _data.words,
                  computedNumber = 8 * this._nDataBytes,
                  computedNumberAlt = 8 * _data.sigBytes;
                return (
                  (words[computedNumberAlt >>> 5] |= 128 << (24 - (computedNumberAlt % 32))),
                  (words[14 + (((64 + computedNumberAlt) >>> 9) << 4)] = callArgument.floor(
                    computedNumber / 4294967296,
                  )),
                  (words[15 + (((64 + computedNumberAlt) >>> 9) << 4)] = computedNumber),
                  (_data.sigBytes = 4 * words.length),
                  this._process(),
                  this._hash
                );
              },
              /*
               * SUMMARY: Runs a block of module logic. Returns computed values.
               */
              clone: function () {
                var callArgumentVariant = hasher.clone.call(this);
                return ((callArgumentVariant._hash = this._hash.clone()), callArgumentVariant);
              },
            }));
          callArgumentAlt.SHA256 = hasher._createHelper(callArgumentNext);
          callArgumentAlt.HmacSHA256 = hasher._createHmacHelper(callArgumentNext);
        })(Math),
        (r = (w = U).lib.WordArray),
        (F = w.algo),
        (i = F.SHA256),
        (F = F.SHA224 =
          i.extend({
            /*
             * SUMMARY: Runs a block of module logic.
             */
            _doReset: function () {
              /* 3204075428 => large offset constant used by the obfuscated arithmetic */
              /* 1694076839 => large offset constant used by the obfuscated arithmetic */
              /* 1750603025 => large offset constant used by the obfuscated arithmetic */
              /* 4290775857 => large offset constant used by the obfuscated arithmetic */
              /* 4144912697 => large offset constant used by the obfuscated arithmetic */
              /* 812702999 => large offset constant used by the obfuscated arithmetic */
              /* 914150663 => large offset constant used by the obfuscated arithmetic */
              /* 3238371032 => large offset constant used by the obfuscated arithmetic */
              this._hash = new r.init([
                3238371032, 914150663, 812702999, 4144912697, 4290775857, 1750603025, 1694076839, 3204075428,
              ]);
            },
            _doFinalize: function () {
              var callArgument = i._doFinalize.call(this);
              return ((callArgument.sigBytes -= 4), callArgument);
            },
          })),
        (w.SHA224 = i._createHelper(F)),
        (w.HmacSHA224 = i._createHmacHelper(F)),
        /*
         * SUMMARY: Performs cryptographic operations. Returns computed values.
         */
        (function () {
          var callArgument = U,
            hasher = callArgument.lib.Hasher,
            callArgumentAlt = callArgument.x64,
            word = callArgumentAlt.Word,
            wordArray = callArgumentAlt.WordArray,
            callArgumentAlt = callArgument.algo;
          function callbackFn() {
            return word.create.apply(word, arguments);
          }
          var t1 = [
              callbackFn(1116352408, 3609767458),
              callbackFn(1899447441, 602891725),
              callbackFn(3049323471, 3964484399),
              callbackFn(3921009573, 2173295548),
              callbackFn(961987163, 4081628472),
              callbackFn(1508970993, 3053834265),
              callbackFn(2453635748, 2937671579),
              callbackFn(2870763221, 3664609560),
              callbackFn(3624381080, 2734883394),
              callbackFn(310598401, 1164996542),
              callbackFn(607225278, 1323610764),
              callbackFn(1426881987, 3590304994),
              callbackFn(1925078388, 4068182383),
              callbackFn(2162078206, 991336113),
              callbackFn(2614888103, 633803317),
              callbackFn(3248222580, 3479774868),
              callbackFn(3835390401, 2666613458),
              callbackFn(4022224774, 944711139),
              callbackFn(264347078, 2341262773),
              callbackFn(604807628, 2007800933),
              callbackFn(770255983, 1495990901),
              callbackFn(1249150122, 1856431235),
              callbackFn(1555081692, 3175218132),
              callbackFn(1996064986, 2198950837),
              callbackFn(2554220882, 3999719339),
              callbackFn(2821834349, 766784016),
              callbackFn(2952996808, 2566594879),
              callbackFn(3210313671, 3203337956),
              callbackFn(3336571891, 1034457026),
              callbackFn(3584528711, 2466948901),
              callbackFn(113926993, 3758326383),
              callbackFn(338241895, 168717936),
              callbackFn(666307205, 1188179964),
              callbackFn(773529912, 1546045734),
              callbackFn(1294757372, 1522805485),
              callbackFn(1396182291, 2643833823),
              callbackFn(1695183700, 2343527390),
              callbackFn(1986661051, 1014477480),
              callbackFn(2177026350, 1206759142),
              callbackFn(2456956037, 344077627),
              callbackFn(2730485921, 1290863460),
              callbackFn(2820302411, 3158454273),
              callbackFn(3259730800, 3505952657),
              callbackFn(3345764771, 106217008),
              callbackFn(3516065817, 3606008344),
              callbackFn(3600352804, 1432725776),
              callbackFn(4094571909, 1467031594),
              callbackFn(275423344, 851169720),
              callbackFn(430227734, 3100823752),
              callbackFn(506948616, 1363258195),
              callbackFn(659060556, 3750685593),
              callbackFn(883997877, 3785050280),
              callbackFn(958139571, 3318307427),
              callbackFn(1322822218, 3812723403),
              callbackFn(1537002063, 2003034995),
              callbackFn(1747873779, 3602036899),
              callbackFn(1955562222, 1575990012),
              callbackFn(2024104815, 1125592928),
              callbackFn(2227730452, 2716904306),
              callbackFn(2361852424, 442776044),
              callbackFn(2428436474, 593698344),
              callbackFn(2756734187, 3733110249),
              callbackFn(3204031479, 2999351573),
              callbackFn(3329325298, 3815920427),
              callbackFn(3391569614, 3928383900),
              callbackFn(3515267271, 566280711),
              callbackFn(3940187606, 3454069534),
              callbackFn(4118630271, 4000239992),
              callbackFn(116418474, 1914138554),
              callbackFn(174292421, 2731055270),
              callbackFn(289380356, 3203993006),
              callbackFn(460393269, 320620315),
              callbackFn(685471733, 587496836),
              callbackFn(852142971, 1086792851),
              callbackFn(1017036298, 365543100),
              callbackFn(1126000580, 2618297676),
              callbackFn(1288033470, 3409855158),
              callbackFn(1501505948, 4234509866),
              callbackFn(1607167915, 987167468),
              callbackFn(1816402316, 1246189591),
            ],
            e1 = [];
          !(function () {
            for (var i = 0; i < 80; i++) e1[i] = callbackFn();
          })();
          callArgumentAlt = callArgumentAlt.SHA512 = hasher.extend({
            /*
             * SUMMARY: Runs a block of module logic.
             */
            _doReset: function () {
              this._hash = new wordArray.init([
                new word.init(1779033703, 4089235720),
                new word.init(3144134277, 2227873595),
                new word.init(1013904242, 4271175723),
                new word.init(2773480762, 1595750129),
                new word.init(1359893119, 2917565137),
                new word.init(2600822924, 725511199),
                new word.init(528734635, 4215389547),
                new word.init(1541459225, 327033209),
              ]);
            },
            /*
             * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentNext, loopCounter).
             */
            _doProcessBlock: function (callArgumentNext, loopCounter) {
              for (
                var words = this._hash.words,
                  callArgumentVariant = words[0],
                  callArgumentExtra = words[1],
                  callArgumentSecond = words[2],
                  callArgumentThird = words[3],
                  callArgumentFourth = words[4],
                  callArgumentFifth = words[5],
                  callArgumentOther = words[6],
                  callArgumentBackup = words[7],
                  high = callArgumentVariant.high,
                  loopCounterAlt = callArgumentVariant.low,
                  highAlt = callArgumentExtra.high,
                  loopCounterNext = callArgumentExtra.low,
                  _4 = callArgumentSecond.high,
                  loopCounterVariant = callArgumentSecond.low,
                  highNext = callArgumentThird.high,
                  loopCounterExtra = callArgumentThird.low,
                  highVariant = callArgumentFourth.high,
                  loopCounterSecond = callArgumentFourth.low,
                  highExtra = callArgumentFifth.high,
                  loopCounterThird = callArgumentFifth.low,
                  highSecond = callArgumentOther.high,
                  loopCounterFourth = callArgumentOther.low,
                  highThird = callArgumentBackup.high,
                  words = callArgumentBackup.low,
                  loopCounterFifth = high,
                  loopCounterOther = loopCounterAlt,
                  loopCounterBackup = highAlt,
                  loopCounterAgain = loopCounterNext,
                  loopCounterMore = _4,
                  _E = loopCounterVariant,
                  _R = highNext,
                  _M = loopCounterExtra,
                  _F = highVariant,
                  _P = loopCounterSecond,
                  _W = highExtra,
                  _O = loopCounterThird,
                  _I = highSecond,
                  _U = loopCounterFourth,
                  _K = highThird,
                  _X = words,
                  _L = 0;
                _L < 80;
                _L++
              ) {
                var _j,
                  _T,
                  N = e1[_L];
                _L < 16
                  ? ((_T = N.high = 0 | callArgumentNext[loopCounter + 2 * _L]),
                    (_j = N.low = 0 | callArgumentNext[loopCounter + 2 * _L + 1]))
                  : (($ = (_q = e1[_L - 15]).high),
                    (J = _q.low),
                    (G = (Q = e1[_L - 2]).high),
                    (V = Q.low),
                    (Z = (Y = e1[_L - 7]).high),
                    (_q = Y.low),
                    (Y = (Q = e1[_L - 16]).high),
                    (_T =
                      (_T =
                        ((($ >>> 1) | (J << 31)) ^ (($ >>> 8) | (J << 24)) ^ ($ >>> 7)) +
                        Z +
                        ((_j =
                          (Z = ((J >>> 1) | ($ << 31)) ^ ((J >>> 8) | ($ << 24)) ^ ((J >>> 7) | ($ << 25))) + _q) >>>
                          0 <
                        Z >>> 0
                          ? 1
                          : 0)) +
                      (((G >>> 19) | (V << 13)) ^ ((G << 3) | (V >>> 29)) ^ (G >>> 6)) +
                      ((_j += J = ((V >>> 19) | (G << 13)) ^ ((V << 3) | (G >>> 29)) ^ ((V >>> 6) | (G << 26))) >>> 0 <
                      J >>> 0
                        ? 1
                        : 0)),
                    (_j += $ = Q.low),
                    (N.high = _T = _T + Y + (_j >>> 0 < $ >>> 0 ? 1 : 0)),
                    (N.low = _j));
                var _q = (_F & _W) ^ (~_F & _I),
                  Z = (_P & _O) ^ (~_P & _U),
                  V =
                    (loopCounterFifth & loopCounterBackup) ^
                    (loopCounterFifth & loopCounterMore) ^
                    (loopCounterBackup & loopCounterMore),
                  G =
                    ((loopCounterOther >>> 28) | (loopCounterFifth << 4)) ^
                    ((loopCounterOther << 30) | (loopCounterFifth >>> 2)) ^
                    ((loopCounterOther << 25) | (loopCounterFifth >>> 7)),
                  J = t1[_L],
                  Q = J.high,
                  Y = J.low,
                  $ = _X + (((_P >>> 14) | (_F << 18)) ^ ((_P >>> 18) | (_F << 14)) ^ ((_P << 23) | (_F >>> 9))),
                  N =
                    _K +
                    (((_F >>> 14) | (_P << 18)) ^ ((_F >>> 18) | (_P << 14)) ^ ((_F << 23) | (_P >>> 9))) +
                    ($ >>> 0 < _X >>> 0 ? 1 : 0),
                  J = G + ((loopCounterOther & loopCounterAgain) ^ (loopCounterOther & _E) ^ (loopCounterAgain & _E)),
                  _K = _I,
                  _X = _U,
                  _I = _W,
                  _U = _O,
                  _W = _F,
                  _O = _P,
                  _F =
                    (_R +
                      (N =
                        (N =
                          (N = N + _q + (($ = $ + Z) >>> 0 < Z >>> 0 ? 1 : 0)) +
                          Q +
                          (($ = $ + Y) >>> 0 < Y >>> 0 ? 1 : 0)) +
                        _T +
                        (($ = $ + _j) >>> 0 < _j >>> 0 ? 1 : 0)) +
                      ((_P = (_M + $) | 0) >>> 0 < _M >>> 0 ? 1 : 0)) |
                    0,
                  _R = loopCounterMore,
                  _M = _E,
                  loopCounterMore = loopCounterBackup,
                  _E = loopCounterAgain,
                  loopCounterBackup = loopCounterFifth,
                  loopCounterAgain = loopCounterOther,
                  loopCounterFifth =
                    (N +
                      ((((loopCounterFifth >>> 28) | (loopCounterOther << 4)) ^
                        ((loopCounterFifth << 30) | (loopCounterOther >>> 2)) ^
                        ((loopCounterFifth << 25) | (loopCounterOther >>> 7))) +
                        V +
                        (J >>> 0 < G >>> 0 ? 1 : 0)) +
                      ((loopCounterOther = ($ + J) | 0) >>> 0 < $ >>> 0 ? 1 : 0)) |
                    0;
              }
              loopCounterAlt = callArgumentVariant.low = loopCounterAlt + loopCounterOther;
              callArgumentVariant.high =
                high + loopCounterFifth + (loopCounterAlt >>> 0 < loopCounterOther >>> 0 ? 1 : 0);
              loopCounterNext = callArgumentExtra.low = loopCounterNext + loopCounterAgain;
              callArgumentExtra.high =
                highAlt + loopCounterBackup + (loopCounterNext >>> 0 < loopCounterAgain >>> 0 ? 1 : 0);
              loopCounterVariant = callArgumentSecond.low = loopCounterVariant + _E;
              callArgumentSecond.high = _4 + loopCounterMore + (loopCounterVariant >>> 0 < _E >>> 0 ? 1 : 0);
              loopCounterExtra = callArgumentThird.low = loopCounterExtra + _M;
              callArgumentThird.high = highNext + _R + (loopCounterExtra >>> 0 < _M >>> 0 ? 1 : 0);
              loopCounterSecond = callArgumentFourth.low = loopCounterSecond + _P;
              callArgumentFourth.high = highVariant + _F + (loopCounterSecond >>> 0 < _P >>> 0 ? 1 : 0);
              loopCounterThird = callArgumentFifth.low = loopCounterThird + _O;
              callArgumentFifth.high = highExtra + _W + (loopCounterThird >>> 0 < _O >>> 0 ? 1 : 0);
              loopCounterFourth = callArgumentOther.low = loopCounterFourth + _U;
              callArgumentOther.high = highSecond + _I + (loopCounterFourth >>> 0 < _U >>> 0 ? 1 : 0);
              words = callArgumentBackup.low = words + _X;
              callArgumentBackup.high = highThird + _K + (words >>> 0 < _X >>> 0 ? 1 : 0);
            },
            /*
             * SUMMARY: Runs a block of module logic. Returns computed values.
             */
            _doFinalize: function () {
              var _data = this._data,
                words = _data.words,
                computedNumber = 8 * this._nDataBytes,
                computedNumberAlt = 8 * _data.sigBytes;
              return (
                (words[computedNumberAlt >>> 5] |= 128 << (24 - (computedNumberAlt % 32))),
                (words[30 + (((128 + computedNumberAlt) >>> 10) << 5)] = Math.floor(computedNumber / 4294967296)),
                (words[31 + (((128 + computedNumberAlt) >>> 10) << 5)] = computedNumber),
                (_data.sigBytes = 4 * words.length),
                this._process(),
                this._hash.toX32()
              );
            },
            clone: function () {
              var callArgumentNext = hasher.clone.call(this);
              return ((callArgumentNext._hash = this._hash.clone()), callArgumentNext);
            },
            blockSize: 32,
          });
          callArgument.SHA512 = hasher._createHelper(callArgumentAlt);
          callArgument.HmacSHA512 = hasher._createHmacHelper(callArgumentAlt);
        })(),
        (P = (M = U).x64),
        (c = P.Word),
        (f = P.WordArray),
        (P = M.algo),
        (d = P.SHA512),
        (P = P.SHA384 =
          d.extend({
            /*
             * SUMMARY: Runs a block of module logic.
             */
            _doReset: function () {
              this._hash = new f.init([
                new c.init(3418070365, 3238371032),
                new c.init(1654270250, 914150663),
                new c.init(2438529370, 812702999),
                new c.init(355462360, 4144912697),
                new c.init(1731405415, 4290775857),
                new c.init(2394180231, 1750603025),
                new c.init(3675008525, 1694076839),
                new c.init(1203062813, 3204075428),
              ]);
            },
            _doFinalize: function () {
              var callArgument = d._doFinalize.call(this);
              return ((callArgument.sigBytes -= 16), callArgument);
            },
          })),
        (M.SHA384 = d._createHelper(P)),
        (M.HmacSHA384 = d._createHmacHelper(P)),
        /*
         * SUMMARY: Performs cryptographic operations. Takes one argument (callArgument). Returns computed values.
         */
        (function (callArgument) {
          var callArgumentAlt = U,
            callArgumentNext = callArgumentAlt.lib,
            wordArray = callArgumentNext.WordArray,
            hasher = callArgumentNext.Hasher,
            word = callArgumentAlt.x64.Word,
            callArgumentNext = callArgumentAlt.algo,
            emptyList = [],
            emptyListAlt = [],
            emptyListNext = [];
          !(
            /*
             * SUMMARY: Runs a block of module logic.
             */
            (function () {
              for (var loopCounter = 1, loopCounterAlt = 0, i = 0; i < 24; i++) {
                emptyList[loopCounter + 5 * loopCounterAlt] = (((i + 1) * (i + 2)) / 2) % 64;
                var computedNumber = (2 * loopCounter + 3 * loopCounterAlt) % 5;
                loopCounter = loopCounterAlt % 5;
                loopCounterAlt = computedNumber;
              }
              for (loopCounter = 0; loopCounter < 5; loopCounter++)
                for (loopCounterAlt = 0; loopCounterAlt < 5; loopCounterAlt++)
                  emptyListAlt[loopCounter + 5 * loopCounterAlt] =
                    loopCounterAlt + ((2 * loopCounter + 3 * loopCounterAlt) % 5) * 5;
              for (var callArgumentVariant = 1, j = 0; j < 24; j++) {
                for (var computedNumberAlt, callArgumentExtra = 0, callArgumentSecond = 0, k = 0; k < 7; k++) {
                  1 & callArgumentVariant &&
                    ((computedNumberAlt = (1 << k) - 1) < 32
                      ? (callArgumentSecond ^= 1 << computedNumberAlt)
                      : (callArgumentExtra ^= 1 << (computedNumberAlt - 32)));
                  128 & callArgumentVariant
                    ? (callArgumentVariant = (callArgumentVariant << 1) ^ 113)
                    : (callArgumentVariant <<= 1);
                }
                emptyListNext[j] = word.create(callArgumentExtra, callArgumentSecond);
              }
            })()
          );
          var emptyListVariant = [];
          !(function () {
            for (var i = 0; i < 25; i++) emptyListVariant[i] = word.create();
          })();
          /* 512 => numeric constant used in the surrounding arithmetic (callArgumentNext = callArgumentNext.SHA3 = hasher.extend({ cfg: hasher.cfg.extend({ output) */
          callArgumentNext = callArgumentNext.SHA3 = hasher.extend({
            cfg: hasher.cfg.extend({
              outputLength: 512,
            }),
            /*
             * SUMMARY: Runs a block of module logic.
             */
            _doReset: function () {
              for (var callArgumentVariant = (this._state = []), i = 0; i < 25; i++)
                callArgumentVariant[i] = new word.init();
              this.blockSize = (1600 - 2 * this.cfg.outputLength) / 32;
            },
            /*
             * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentVariant, loopCounter).
             */
            _doProcessBlock: function (callArgumentVariant, loopCounter) {
              for (var _state = this._state, computedNumber = this.blockSize / 2, i = 0; i < computedNumber; i++) {
                var callArgumentExtra = callArgumentVariant[loopCounter + 2 * i],
                  callArgumentSecond = callArgumentVariant[loopCounter + 2 * i + 1],
                  callArgumentExtra =
                    (16711935 & ((callArgumentExtra << 8) | (callArgumentExtra >>> 24))) |
                    (4278255360 & ((callArgumentExtra << 24) | (callArgumentExtra >>> 8)));
                (callArgumentFurther = _state[i]).high ^= callArgumentSecond =
                  (16711935 & ((callArgumentSecond << 8) | (callArgumentSecond >>> 24))) |
                  (4278255360 & ((callArgumentSecond << 24) | (callArgumentSecond >>> 8)));
                callArgumentFurther.low ^= callArgumentExtra;
              }
              for (var j = 0; j < 24; j++) {
                for (var k = 0; k < 5; k++) {
                  for (var callArgumentThird = 0, callArgumentFourth = 0, m = 0; m < 5; m++) {
                    callArgumentThird ^= (callArgumentFurther = _state[k + 5 * m]).high;
                    callArgumentFourth ^= callArgumentFurther.low;
                  }
                  var callArgumentFifth = emptyListVariant[k];
                  callArgumentFifth.high = callArgumentThird;
                  callArgumentFifth.low = callArgumentFourth;
                }
                for (k = 0; k < 5; k++)
                  for (
                    var callArgumentOther = emptyListVariant[(k + 4) % 5],
                      callArgumentBackup = emptyListVariant[(k + 1) % 5],
                      _5 = callArgumentBackup.high,
                      callArgumentBackup = callArgumentBackup.low,
                      callArgumentThird = callArgumentOther.high ^ ((_5 << 1) | (callArgumentBackup >>> 31)),
                      callArgumentFourth = callArgumentOther.low ^ ((callArgumentBackup << 1) | (_5 >>> 31)),
                      m = 0;
                    m < 5;
                    m++
                  ) {
                    (callArgumentFurther = _state[k + 5 * m]).high ^= callArgumentThird;
                    callArgumentFurther.low ^= callArgumentFourth;
                  }
                for (var n = 1; n < 25; n++) {
                  var high = (callArgumentFurther = _state[n]).high,
                    callArgumentAgain = callArgumentFurther.low,
                    loopCounterAlt = emptyList[n];
                  callArgumentFourth =
                    loopCounterAlt < 32
                      ? ((callArgumentThird = (high << loopCounterAlt) | (callArgumentAgain >>> (32 - loopCounterAlt))),
                        (callArgumentAgain << loopCounterAlt) | (high >>> (32 - loopCounterAlt)))
                      : ((callArgumentThird =
                          (callArgumentAgain << (loopCounterAlt - 32)) | (high >>> (64 - loopCounterAlt))),
                        (high << (loopCounterAlt - 32)) | (callArgumentAgain >>> (64 - loopCounterAlt)));
                  loopCounterAlt = emptyListVariant[emptyListAlt[n]];
                  loopCounterAlt.high = callArgumentThird;
                  loopCounterAlt.low = callArgumentFourth;
                }
                var callArgumentMore = emptyListVariant[0],
                  callArgumentLater = _state[0];
                callArgumentMore.high = callArgumentLater.high;
                callArgumentMore.low = callArgumentLater.low;
                for (k = 0; k < 5; k++)
                  for (m = 0; m < 5; m++) {
                    var callArgumentFurther = _state[(n = k + 5 * m)],
                      callArgumentAdded = emptyListVariant[n],
                      callArgumentAnother = emptyListVariant[((k + 1) % 5) + 5 * m],
                      callArgumentPair = emptyListVariant[((k + 2) % 5) + 5 * m];
                    callArgumentFurther.high =
                      callArgumentAdded.high ^ (~callArgumentAnother.high & callArgumentPair.high);
                    callArgumentFurther.low = callArgumentAdded.low ^ (~callArgumentAnother.low & callArgumentPair.low);
                  }
                callArgumentFurther = _state[0];
                callArgumentLater = emptyListNext[j];
                callArgumentFurther.high ^= callArgumentLater.high;
                callArgumentFurther.low ^= callArgumentLater.low;
              }
            },
            /*
             * SUMMARY: Runs a block of module logic. Returns computed values.
             */
            _doFinalize: function () {
              var _data = this._data,
                words = _data.words,
                loopCounter = (this._nDataBytes, 8 * _data.sigBytes),
                computedNumber = 32 * this.blockSize;
              words[loopCounter >>> 5] |= 1 << (24 - (loopCounter % 32));
              words[((callArgument.ceil((1 + loopCounter) / computedNumber) * computedNumber) >>> 5) - 1] |= 128;
              _data.sigBytes = 4 * words.length;
              this._process();
              for (
                var _state = this._state,
                  words = this.cfg.outputLength / 8,
                  computedNumberAlt = words / 8,
                  emptyListExtra = [],
                  i = 0;
                i < computedNumberAlt;
                i++
              ) {
                var callArgumentVariant = _state[i],
                  high = callArgumentVariant.high,
                  callArgumentVariant = callArgumentVariant.low,
                  high = (16711935 & ((high << 8) | (high >>> 24))) | (4278255360 & ((high << 24) | (high >>> 8)));
                emptyListExtra.push(
                  (callArgumentVariant =
                    (16711935 & ((callArgumentVariant << 8) | (callArgumentVariant >>> 24))) |
                    (4278255360 & ((callArgumentVariant << 24) | (callArgumentVariant >>> 8)))),
                );
                emptyListExtra.push(high);
              }
              return new wordArray.init(emptyListExtra, words);
            },
            /*
             * SUMMARY: Runs a block of module logic. Returns a result.
             */
            clone: function () {
              for (
                var callArgumentVariant = hasher.clone.call(this),
                  callArgumentExtra = (callArgumentVariant._state = this._state.slice(0)),
                  i = 0;
                i < 25;
                i++
              )
                callArgumentExtra[i] = callArgumentExtra[i].clone();
              return callArgumentVariant;
            },
          });
          callArgumentAlt.SHA3 = hasher._createHelper(callArgumentNext);
          callArgumentAlt.HmacSHA3 = hasher._createHmacHelper(callArgumentNext);
        })(Math),
        Math,
        (F = (w = U).lib),
        (u = F.WordArray),
        (p = F.Hasher),
        (F = w.algo),
        (S = u.create([
          0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8, 3,
          10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12, 1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2, 4, 0,
          5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13,
        ])),
        (x = u.create([
          5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12, 6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2,
          15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13, 8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14,
          12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11,
        ])),
        (b = u.create([
          11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8, 7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13,
          12, 11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5, 11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6,
          5, 12, 9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6,
        ])),
        (A = u.create([
          8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6, 9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13,
          11, 9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5, 15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5,
          15, 8, 8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11,
        ])),
        (H = u.create([0, 1518500249, 1859775393, 2400959708, 2840853838])),
        (z = u.create([1352829926, 1548603684, 1836072691, 2053994217, 0])),
        (F = F.RIPEMD160 =
          p.extend({
            _doReset: function () {
              this._hash = u.create([1732584193, 4023233417, 2562383102, 271733878, 3285377520]);
            },
            /*
             * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, loopCounter).
             */
            _doProcessBlock: function (callArgument, loopCounter) {
              for (var loopCounterAlt = 0; loopCounterAlt < 16; loopCounterAlt++) {
                var joinedText = loopCounter + loopCounterAlt,
                  callArgumentAlt = callArgument[joinedText];
                callArgument[joinedText] =
                  (16711935 & ((callArgumentAlt << 8) | (callArgumentAlt >>> 24))) |
                  (4278255360 & ((callArgumentAlt << 24) | (callArgumentAlt >>> 8)));
              }
              for (
                var loopCounterNext,
                  loopCounterVariant,
                  loopCounterExtra,
                  loopCounterSecond,
                  loopCounterThird,
                  callArgumentNext,
                  words = this._hash.words,
                  wordsAlt = H.words,
                  wordsNext = z.words,
                  wordsVariant = S.words,
                  _6 = x.words,
                  wordsExtra = b.words,
                  wordsSecond = A.words,
                  loopCounterFourth = (loopCounterNext = words[0]),
                  loopCounterFifth = (loopCounterVariant = words[1]),
                  loopCounterOther = (loopCounterExtra = words[2]),
                  loopCounterBackup = (loopCounterSecond = words[3]),
                  loopCounterAgain = (loopCounterThird = words[4]),
                  loopCounterAlt = 0;
                loopCounterAlt < 80;
                loopCounterAlt += 1
              ) {
                callArgumentNext = (loopCounterNext + callArgument[loopCounter + wordsVariant[loopCounterAlt]]) | 0;
                callArgumentNext +=
                  loopCounterAlt < 16
                    ? (loopCounterVariant ^ loopCounterExtra ^ loopCounterSecond) + wordsAlt[0]
                    : loopCounterAlt < 32
                      ? K(loopCounterVariant, loopCounterExtra, loopCounterSecond) + wordsAlt[1]
                      : loopCounterAlt < 48
                        ? ((loopCounterVariant | ~loopCounterExtra) ^ loopCounterSecond) + wordsAlt[2]
                        : loopCounterAlt < 64
                          ? X(loopCounterVariant, loopCounterExtra, loopCounterSecond) + wordsAlt[3]
                          : (loopCounterVariant ^ (loopCounterExtra | ~loopCounterSecond)) + wordsAlt[4];
                callArgumentNext =
                  ((callArgumentNext = L((callArgumentNext |= 0), wordsExtra[loopCounterAlt])) + loopCounterThird) | 0;
                loopCounterNext = loopCounterThird;
                loopCounterThird = loopCounterSecond;
                loopCounterSecond = L(loopCounterExtra, 10);
                loopCounterExtra = loopCounterVariant;
                loopCounterVariant = callArgumentNext;
                callArgumentNext = (loopCounterFourth + callArgument[loopCounter + _6[loopCounterAlt]]) | 0;
                callArgumentNext +=
                  loopCounterAlt < 16
                    ? (loopCounterFifth ^ (loopCounterOther | ~loopCounterBackup)) + wordsNext[0]
                    : loopCounterAlt < 32
                      ? X(loopCounterFifth, loopCounterOther, loopCounterBackup) + wordsNext[1]
                      : loopCounterAlt < 48
                        ? ((loopCounterFifth | ~loopCounterOther) ^ loopCounterBackup) + wordsNext[2]
                        : loopCounterAlt < 64
                          ? K(loopCounterFifth, loopCounterOther, loopCounterBackup) + wordsNext[3]
                          : (loopCounterFifth ^ loopCounterOther ^ loopCounterBackup) + wordsNext[4];
                callArgumentNext =
                  ((callArgumentNext = L((callArgumentNext |= 0), wordsSecond[loopCounterAlt])) + loopCounterAgain) | 0;
                loopCounterFourth = loopCounterAgain;
                loopCounterAgain = loopCounterBackup;
                loopCounterBackup = L(loopCounterOther, 10);
                loopCounterOther = loopCounterFifth;
                loopCounterFifth = callArgumentNext;
              }
              callArgumentNext = (words[1] + loopCounterExtra + loopCounterBackup) | 0;
              words[1] = (words[2] + loopCounterSecond + loopCounterAgain) | 0;
              words[2] = (words[3] + loopCounterThird + loopCounterFourth) | 0;
              words[3] = (words[4] + loopCounterNext + loopCounterFifth) | 0;
              words[4] = (words[0] + loopCounterVariant + loopCounterOther) | 0;
              words[0] = callArgumentNext;
            },
            /*
             * SUMMARY: Runs a block of module logic. Returns a result.
             */
            _doFinalize: function () {
              var _data = this._data,
                words = _data.words,
                computedNumber = 8 * this._nDataBytes,
                computedNumberAlt = 8 * _data.sigBytes;
              words[computedNumberAlt >>> 5] |= 128 << (24 - (computedNumberAlt % 32));
              words[14 + (((64 + computedNumberAlt) >>> 9) << 4)] =
                (16711935 & ((computedNumber << 8) | (computedNumber >>> 24))) |
                (4278255360 & ((computedNumber << 24) | (computedNumber >>> 8)));
              _data.sigBytes = 4 * (words.length + 1);
              this._process();
              for (var words = this._hash, wordsAlt = words.words, i = 0; i < 5; i++) {
                var callArgument = wordsAlt[i];
                wordsAlt[i] =
                  (16711935 & ((callArgument << 8) | (callArgument >>> 24))) |
                  (4278255360 & ((callArgument << 24) | (callArgument >>> 8)));
              }
              return words;
            },
            clone: function () {
              var callArgument = p.clone.call(this);
              return ((callArgument._hash = this._hash.clone()), callArgument);
            },
          })),
        (w.RIPEMD160 = p._createHelper(F)),
        (w.HmacRIPEMD160 = p._createHmacHelper(F)),
        (P = (M = U).lib.Base),
        (_ = M.enc.Utf8),
        (M.algo.HMAC = P.extend({
          /*
           * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, callArgumentAlt).
           */
          init: function (callArgument, callArgumentAlt) {
            callArgument = this._hasher = new callArgument.init();
            "string" == typeof callArgumentAlt && (callArgumentAlt = _.parse(callArgumentAlt));
            var blockSize = callArgument.blockSize,
              computedNumber = 4 * blockSize;
            (callArgumentAlt =
              callArgumentAlt.sigBytes > computedNumber
                ? callArgument.finalize(callArgumentAlt)
                : callArgumentAlt).clamp();
            for (
              var callArgument = (this._oKey = callArgumentAlt.clone()),
                callArgumentAlt = (this._iKey = callArgumentAlt.clone()),
                words = callArgument.words,
                wordsAlt = callArgumentAlt.words,
                i = 0;
              i < blockSize;
              i++
            ) {
              words[i] ^= 1549556828;
              wordsAlt[i] ^= 909522486;
            }
            callArgument.sigBytes = callArgumentAlt.sigBytes = computedNumber;
            this.reset();
          },
          reset: function () {
            var _hasher = this._hasher;
            _hasher.reset();
            _hasher.update(this._iKey);
          },
          update: function (callArgument) {
            return (this._hasher.update(callArgument), this);
          },
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (callArgument). Returns computed values.
           */
          finalize: function (callArgument) {
            var _hasher = this._hasher,
              callArgument = _hasher.finalize(callArgument);
            return (_hasher.reset(), _hasher.finalize(this._oKey.clone().concat(callArgument)));
          },
        })),
        (F = (w = U).lib),
        (M = F.Base),
        (v = F.WordArray),
        (P = w.algo),
        (F = P.SHA1),
        (g = P.HMAC),
        (y = P.PBKDF2 =
          M.extend({
            cfg: M.extend({
              keySize: 4,
              hasher: F,
              iterations: 1,
            }),
            init: function (callArgument) {
              this.cfg = this.cfg.extend(callArgument);
            },
            /*
             * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, callArgumentAlt). Returns computed values.
             */
            compute: function (callArgument, callArgumentAlt) {
              for (
                var callArgumentNext = this.cfg,
                  gOutcome = g.create(callArgumentNext.hasher, callArgument),
                  vOutcome = v.create(),
                  vOutcomeAlt = v.create([1]),
                  words = vOutcome.words,
                  wordsAlt = vOutcomeAlt.words,
                  keySize = callArgumentNext.keySize,
                  iterations = callArgumentNext.iterations;
                words.length < keySize;
              ) {
                var finalizeValue = gOutcome.update(callArgumentAlt).finalize(vOutcomeAlt);
                gOutcome.reset();
                for (
                  var wordsNext = finalizeValue.words,
                    loopCounter = wordsNext.length,
                    callArgumentVariant = finalizeValue,
                    i = 1;
                  i < iterations;
                  i++
                ) {
                  callArgumentVariant = gOutcome.finalize(callArgumentVariant);
                  gOutcome.reset();
                  for (var _7 = callArgumentVariant.words, j = 0; j < loopCounter; j++) wordsNext[j] ^= _7[j];
                }
                vOutcome.concat(finalizeValue);
                wordsAlt[0]++;
              }
              return ((vOutcome.sigBytes = 4 * keySize), vOutcome);
            },
          })),
        (w.PBKDF2 = function (callArgument, callArgumentAlt, callArgumentNext) {
          return y.create(callArgumentNext).compute(callArgument, callArgumentAlt);
        }),
        (M = (P = U).lib),
        (F = M.Base),
        (B = M.WordArray),
        (w = P.algo),
        (M = w.MD5),
        (k = w.EvpKDF =
          F.extend({
            cfg: F.extend({
              keySize: 4,
              hasher: M,
              iterations: 1,
            }),
            init: function (callArgument) {
              this.cfg = this.cfg.extend(callArgument);
            },
            /*
             * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, callArgumentAlt). Returns computed values.
             */
            compute: function (callArgument, callArgumentAlt) {
              for (
                var finalizeValue,
                  callArgumentNext = this.cfg,
                  callArgumentVariant = callArgumentNext.hasher.create(),
                  bOutcome = B.create(),
                  words = bOutcome.words,
                  keySize = callArgumentNext.keySize,
                  iterations = callArgumentNext.iterations;
                words.length < keySize;
              ) {
                finalizeValue && callArgumentVariant.update(finalizeValue);
                finalizeValue = callArgumentVariant.update(callArgument).finalize(callArgumentAlt);
                callArgumentVariant.reset();
                for (var i = 1; i < iterations; i++) {
                  finalizeValue = callArgumentVariant.finalize(finalizeValue);
                  callArgumentVariant.reset();
                }
                bOutcome.concat(finalizeValue);
              }
              return ((bOutcome.sigBytes = 4 * keySize), bOutcome);
            },
          })),
        (P.EvpKDF = function (callArgument, callArgumentAlt, callArgumentNext) {
          return k.create(callArgumentNext).compute(callArgument, callArgumentAlt);
        }),
        U.lib.Cipher ||
          /*
           * SUMMARY: Runs a block of module logic. Returns computed values.
           */
          (function () {
            var callArgument = U,
              callArgumentAlt = callArgument.lib,
              base = callArgumentAlt.Base,
              wordArray = callArgumentAlt.WordArray,
              bufferedBlockAlgorithm = callArgumentAlt.BufferedBlockAlgorithm,
              callArgumentNext = callArgument.enc,
              callArgumentVariant = (callArgumentNext.Utf8, callArgumentNext.Base64),
              localState = callArgument.algo.EvpKDF,
              callArgumentExtra = (callArgumentAlt.Cipher = bufferedBlockAlgorithm.extend({
                cfg: base.extend(),
                createEncryptor: function (callArgumentBackup, callArgumentAgain) {
                  return this.create(this._ENC_XFORM_MODE, callArgumentBackup, callArgumentAgain);
                },
                createDecryptor: function (callArgumentBackup, callArgumentAgain) {
                  return this.create(this._DEC_XFORM_MODE, callArgumentBackup, callArgumentAgain);
                },
                /*
                 * SUMMARY: Runs a block of module logic. Takes 3 arguments (callArgumentBackup, callArgumentAgain, callArgumentMore).
                 */
                init: function (callArgumentBackup, callArgumentAgain, callArgumentMore) {
                  this.cfg = this.cfg.extend(callArgumentMore);
                  this._xformMode = callArgumentBackup;
                  this._key = callArgumentAgain;
                  this.reset();
                },
                reset: function () {
                  bufferedBlockAlgorithm.reset.call(this);
                  this._doReset();
                },
                process: function (callArgumentBackup) {
                  return (this._append(callArgumentBackup), this._process());
                },
                finalize: function (callArgumentBackup) {
                  return (callArgumentBackup && this._append(callArgumentBackup), this._doFinalize());
                },
                keySize: 4,
                ivSize: 4,
                _ENC_XFORM_MODE: 1,
                _DEC_XFORM_MODE: 2,
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
                 */
                _createHelper: function (callArgumentBackup) {
                  return {
                    encrypt: function (callArgumentAgain, callArgumentMore, callArgumentLater) {
                      return callbackFn(callArgumentMore).encrypt(
                        callArgumentBackup,
                        callArgumentAgain,
                        callArgumentMore,
                        callArgumentLater,
                      );
                    },
                    decrypt: function (callArgumentAgain, callArgumentMore, callArgumentLater) {
                      return callbackFn(callArgumentMore).decrypt(
                        callArgumentBackup,
                        callArgumentAgain,
                        callArgumentMore,
                        callArgumentLater,
                      );
                    },
                  };
                },
              }));
            function callbackFn(callArgumentBackup) {
              return "string" == typeof callArgumentBackup ? callArgumentOther : callArgumentFifth;
            }
            callArgumentAlt.StreamCipher = callArgumentExtra.extend({
              _doFinalize: function () {
                return this._process(!0);
              },
              blockSize: 1,
            });
            var callArgumentSecond = (callArgument.mode = {}),
              callArgumentNext = (callArgumentAlt.BlockCipherMode = base.extend({
                createEncryptor: function (callArgumentBackup, callArgumentAgain) {
                  return this.Encryptor.create(callArgumentBackup, callArgumentAgain);
                },
                createDecryptor: function (callArgumentBackup, callArgumentAgain) {
                  return this.Decryptor.create(callArgumentBackup, callArgumentAgain);
                },
                init: function (callArgumentBackup, callArgumentAgain) {
                  this._cipher = callArgumentBackup;
                  this._iv = callArgumentAgain;
                },
              })),
              callArgumentNext = (callArgumentSecond.CBC =
                (((callArgumentSecond = callArgumentNext.extend()).Encryptor = callArgumentSecond.extend({
                  /*
                   * SUMMARY: Runs a block of module logic. Takes 2 arguments (collectedList, loopCounter).
                   */
                  processBlock: function (collectedList, loopCounter) {
                    var _cipher = this._cipher,
                      blockSize = _cipher.blockSize;
                    callArgumentThird.call(this, collectedList, loopCounter, blockSize);
                    _cipher.encryptBlock(collectedList, loopCounter);
                    this._prevBlock = collectedList.slice(loopCounter, loopCounter + blockSize);
                  },
                })),
                (callArgumentSecond.Decryptor = callArgumentSecond.extend({
                  /*
                   * SUMMARY: Runs a block of module logic. Takes 2 arguments (collectedList, loopCounter).
                   */
                  processBlock: function (collectedList, loopCounter) {
                    var _cipher = this._cipher,
                      blockSize = _cipher.blockSize,
                      callArgumentBackup = collectedList.slice(loopCounter, loopCounter + blockSize);
                    _cipher.decryptBlock(collectedList, loopCounter);
                    callArgumentThird.call(this, collectedList, loopCounter, blockSize);
                    this._prevBlock = callArgumentBackup;
                  },
                })),
                callArgumentSecond));
            /*
             * SUMMARY: Runs a block of module logic. Takes 3 arguments (callArgumentBackup, loopCounter, loopCounterAlt).
             */
            function callArgumentThird(callArgumentBackup, loopCounter, loopCounterAlt) {
              var _prevBlock,
                callArgumentAgain = this._iv;
              callArgumentAgain
                ? ((_prevBlock = callArgumentAgain), (this._iv = void 0))
                : (_prevBlock = this._prevBlock);
              for (var i = 0; i < loopCounterAlt; i++) callArgumentBackup[loopCounter + i] ^= _prevBlock[i];
            }
            var callArgumentSecond = ((callArgument.pad = {}).Pkcs7 = {
                /*
                 * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentBackup, loopCounter).
                 */
                pad: function (callArgumentBackup, loopCounter) {
                  for (
                    var loopCounter = 4 * loopCounter,
                      computedNumber = loopCounter - (callArgumentBackup.sigBytes % loopCounter),
                      callArgumentAgain =
                        (computedNumber << 24) | (computedNumber << 16) | (computedNumber << 8) | computedNumber,
                      emptyList = [],
                      loopCounterAlt = 0;
                    loopCounterAlt < computedNumber;
                    loopCounterAlt += 4
                  )
                    emptyList.push(callArgumentAgain);
                  loopCounter = wordArray.create(emptyList, computedNumber);
                  callArgumentBackup.concat(loopCounter);
                },
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup).
                 */
                unpad: function (callArgumentBackup) {
                  var callArgumentAgain = 255 & callArgumentBackup.words[(callArgumentBackup.sigBytes - 1) >>> 2];
                  callArgumentBackup.sigBytes -= callArgumentAgain;
                },
              }),
              callArgumentFourth =
                ((callArgumentAlt.BlockCipher = callArgumentExtra.extend({
                  cfg: callArgumentExtra.cfg.extend({
                    mode: callArgumentNext,
                    padding: callArgumentSecond,
                  }),
                  /*
                   * SUMMARY: Runs a block of module logic.
                   */
                  reset: function () {
                    var createEncryptor;
                    callArgumentExtra.reset.call(this);
                    var callArgumentBackup = this.cfg,
                      callArgumentAgain = callArgumentBackup.iv,
                      callArgumentBackup = callArgumentBackup.mode;
                    this._xformMode == this._ENC_XFORM_MODE
                      ? (createEncryptor = callArgumentBackup.createEncryptor)
                      : ((createEncryptor = callArgumentBackup.createDecryptor), (this._minBufferSize = 1));
                    this._mode && this._mode.__creator == createEncryptor
                      ? this._mode.init(this, callArgumentAgain && callArgumentAgain.words)
                      : ((this._mode = createEncryptor.call(
                          callArgumentBackup,
                          this,
                          callArgumentAgain && callArgumentAgain.words,
                        )),
                        (this._mode.__creator = createEncryptor));
                  },
                  _doProcessBlock: function (callArgumentBackup, callArgumentAgain) {
                    this._mode.processBlock(callArgumentBackup, callArgumentAgain);
                  },
                  /*
                   * SUMMARY: Runs a block of module logic. Returns computed values.
                   */
                  _doFinalize: function () {
                    var processValue,
                      padding = this.cfg.padding;
                    return (
                      this._xformMode == this._ENC_XFORM_MODE
                        ? (padding.pad(this._data, this.blockSize), (processValue = this._process(!0)))
                        : ((processValue = this._process(!0)), padding.unpad(processValue)),
                      processValue
                    );
                  },
                  blockSize: 4,
                })),
                (callArgumentAlt.CipherParams = base.extend({
                  init: function (callArgumentBackup) {
                    this.mixIn(callArgumentBackup);
                  },
                  toString: function (callArgumentBackup) {
                    return (callArgumentBackup || this.formatter).stringify(this);
                  },
                }))),
              callArgumentSecond = ((callArgument.format = {}).OpenSSL = {
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (callArgumentBackup). Returns computed values.
                 */
                stringify: function (callArgumentBackup) {
                  /* 1398893684 => large offset constant used by the obfuscated arithmetic */
                  var ciphertext = callArgumentBackup.ciphertext,
                    callArgumentBackup = callArgumentBackup.salt,
                    ciphertext = callArgumentBackup
                      ? wordArray.create([1398893684, 1701076831]).concat(callArgumentBackup).concat(ciphertext)
                      : ciphertext;
                  return ciphertext.toString(callArgumentVariant);
                },
                /*
                 * SUMMARY: Runs a block of module logic. Takes one argument (collectedList). Returns computed values.
                 */
                parse: function (collectedList) {
                  var callArgumentBackup,
                    parseValue = callArgumentVariant.parse(collectedList),
                    collectedList = parseValue.words;
                  return (
                    1398893684 == collectedList[0] &&
                      1701076831 == collectedList[1] &&
                      ((callArgumentBackup = wordArray.create(collectedList.slice(2, 4))),
                      collectedList.splice(0, 4),
                      (parseValue.sigBytes -= 16)),
                    callArgumentFourth.create({
                      ciphertext: parseValue,
                      salt: callArgumentBackup,
                    })
                  );
                },
              }),
              callArgumentFifth = (callArgumentAlt.SerializableCipher = base.extend({
                cfg: base.extend({
                  format: callArgumentSecond,
                }),
                /*
                 * SUMMARY: Runs a block of module logic. Takes 4 arguments (callArgumentBackup, callArgumentAgain, callArgumentMore, callArgumentLater). Returns computed values.
                 */
                encrypt: function (callArgumentBackup, callArgumentAgain, callArgumentMore, callArgumentLater) {
                  callArgumentLater = this.cfg.extend(callArgumentLater);
                  var createdEncryptor = callArgumentBackup.createEncryptor(callArgumentMore, callArgumentLater),
                    callArgumentAgain = createdEncryptor.finalize(callArgumentAgain),
                    createdEncryptor = createdEncryptor.cfg;
                  return callArgumentFourth.create({
                    ciphertext: callArgumentAgain,
                    key: callArgumentMore,
                    iv: createdEncryptor.iv,
                    algorithm: callArgumentBackup,
                    mode: createdEncryptor.mode,
                    padding: createdEncryptor.padding,
                    blockSize: callArgumentBackup.blockSize,
                    formatter: callArgumentLater.format,
                  });
                },
                /*
                 * SUMMARY: Runs a block of module logic. Takes 4 arguments (callArgumentBackup, callArgumentAgain, callArgumentMore, callArgumentLater). Returns computed values.
                 */
                decrypt: function (callArgumentBackup, callArgumentAgain, callArgumentMore, callArgumentLater) {
                  return (
                    (callArgumentLater = this.cfg.extend(callArgumentLater)),
                    (callArgumentAgain = this._parse(callArgumentAgain, callArgumentLater.format)),
                    callArgumentBackup
                      .createDecryptor(callArgumentMore, callArgumentLater)
                      .finalize(callArgumentAgain.ciphertext)
                  );
                },
                _parse: function (callArgumentBackup, callArgumentAgain) {
                  return "string" == typeof callArgumentBackup
                    ? callArgumentAgain.parse(callArgumentBackup, this)
                    : callArgumentBackup;
                },
              })),
              callArgument = ((callArgument.kdf = {}).OpenSSL = {
                /*
                 * SUMMARY: Runs a block of module logic. Takes 4 arguments (callArgumentBackup, loopCounter, loopCounterAlt, callArgumentAgain). Returns computed values.
                 */
                execute: function (callArgumentBackup, loopCounter, loopCounterAlt, callArgumentAgain) {
                  callArgumentAgain = callArgumentAgain || wordArray.random(8);
                  callArgumentBackup = localState
                    .create({
                      keySize: loopCounter + loopCounterAlt,
                    })
                    .compute(callArgumentBackup, callArgumentAgain);
                  loopCounterAlt = wordArray.create(callArgumentBackup.words.slice(loopCounter), 4 * loopCounterAlt);
                  return (
                    (callArgumentBackup.sigBytes = 4 * loopCounter),
                    callArgumentFourth.create({
                      key: callArgumentBackup,
                      iv: loopCounterAlt,
                      salt: callArgumentAgain,
                    })
                  );
                },
              }),
              callArgumentOther = (callArgumentAlt.PasswordBasedCipher = callArgumentFifth.extend({
                cfg: callArgumentFifth.cfg.extend({
                  kdf: callArgument,
                }),
                /*
                 * SUMMARY: Runs a block of module logic. Takes 4 arguments (callArgumentBackup, callArgumentAgain, domEvent, callArgumentMore). Returns computed values.
                 */
                encrypt: function (callArgumentBackup, callArgumentAgain, domEvent, callArgumentMore) {
                  domEvent = (callArgumentMore = this.cfg.extend(callArgumentMore)).kdf.execute(
                    domEvent,
                    callArgumentBackup.keySize,
                    callArgumentBackup.ivSize,
                  );
                  callArgumentMore.iv = domEvent.iv;
                  callArgumentMore = callArgumentFifth.encrypt.call(
                    this,
                    callArgumentBackup,
                    callArgumentAgain,
                    domEvent.key,
                    callArgumentMore,
                  );
                  return (callArgumentMore.mixIn(domEvent), callArgumentMore);
                },
                /*
                 * SUMMARY: Runs a block of module logic. Takes 4 arguments (callArgumentBackup, callArgumentAgain, domEvent, callArgumentMore). Returns computed values.
                 */
                decrypt: function (callArgumentBackup, callArgumentAgain, domEvent, callArgumentMore) {
                  callArgumentMore = this.cfg.extend(callArgumentMore);
                  callArgumentAgain = this._parse(callArgumentAgain, callArgumentMore.format);
                  domEvent = callArgumentMore.kdf.execute(
                    domEvent,
                    callArgumentBackup.keySize,
                    callArgumentBackup.ivSize,
                    callArgumentAgain.salt,
                  );
                  return (
                    (callArgumentMore.iv = domEvent.iv),
                    callArgumentFifth.decrypt.call(
                      this,
                      callArgumentBackup,
                      callArgumentAgain,
                      domEvent.key,
                      callArgumentMore,
                    )
                  );
                },
              }));
          })(),
        (U.mode.CFB =
          (((F = U.lib.BlockCipherMode.extend()).Encryptor = F.extend({
            /*
             * SUMMARY: Runs a block of module logic. Takes 2 arguments (collectedList, loopCounter).
             */
            processBlock: function (collectedList, loopCounter) {
              var _cipher = this._cipher,
                blockSize = _cipher.blockSize;
              j.call(this, collectedList, loopCounter, blockSize, _cipher);
              this._prevBlock = collectedList.slice(loopCounter, loopCounter + blockSize);
            },
          })),
          (F.Decryptor = F.extend({
            /*
             * SUMMARY: Runs a block of module logic. Takes 2 arguments (collectedList, loopCounter).
             */
            processBlock: function (collectedList, loopCounter) {
              var _cipher = this._cipher,
                blockSize = _cipher.blockSize,
                callArgument = collectedList.slice(loopCounter, loopCounter + blockSize);
              j.call(this, collectedList, loopCounter, blockSize, _cipher);
              this._prevBlock = callArgument;
            },
          })),
          F)),
        (U.mode.CTR =
          ((M = U.lib.BlockCipherMode.extend()),
          (P = M.Encryptor =
            M.extend({
              /*
               * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, loopCounter).
               */
              processBlock: function (callArgument, loopCounter) {
                var _cipher = this._cipher,
                  blockSize = _cipher.blockSize,
                  collectedList = this._iv,
                  _counter = this._counter;
                collectedList && ((_counter = this._counter = collectedList.slice(0)), (this._iv = void 0));
                var callArgumentAlt = _counter.slice(0);
                _cipher.encryptBlock(callArgumentAlt, 0);
                _counter[blockSize - 1] = (_counter[blockSize - 1] + 1) | 0;
                for (var i = 0; i < blockSize; i++) callArgument[loopCounter + i] ^= callArgumentAlt[i];
              },
            })),
          (M.Decryptor = P),
          M)),
        (U.mode.CTRGladman =
          ((F = U.lib.BlockCipherMode.extend()),
          (P = F.Encryptor =
            F.extend({
              /*
               * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, loopCounter).
               */
              processBlock: function (callArgument, loopCounter) {
                var _cipher = this._cipher,
                  blockSize = _cipher.blockSize,
                  collectedList = this._iv,
                  _counter = this._counter;
                collectedList && ((_counter = this._counter = collectedList.slice(0)), (this._iv = void 0));
                0 === ((collectedList = _counter)[0] = T(collectedList[0])) && (collectedList[1] = T(collectedList[1]));
                var callArgumentAlt = _counter.slice(0);
                _cipher.encryptBlock(callArgumentAlt, 0);
                for (var i = 0; i < blockSize; i++) callArgument[loopCounter + i] ^= callArgumentAlt[i];
              },
            })),
          (F.Decryptor = P),
          F)),
        (U.mode.OFB =
          ((M = U.lib.BlockCipherMode.extend()),
          (P = M.Encryptor =
            M.extend({
              /*
               * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, loopCounter).
               */
              processBlock: function (callArgument, loopCounter) {
                var _cipher = this._cipher,
                  blockSize = _cipher.blockSize,
                  collectedList = this._iv,
                  _keystream = this._keystream;
                collectedList && ((_keystream = this._keystream = collectedList.slice(0)), (this._iv = void 0));
                _cipher.encryptBlock(_keystream, 0);
                for (var i = 0; i < blockSize; i++) callArgument[loopCounter + i] ^= _keystream[i];
              },
            })),
          (M.Decryptor = P),
          M)),
        (U.mode.ECB =
          (((F = U.lib.BlockCipherMode.extend()).Encryptor = F.extend({
            processBlock: function (callArgument, callArgumentAlt) {
              this._cipher.encryptBlock(callArgument, callArgumentAlt);
            },
          })),
          (F.Decryptor = F.extend({
            processBlock: function (callArgument, callArgumentAlt) {
              this._cipher.decryptBlock(callArgument, callArgumentAlt);
            },
          })),
          F)),
        (U.pad.AnsiX923 = {
          /*
           * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, loopCounter).
           */
          pad: function (callArgument, loopCounter) {
            var sigBytes = callArgument.sigBytes,
              loopCounter = 4 * loopCounter,
              loopCounter = loopCounter - (sigBytes % loopCounter),
              sigBytes = sigBytes + loopCounter - 1;
            callArgument.clamp();
            callArgument.words[sigBytes >>> 2] |= loopCounter << (24 - (sigBytes % 4) * 8);
            callArgument.sigBytes += loopCounter;
          },
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (callArgument).
           */
          unpad: function (callArgument) {
            var callArgumentAlt = 255 & callArgument.words[(callArgument.sigBytes - 1) >>> 2];
            callArgument.sigBytes -= callArgumentAlt;
          },
        }),
        (U.pad.Iso10126 = {
          /*
           * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, loopCounter).
           */
          pad: function (callArgument, loopCounter) {
            loopCounter *= 4;
            loopCounter -= callArgument.sigBytes % loopCounter;
            callArgument
              .concat(U.lib.WordArray.random(loopCounter - 1))
              .concat(U.lib.WordArray.create([loopCounter << 24], 1));
          },
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (callArgument).
           */
          unpad: function (callArgument) {
            var callArgumentAlt = 255 & callArgument.words[(callArgument.sigBytes - 1) >>> 2];
            callArgument.sigBytes -= callArgumentAlt;
          },
        }),
        (U.pad.Iso97971 = {
          /*
           * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, callArgumentAlt).
           */
          pad: function (callArgument, callArgumentAlt) {
            /* 2147483648 => large offset constant used by the obfuscated arithmetic */
            callArgument.concat(U.lib.WordArray.create([2147483648], 1));
            U.pad.ZeroPadding.pad(callArgument, callArgumentAlt);
          },
          unpad: function (callArgument) {
            U.pad.ZeroPadding.unpad(callArgument);
            callArgument.sigBytes--;
          },
        }),
        (U.pad.ZeroPadding = {
          /*
           * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, loopCounter).
           */
          pad: function (callArgument, loopCounter) {
            loopCounter *= 4;
            callArgument.clamp();
            callArgument.sigBytes += loopCounter - (callArgument.sigBytes % loopCounter || loopCounter);
          },
          /*
           * SUMMARY: Runs a block of module logic. Takes one argument (callArgument).
           */
          unpad: function (callArgument) {
            for (
              var words = callArgument.words, i = callArgument.sigBytes - 1, i = callArgument.sigBytes - 1;
              0 <= i;
              i--
            )
              if ((words[i >>> 2] >>> (24 - (i % 4) * 8)) & 255) {
                callArgument.sigBytes = i + 1;
                break;
              }
          },
        }),
        (U.pad.NoPadding = {
          pad: function () {},
          unpad: function () {},
        }),
        (m = (P = U).lib.CipherParams),
        (C = P.enc.Hex),
        (P.format.Hex = {
          stringify: function (callArgument) {
            return callArgument.ciphertext.toString(C);
          },
          parse: function (callArgument) {
            callArgument = C.parse(callArgument);
            return m.create({
              ciphertext: callArgument,
            });
          },
        }),
        /*
         * SUMMARY: Performs cryptographic operations.
         */
        (function () {
          var callArgument = U,
            blockCipher = callArgument.lib.BlockCipher,
            algo = callArgument.algo,
            emptyList = [],
            emptyListAlt = [],
            emptyListNext = [],
            emptyListVariant = [],
            emptyListExtra = [],
            emptyListSecond = [],
            _8 = [],
            emptyListThird = [],
            emptyListFourth = [],
            emptyListFifth = [];
          !(
            /*
             * SUMMARY: Runs a block of module logic.
             */
            (function () {
              /* 256 => byte value range (2^8) */
              for (var emptyListOther = [], loopCounter = 0; loopCounter < 256; loopCounter++)
                emptyListOther[loopCounter] = loopCounter < 128 ? loopCounter << 1 : (loopCounter << 1) ^ 283;
              for (var loopCounterAlt = 0, callArgumentAlt = 0, loopCounter = 0; loopCounter < 256; loopCounter++) {
                var loopCounterNext =
                  callArgumentAlt ^
                  (callArgumentAlt << 1) ^
                  (callArgumentAlt << 2) ^
                  (callArgumentAlt << 3) ^
                  (callArgumentAlt << 4);
                emptyList[loopCounterAlt] = loopCounterNext = (loopCounterNext >>> 8) ^ (255 & loopCounterNext) ^ 99;
                var loopCounterVariant = emptyListOther[(emptyListAlt[loopCounterNext] = loopCounterAlt)],
                  loopCounterExtra = emptyListOther[loopCounterVariant],
                  loopCounterSecond = emptyListOther[loopCounterExtra],
                  callArgumentNext = (257 * emptyListOther[loopCounterNext]) ^ (16843008 * loopCounterNext);
                emptyListNext[loopCounterAlt] = (callArgumentNext << 24) | (callArgumentNext >>> 8);
                emptyListVariant[loopCounterAlt] = (callArgumentNext << 16) | (callArgumentNext >>> 16);
                emptyListExtra[loopCounterAlt] = (callArgumentNext << 8) | (callArgumentNext >>> 24);
                emptyListSecond[loopCounterAlt] = callArgumentNext;
                _8[loopCounterNext] =
                  ((callArgumentNext =
                    (16843009 * loopCounterSecond) ^
                    (65537 * loopCounterExtra) ^
                    (257 * loopCounterVariant) ^
                    (16843008 * loopCounterAlt)) <<
                    24) |
                  (callArgumentNext >>> 8);
                emptyListThird[loopCounterNext] = (callArgumentNext << 16) | (callArgumentNext >>> 16);
                emptyListFourth[loopCounterNext] = (callArgumentNext << 8) | (callArgumentNext >>> 24);
                emptyListFifth[loopCounterNext] = callArgumentNext;
                loopCounterAlt
                  ? ((loopCounterAlt =
                      loopCounterVariant ^
                      emptyListOther[emptyListOther[emptyListOther[loopCounterSecond ^ loopCounterVariant]]]),
                    (callArgumentAlt ^= emptyListOther[emptyListOther[callArgumentAlt]]))
                  : (loopCounterAlt = callArgumentAlt = 1);
              }
            })()
          );
          var numberList = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54],
            algo = (algo.AES = blockCipher.extend({
              /*
               * SUMMARY: Runs a block of module logic.
               */
              _doReset: function () {
                if (!this._nRounds || this._keyPriorReset !== this._key) {
                  for (
                    var callArgumentAlt = (this._keyPriorReset = this._key),
                      words = callArgumentAlt.words,
                      computedNumber = callArgumentAlt.sigBytes / 4,
                      computedNumberAlt = 4 * (1 + (this._nRounds = 6 + computedNumber)),
                      callArgumentNext = (this._keySchedule = []),
                      loopCounter = 0;
                    loopCounter < computedNumberAlt;
                    loopCounter++
                  )
                    loopCounter < computedNumber
                      ? (callArgumentNext[loopCounter] = words[loopCounter])
                      : ((callArgumentExtra = callArgumentNext[loopCounter - 1]),
                        loopCounter % computedNumber
                          ? 6 < computedNumber &&
                            loopCounter % computedNumber == 4 &&
                            (callArgumentExtra =
                              (emptyList[callArgumentExtra >>> 24] << 24) |
                              (emptyList[(callArgumentExtra >>> 16) & 255] << 16) |
                              (emptyList[(callArgumentExtra >>> 8) & 255] << 8) |
                              emptyList[255 & callArgumentExtra])
                          : ((callArgumentExtra =
                              (emptyList[
                                (callArgumentExtra = (callArgumentExtra << 8) | (callArgumentExtra >>> 24)) >>> 24
                              ] <<
                                24) |
                              (emptyList[(callArgumentExtra >>> 16) & 255] << 16) |
                              (emptyList[(callArgumentExtra >>> 8) & 255] << 8) |
                              emptyList[255 & callArgumentExtra]),
                            (callArgumentExtra ^= numberList[(loopCounter / computedNumber) | 0] << 24)),
                        (callArgumentNext[loopCounter] =
                          callArgumentNext[loopCounter - computedNumber] ^ callArgumentExtra));
                  for (var callArgumentVariant = (this._invKeySchedule = []), i = 0; i < computedNumberAlt; i++) {
                    var callArgumentExtra,
                      loopCounter = computedNumberAlt - i;
                    callArgumentExtra = i % 4 ? callArgumentNext[loopCounter] : callArgumentNext[loopCounter - 4];
                    callArgumentVariant[i] =
                      i < 4 || loopCounter <= 4
                        ? callArgumentExtra
                        : _8[emptyList[callArgumentExtra >>> 24]] ^
                          emptyListThird[emptyList[(callArgumentExtra >>> 16) & 255]] ^
                          emptyListFourth[emptyList[(callArgumentExtra >>> 8) & 255]] ^
                          emptyListFifth[emptyList[255 & callArgumentExtra]];
                  }
                }
              },
              /*
               * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentAlt, callArgumentNext).
               */
              encryptBlock: function (callArgumentAlt, callArgumentNext) {
                this._doCryptBlock(
                  callArgumentAlt,
                  callArgumentNext,
                  this._keySchedule,
                  emptyListNext,
                  emptyListVariant,
                  emptyListExtra,
                  emptyListSecond,
                  emptyList,
                );
              },
              /*
               * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentAlt, loopCounter).
               */
              decryptBlock: function (callArgumentAlt, loopCounter) {
                var callArgumentNext = callArgumentAlt[loopCounter + 1];
                callArgumentAlt[loopCounter + 1] = callArgumentAlt[loopCounter + 3];
                callArgumentAlt[loopCounter + 3] = callArgumentNext;
                this._doCryptBlock(
                  callArgumentAlt,
                  loopCounter,
                  this._invKeySchedule,
                  _8,
                  emptyListThird,
                  emptyListFourth,
                  emptyListFifth,
                  emptyListAlt,
                );
                callArgumentNext = callArgumentAlt[loopCounter + 1];
                callArgumentAlt[loopCounter + 1] = callArgumentAlt[loopCounter + 3];
                callArgumentAlt[loopCounter + 3] = callArgumentNext;
              },
              /*
               * SUMMARY: Runs a block of module logic. Takes 6 arguments (callArgumentAlt, loopCounter, callArgumentNext, callArgumentVariant, callArgumentExtra, callArgumentSecond).
               */
              _doCryptBlock: function (
                callArgumentAlt,
                loopCounter,
                callArgumentNext,
                callArgumentVariant,
                callArgumentExtra,
                callArgumentSecond,
                callArgumentThird,
                callArgumentFourth,
              ) {
                for (
                  var _nRounds = this._nRounds,
                    callArgumentFifth = callArgumentAlt[loopCounter] ^ callArgumentNext[0],
                    callArgumentOther = callArgumentAlt[loopCounter + 1] ^ callArgumentNext[1],
                    callArgumentBackup = callArgumentAlt[loopCounter + 2] ^ callArgumentNext[2],
                    callArgumentAgain = callArgumentAlt[loopCounter + 3] ^ callArgumentNext[3],
                    callArgumentMore = 4,
                    i = 1;
                  i < _nRounds;
                  i++
                )
                  var _9 =
                      callArgumentVariant[callArgumentFifth >>> 24] ^
                      callArgumentExtra[(callArgumentOther >>> 16) & 255] ^
                      callArgumentSecond[(callArgumentBackup >>> 8) & 255] ^
                      callArgumentThird[255 & callArgumentAgain] ^
                      callArgumentNext[callArgumentMore++],
                    callArgumentLater =
                      callArgumentVariant[callArgumentOther >>> 24] ^
                      callArgumentExtra[(callArgumentBackup >>> 16) & 255] ^
                      callArgumentSecond[(callArgumentAgain >>> 8) & 255] ^
                      callArgumentThird[255 & callArgumentFifth] ^
                      callArgumentNext[callArgumentMore++],
                    callArgumentFurther =
                      callArgumentVariant[callArgumentBackup >>> 24] ^
                      callArgumentExtra[(callArgumentAgain >>> 16) & 255] ^
                      callArgumentSecond[(callArgumentFifth >>> 8) & 255] ^
                      callArgumentThird[255 & callArgumentOther] ^
                      callArgumentNext[callArgumentMore++],
                    callArgumentAdded =
                      callArgumentVariant[callArgumentAgain >>> 24] ^
                      callArgumentExtra[(callArgumentFifth >>> 16) & 255] ^
                      callArgumentSecond[(callArgumentOther >>> 8) & 255] ^
                      callArgumentThird[255 & callArgumentBackup] ^
                      callArgumentNext[callArgumentMore++],
                    callArgumentFifth = _9,
                    callArgumentOther = callArgumentLater,
                    callArgumentBackup = callArgumentFurther,
                    callArgumentAgain = callArgumentAdded;
                _9 =
                  ((callArgumentFourth[callArgumentFifth >>> 24] << 24) |
                    (callArgumentFourth[(callArgumentOther >>> 16) & 255] << 16) |
                    (callArgumentFourth[(callArgumentBackup >>> 8) & 255] << 8) |
                    callArgumentFourth[255 & callArgumentAgain]) ^
                  callArgumentNext[callArgumentMore++];
                callArgumentLater =
                  ((callArgumentFourth[callArgumentOther >>> 24] << 24) |
                    (callArgumentFourth[(callArgumentBackup >>> 16) & 255] << 16) |
                    (callArgumentFourth[(callArgumentAgain >>> 8) & 255] << 8) |
                    callArgumentFourth[255 & callArgumentFifth]) ^
                  callArgumentNext[callArgumentMore++];
                callArgumentFurther =
                  ((callArgumentFourth[callArgumentBackup >>> 24] << 24) |
                    (callArgumentFourth[(callArgumentAgain >>> 16) & 255] << 16) |
                    (callArgumentFourth[(callArgumentFifth >>> 8) & 255] << 8) |
                    callArgumentFourth[255 & callArgumentOther]) ^
                  callArgumentNext[callArgumentMore++];
                callArgumentAdded =
                  ((callArgumentFourth[callArgumentAgain >>> 24] << 24) |
                    (callArgumentFourth[(callArgumentFifth >>> 16) & 255] << 16) |
                    (callArgumentFourth[(callArgumentOther >>> 8) & 255] << 8) |
                    callArgumentFourth[255 & callArgumentBackup]) ^
                  callArgumentNext[callArgumentMore++];
                callArgumentAlt[loopCounter] = _9;
                callArgumentAlt[loopCounter + 1] = callArgumentLater;
                callArgumentAlt[loopCounter + 2] = callArgumentFurther;
                callArgumentAlt[loopCounter + 3] = callArgumentAdded;
              },
              keySize: 8,
            }));
          callArgument.AES = blockCipher._createHelper(algo);
        })(),
        /*
         * SUMMARY: Performs cryptographic operations.
         */
        (function () {
          /* 133152 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 134217760 => large offset constant used by the obfuscated arithmetic */
          /* 2080 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 134348832 => large offset constant used by the obfuscated arithmetic */
          /* 133120 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 134219776 => large offset constant used by the obfuscated arithmetic */
          /* 134348800 => large offset constant used by the obfuscated arithmetic */
          /* 134350848 => large offset constant used by the obfuscated arithmetic */
          /* 134350880 => large offset constant used by the obfuscated arithmetic */
          /* 131104 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 134219808 => large offset constant used by the obfuscated arithmetic */
          /* 1049600 => large offset constant used by the obfuscated arithmetic */
          /* 1025 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 34603008 => large offset constant used by the obfuscated arithmetic */
          /* 34604032 => large offset constant used by the obfuscated arithmetic */
          /* 33554433 => large offset constant used by the obfuscated arithmetic */
          /* 1048577 => large offset constant used by the obfuscated arithmetic */
          /* 33555456 => large offset constant used by the obfuscated arithmetic */
          /* 34603009 => large offset constant used by the obfuscated arithmetic */
          /* 34604033 => large offset constant used by the obfuscated arithmetic */
          /* 1049601 => large offset constant used by the obfuscated arithmetic */
          /* 33555457 => large offset constant used by the obfuscated arithmetic */
          /* 270540800 => large offset constant used by the obfuscated arithmetic */
          /* 8200 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 2105352 => large offset constant used by the obfuscated arithmetic */
          /* 270532616 => large offset constant used by the obfuscated arithmetic */
          /* 2105344 => large offset constant used by the obfuscated arithmetic */
          /* 268443656 => large offset constant used by the obfuscated arithmetic */
          /* 2097160 => large offset constant used by the obfuscated arithmetic */
          /* 268443648 => large offset constant used by the obfuscated arithmetic */
          /* 270540808 => large offset constant used by the obfuscated arithmetic */
          /* 270532608 => large offset constant used by the obfuscated arithmetic */
          /* 268435464 => large offset constant used by the obfuscated arithmetic */
          /* 553648128 => large offset constant used by the obfuscated arithmetic */
          /* 17039488 => large offset constant used by the obfuscated arithmetic */
          /* 553910272 => large offset constant used by the obfuscated arithmetic */
          /* 553910400 => large offset constant used by the obfuscated arithmetic */
          /* 536871040 => large offset constant used by the obfuscated arithmetic */
          /* 537133056 => large offset constant used by the obfuscated arithmetic */
          /* 262272 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 553648256 => large offset constant used by the obfuscated arithmetic */
          /* 16777344 => large offset constant used by the obfuscated arithmetic */
          /* 537133184 => large offset constant used by the obfuscated arithmetic */
          /* 17039360 => large offset constant used by the obfuscated arithmetic */
          /* 2151682112 => large offset constant used by the obfuscated arithmetic */
          /* 4160 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 2151678016 => large offset constant used by the obfuscated arithmetic */
          /* 2147487744 => large offset constant used by the obfuscated arithmetic */
          /* 4194368 => large offset constant used by the obfuscated arithmetic */
          /* 2147483712 => large offset constant used by the obfuscated arithmetic */
          /* 4198400 => large offset constant used by the obfuscated arithmetic */
          /* 2151677952 => large offset constant used by the obfuscated arithmetic */
          /* 4198464 => large offset constant used by the obfuscated arithmetic */
          /* 2147487808 => large offset constant used by the obfuscated arithmetic */
          /* 2151682048 => large offset constant used by the obfuscated arithmetic */
          /* 67109124 => large offset constant used by the obfuscated arithmetic */
          /* 67174404 => large offset constant used by the obfuscated arithmetic */
          /* 65792 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 67174656 => large offset constant used by the obfuscated arithmetic */
          /* 67174400 => large offset constant used by the obfuscated arithmetic */
          /* 67174660 => large offset constant used by the obfuscated arithmetic */
          /* 67108868 => large offset constant used by the obfuscated arithmetic */
          /* 65540 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 65796 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 67109120 => large offset constant used by the obfuscated arithmetic */
          /* 260 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 1074266112 => large offset constant used by the obfuscated arithmetic */
          /* 16400 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 524304 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 540688 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 1073758224 => large offset constant used by the obfuscated arithmetic */
          /* 540672 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 1073758208 => large offset constant used by the obfuscated arithmetic */
          /* 1074282496 => large offset constant used by the obfuscated arithmetic */
          /* 1073741840 => large offset constant used by the obfuscated arithmetic */
          /* 1074266128 => large offset constant used by the obfuscated arithmetic */
          /* 1074282512 => large offset constant used by the obfuscated arithmetic */
          /* 33282 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 8388610 => large offset constant used by the obfuscated arithmetic */
          /* 32770 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 8421376 => large offset constant used by the obfuscated arithmetic */
          /* 33280 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 8389120 => large offset constant used by the obfuscated arithmetic */
          /* 514 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 8389122 => large offset constant used by the obfuscated arithmetic */
          /* 8421890 => large offset constant used by the obfuscated arithmetic */
          /* 8421378 => large offset constant used by the obfuscated arithmetic */
          /* 8421888 => large offset constant used by the obfuscated arithmetic */
          /* 1024 => bytes per kilobyte */
          /* 8192 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 262144 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 131072 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 4194304 => large offset constant used by the obfuscated arithmetic */
          /* 2097152 => large offset constant used by the obfuscated arithmetic */
          /* 67108864 => large offset constant used by the obfuscated arithmetic */
          /* 33554432 => large offset constant used by the obfuscated arithmetic */
          /* 16384 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 1073741824 => large offset constant used by the obfuscated arithmetic */
          /* 536870912 => large offset constant used by the obfuscated arithmetic */
          /* 2048 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 4096 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 65536 => UTF-16 code unit range (2^16) */
          /* 1048576 => large offset constant used by the obfuscated arithmetic */
          /* 524288 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 16777216 => large offset constant used by the obfuscated arithmetic */
          /* 134217728 => large offset constant used by the obfuscated arithmetic */
          /* 8388608 => large offset constant used by the obfuscated arithmetic */
          /* 32768 => numeric constant used in the surrounding arithmetic (var callArgument = U, callArgumentAlt = callArgument.lib, wordArray = callArgumentAlt.Word) */
          /* 268435456 => large offset constant used by the obfuscated arithmetic */
          var callArgument = U,
            callArgumentAlt = callArgument.lib,
            wordArray = callArgumentAlt.WordArray,
            blockCipher = callArgumentAlt.BlockCipher,
            callArgumentAlt = callArgument.algo,
            numberList = [
              57, 49, 41, 33, 25, 17, 9, 1, 58, 50, 42, 34, 26, 18, 10, 2, 59, 51, 43, 35, 27, 19, 11, 3, 60, 52, 44,
              36, 63, 55, 47, 39, 31, 23, 15, 7, 62, 54, 46, 38, 30, 22, 14, 6, 61, 53, 45, 37, 29, 21, 13, 5, 28, 20,
              12, 4,
            ],
            numberListAlt = [
              14, 17, 11, 24, 1, 5, 3, 28, 15, 6, 21, 10, 23, 19, 12, 4, 26, 8, 16, 7, 27, 20, 13, 2, 41, 52, 31, 37,
              47, 55, 30, 40, 51, 45, 33, 48, 44, 49, 39, 56, 34, 53, 46, 42, 50, 36, 29, 32,
            ],
            numberListNext = [1, 2, 4, 6, 8, 10, 12, 14, 15, 17, 19, 21, 23, 25, 27, 28],
            recordList = [
              {
                0: 8421888,
                268435456: 32768,
                536870912: 8421378,
                805306368: 2,
                1073741824: 512,
                1342177280: 8421890,
                1610612736: 8389122,
                1879048192: 8388608,
                2147483648: 514,
                2415919104: 8389120,
                2684354560: 33280,
                2952790016: 8421376,
                3221225472: 32770,
                3489660928: 8388610,
                3758096384: 0,
                4026531840: 33282,
                134217728: 0,
                402653184: 8421890,
                671088640: 33282,
                939524096: 32768,
                1207959552: 8421888,
                1476395008: 512,
                1744830464: 8421378,
                2013265920: 2,
                2281701376: 8389120,
                2550136832: 33280,
                2818572288: 8421376,
                3087007744: 8389122,
                3355443200: 8388610,
                3623878656: 32770,
                3892314112: 514,
                4160749568: 8388608,
                1: 32768,
                268435457: 2,
                536870913: 8421888,
                805306369: 8388608,
                1073741825: 8421378,
                1342177281: 33280,
                1610612737: 512,
                1879048193: 8389122,
                2147483649: 8421890,
                2415919105: 8421376,
                2684354561: 8388610,
                2952790017: 33282,
                3221225473: 514,
                3489660929: 8389120,
                3758096385: 32770,
                4026531841: 0,
                134217729: 8421890,
                402653185: 8421376,
                671088641: 8388608,
                939524097: 512,
                1207959553: 32768,
                1476395009: 8388610,
                1744830465: 2,
                2013265921: 33282,
                2281701377: 32770,
                2550136833: 8389122,
                2818572289: 514,
                3087007745: 8421888,
                3355443201: 8389120,
                3623878657: 0,
                3892314113: 33280,
                4160749569: 8421378,
              },
              {
                0: 1074282512,
                16777216: 16384,
                33554432: 524288,
                50331648: 1074266128,
                67108864: 1073741840,
                83886080: 1074282496,
                100663296: 1073758208,
                117440512: 16,
                134217728: 540672,
                150994944: 1073758224,
                167772160: 1073741824,
                184549376: 540688,
                201326592: 524304,
                218103808: 0,
                234881024: 16400,
                251658240: 1074266112,
                8388608: 1073758208,
                25165824: 540688,
                41943040: 16,
                58720256: 1073758224,
                75497472: 1074282512,
                92274688: 1073741824,
                109051904: 524288,
                125829120: 1074266128,
                142606336: 524304,
                159383552: 0,
                176160768: 16384,
                192937984: 1074266112,
                209715200: 1073741840,
                226492416: 540672,
                243269632: 1074282496,
                260046848: 16400,
                268435456: 0,
                285212672: 1074266128,
                301989888: 1073758224,
                318767104: 1074282496,
                335544320: 1074266112,
                352321536: 16,
                369098752: 540688,
                385875968: 16384,
                402653184: 16400,
                419430400: 524288,
                436207616: 524304,
                452984832: 1073741840,
                469762048: 540672,
                486539264: 1073758208,
                503316480: 1073741824,
                520093696: 1074282512,
                276824064: 540688,
                293601280: 524288,
                310378496: 1074266112,
                327155712: 16384,
                343932928: 1073758208,
                360710144: 1074282512,
                377487360: 16,
                394264576: 1073741824,
                411041792: 1074282496,
                427819008: 1073741840,
                444596224: 1073758224,
                461373440: 524304,
                478150656: 0,
                494927872: 16400,
                511705088: 1074266128,
                528482304: 540672,
              },
              {
                0: 260,
                1048576: 0,
                2097152: 67109120,
                3145728: 65796,
                4194304: 65540,
                5242880: 67108868,
                6291456: 67174660,
                7340032: 67174400,
                8388608: 67108864,
                9437184: 67174656,
                10485760: 65792,
                11534336: 67174404,
                12582912: 67109124,
                13631488: 65536,
                14680064: 4,
                15728640: 256,
                524288: 67174656,
                1572864: 67174404,
                2621440: 0,
                3670016: 67109120,
                4718592: 67108868,
                5767168: 65536,
                6815744: 65540,
                7864320: 260,
                8912896: 4,
                9961472: 256,
                11010048: 67174400,
                12058624: 65796,
                13107200: 65792,
                14155776: 67109124,
                15204352: 67174660,
                16252928: 67108864,
                16777216: 67174656,
                17825792: 65540,
                18874368: 65536,
                19922944: 67109120,
                20971520: 256,
                22020096: 67174660,
                23068672: 67108868,
                24117248: 0,
                25165824: 67109124,
                26214400: 67108864,
                27262976: 4,
                28311552: 65792,
                29360128: 67174400,
                30408704: 260,
                31457280: 65796,
                32505856: 67174404,
                17301504: 67108864,
                18350080: 260,
                19398656: 67174656,
                20447232: 0,
                21495808: 65540,
                22544384: 67109120,
                23592960: 256,
                24641536: 67174404,
                25690112: 65536,
                26738688: 67174660,
                27787264: 65796,
                28835840: 67108868,
                29884416: 67109124,
                30932992: 67174400,
                31981568: 4,
                33030144: 65792,
              },
              {
                0: 2151682048,
                65536: 2147487808,
                131072: 4198464,
                196608: 2151677952,
                262144: 0,
                327680: 4198400,
                393216: 2147483712,
                458752: 4194368,
                524288: 2147483648,
                589824: 4194304,
                655360: 64,
                720896: 2147487744,
                786432: 2151678016,
                851968: 4160,
                917504: 4096,
                983040: 2151682112,
                32768: 2147487808,
                98304: 64,
                163840: 2151678016,
                229376: 2147487744,
                294912: 4198400,
                360448: 2151682112,
                425984: 0,
                491520: 2151677952,
                557056: 4096,
                622592: 2151682048,
                688128: 4194304,
                753664: 4160,
                819200: 2147483648,
                884736: 4194368,
                950272: 4198464,
                1015808: 2147483712,
                1048576: 4194368,
                1114112: 4198400,
                1179648: 2147483712,
                1245184: 0,
                1310720: 4160,
                1376256: 2151678016,
                1441792: 2151682048,
                1507328: 2147487808,
                1572864: 2151682112,
                1638400: 2147483648,
                1703936: 2151677952,
                1769472: 4198464,
                1835008: 2147487744,
                1900544: 4194304,
                1966080: 64,
                2031616: 4096,
                1081344: 2151677952,
                1146880: 2151682112,
                1212416: 0,
                1277952: 4198400,
                1343488: 4194368,
                1409024: 2147483648,
                1474560: 2147487808,
                1540096: 64,
                1605632: 2147483712,
                1671168: 4096,
                1736704: 2147487744,
                1802240: 2151678016,
                1867776: 4160,
                1933312: 2151682048,
                1998848: 4194304,
                2064384: 4198464,
              },
              {
                0: 128,
                4096: 17039360,
                8192: 262144,
                12288: 536870912,
                16384: 537133184,
                20480: 16777344,
                24576: 553648256,
                28672: 262272,
                32768: 16777216,
                36864: 537133056,
                40960: 536871040,
                45056: 553910400,
                49152: 553910272,
                53248: 0,
                57344: 17039488,
                61440: 553648128,
                2048: 17039488,
                6144: 553648256,
                10240: 128,
                14336: 17039360,
                18432: 262144,
                22528: 537133184,
                26624: 553910272,
                30720: 536870912,
                34816: 537133056,
                38912: 0,
                43008: 553910400,
                47104: 16777344,
                51200: 536871040,
                55296: 553648128,
                59392: 16777216,
                63488: 262272,
                65536: 262144,
                69632: 128,
                73728: 536870912,
                77824: 553648256,
                81920: 16777344,
                86016: 553910272,
                90112: 537133184,
                94208: 16777216,
                98304: 553910400,
                102400: 553648128,
                106496: 17039360,
                110592: 537133056,
                114688: 262272,
                118784: 536871040,
                122880: 0,
                126976: 17039488,
                67584: 553648256,
                71680: 16777216,
                75776: 17039360,
                79872: 537133184,
                83968: 536870912,
                88064: 17039488,
                92160: 128,
                96256: 553910272,
                100352: 262272,
                104448: 553910400,
                108544: 0,
                112640: 553648128,
                116736: 16777344,
                120832: 262144,
                124928: 537133056,
                129024: 536871040,
              },
              {
                0: 268435464,
                256: 8192,
                512: 270532608,
                768: 270540808,
                1024: 268443648,
                1280: 2097152,
                1536: 2097160,
                1792: 268435456,
                2048: 0,
                2304: 268443656,
                2560: 2105344,
                2816: 8,
                3072: 270532616,
                3328: 2105352,
                3584: 8200,
                3840: 270540800,
                128: 270532608,
                384: 270540808,
                640: 8,
                896: 2097152,
                1152: 2105352,
                1408: 268435464,
                1664: 268443648,
                1920: 8200,
                2176: 2097160,
                2432: 8192,
                2688: 268443656,
                2944: 270532616,
                3200: 0,
                3456: 270540800,
                3712: 2105344,
                3968: 268435456,
                4096: 268443648,
                4352: 270532616,
                4608: 270540808,
                4864: 8200,
                5120: 2097152,
                5376: 268435456,
                5632: 268435464,
                5888: 2105344,
                6144: 2105352,
                6400: 0,
                6656: 8,
                6912: 270532608,
                7168: 8192,
                7424: 268443656,
                7680: 270540800,
                7936: 2097160,
                4224: 8,
                4480: 2105344,
                4736: 2097152,
                4992: 268435464,
                5248: 268443648,
                5504: 8200,
                5760: 270540808,
                6016: 270532608,
                6272: 270540800,
                6528: 270532616,
                6784: 8192,
                7040: 2105352,
                7296: 2097160,
                7552: 0,
                7808: 268435456,
                8064: 268443656,
              },
              {
                0: 1048576,
                16: 33555457,
                32: 1024,
                48: 1049601,
                64: 34604033,
                80: 0,
                96: 1,
                112: 34603009,
                128: 33555456,
                144: 1048577,
                160: 33554433,
                176: 34604032,
                192: 34603008,
                208: 1025,
                224: 1049600,
                240: 33554432,
                8: 34603009,
                24: 0,
                40: 33555457,
                56: 34604032,
                72: 1048576,
                88: 33554433,
                104: 33554432,
                120: 1025,
                136: 1049601,
                152: 33555456,
                168: 34603008,
                184: 1048577,
                200: 1024,
                216: 34604033,
                232: 1,
                248: 1049600,
                256: 33554432,
                272: 1048576,
                288: 33555457,
                304: 34603009,
                320: 1048577,
                336: 33555456,
                352: 34604032,
                368: 1049601,
                384: 1025,
                400: 34604033,
                416: 1049600,
                432: 1,
                448: 0,
                464: 34603008,
                480: 33554433,
                496: 1024,
                264: 1049600,
                280: 33555457,
                296: 34603009,
                312: 1,
                328: 33554432,
                344: 1048576,
                360: 1025,
                376: 34604032,
                392: 33554433,
                408: 34603008,
                424: 0,
                440: 34604033,
                456: 1049601,
                472: 1024,
                488: 33555456,
                504: 1048577,
              },
              {
                0: 134219808,
                1: 131072,
                2: 134217728,
                3: 32,
                4: 131104,
                5: 134350880,
                6: 134350848,
                7: 2048,
                8: 134348800,
                9: 134219776,
                10: 133120,
                11: 134348832,
                12: 2080,
                13: 0,
                14: 134217760,
                15: 133152,
                2147483648: 2048,
                2147483649: 134350880,
                2147483650: 134219808,
                2147483651: 134217728,
                2147483652: 134348800,
                2147483653: 133120,
                2147483654: 133152,
                2147483655: 32,
                2147483656: 134217760,
                2147483657: 2080,
                2147483658: 131104,
                2147483659: 134350848,
                2147483660: 0,
                2147483661: 134348832,
                2147483662: 134219776,
                2147483663: 131072,
                16: 133152,
                17: 134350848,
                18: 32,
                19: 2048,
                20: 134219776,
                21: 134217760,
                22: 134348832,
                23: 131072,
                24: 0,
                25: 131104,
                26: 134348800,
                27: 134219808,
                28: 134350880,
                29: 133120,
                30: 2080,
                31: 134217728,
                2147483664: 131072,
                2147483665: 2048,
                2147483666: 134348832,
                2147483667: 133152,
                2147483668: 32,
                2147483669: 134348800,
                2147483670: 134217728,
                2147483671: 134219808,
                2147483672: 134350880,
                2147483673: 134217760,
                2147483674: 134219776,
                2147483675: 0,
                2147483676: 133120,
                2147483677: 2080,
                2147483678: 131104,
                2147483679: 134350848,
              },
            ],
            numberListVariant = [4160749569, 528482304, 33030144, 2064384, 129024, 8064, 504, 2147483679],
            callArgumentNext = (callArgumentAlt.DES = blockCipher.extend({
              /*
               * SUMMARY: Runs a block of module logic.
               */
              _doReset: function () {
                for (var words = this._key.words, emptyList = [], loopCounter = 0; loopCounter < 56; loopCounter++) {
                  var computedNumber = numberList[loopCounter] - 1;
                  emptyList[loopCounter] = (words[computedNumber >>> 5] >>> (31 - (computedNumber % 32))) & 1;
                }
                for (var callArgumentExtra = (this._subKeys = []), i = 0; i < 16; i++) {
                  for (
                    var callArgumentSecond = (callArgumentExtra[i] = []),
                      loopCounterAlt = numberListNext[i],
                      loopCounter = 0;
                    loopCounter < 24;
                    loopCounter++
                  ) {
                    callArgumentSecond[(loopCounter / 6) | 0] |=
                      emptyList[(numberListAlt[loopCounter] - 1 + loopCounterAlt) % 28] << (31 - (loopCounter % 6));
                    callArgumentSecond[4 + ((loopCounter / 6) | 0)] |=
                      emptyList[28 + ((numberListAlt[loopCounter + 24] - 1 + loopCounterAlt) % 28)] <<
                      (31 - (loopCounter % 6));
                  }
                  callArgumentSecond[0] = (callArgumentSecond[0] << 1) | (callArgumentSecond[0] >>> 31);
                  for (loopCounter = 1; loopCounter < 7; loopCounter++)
                    callArgumentSecond[loopCounter] = callArgumentSecond[loopCounter] >>> (4 * (loopCounter - 1) + 3);
                  callArgumentSecond[7] = (callArgumentSecond[7] << 5) | (callArgumentSecond[7] >>> 27);
                }
                for (var callArgumentThird = (this._invSubKeys = []), loopCounter = 0; loopCounter < 16; loopCounter++)
                  callArgumentThird[loopCounter] = callArgumentExtra[15 - loopCounter];
              },
              encryptBlock: function (callArgumentExtra, callArgumentSecond) {
                this._doCryptBlock(callArgumentExtra, callArgumentSecond, this._subKeys);
              },
              decryptBlock: function (callArgumentExtra, callArgumentSecond) {
                this._doCryptBlock(callArgumentExtra, callArgumentSecond, this._invSubKeys);
              },
              /*
               * SUMMARY: Runs a block of module logic. Takes 3 arguments (callArgumentExtra, loopCounter, callArgumentSecond).
               */
              _doCryptBlock: function (callArgumentExtra, loopCounter, callArgumentSecond) {
                this._lBlock = callArgumentExtra[loopCounter];
                this._rBlock = callArgumentExtra[loopCounter + 1];
                callArgumentVariant.call(this, 4, 252645135);
                callArgumentVariant.call(this, 16, 65535);
                _0.call(this, 2, 858993459);
                _0.call(this, 8, 16711935);
                callArgumentVariant.call(this, 1, 1431655765);
                for (var i = 0; i < 16; i++) {
                  for (
                    var callArgumentThird = callArgumentSecond[i],
                      localState = this._lBlock,
                      localStateAlt = this._rBlock,
                      callArgumentFourth = 0,
                      j = 0;
                    j < 8;
                    j++
                  )
                    callArgumentFourth |=
                      recordList[j][((localStateAlt ^ callArgumentThird[j]) & numberListVariant[j]) >>> 0];
                  this._lBlock = localStateAlt;
                  this._rBlock = localState ^ callArgumentFourth;
                }
                var localStateNext = this._lBlock;
                this._lBlock = this._rBlock;
                this._rBlock = localStateNext;
                callArgumentVariant.call(this, 1, 1431655765);
                _0.call(this, 8, 16711935);
                _0.call(this, 2, 858993459);
                callArgumentVariant.call(this, 16, 65535);
                callArgumentVariant.call(this, 4, 252645135);
                callArgumentExtra[loopCounter] = this._lBlock;
                callArgumentExtra[loopCounter + 1] = this._rBlock;
              },
              keySize: 2,
              ivSize: 2,
              blockSize: 2,
            }));
          /*
           * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentExtra, callArgumentSecond).
           */
          function callArgumentVariant(callArgumentExtra, callArgumentSecond) {
            callArgumentSecond = ((this._lBlock >>> callArgumentExtra) ^ this._rBlock) & callArgumentSecond;
            this._rBlock ^= callArgumentSecond;
            this._lBlock ^= callArgumentSecond << callArgumentExtra;
          }
          /*
           * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentExtra, callArgumentSecond).
           */
          function _0(callArgumentExtra, callArgumentSecond) {
            callArgumentSecond = ((this._rBlock >>> callArgumentExtra) ^ this._lBlock) & callArgumentSecond;
            this._lBlock ^= callArgumentSecond;
            this._rBlock ^= callArgumentSecond << callArgumentExtra;
          }
          callArgument.DES = blockCipher._createHelper(callArgumentNext);
          callArgumentAlt = callArgumentAlt.TripleDES = blockCipher.extend({
            /*
             * SUMMARY: Performs cryptographic operations.
             */
            _doReset: function () {
              var words = this._key.words;
              if (2 !== words.length && 4 !== words.length && words.length < 6)
                throw new Error("Invalid key length - 3DES requires the key length to be 64, 128, 192 or >192.");
              var callArgumentExtra = words.slice(0, 2),
                callArgumentSecond = words.length < 4 ? words.slice(0, 2) : words.slice(2, 4),
                words = words.length < 6 ? words.slice(0, 2) : words.slice(4, 6);
              this._des1 = callArgumentNext.createEncryptor(wordArray.create(callArgumentExtra));
              this._des2 = callArgumentNext.createEncryptor(wordArray.create(callArgumentSecond));
              this._des3 = callArgumentNext.createEncryptor(wordArray.create(words));
            },
            /*
             * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentExtra, callArgumentSecond).
             */
            encryptBlock: function (callArgumentExtra, callArgumentSecond) {
              this._des1.encryptBlock(callArgumentExtra, callArgumentSecond);
              this._des2.decryptBlock(callArgumentExtra, callArgumentSecond);
              this._des3.encryptBlock(callArgumentExtra, callArgumentSecond);
            },
            /*
             * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgumentExtra, callArgumentSecond).
             */
            decryptBlock: function (callArgumentExtra, callArgumentSecond) {
              this._des3.decryptBlock(callArgumentExtra, callArgumentSecond);
              this._des2.encryptBlock(callArgumentExtra, callArgumentSecond);
              this._des1.decryptBlock(callArgumentExtra, callArgumentSecond);
            },
            keySize: 6,
            ivSize: 2,
            blockSize: 2,
          });
          callArgument.TripleDES = blockCipher._createHelper(callArgumentAlt);
        })(),
        /*
         * SUMMARY: Runs a block of module logic. Returns computed values.
         */
        (function () {
          var callArgument = U,
            streamCipher = callArgument.lib.StreamCipher,
            algo = callArgument.algo,
            callArgumentAlt = (algo.RC4 = streamCipher.extend({
              /*
               * SUMMARY: Runs a block of module logic.
               */
              _doReset: function () {
                for (
                  var _key = this._key,
                    words = _key.words,
                    sigBytes = _key.sigBytes,
                    callArgumentVariant = (this._S = []),
                    loopCounter = 0;
                  loopCounter < 256;
                  loopCounter++
                )
                  callArgumentVariant[loopCounter] = loopCounter;
                for (var loopCounter = 0, loopCounterAlt = 0; loopCounter < 256; loopCounter++) {
                  var computedNumber = loopCounter % sigBytes,
                    computedNumber = (words[computedNumber >>> 2] >>> (24 - (computedNumber % 4) * 8)) & 255,
                    loopCounterAlt = (loopCounterAlt + callArgumentVariant[loopCounter] + computedNumber) % 256,
                    computedNumber = callArgumentVariant[loopCounter];
                  callArgumentVariant[loopCounter] = callArgumentVariant[loopCounterAlt];
                  callArgumentVariant[loopCounterAlt] = computedNumber;
                }
                this._i = this._j = 0;
              },
              _doProcessBlock: function (callArgumentVariant, callArgumentExtra) {
                callArgumentVariant[callArgumentExtra] ^= callArgumentNext.call(this);
              },
              keySize: 8,
              ivSize: 0,
            }));
          /*
           * SUMMARY: Runs a block of module logic. Returns computed values.
           */
          function callArgumentNext() {
            for (
              var callArgumentVariant = this._S,
                loopCounter = this._i,
                loopCounterAlt = this._j,
                callArgumentExtra = 0,
                i = 0;
              i < 4;
              i++
            ) {
              var loopCounterAlt =
                  (loopCounterAlt + callArgumentVariant[(loopCounter = (loopCounter + 1) % 256)]) % 256,
                callArgumentSecond = callArgumentVariant[loopCounter];
              callArgumentVariant[loopCounter] = callArgumentVariant[loopCounterAlt];
              callArgumentVariant[loopCounterAlt] = callArgumentSecond;
              callArgumentExtra |=
                callArgumentVariant[(callArgumentVariant[loopCounter] + callArgumentVariant[loopCounterAlt]) % 256] <<
                (24 - 8 * i);
            }
            return ((this._i = loopCounter), (this._j = loopCounterAlt), callArgumentExtra);
          }
          callArgument.RC4 = streamCipher._createHelper(callArgumentAlt);
          algo = algo.RC4Drop = callArgumentAlt.extend({
            cfg: callArgumentAlt.cfg.extend({
              drop: 192,
            }),
            _doReset: function () {
              callArgumentAlt._doReset.call(this);
              for (var i = this.cfg.drop; 0 < i; i--) callArgumentNext.call(this);
            },
          });
          callArgument.RC4Drop = streamCipher._createHelper(algo);
        })(),
        (F = (M = U).lib.StreamCipher),
        (P = M.algo),
        (D = []),
        (E = []),
        (R = []),
        (P = P.Rabbit =
          F.extend({
            /*
             * SUMMARY: Runs a block of module logic.
             */
            _doReset: function () {
              for (
                var words = this._key.words, callArgument = this.cfg.iv, loopCounter = 0;
                loopCounter < 4;
                loopCounter++
              )
                words[loopCounter] =
                  (16711935 & ((words[loopCounter] << 8) | (words[loopCounter] >>> 24))) |
                  (4278255360 & ((words[loopCounter] << 24) | (words[loopCounter] >>> 8)));
              for (
                var callArgumentAlt = (this._X = [
                    words[0],
                    (words[3] << 16) | (words[2] >>> 16),
                    words[1],
                    (words[0] << 16) | (words[3] >>> 16),
                    words[2],
                    (words[1] << 16) | (words[0] >>> 16),
                    words[3],
                    (words[2] << 16) | (words[1] >>> 16),
                  ]),
                  callArgumentNext = (this._C = [
                    (words[2] << 16) | (words[2] >>> 16),
                    (4294901760 & words[0]) | (65535 & words[1]),
                    (words[3] << 16) | (words[3] >>> 16),
                    (4294901760 & words[1]) | (65535 & words[2]),
                    (words[0] << 16) | (words[0] >>> 16),
                    (4294901760 & words[2]) | (65535 & words[3]),
                    (words[1] << 16) | (words[1] >>> 16),
                    (4294901760 & words[3]) | (65535 & words[0]),
                  ]),
                  loopCounter = (this._b = 0);
                loopCounter < 4;
                loopCounter++
              )
                N.call(this);
              for (loopCounter = 0; loopCounter < 8; loopCounter++)
                callArgumentNext[loopCounter] ^= callArgumentAlt[(loopCounter + 4) & 7];
              if (callArgument) {
                var wordsAlt = callArgument.words,
                  callArgumentVariant = wordsAlt[0],
                  callArgumentExtra = wordsAlt[1],
                  callArgument =
                    (16711935 & ((callArgumentVariant << 8) | (callArgumentVariant >>> 24))) |
                    (4278255360 & ((callArgumentVariant << 24) | (callArgumentVariant >>> 8))),
                  wordsAlt =
                    (16711935 & ((callArgumentExtra << 8) | (callArgumentExtra >>> 24))) |
                    (4278255360 & ((callArgumentExtra << 24) | (callArgumentExtra >>> 8))),
                  callArgumentVariant = (callArgument >>> 16) | (4294901760 & wordsAlt),
                  callArgumentExtra = (wordsAlt << 16) | (65535 & callArgument);
                callArgumentNext[0] ^= callArgument;
                callArgumentNext[1] ^= callArgumentVariant;
                callArgumentNext[2] ^= wordsAlt;
                callArgumentNext[3] ^= callArgumentExtra;
                callArgumentNext[4] ^= callArgument;
                callArgumentNext[5] ^= callArgumentVariant;
                callArgumentNext[6] ^= wordsAlt;
                callArgumentNext[7] ^= callArgumentExtra;
                for (loopCounter = 0; loopCounter < 4; loopCounter++) N.call(this);
              }
            },
            /*
             * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, loopCounter).
             */
            _doProcessBlock: function (callArgument, loopCounter) {
              var callArgumentAlt = this._X;
              N.call(this);
              D[0] = callArgumentAlt[0] ^ (callArgumentAlt[5] >>> 16) ^ (callArgumentAlt[3] << 16);
              D[1] = callArgumentAlt[2] ^ (callArgumentAlt[7] >>> 16) ^ (callArgumentAlt[5] << 16);
              D[2] = callArgumentAlt[4] ^ (callArgumentAlt[1] >>> 16) ^ (callArgumentAlt[7] << 16);
              D[3] = callArgumentAlt[6] ^ (callArgumentAlt[3] >>> 16) ^ (callArgumentAlt[1] << 16);
              for (var i = 0; i < 4; i++) {
                D[i] = (16711935 & ((D[i] << 8) | (D[i] >>> 24))) | (4278255360 & ((D[i] << 24) | (D[i] >>> 8)));
                callArgument[loopCounter + i] ^= D[i];
              }
            },
            blockSize: 4,
            ivSize: 2,
          })),
        (M.Rabbit = F._createHelper(P)),
        (F = (M = U).lib.StreamCipher),
        (P = M.algo),
        (W = []),
        (O = []),
        (I = []),
        (P = P.RabbitLegacy =
          F.extend({
            /*
             * SUMMARY: Runs a block of module logic.
             */
            _doReset: function () {
              for (
                var words = this._key.words,
                  callArgument = this.cfg.iv,
                  callArgumentAlt = (this._X = [
                    words[0],
                    (words[3] << 16) | (words[2] >>> 16),
                    words[1],
                    (words[0] << 16) | (words[3] >>> 16),
                    words[2],
                    (words[1] << 16) | (words[0] >>> 16),
                    words[3],
                    (words[2] << 16) | (words[1] >>> 16),
                  ]),
                  callArgumentNext = (this._C = [
                    (words[2] << 16) | (words[2] >>> 16),
                    (4294901760 & words[0]) | (65535 & words[1]),
                    (words[3] << 16) | (words[3] >>> 16),
                    (4294901760 & words[1]) | (65535 & words[2]),
                    (words[0] << 16) | (words[0] >>> 16),
                    (4294901760 & words[2]) | (65535 & words[3]),
                    (words[1] << 16) | (words[1] >>> 16),
                    (4294901760 & words[3]) | (65535 & words[0]),
                  ]),
                  loopCounter = (this._b = 0);
                loopCounter < 4;
                loopCounter++
              )
                q.call(this);
              for (loopCounter = 0; loopCounter < 8; loopCounter++)
                callArgumentNext[loopCounter] ^= callArgumentAlt[(loopCounter + 4) & 7];
              if (callArgument) {
                var wordsAlt = callArgument.words,
                  callArgumentVariant = wordsAlt[0],
                  words = wordsAlt[1],
                  callArgument =
                    (16711935 & ((callArgumentVariant << 8) | (callArgumentVariant >>> 24))) |
                    (4278255360 & ((callArgumentVariant << 24) | (callArgumentVariant >>> 8))),
                  wordsAlt =
                    (16711935 & ((words << 8) | (words >>> 24))) | (4278255360 & ((words << 24) | (words >>> 8))),
                  callArgumentVariant = (callArgument >>> 16) | (4294901760 & wordsAlt),
                  words = (wordsAlt << 16) | (65535 & callArgument);
                callArgumentNext[0] ^= callArgument;
                callArgumentNext[1] ^= callArgumentVariant;
                callArgumentNext[2] ^= wordsAlt;
                callArgumentNext[3] ^= words;
                callArgumentNext[4] ^= callArgument;
                callArgumentNext[5] ^= callArgumentVariant;
                callArgumentNext[6] ^= wordsAlt;
                callArgumentNext[7] ^= words;
                for (loopCounter = 0; loopCounter < 4; loopCounter++) q.call(this);
              }
            },
            /*
             * SUMMARY: Runs a block of module logic. Takes 2 arguments (callArgument, loopCounter).
             */
            _doProcessBlock: function (callArgument, loopCounter) {
              var callArgumentAlt = this._X;
              q.call(this);
              W[0] = callArgumentAlt[0] ^ (callArgumentAlt[5] >>> 16) ^ (callArgumentAlt[3] << 16);
              W[1] = callArgumentAlt[2] ^ (callArgumentAlt[7] >>> 16) ^ (callArgumentAlt[5] << 16);
              W[2] = callArgumentAlt[4] ^ (callArgumentAlt[1] >>> 16) ^ (callArgumentAlt[7] << 16);
              W[3] = callArgumentAlt[6] ^ (callArgumentAlt[3] >>> 16) ^ (callArgumentAlt[1] << 16);
              for (var i = 0; i < 4; i++) {
                W[i] = (16711935 & ((W[i] << 8) | (W[i] >>> 24))) | (4278255360 & ((W[i] << 24) | (W[i] >>> 8)));
                callArgument[loopCounter + i] ^= W[i];
              }
            },
            blockSize: 4,
            ivSize: 2,
          })),
        (M.RabbitLegacy = F._createHelper(P)),
        U
      );
    },
  )
);
