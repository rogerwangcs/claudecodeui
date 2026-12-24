import { g as hl } from "./index-DouXi4lD.js";
var _d = Object.defineProperty, p = (e, t) => _d(e, "name", { value: t, configurable: !0 }), PC = (e, t) => {
  for (var r in t)
    _d(e, r, { get: t[r], enumerable: !0 });
}, xo = { exports: {} }, IC = xo.exports, Xh;
function RC() {
  return Xh || (Xh = 1, (function(e, t) {
    (function(r, i) {
      e.exports = i();
    })(IC, (function() {
      var r = 1e3, i = 6e4, s = 36e5, o = "millisecond", a = "second", n = "minute", l = "hour", c = "day", h = "week", u = "month", d = "quarter", f = "year", m = "date", y = "Invalid Date", C = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, x = /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, b = { name: "en", weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"), months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"), ordinal: function(L) {
        var O = ["th", "st", "nd", "rd"], v = L % 100;
        return "[" + L + (O[(v - 20) % 10] || O[v] || O[0]) + "]";
      } }, T = function(L, O, v) {
        var z = String(L);
        return !z || z.length >= O ? L : "" + Array(O + 1 - z.length).join(v) + L;
      }, _ = { s: T, z: function(L) {
        var O = -L.utcOffset(), v = Math.abs(O), z = Math.floor(v / 60), P = v % 60;
        return (O <= 0 ? "+" : "-") + T(z, 2, "0") + ":" + T(P, 2, "0");
      }, m: function L(O, v) {
        if (O.date() < v.date()) return -L(v, O);
        var z = 12 * (v.year() - O.year()) + (v.month() - O.month()), P = O.clone().add(z, u), it = v - P < 0, J = O.clone().add(z + (it ? -1 : 1), u);
        return +(-(z + (v - P) / (it ? P - J : J - P)) || 0);
      }, a: function(L) {
        return L < 0 ? Math.ceil(L) || 0 : Math.floor(L);
      }, p: function(L) {
        return { M: u, y: f, w: h, d: c, D: m, h: l, m: n, s: a, ms: o, Q: d }[L] || String(L || "").toLowerCase().replace(/s$/, "");
      }, u: function(L) {
        return L === void 0;
      } }, B = "en", A = {};
      A[B] = b;
      var E = "$isDayjsObject", F = function(L) {
        return L instanceof Q || !(!L || !L[E]);
      }, Y = function L(O, v, z) {
        var P;
        if (!O) return B;
        if (typeof O == "string") {
          var it = O.toLowerCase();
          A[it] && (P = it), v && (A[it] = v, P = it);
          var J = O.split("-");
          if (!P && J.length > 1) return L(J[0]);
        } else {
          var Ct = O.name;
          A[Ct] = O, P = Ct;
        }
        return !z && P && (B = P), P || !z && B;
      }, W = function(L, O) {
        if (F(L)) return L.clone();
        var v = typeof O == "object" ? O : {};
        return v.date = L, v.args = arguments, new Q(v);
      }, R = _;
      R.l = Y, R.i = F, R.w = function(L, O) {
        return W(L, { locale: O.$L, utc: O.$u, x: O.$x, $offset: O.$offset });
      };
      var Q = (function() {
        function L(v) {
          this.$L = Y(v.locale, null, !0), this.parse(v), this.$x = this.$x || v.x || {}, this[E] = !0;
        }
        var O = L.prototype;
        return O.parse = function(v) {
          this.$d = (function(z) {
            var P = z.date, it = z.utc;
            if (P === null) return /* @__PURE__ */ new Date(NaN);
            if (R.u(P)) return /* @__PURE__ */ new Date();
            if (P instanceof Date) return new Date(P);
            if (typeof P == "string" && !/Z$/i.test(P)) {
              var J = P.match(C);
              if (J) {
                var Ct = J[2] - 1 || 0, Bt = (J[7] || "0").substring(0, 3);
                return it ? new Date(Date.UTC(J[1], Ct, J[3] || 1, J[4] || 0, J[5] || 0, J[6] || 0, Bt)) : new Date(J[1], Ct, J[3] || 1, J[4] || 0, J[5] || 0, J[6] || 0, Bt);
              }
            }
            return new Date(P);
          })(v), this.init();
        }, O.init = function() {
          var v = this.$d;
          this.$y = v.getFullYear(), this.$M = v.getMonth(), this.$D = v.getDate(), this.$W = v.getDay(), this.$H = v.getHours(), this.$m = v.getMinutes(), this.$s = v.getSeconds(), this.$ms = v.getMilliseconds();
        }, O.$utils = function() {
          return R;
        }, O.isValid = function() {
          return this.$d.toString() !== y;
        }, O.isSame = function(v, z) {
          var P = W(v);
          return this.startOf(z) <= P && P <= this.endOf(z);
        }, O.isAfter = function(v, z) {
          return W(v) < this.startOf(z);
        }, O.isBefore = function(v, z) {
          return this.endOf(z) < W(v);
        }, O.$g = function(v, z, P) {
          return R.u(v) ? this[z] : this.set(P, v);
        }, O.unix = function() {
          return Math.floor(this.valueOf() / 1e3);
        }, O.valueOf = function() {
          return this.$d.getTime();
        }, O.startOf = function(v, z) {
          var P = this, it = !!R.u(z) || z, J = R.p(v), Ct = function(mt, $t) {
            var _t = R.w(P.$u ? Date.UTC(P.$y, $t, mt) : new Date(P.$y, $t, mt), P);
            return it ? _t : _t.endOf(c);
          }, Bt = function(mt, $t) {
            return R.w(P.toDate()[mt].apply(P.toDate("s"), (it ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice($t)), P);
          }, pt = this.$W, at = this.$M, rt = this.$D, ot = "set" + (this.$u ? "UTC" : "");
          switch (J) {
            case f:
              return it ? Ct(1, 0) : Ct(31, 11);
            case u:
              return it ? Ct(1, at) : Ct(0, at + 1);
            case h:
              var lt = this.$locale().weekStart || 0, wt = (pt < lt ? pt + 7 : pt) - lt;
              return Ct(it ? rt - wt : rt + (6 - wt), at);
            case c:
            case m:
              return Bt(ot + "Hours", 0);
            case l:
              return Bt(ot + "Minutes", 1);
            case n:
              return Bt(ot + "Seconds", 2);
            case a:
              return Bt(ot + "Milliseconds", 3);
            default:
              return this.clone();
          }
        }, O.endOf = function(v) {
          return this.startOf(v, !1);
        }, O.$set = function(v, z) {
          var P, it = R.p(v), J = "set" + (this.$u ? "UTC" : ""), Ct = (P = {}, P[c] = J + "Date", P[m] = J + "Date", P[u] = J + "Month", P[f] = J + "FullYear", P[l] = J + "Hours", P[n] = J + "Minutes", P[a] = J + "Seconds", P[o] = J + "Milliseconds", P)[it], Bt = it === c ? this.$D + (z - this.$W) : z;
          if (it === u || it === f) {
            var pt = this.clone().set(m, 1);
            pt.$d[Ct](Bt), pt.init(), this.$d = pt.set(m, Math.min(this.$D, pt.daysInMonth())).$d;
          } else Ct && this.$d[Ct](Bt);
          return this.init(), this;
        }, O.set = function(v, z) {
          return this.clone().$set(v, z);
        }, O.get = function(v) {
          return this[R.p(v)]();
        }, O.add = function(v, z) {
          var P, it = this;
          v = Number(v);
          var J = R.p(z), Ct = function(at) {
            var rt = W(it);
            return R.w(rt.date(rt.date() + Math.round(at * v)), it);
          };
          if (J === u) return this.set(u, this.$M + v);
          if (J === f) return this.set(f, this.$y + v);
          if (J === c) return Ct(1);
          if (J === h) return Ct(7);
          var Bt = (P = {}, P[n] = i, P[l] = s, P[a] = r, P)[J] || 1, pt = this.$d.getTime() + v * Bt;
          return R.w(pt, this);
        }, O.subtract = function(v, z) {
          return this.add(-1 * v, z);
        }, O.format = function(v) {
          var z = this, P = this.$locale();
          if (!this.isValid()) return P.invalidDate || y;
          var it = v || "YYYY-MM-DDTHH:mm:ssZ", J = R.z(this), Ct = this.$H, Bt = this.$m, pt = this.$M, at = P.weekdays, rt = P.months, ot = P.meridiem, lt = function($t, _t, ee, ae) {
            return $t && ($t[_t] || $t(z, it)) || ee[_t].slice(0, ae);
          }, wt = function($t) {
            return R.s(Ct % 12 || 12, $t, "0");
          }, mt = ot || function($t, _t, ee) {
            var ae = $t < 12 ? "AM" : "PM";
            return ee ? ae.toLowerCase() : ae;
          };
          return it.replace(x, (function($t, _t) {
            return _t || (function(ee) {
              switch (ee) {
                case "YY":
                  return String(z.$y).slice(-2);
                case "YYYY":
                  return R.s(z.$y, 4, "0");
                case "M":
                  return pt + 1;
                case "MM":
                  return R.s(pt + 1, 2, "0");
                case "MMM":
                  return lt(P.monthsShort, pt, rt, 3);
                case "MMMM":
                  return lt(rt, pt);
                case "D":
                  return z.$D;
                case "DD":
                  return R.s(z.$D, 2, "0");
                case "d":
                  return String(z.$W);
                case "dd":
                  return lt(P.weekdaysMin, z.$W, at, 2);
                case "ddd":
                  return lt(P.weekdaysShort, z.$W, at, 3);
                case "dddd":
                  return at[z.$W];
                case "H":
                  return String(Ct);
                case "HH":
                  return R.s(Ct, 2, "0");
                case "h":
                  return wt(1);
                case "hh":
                  return wt(2);
                case "a":
                  return mt(Ct, Bt, !0);
                case "A":
                  return mt(Ct, Bt, !1);
                case "m":
                  return String(Bt);
                case "mm":
                  return R.s(Bt, 2, "0");
                case "s":
                  return String(z.$s);
                case "ss":
                  return R.s(z.$s, 2, "0");
                case "SSS":
                  return R.s(z.$ms, 3, "0");
                case "Z":
                  return J;
              }
              return null;
            })($t) || J.replace(":", "");
          }));
        }, O.utcOffset = function() {
          return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
        }, O.diff = function(v, z, P) {
          var it, J = this, Ct = R.p(z), Bt = W(v), pt = (Bt.utcOffset() - this.utcOffset()) * i, at = this - Bt, rt = function() {
            return R.m(J, Bt);
          };
          switch (Ct) {
            case f:
              it = rt() / 12;
              break;
            case u:
              it = rt();
              break;
            case d:
              it = rt() / 3;
              break;
            case h:
              it = (at - pt) / 6048e5;
              break;
            case c:
              it = (at - pt) / 864e5;
              break;
            case l:
              it = at / s;
              break;
            case n:
              it = at / i;
              break;
            case a:
              it = at / r;
              break;
            default:
              it = at;
          }
          return P ? it : R.a(it);
        }, O.daysInMonth = function() {
          return this.endOf(u).$D;
        }, O.$locale = function() {
          return A[this.$L];
        }, O.locale = function(v, z) {
          if (!v) return this.$L;
          var P = this.clone(), it = Y(v, z, !0);
          return it && (P.$L = it), P;
        }, O.clone = function() {
          return R.w(this.$d, this);
        }, O.toDate = function() {
          return new Date(this.valueOf());
        }, O.toJSON = function() {
          return this.isValid() ? this.toISOString() : null;
        }, O.toISOString = function() {
          return this.$d.toISOString();
        }, O.toString = function() {
          return this.$d.toUTCString();
        }, L;
      })(), D = Q.prototype;
      return W.prototype = D, [["$ms", o], ["$s", a], ["$m", n], ["$H", l], ["$W", c], ["$M", u], ["$y", f], ["$D", m]].forEach((function(L) {
        D[L[1]] = function(O) {
          return this.$g(O, L[0], L[1]);
        };
      })), W.extend = function(L, O) {
        return L.$i || (L(O, Q, W), L.$i = !0), W;
      }, W.locale = Y, W.isDayjs = F, W.unix = function(L) {
        return W(1e3 * L);
      }, W.en = A[B], W.Ls = A, W.p = {}, W;
    }));
  })(xo)), xo.exports;
}
var NC = RC();
const qC = /* @__PURE__ */ hl(NC);
var gr = {
  trace: 0,
  debug: 1,
  info: 2,
  warn: 3,
  error: 4,
  fatal: 5
}, q = {
  trace: /* @__PURE__ */ p((...e) => {
  }, "trace"),
  debug: /* @__PURE__ */ p((...e) => {
  }, "debug"),
  info: /* @__PURE__ */ p((...e) => {
  }, "info"),
  warn: /* @__PURE__ */ p((...e) => {
  }, "warn"),
  error: /* @__PURE__ */ p((...e) => {
  }, "error"),
  fatal: /* @__PURE__ */ p((...e) => {
  }, "fatal")
}, cl = /* @__PURE__ */ p(function(e = "fatal") {
  let t = gr.fatal;
  typeof e == "string" ? e.toLowerCase() in gr && (t = gr[e]) : typeof e == "number" && (t = e), q.trace = () => {
  }, q.debug = () => {
  }, q.info = () => {
  }, q.warn = () => {
  }, q.error = () => {
  }, q.fatal = () => {
  }, t <= gr.fatal && (q.fatal = console.error ? console.error.bind(console, Ie("FATAL"), "color: orange") : console.log.bind(console, "\x1B[35m", Ie("FATAL"))), t <= gr.error && (q.error = console.error ? console.error.bind(console, Ie("ERROR"), "color: orange") : console.log.bind(console, "\x1B[31m", Ie("ERROR"))), t <= gr.warn && (q.warn = console.warn ? console.warn.bind(console, Ie("WARN"), "color: orange") : console.log.bind(console, "\x1B[33m", Ie("WARN"))), t <= gr.info && (q.info = console.info ? console.info.bind(console, Ie("INFO"), "color: lightblue") : console.log.bind(console, "\x1B[34m", Ie("INFO"))), t <= gr.debug && (q.debug = console.debug ? console.debug.bind(console, Ie("DEBUG"), "color: lightgreen") : console.log.bind(console, "\x1B[32m", Ie("DEBUG"))), t <= gr.trace && (q.trace = console.debug ? console.debug.bind(console, Ie("TRACE"), "color: lightgreen") : console.log.bind(console, "\x1B[32m", Ie("TRACE")));
}, "setLogLevel"), Ie = /* @__PURE__ */ p((e) => `%c${qC().format("ss.SSS")} : ${e} : `, "format");
const bo = {
  /* CLAMP */
  min: {
    r: 0,
    g: 0,
    b: 0,
    s: 0,
    l: 0,
    a: 0
  },
  max: {
    r: 255,
    g: 255,
    b: 255,
    h: 360,
    s: 100,
    l: 100,
    a: 1
  },
  clamp: {
    r: (e) => e >= 255 ? 255 : e < 0 ? 0 : e,
    g: (e) => e >= 255 ? 255 : e < 0 ? 0 : e,
    b: (e) => e >= 255 ? 255 : e < 0 ? 0 : e,
    h: (e) => e % 360,
    s: (e) => e >= 100 ? 100 : e < 0 ? 0 : e,
    l: (e) => e >= 100 ? 100 : e < 0 ? 0 : e,
    a: (e) => e >= 1 ? 1 : e < 0 ? 0 : e
  },
  /* CONVERSION */
  //SOURCE: https://planetcalc.com/7779
  toLinear: (e) => {
    const t = e / 255;
    return e > 0.03928 ? Math.pow((t + 0.055) / 1.055, 2.4) : t / 12.92;
  },
  //SOURCE: https://gist.github.com/mjackson/5311256
  hue2rgb: (e, t, r) => (r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6 ? e + (t - e) * 6 * r : r < 1 / 2 ? t : r < 2 / 3 ? e + (t - e) * (2 / 3 - r) * 6 : e),
  hsl2rgb: ({ h: e, s: t, l: r }, i) => {
    if (!t)
      return r * 2.55;
    e /= 360, t /= 100, r /= 100;
    const s = r < 0.5 ? r * (1 + t) : r + t - r * t, o = 2 * r - s;
    switch (i) {
      case "r":
        return bo.hue2rgb(o, s, e + 1 / 3) * 255;
      case "g":
        return bo.hue2rgb(o, s, e) * 255;
      case "b":
        return bo.hue2rgb(o, s, e - 1 / 3) * 255;
    }
  },
  rgb2hsl: ({ r: e, g: t, b: r }, i) => {
    e /= 255, t /= 255, r /= 255;
    const s = Math.max(e, t, r), o = Math.min(e, t, r), a = (s + o) / 2;
    if (i === "l")
      return a * 100;
    if (s === o)
      return 0;
    const n = s - o, l = a > 0.5 ? n / (2 - s - o) : n / (s + o);
    if (i === "s")
      return l * 100;
    switch (s) {
      case e:
        return ((t - r) / n + (t < r ? 6 : 0)) * 60;
      case t:
        return ((r - e) / n + 2) * 60;
      case r:
        return ((e - t) / n + 4) * 60;
      default:
        return -1;
    }
  }
}, zC = {
  /* API */
  clamp: (e, t, r) => t > r ? Math.min(t, Math.max(r, e)) : Math.min(r, Math.max(t, e)),
  round: (e) => Math.round(e * 1e10) / 1e10
}, WC = {
  /* API */
  dec2hex: (e) => {
    const t = Math.round(e).toString(16);
    return t.length > 1 ? t : `0${t}`;
  }
}, Mt = {
  channel: bo,
  lang: zC,
  unit: WC
}, Mr = {};
for (let e = 0; e <= 255; e++)
  Mr[e] = Mt.unit.dec2hex(e);
const xe = {
  ALL: 0,
  RGB: 1,
  HSL: 2
};
let HC = class {
  constructor() {
    this.type = xe.ALL;
  }
  /* API */
  get() {
    return this.type;
  }
  set(t) {
    if (this.type && this.type !== t)
      throw new Error("Cannot change both RGB and HSL channels at the same time");
    this.type = t;
  }
  reset() {
    this.type = xe.ALL;
  }
  is(t) {
    return this.type === t;
  }
};
class jC {
  /* CONSTRUCTOR */
  constructor(t, r) {
    this.color = r, this.changed = !1, this.data = t, this.type = new HC();
  }
  /* API */
  set(t, r) {
    return this.color = r, this.changed = !1, this.data = t, this.type.type = xe.ALL, this;
  }
  /* HELPERS */
  _ensureHSL() {
    const t = this.data, { h: r, s: i, l: s } = t;
    r === void 0 && (t.h = Mt.channel.rgb2hsl(t, "h")), i === void 0 && (t.s = Mt.channel.rgb2hsl(t, "s")), s === void 0 && (t.l = Mt.channel.rgb2hsl(t, "l"));
  }
  _ensureRGB() {
    const t = this.data, { r, g: i, b: s } = t;
    r === void 0 && (t.r = Mt.channel.hsl2rgb(t, "r")), i === void 0 && (t.g = Mt.channel.hsl2rgb(t, "g")), s === void 0 && (t.b = Mt.channel.hsl2rgb(t, "b"));
  }
  /* GETTERS */
  get r() {
    const t = this.data, r = t.r;
    return !this.type.is(xe.HSL) && r !== void 0 ? r : (this._ensureHSL(), Mt.channel.hsl2rgb(t, "r"));
  }
  get g() {
    const t = this.data, r = t.g;
    return !this.type.is(xe.HSL) && r !== void 0 ? r : (this._ensureHSL(), Mt.channel.hsl2rgb(t, "g"));
  }
  get b() {
    const t = this.data, r = t.b;
    return !this.type.is(xe.HSL) && r !== void 0 ? r : (this._ensureHSL(), Mt.channel.hsl2rgb(t, "b"));
  }
  get h() {
    const t = this.data, r = t.h;
    return !this.type.is(xe.RGB) && r !== void 0 ? r : (this._ensureRGB(), Mt.channel.rgb2hsl(t, "h"));
  }
  get s() {
    const t = this.data, r = t.s;
    return !this.type.is(xe.RGB) && r !== void 0 ? r : (this._ensureRGB(), Mt.channel.rgb2hsl(t, "s"));
  }
  get l() {
    const t = this.data, r = t.l;
    return !this.type.is(xe.RGB) && r !== void 0 ? r : (this._ensureRGB(), Mt.channel.rgb2hsl(t, "l"));
  }
  get a() {
    return this.data.a;
  }
  /* SETTERS */
  set r(t) {
    this.type.set(xe.RGB), this.changed = !0, this.data.r = t;
  }
  set g(t) {
    this.type.set(xe.RGB), this.changed = !0, this.data.g = t;
  }
  set b(t) {
    this.type.set(xe.RGB), this.changed = !0, this.data.b = t;
  }
  set h(t) {
    this.type.set(xe.HSL), this.changed = !0, this.data.h = t;
  }
  set s(t) {
    this.type.set(xe.HSL), this.changed = !0, this.data.s = t;
  }
  set l(t) {
    this.type.set(xe.HSL), this.changed = !0, this.data.l = t;
  }
  set a(t) {
    this.changed = !0, this.data.a = t;
  }
}
const ea = new jC({ r: 0, g: 0, b: 0, a: 0 }, "transparent"), Mi = {
  /* VARIABLES */
  re: /^#((?:[a-f0-9]{2}){2,4}|[a-f0-9]{3})$/i,
  /* API */
  parse: (e) => {
    if (e.charCodeAt(0) !== 35)
      return;
    const t = e.match(Mi.re);
    if (!t)
      return;
    const r = t[1], i = parseInt(r, 16), s = r.length, o = s % 4 === 0, a = s > 4, n = a ? 1 : 17, l = a ? 8 : 4, c = o ? 0 : -1, h = a ? 255 : 15;
    return ea.set({
      r: (i >> l * (c + 3) & h) * n,
      g: (i >> l * (c + 2) & h) * n,
      b: (i >> l * (c + 1) & h) * n,
      a: o ? (i & h) * n / 255 : 1
    }, e);
  },
  stringify: (e) => {
    const { r: t, g: r, b: i, a: s } = e;
    return s < 1 ? `#${Mr[Math.round(t)]}${Mr[Math.round(r)]}${Mr[Math.round(i)]}${Mr[Math.round(s * 255)]}` : `#${Mr[Math.round(t)]}${Mr[Math.round(r)]}${Mr[Math.round(i)]}`;
  }
}, ei = {
  /* VARIABLES */
  re: /^hsla?\(\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?(?:deg|grad|rad|turn)?)\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?%)\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?%)(?:\s*?(?:,|\/)\s*?\+?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?(%)?))?\s*?\)$/i,
  hueRe: /^(.+?)(deg|grad|rad|turn)$/i,
  /* HELPERS */
  _hue2deg: (e) => {
    const t = e.match(ei.hueRe);
    if (t) {
      const [, r, i] = t;
      switch (i) {
        case "grad":
          return Mt.channel.clamp.h(parseFloat(r) * 0.9);
        case "rad":
          return Mt.channel.clamp.h(parseFloat(r) * 180 / Math.PI);
        case "turn":
          return Mt.channel.clamp.h(parseFloat(r) * 360);
      }
    }
    return Mt.channel.clamp.h(parseFloat(e));
  },
  /* API */
  parse: (e) => {
    const t = e.charCodeAt(0);
    if (t !== 104 && t !== 72)
      return;
    const r = e.match(ei.re);
    if (!r)
      return;
    const [, i, s, o, a, n] = r;
    return ea.set({
      h: ei._hue2deg(i),
      s: Mt.channel.clamp.s(parseFloat(s)),
      l: Mt.channel.clamp.l(parseFloat(o)),
      a: a ? Mt.channel.clamp.a(n ? parseFloat(a) / 100 : parseFloat(a)) : 1
    }, e);
  },
  stringify: (e) => {
    const { h: t, s: r, l: i, a: s } = e;
    return s < 1 ? `hsla(${Mt.lang.round(t)}, ${Mt.lang.round(r)}%, ${Mt.lang.round(i)}%, ${s})` : `hsl(${Mt.lang.round(t)}, ${Mt.lang.round(r)}%, ${Mt.lang.round(i)}%)`;
  }
}, Ls = {
  /* VARIABLES */
  colors: {
    aliceblue: "#f0f8ff",
    antiquewhite: "#faebd7",
    aqua: "#00ffff",
    aquamarine: "#7fffd4",
    azure: "#f0ffff",
    beige: "#f5f5dc",
    bisque: "#ffe4c4",
    black: "#000000",
    blanchedalmond: "#ffebcd",
    blue: "#0000ff",
    blueviolet: "#8a2be2",
    brown: "#a52a2a",
    burlywood: "#deb887",
    cadetblue: "#5f9ea0",
    chartreuse: "#7fff00",
    chocolate: "#d2691e",
    coral: "#ff7f50",
    cornflowerblue: "#6495ed",
    cornsilk: "#fff8dc",
    crimson: "#dc143c",
    cyanaqua: "#00ffff",
    darkblue: "#00008b",
    darkcyan: "#008b8b",
    darkgoldenrod: "#b8860b",
    darkgray: "#a9a9a9",
    darkgreen: "#006400",
    darkgrey: "#a9a9a9",
    darkkhaki: "#bdb76b",
    darkmagenta: "#8b008b",
    darkolivegreen: "#556b2f",
    darkorange: "#ff8c00",
    darkorchid: "#9932cc",
    darkred: "#8b0000",
    darksalmon: "#e9967a",
    darkseagreen: "#8fbc8f",
    darkslateblue: "#483d8b",
    darkslategray: "#2f4f4f",
    darkslategrey: "#2f4f4f",
    darkturquoise: "#00ced1",
    darkviolet: "#9400d3",
    deeppink: "#ff1493",
    deepskyblue: "#00bfff",
    dimgray: "#696969",
    dimgrey: "#696969",
    dodgerblue: "#1e90ff",
    firebrick: "#b22222",
    floralwhite: "#fffaf0",
    forestgreen: "#228b22",
    fuchsia: "#ff00ff",
    gainsboro: "#dcdcdc",
    ghostwhite: "#f8f8ff",
    gold: "#ffd700",
    goldenrod: "#daa520",
    gray: "#808080",
    green: "#008000",
    greenyellow: "#adff2f",
    grey: "#808080",
    honeydew: "#f0fff0",
    hotpink: "#ff69b4",
    indianred: "#cd5c5c",
    indigo: "#4b0082",
    ivory: "#fffff0",
    khaki: "#f0e68c",
    lavender: "#e6e6fa",
    lavenderblush: "#fff0f5",
    lawngreen: "#7cfc00",
    lemonchiffon: "#fffacd",
    lightblue: "#add8e6",
    lightcoral: "#f08080",
    lightcyan: "#e0ffff",
    lightgoldenrodyellow: "#fafad2",
    lightgray: "#d3d3d3",
    lightgreen: "#90ee90",
    lightgrey: "#d3d3d3",
    lightpink: "#ffb6c1",
    lightsalmon: "#ffa07a",
    lightseagreen: "#20b2aa",
    lightskyblue: "#87cefa",
    lightslategray: "#778899",
    lightslategrey: "#778899",
    lightsteelblue: "#b0c4de",
    lightyellow: "#ffffe0",
    lime: "#00ff00",
    limegreen: "#32cd32",
    linen: "#faf0e6",
    magenta: "#ff00ff",
    maroon: "#800000",
    mediumaquamarine: "#66cdaa",
    mediumblue: "#0000cd",
    mediumorchid: "#ba55d3",
    mediumpurple: "#9370db",
    mediumseagreen: "#3cb371",
    mediumslateblue: "#7b68ee",
    mediumspringgreen: "#00fa9a",
    mediumturquoise: "#48d1cc",
    mediumvioletred: "#c71585",
    midnightblue: "#191970",
    mintcream: "#f5fffa",
    mistyrose: "#ffe4e1",
    moccasin: "#ffe4b5",
    navajowhite: "#ffdead",
    navy: "#000080",
    oldlace: "#fdf5e6",
    olive: "#808000",
    olivedrab: "#6b8e23",
    orange: "#ffa500",
    orangered: "#ff4500",
    orchid: "#da70d6",
    palegoldenrod: "#eee8aa",
    palegreen: "#98fb98",
    paleturquoise: "#afeeee",
    palevioletred: "#db7093",
    papayawhip: "#ffefd5",
    peachpuff: "#ffdab9",
    peru: "#cd853f",
    pink: "#ffc0cb",
    plum: "#dda0dd",
    powderblue: "#b0e0e6",
    purple: "#800080",
    rebeccapurple: "#663399",
    red: "#ff0000",
    rosybrown: "#bc8f8f",
    royalblue: "#4169e1",
    saddlebrown: "#8b4513",
    salmon: "#fa8072",
    sandybrown: "#f4a460",
    seagreen: "#2e8b57",
    seashell: "#fff5ee",
    sienna: "#a0522d",
    silver: "#c0c0c0",
    skyblue: "#87ceeb",
    slateblue: "#6a5acd",
    slategray: "#708090",
    slategrey: "#708090",
    snow: "#fffafa",
    springgreen: "#00ff7f",
    tan: "#d2b48c",
    teal: "#008080",
    thistle: "#d8bfd8",
    transparent: "#00000000",
    turquoise: "#40e0d0",
    violet: "#ee82ee",
    wheat: "#f5deb3",
    white: "#ffffff",
    whitesmoke: "#f5f5f5",
    yellow: "#ffff00",
    yellowgreen: "#9acd32"
  },
  /* API */
  parse: (e) => {
    e = e.toLowerCase();
    const t = Ls.colors[e];
    if (t)
      return Mi.parse(t);
  },
  stringify: (e) => {
    const t = Mi.stringify(e);
    for (const r in Ls.colors)
      if (Ls.colors[r] === t)
        return r;
  }
}, xs = {
  /* VARIABLES */
  re: /^rgba?\(\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?))\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?))\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?))(?:\s*?(?:,|\/)\s*?\+?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?)))?\s*?\)$/i,
  /* API */
  parse: (e) => {
    const t = e.charCodeAt(0);
    if (t !== 114 && t !== 82)
      return;
    const r = e.match(xs.re);
    if (!r)
      return;
    const [, i, s, o, a, n, l, c, h] = r;
    return ea.set({
      r: Mt.channel.clamp.r(s ? parseFloat(i) * 2.55 : parseFloat(i)),
      g: Mt.channel.clamp.g(a ? parseFloat(o) * 2.55 : parseFloat(o)),
      b: Mt.channel.clamp.b(l ? parseFloat(n) * 2.55 : parseFloat(n)),
      a: c ? Mt.channel.clamp.a(h ? parseFloat(c) / 100 : parseFloat(c)) : 1
    }, e);
  },
  stringify: (e) => {
    const { r: t, g: r, b: i, a: s } = e;
    return s < 1 ? `rgba(${Mt.lang.round(t)}, ${Mt.lang.round(r)}, ${Mt.lang.round(i)}, ${Mt.lang.round(s)})` : `rgb(${Mt.lang.round(t)}, ${Mt.lang.round(r)}, ${Mt.lang.round(i)})`;
  }
}, sr = {
  /* VARIABLES */
  format: {
    keyword: Ls,
    hex: Mi,
    rgb: xs,
    rgba: xs,
    hsl: ei,
    hsla: ei
  },
  /* API */
  parse: (e) => {
    if (typeof e != "string")
      return e;
    const t = Mi.parse(e) || xs.parse(e) || ei.parse(e) || Ls.parse(e);
    if (t)
      return t;
    throw new Error(`Unsupported color format: "${e}"`);
  },
  stringify: (e) => !e.changed && e.color ? e.color : e.type.is(xe.HSL) || e.data.r === void 0 ? ei.stringify(e) : e.a < 1 || !Number.isInteger(e.r) || !Number.isInteger(e.g) || !Number.isInteger(e.b) ? xs.stringify(e) : Mi.stringify(e)
}, Bd = (e, t) => {
  const r = sr.parse(e);
  for (const i in t)
    r[i] = Mt.channel.clamp[i](t[i]);
  return sr.stringify(r);
}, Dr = (e, t, r = 0, i = 1) => {
  if (typeof e != "number")
    return Bd(e, { a: t });
  const s = ea.set({
    r: Mt.channel.clamp.r(e),
    g: Mt.channel.clamp.g(t),
    b: Mt.channel.clamp.b(r),
    a: Mt.channel.clamp.a(i)
  });
  return sr.stringify(s);
}, UC = (e) => {
  const { r: t, g: r, b: i } = sr.parse(e), s = 0.2126 * Mt.channel.toLinear(t) + 0.7152 * Mt.channel.toLinear(r) + 0.0722 * Mt.channel.toLinear(i);
  return Mt.lang.round(s);
}, YC = (e) => UC(e) >= 0.5, Xe = (e) => !YC(e), vd = (e, t, r) => {
  const i = sr.parse(e), s = i[t], o = Mt.channel.clamp[t](s + r);
  return s !== o && (i[t] = o), sr.stringify(i);
}, H = (e, t) => vd(e, "l", t), j = (e, t) => vd(e, "l", -t), k = (e, t) => {
  const r = sr.parse(e), i = {};
  for (const s in t)
    t[s] && (i[s] = r[s] + t[s]);
  return Bd(e, i);
}, GC = (e, t, r = 50) => {
  const { r: i, g: s, b: o, a } = sr.parse(e), { r: n, g: l, b: c, a: h } = sr.parse(t), u = r / 100, d = u * 2 - 1, f = a - h, y = ((d * f === -1 ? d : (d + f) / (1 + d * f)) + 1) / 2, C = 1 - y, x = i * y + n * C, b = s * y + l * C, T = o * y + c * C, _ = a * u + h * (1 - u);
  return Dr(x, b, T, _);
}, M = (e, t = 100) => {
  const r = sr.parse(e);
  return r.r = 255 - r.r, r.g = 255 - r.g, r.b = 255 - r.b, GC(r, e, t);
};
function Vh(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, i = Array(t); r < t; r++) i[r] = e[r];
  return i;
}
function XC(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (Array.isArray(e) && (r == null || r === (typeof Symbol < "u" && [][Symbol.iterator]) || r === []["@@iterator"])) return e;
  if (r != null) {
    var i, s, o, a, n = [], l = !0, c = !1;
    try {
      if (o = (r = r.call(e)).next, t !== 0) for (; !(l = (i = o.call(r)).done) && (n.push(i.value), n.length !== t); l = !0) ;
    } catch (h) {
      c = !0, s = h;
    } finally {
      try {
        if (!l && (a = r.return) != null && (a = a.call(r), Object(a) !== a)) return;
      } finally {
        if (c) throw s;
      }
    }
    return n;
  }
}
function VC() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function KC(e, t) {
  return XC(e, t) || ZC(e, t) || VC();
}
function ZC(e, t) {
  if (e) {
    if (typeof e == "string") return Vh(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Vh(e, t) : void 0;
  }
}
const QC = Object.entries, JC = Object.keys, tx = Object.setPrototypeOf, Ld = Object.getPrototypeOf, Fd = Object.getOwnPropertyDescriptor, de = Object.freeze, te = Object.seal, Jr = Object.create, Ad = Reflect.apply, ex = Reflect.construct, Xt = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, ce = Vt(Array.prototype.forEach), rx = Vt(Array.prototype.lastIndexOf), Kh = Vt(Array.prototype.pop), ti = Vt(Array.prototype.push), Bn = Vt(Array.prototype.slice), ix = Vt(Array.prototype.splice), $i = Array.isArray, ko = ul(Set), To = Vt(Set.prototype.add), Bi = Vt(Set.prototype.has), sx = Vt(Set.prototype.delete), ox = ul(Map), Zh = Vt(Map.prototype.get), Qh = Vt(Map.prototype.set), Re = Vt(String.prototype.toLowerCase), Fa = Vt(String.prototype.toString), ax = Vt(String.prototype.match), ki = Vt(String.prototype.replace), _e = Vt(String.prototype.indexOf), nx = Vt(String.prototype.trim), lx = Vt(Number.prototype.toString), hx = Vt(Boolean.prototype.toString), Jh = typeof BigInt > "u" ? null : Vt(BigInt.prototype.toString), tc = typeof Symbol > "u" ? null : Vt(Symbol.prototype.toString), Be = Vt(Object.prototype.hasOwnProperty), us = Vt(Object.prototype.toString), cx = RegExp.prototype.test, ie = function(t, r) {
  return t instanceof RegExp && (t.lastIndex = 0), Ad(cx, t, [r]);
}, tr = ul(TypeError);
function Vt(e) {
  return function(t) {
    for (var r = arguments.length, i = new Array(r > 1 ? r - 1 : 0), s = 1; s < r; s++) i[s - 1] = arguments[s];
    return Ad(e, t, i);
  };
}
function ul(e) {
  return function() {
    for (var t = arguments.length, r = new Array(t), i = 0; i < t; i++) r[i] = arguments[i];
    return ex(e, r);
  };
}
function Wt(e, t) {
  let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Re;
  if (tx(e, null), !$i(t)) return e;
  let i = t.length;
  for (; i--; ) {
    const s = t[i];
    e[typeof s == "string" ? r(s) : s] = !0;
  }
  return e;
}
function ux(e) {
  const t = [];
  for (let r = 0; r < e.length; r++) t[r] = Be(e, r) ? e[r] : null;
  return t;
}
function Eo(e) {
  const t = Jr(null);
  for (const i of QC(e)) {
    var r = KC(i, 2);
    const s = r[0], o = r[1];
    $i(o) ? t[s] = ux(o) : o && typeof o == "object" && o.constructor === Object ? t[s] = Eo(o) : t[s] = o;
  }
  return t;
}
function bs(e) {
  const t = Jr(null), r = JC(e);
  let i = r.length;
  for (; i--; ) t[r[i]] = e[r[i]];
  return t;
}
function dx(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return lx(e);
    case "boolean":
      return hx(e);
    case "bigint":
      return Jh ? Jh(e) : "0";
    case "symbol":
      return tc ? tc(e) : "Symbol()";
    case "undefined":
      return us(e);
    case "function":
    case "object": {
      if (e === null) return us(e);
      const t = e, r = Ne(t, "toString");
      if (typeof r == "function") {
        const i = r(t);
        return typeof i == "string" ? i : us(i);
      }
      return us(e);
    }
    default:
      return us(e);
  }
}
function Ne(e, t) {
  for (; e !== null; ) {
    const i = Fd(e, t);
    if (i) {
      if (i.get) return Vt(i.get);
      if (typeof i.value == "function") return Vt(i.value);
    }
    e = Ld(e);
  }
  function r() {
    return null;
  }
  return r;
}
function fx(e, t) {
  for (; e !== null; ) {
    const r = Fd(e, t);
    if (r) return r.get ? Vt(r.get) : null;
    e = Ld(e);
  }
  return null;
}
function px(e) {
  if (!e) return !1;
  try {
    return ie(e, ""), !0;
  } catch {
    return !1;
  }
}
const ec = de([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]), Aa = de([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]), Ea = de([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]), gx = de([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]), Ma = de([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]), mx = de([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "none"
]), rc = de(["#text"]), ic = de([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]), $a = de([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]), sc = de([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]), oo = de([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), yx = te(/{{[\w\W]*|^[\w\W]*}}/g), Cx = te(/<%[\w\W]*|^[\w\W]*%>/g), xx = te(/\${[\w\W]*/g), oc = te(/{{|}}|\${|<%|%>/), bx = te(/[{}%$<]+$/g), kx = te(/[^\t\n\f\r ]/), ac = te(/\u0000/g), Tx = te(/^data-[\-\w.\u00B7-\uFFFF]+$/), Sx = te(/^aria-[\-\w]+$/), nc = te(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), wx = te(/^(?:\w+script|data):/i), _x = te(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Bx = te(/^html$/i), vx = te(/^[a-z][.\w]*(-[.\w]+)+$/i), Oa = te(/<[/\w!]/g), Lx = te(/<[/\w]/g), Fx = te(/<[/\w]|^-?>|--!?>|<!-$/g), Ax = te(/<\/no(script|embed|frames)/i), lc = te(/\/>/i), Ex = te(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), Mx = te(/^[\r\n\t ]+/);
function $x(e) {
  const t = e.getAttributes, r = e.getChildNodes, i = e.getParentNode, s = e.getShadowRoot, o = e.removeChild, a = e.MutationObserver, n = e.readNodeType, l = e.readNodeName, c = e.isDocumentFragment, h = e.stripAttributeNode, u = e.isPatchLinkageAttribute, d = e.transformCase, f = e.isAllowedAttribute, m = e.isSafeForXml, y = e.getRemoved, C = e.createNodeIterator, x = e.sanitizeNode, b = e.runShadowNodeHooks;
  let T = null, _ = null;
  const B = function() {
    return {
      visitedNodes: T,
      returnCounts: _
    };
  }, A = function() {
    T = ko(), _ = ox();
  }, E = function(at) {
    T = at.visitedNodes, _ = at.returnCounts;
  }, F = function(at, rt) {
    let ot = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const lt = [at];
    for (; lt.length > 0; ) {
      const wt = lt.pop();
      if (rt(wt) === !1) continue;
      if (ot && n(wt) === Xt.element) {
        const $t = s(wt);
        c($t) && lt.push($t);
      }
      const mt = r(wt);
      if (mt) for (let $t = mt.length - 1; $t >= 0; --$t) lt.push(mt[$t]);
    }
  }, Y = function(at, rt) {
    const ot = t(at);
    if (ot)
      for (let lt = ot.length - 1; lt >= 0; --lt) {
        const wt = ot[lt], mt = wt && wt.name;
        typeof mt == "string" && !(rt && f(mt)) && h(at, wt, mt);
      }
  }, W = function(at) {
    F(at, (rt) => {
      n(rt) === Xt.element && Y(rt, !0);
    });
  }, R = function(at) {
    W(at);
    const rt = r(at);
    rt && ce(Bn(rt), (ot) => {
      try {
        o(at, ot);
      } catch {
      }
    }), n(at) === Xt.element && Y(at, !1);
  }, Q = function(at) {
    const rt = [];
    return F(at, (ot) => {
      rt.push(ot);
    }, !0), rt;
  }, D = function(at) {
    let rt = null;
    return a && ce(at, (ot) => {
      n(ot) === Xt.element && d(l(ot)) === "selectedcontent" && (rt = rt || new a(() => {
      }), rt.observe(ot, { childList: !0 }));
    }), rt;
  }, L = function(at) {
    ce(at.takeRecords(), (rt) => {
      ce(rt.addedNodes, W), ce(rt.removedNodes, W);
    }), at.disconnect();
  }, O = function(at, rt) {
    const ot = ko();
    ce(Q(at), (lt) => {
      n(lt) === Xt.element && To(ot, lt);
    }), ce(rt, (lt) => {
      n(lt) === Xt.element && !Bi(ot, lt) && Y(lt, !0);
    });
  }, v = function(at, rt) {
    let ot = !1;
    return ce(y(), (lt) => {
      lt.element && (ot = ot || lt.element === at, W(lt.element));
    }), O(at, rt), ot;
  }, z = function(at, rt) {
    R(at), v(at, rt);
  }, P = 8, it = "the tree kept changing during in-place sanitization; refusing to return it", J = function(at) {
    if (!T) return;
    To(T, at);
    const rt = Zh(_, at);
    if (rt !== void 0) {
      if (rt >= P) throw tr(it);
      Qh(_, at, rt + 1);
    }
  }, Ct = function(at) {
    T && (sx(T, at), Zh(_, at) === void 0 && Qh(_, at, 0));
  }, Bt = function(at, rt, ot, lt) {
    const wt = C(at);
    let mt;
    for (; mt = wt.nextNode(); )
      !Bi(lt, mt) || Bi(T, mt) || (rt && b(mt), x(mt, ot));
  };
  return {
    saveTracking: B,
    startTracking: A,
    restoreTracking: E,
    markVisited: J,
    unmarkVisited: Ct,
    neutralizeSubtree: W,
    neutralizePatchLinkage: function(at) {
      m() && F(at, (rt) => {
        const ot = n(rt);
        if (ot === Xt.processingInstruction || ot === Xt.comment && ie(Lx, rt.data)) {
          const lt = rt === at ? null : i(rt);
          return lt && (ti(y(), { element: rt }), o(lt, rt)), !1;
        }
        if (ot === Xt.element) {
          const lt = rt, wt = d(l(rt));
          try {
            lt.hasAttribute && lt.hasAttribute("patchsrc") && lt.removeAttribute("patchsrc"), lt.hasAttribute && lt.hasAttribute("for") && u("for", wt) && lt.removeAttribute("for");
          } catch {
          }
        }
        return !0;
      });
    },
    collectLiveNodes: Q,
    observeMirrorTargets: D,
    neutralizeMirrorCopies: L,
    sanitizeUnvisitedNodes: function(at, rt) {
      const ot = T;
      let lt = null;
      const wt = () => (lt || (lt = ko(), ce(rt, (mt) => {
        To(lt, mt);
      })), lt);
      for (let mt = 0; ; mt++) {
        const $t = Q(at), _t = [at];
        let ee = !1;
        if (ce($t, (ae) => {
          n(ae) === Xt.documentFragment ? ti(_t, ae) : !ee && !Bi(ot, ae) && (ee = Bi(wt(), ae));
        }), !ee) return;
        if (mt >= P) throw tr(it);
        ce(_t, (ae, Le) => {
          Bt(ae, Le > 0, at, wt());
        });
      }
    },
    neutralizeDiscarded: v,
    failClosed: z
  };
}
const Ox = de(Wt({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), Dx = de(Wt({}, ["textarea", "title"])), Px = de(Wt({}, [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
])), Ix = function() {
  return typeof window > "u" ? null : window;
}, Rx = function(t, r) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let i = null;
  const s = "data-tt-policy-suffix";
  r && r.hasAttribute(s) && (i = r.getAttribute(s));
  const o = "dompurify" + (i ? "#" + i : "");
  try {
    return t.createPolicy(o, {
      createHTML(a) {
        return a;
      },
      createScriptURL(a) {
        return a;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + o + " could not be created."), null;
  }
}, hc = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
}, Ar = function(t, r, i, s) {
  return Be(t, r) && $i(t[r]) ? Wt(s.base ? bs(s.base) : {}, t[r], s.transform) : i;
}, Da = function(t, r, i) {
  const s = Be(t, r) ? t[r] : void 0;
  return s && typeof s == "object" ? Eo(s) : i;
};
function Ed() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Ix();
  const t = (ct) => Ed(ct);
  if (t.version = "3.5.2", t.removed = [], !e || !e.document || e.document.nodeType !== Xt.document || !e.Element)
    return t.isSupported = !1, t;
  let r = e.document;
  const i = r, s = e.HTMLTemplateElement, o = e.Node, a = e.Element, n = e.NodeFilter, l = e.DOMParser, c = e.MutationObserver, h = e.trustedTypes, u = a.prototype, d = Ne(u, "removeChild"), f = Ne(u, "removeAttributeNode"), m = Ne(u, "nextSibling"), y = Ne(u, "closest"), C = Ne(u, "childNodes"), x = Ne(u, "parentNode"), b = Ne(u, "shadowRoot"), T = Ne(u, "attributes"), _ = o && o.prototype ? Ne(o.prototype, "nodeType") : null, B = o && o.prototype ? Ne(o.prototype, "nodeName") : null, A = o && o.prototype ? Ne(o.prototype, "ownerDocument") : null, E = function(w) {
    return _ ? _(w) : w.nodeType;
  }, F = function(w) {
    return B ? B(w) : w.nodeName;
  }, Y = i.currentScript, W = Y && B && Re(B(Y)) === "script" ? Y : null, R = fx(u, "namespaceURI"), Q = function(w) {
    return R ? R(w) : w.namespaceURI;
  }, D = function(w) {
    return E(w) === Xt.element ? T(w) : null;
  };
  if (typeof s == "function") {
    const ct = r.createElement("template");
    ct.content && ct.content.ownerDocument && (r = ct.content.ownerDocument);
  }
  let L, O = "", v, z = !1, P = 0;
  const it = function() {
    if (P > 0) throw tr('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, J = function(w, $) {
    it(), P++;
    try {
      return L[w]($);
    } finally {
      P--;
    }
  }, Ct = function(w) {
    return J("createHTML", w);
  }, Bt = function(w) {
    return J("createScriptURL", w);
  }, pt = function(w) {
    return L && kt ? Ct(w) : w;
  }, at = function() {
    return z || (v = Rx(h, W), z = !0), v;
  }, rt = r, ot = rt.implementation, lt = rt.createNodeIterator, wt = rt.createDocumentFragment, mt = rt.getElementsByTagName, $t = i.importNode;
  let _t = hc();
  t.isSupported = !!ot && typeof ot.createDocument == "function";
  const ee = yx, ae = Cx, Le = xx, qr = Tx, zr = Sx, De = wx, _r = _x, Wr = vx;
  let cr = nc, Ht = null;
  const ur = Wt({}, [
    ...ec,
    ...Aa,
    ...Ea,
    ...Ma,
    ...rc
  ]);
  let Nt = null;
  const dr = Wt({}, [
    ...ic,
    ...$a,
    ...sc,
    ...oo
  ]);
  let fe = null, Pe = null, Br = null, g = null, I = null, G = !0, Z = !0, U = !1, nt = !0, S = !1, N = !0, tt = !1, V = !1, K = null, st = null, et = !1, ft = !1, dt = !1, kt = !1, vt = !0, It = !1;
  const Yt = "user-content-";
  let gi = !0, fr = !1, Me = null, mi = !1, Hr = null;
  const Fh = Wt({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let Ah = null;
  const Eh = Wt({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let Mh = null;
  const $h = Wt({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]), Zs = "http://www.w3.org/1998/Math/MathML", Qs = "http://www.w3.org/2000/svg", je = "http://www.w3.org/1999/xhtml";
  let yi = je, Oh = null;
  const aC = Wt({}, [
    Zs,
    Qs,
    je
  ], Fa), nC = de(Wt({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let Sa = null;
  const lC = de(Wt({}, ["annotation-xml"]));
  let wa = null;
  const hC = de(Jr(null)), cC = Wt({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let jr = null;
  const uC = ["application/xhtml+xml", "text/html"], dC = "text/html";
  let re = null, ls = null, Js = null;
  const fC = r.createElement("form"), Dh = function(w) {
    return w instanceof RegExp || w instanceof Function;
  }, to = function() {
    let w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!w || typeof w != "object") && (w = {}), w = Eo(w), jr = uC.indexOf(w.PARSER_MEDIA_TYPE) === -1 ? dC : w.PARSER_MEDIA_TYPE, re = jr === "application/xhtml+xml" ? Fa : Re, Ht = Ar(w, "ALLOWED_TAGS", ur, { transform: re }), Nt = Ar(w, "ALLOWED_ATTR", dr, { transform: re }), Oh = Ar(w, "ALLOWED_NAMESPACES", aC, { transform: Fa }), Mh = Ar(w, "ADD_URI_SAFE_ATTR", $h, {
      transform: re,
      base: $h
    }), Ah = Ar(w, "ADD_DATA_URI_TAGS", Eh, {
      transform: re,
      base: Eh
    }), Hr = Ar(w, "FORBID_CONTENTS", Fh, { transform: re }), Pe = Ar(w, "FORBID_TAGS", Jr(null), { transform: re }), Br = Ar(w, "FORBID_ATTR", Jr(null), { transform: re }), mi = Be(w, "USE_PROFILES") ? w.USE_PROFILES && typeof w.USE_PROFILES == "object" ? Eo(w.USE_PROFILES) : w.USE_PROFILES : !1, G = w.ALLOW_ARIA_ATTR !== !1, Z = w.ALLOW_DATA_ATTR !== !1, U = w.ALLOW_UNKNOWN_PROTOCOLS || !1, nt = w.ALLOW_SELF_CLOSE_IN_ATTR !== !1, S = w.SAFE_FOR_TEMPLATES || !1, N = w.SAFE_FOR_XML !== !1, tt = w.WHOLE_DOCUMENT || !1, ft = w.RETURN_DOM || !1, dt = w.RETURN_DOM_FRAGMENT || !1, kt = w.RETURN_TRUSTED_TYPE || !1, et = w.FORCE_BODY || !1, vt = w.SANITIZE_DOM !== !1, It = w.SANITIZE_NAMED_PROPS || !1, gi = w.KEEP_CONTENT !== !1, fr = w.IN_PLACE || !1, cr = px(w.ALLOWED_URI_REGEXP) ? w.ALLOWED_URI_REGEXP : nc, yi = typeof w.NAMESPACE == "string" ? w.NAMESPACE : je, Sa = Da(w, "MATHML_TEXT_INTEGRATION_POINTS", nC), wa = Da(w, "HTML_INTEGRATION_POINTS", lC);
    const $ = Da(w, "CUSTOM_ELEMENT_HANDLING", hC);
    if (fe = Jr(null), Be($, "tagNameCheck") && Dh($.tagNameCheck) && (fe.tagNameCheck = $.tagNameCheck), Be($, "attributeNameCheck") && Dh($.attributeNameCheck) && (fe.attributeNameCheck = $.attributeNameCheck), Be($, "allowCustomizedBuiltInElements") && typeof $.allowCustomizedBuiltInElements == "boolean" && (fe.allowCustomizedBuiltInElements = $.allowCustomizedBuiltInElements), te(fe), S && (Z = !1), dt && (ft = !0), mi && ((Be(w, "ALLOWED_TAGS") || Be(w, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), Ht = Wt({}, rc), Nt = Jr(null), mi.html === !0 && (Wt(Ht, ec), Wt(Nt, ic)), mi.svg === !0 && (Wt(Ht, Aa), Wt(Nt, $a), Wt(Nt, oo)), mi.svgFilters === !0 && (Wt(Ht, Ea), Wt(Nt, $a), Wt(Nt, oo)), mi.mathMl === !0 && (Wt(Ht, Ma), Wt(Nt, sc), Wt(Nt, oo))), g = null, I = null, Be(w, "ADD_TAGS") && (typeof w.ADD_TAGS == "function" ? g = w.ADD_TAGS : $i(w.ADD_TAGS) && (Ht === ur && (Ht = bs(Ht)), Wt(Ht, w.ADD_TAGS, re))), Be(w, "ADD_ATTR") && (typeof w.ADD_ATTR == "function" ? I = w.ADD_ATTR : $i(w.ADD_ATTR) && (Nt === dr && (Nt = bs(Nt)), Wt(Nt, w.ADD_ATTR, re))), Be(w, "ADD_FORBID_CONTENTS") && $i(w.ADD_FORBID_CONTENTS) && (Hr === Fh && (Hr = bs(Hr)), Wt(Hr, w.ADD_FORBID_CONTENTS, re)), gi && (Ht["#text"] = !0), tt && Wt(Ht, [
      "html",
      "head",
      "body"
    ]), Ht.table && (Ht.tbody = !0, delete Pe.tbody), w.TRUSTED_TYPES_POLICY) {
      if (typeof w.TRUSTED_TYPES_POLICY.createHTML != "function") throw tr('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof w.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw tr('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const X = L;
      L = w.TRUSTED_TYPES_POLICY;
      try {
        O = Ct("");
      } catch (ht) {
        throw L = X, ht;
      }
    } else w.TRUSTED_TYPES_POLICY === null ? (L = void 0, O = "") : (L === void 0 && (L = at()), L && typeof O == "string" && (O = Ct("")));
    ls = de(w);
  }, Ph = Wt({}, [
    ...Aa,
    ...Ea,
    ...gx
  ]), Ih = Wt({}, [...Ma, ...mx]), pC = function(w, $, X) {
    return $ === je ? w === "svg" : $ === Zs ? w === "svg" && (X === "annotation-xml" || Sa[X]) : !!Ph[w];
  }, gC = function(w, $, X) {
    return $ === je ? w === "math" : $ === Qs ? w === "math" && wa[X] : !!Ih[w];
  }, mC = function(w, $, X) {
    return $ === Qs && !wa[X] || $ === Zs && !Sa[X] ? !1 : !Ih[w] && (cC[w] || !Ph[w]);
  }, yC = function(w) {
    const $ = Q(w), X = Re(F(w)), ht = x(w);
    let Et = yi, Dt = "template";
    return ht && E(ht) === Xt.element && (Et = Q(ht), Dt = Re(F(ht))), Oh[$] ? $ === Qs ? pC(X, Et, Dt) : $ === Zs ? gC(X, Et, Dt) : $ === je ? mC(X, Et, Dt) : jr === "application/xhtml+xml" : !1;
  }, vr = function(w) {
    ti(t.removed, { element: w }), me.unmarkVisited(w);
    const $ = w ? x(w) : null;
    if (!$) throw tr("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    d($, w);
  }, Rh = function(w, $, X) {
    try {
      f(w, $);
    } catch {
      try {
        w.removeAttribute(X);
      } catch {
      }
    }
  }, Ci = function(w, $, X) {
    if (!X) try {
      X = $.getAttributeNode(w);
    } catch {
      X = null;
    }
    if (ti(t.removed, {
      attribute: X || null,
      from: $
    }), X) Rh($, X, w);
    else try {
      $.removeAttribute(w);
    } catch {
    }
    if (w === "is")
      if (ft || dt) try {
        vr($);
      } catch {
      }
      else try {
        $.setAttribute(w, "");
      } catch {
      }
  }, Nh = function(w, $) {
    return N ? w === "patchsrc" ? !0 : w === "for" && $ !== "label" && $ !== "output" : !1;
  }, me = $x({
    getAttributes: T,
    getChildNodes: C,
    getParentNode: x,
    getShadowRoot: b,
    removeChild: d,
    MutationObserver: c,
    readNodeType: E,
    readNodeName: F,
    isDocumentFragment: (ct) => xi(ct),
    stripAttributeNode: Rh,
    isPatchLinkageAttribute: Nh,
    transformCase: (ct) => re(ct),
    isAllowedAttribute: (ct) => !!Nt[re(ct)],
    isSafeForXml: () => N,
    getRemoved: () => t.removed,
    createNodeIterator: (ct) => hs(ct),
    sanitizeNode(ct, w) {
      so(ct, w);
    },
    runShadowNodeHooks(ct) {
      Ke(_t.uponSanitizeShadowNode, ct, null);
    }
  }), CC = function(w) {
    const $ = C(w)[0];
    $ && Re(F($)) === "remove" && vr($);
  }, qh = function(w) {
    let $ = null, X = null;
    if (et) w = "<remove></remove>" + w;
    else {
      const Dt = ax(w, Mx);
      X = Dt && Dt[0];
    }
    jr === "application/xhtml+xml" && yi === je && (w = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + w + "</body></html>");
    const ht = L ? Ct(w) : w;
    if (yi === je) try {
      $ = new l().parseFromString(ht, jr);
    } catch {
    }
    if (!$ || !$.documentElement) {
      $ = ot.createDocument(yi, "template", null);
      try {
        $.documentElement.innerHTML = ht;
      } catch {
      }
    }
    const Et = $.body || $.documentElement;
    return et && CC(Et), w && X && Et.insertBefore(r.createTextNode(X), Et.childNodes[0] || null), yi === je ? mt.call($, tt ? "html" : "body")[0] : tt ? $.documentElement : Et;
  }, hs = function(w) {
    let $ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const X = A ? A(w) : w.ownerDocument;
    return lt.call(X || w, w, ($ ? 0 : n.SHOW_ELEMENT) | n.SHOW_COMMENT | n.SHOW_TEXT | n.SHOW_PROCESSING_INSTRUCTION | n.SHOW_CDATA_SECTION, null);
  }, eo = function(w) {
    return w = ki(w, ee, " "), w = ki(w, ae, " "), w = ki(w, Le, " "), w;
  }, _a = function(w) {
    var $;
    Ba(w);
    const X = ($ = w.querySelectorAll) === null || $ === void 0 ? void 0 : $.call(w, "template");
    X && ce(X, (ht) => {
      xi(ht.content) && _a(ht.content);
    });
  }, xC = "table,tbody,thead,tfoot,tr,colgroup", bC = "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr", kC = Wt({}, [
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "style",
    "script",
    "template"
  ]), TC = function(w) {
    var $;
    if (jr === "application/xhtml+xml") return;
    const X = ($ = w.querySelectorAll) === null || $ === void 0 ? void 0 : $.call(w, xC);
    !X || X.length === 0 || ce(X, (ht) => {
      ce(Bn(C(ht)), (Et) => {
        const Dt = E(Et);
        if (!(Dt === Xt.text ? ie(kx, Et.data) : Dt === Xt.element && !kC[Re(F(Et))])) return;
        let Lt = ht;
        for (; Lt && Re(F(Lt)) !== "table"; ) Lt = Lt === w ? null : x(Lt);
        const Pt = Lt && Lt !== w ? x(Lt) : null;
        if (Pt) try {
          Pt.insertBefore(Et, Lt);
        } catch {
        }
      });
    });
  }, SC = function(w) {
    var $;
    if (jr === "application/xhtml+xml") return !1;
    const X = ($ = w.querySelectorAll) === null || $ === void 0 ? void 0 : $.call(w, bC);
    if (!X || X.length === 0) return !1;
    let ht = !1;
    return ce(X, (Et) => {
      if (ht) return;
      const Dt = x(Et), Lt = Dt && E(Dt) === Xt.element ? y(Dt, "table,caption,td,th") : null;
      Lt && Re(F(Lt)) !== "table" && (ht = !0);
    }), ht;
  }, wC = "{}%$<", _C = "{}%>", BC = function(w, $) {
    return _e(w, "{") !== -1 && _e($, "{") !== -1 || _e(w, "}") !== -1 && _e($, "}") !== -1 || _e(w, "$") !== -1 && _e($, "{") !== -1 || _e(w, "<") !== -1 && _e($, "%") !== -1 || _e(w, "%") !== -1 && _e($, ">") !== -1;
  }, Ba = function(w) {
    TC(w), w.normalize();
    const $ = hs(w, !0);
    let X = null;
    const ht = [];
    let Et = "", Dt = "", Lt = $.nextNode();
    for (; Lt; ) {
      let Pt = Lt.data;
      if (ie(ac, Pt) && (Pt = ki(Pt, ac, ""), Lt.data = Pt), ie(oc, Pt) && (Pt = eo(Pt), Lt.data = Pt), Pt && E(Lt) === Xt.text) {
        const Lr = Pt[0], Ur = Pt.slice(-1);
        if (_e(wC, Ur) !== -1 && (Et += Ur, ti(ht, Lt)), _e(_C, Lr) !== -1 && (Dt += Lr), X) {
          const $e = X.data, pr = $e[$e.length - 1] + Pt[0];
          ie(oc, pr) && (X.data = eo($e + Pt[0]));
        }
        X = Lt;
      }
      Lt = $.nextNode();
    }
    BC(Et, Dt) && SC(w) && ce(ht, (Pt) => {
      Pt.data = ki(Pt.data, bx, "");
    });
  }, ro = function(w) {
    const $ = B ? B(w) : null;
    return typeof $ != "string" || re($) !== "form" ? !1 : typeof w.nodeName != "string" || typeof w.textContent != "string" || typeof w.removeChild != "function" || w.attributes !== T(w) || typeof w.removeAttribute != "function" || typeof w.removeAttributeNode != "function" || typeof w.getAttributeNode != "function" || typeof w.setAttribute != "function" || typeof w.namespaceURI != "string" || typeof w.insertBefore != "function" || typeof w.hasChildNodes != "function" || w.nodeType !== _(w) || w.childNodes !== C(w);
  }, zh = function(w) {
    if (!_ || typeof w != "object" || w === null) return null;
    try {
      const $ = _(w);
      return typeof $ == "number" ? $ : null;
    } catch {
      return null;
    }
  }, xi = function(w) {
    return zh(w) === Xt.documentFragment;
  }, bi = function(w) {
    return zh(w) !== null;
  };
  function Ke(ct, w, $) {
    ct.length !== 0 && ce(ct, (X) => {
      X.call(t, w, $, ls);
    });
  }
  const vC = function(w, $) {
    const X = !!Px[$], ht = !!Ox[$];
    return !X && !ht && !Dx[$] || Q(w) !== je ? !1 : X ? w.hasChildNodes() : bi(w.firstElementChild) ? !0 : ht && typeof w.textContent == "string" && ie(Oa, w.textContent);
  }, LC = function(w, $, X, ht) {
    return !!(N && X === Xt.element && !($ === "body" && x(w) === ht) && w.hasChildNodes() && !bi(w.firstElementChild) && ie(Oa, w.textContent) && ie(Oa, w.innerHTML) || N && X === Xt.element && vC(w, $) || X === Xt.processingInstruction || N && X === Xt.comment && ie(Fx, w.data));
  }, io = function(w, $) {
    if (w instanceof RegExp) return ie(w, $);
    if (w instanceof Function) {
      for (var X = arguments.length, ht = new Array(X > 2 ? X - 2 : 0), Et = 2; Et < X; Et++) ht[Et - 2] = arguments[Et];
      return !!w($, ...ht);
    }
    return !1;
  }, FC = function(w, $, X) {
    if (!Pe[$] && jh($) && io(fe.tagNameCheck, $)) return !1;
    if (gi && !Hr[$] && !Hr[Re($)]) {
      const ht = x(w), Et = C(w);
      if (Et && ht && w !== X) {
        const Dt = Et.length;
        for (let Lt = Dt - 1; Lt >= 0; --Lt) ht.insertBefore(Et[Lt], m(w));
      }
    }
    return vr(w), !0;
  }, Wh = function(w, $, X, ht) {
    return w.length === 0 ? $ : $ === X || $ === ht ? bs($) : $;
  }, cs = function(w, $) {
    return w === $ || x(w) !== null ? !1 : (fr && me.neutralizeSubtree(w), me.unmarkVisited(w), !0);
  }, AC = function(w, $) {
    if (me.markVisited(w), Ke(_t.beforeSanitizeElements, w, null), cs(w, $)) return !0;
    if (ro(w))
      return vr(w), !0;
    const X = re(F(w)), ht = E(w);
    if (Ht = Wh(_t.uponSanitizeElement, Ht, ur, K), Ke(_t.uponSanitizeElement, w, {
      tagName: X,
      allowedTags: Ht
    }), cs(w, $)) return !0;
    if (LC(w, X, ht, $))
      return vr(w), !0;
    if ((Pe[X] || !Ht[X] && !(g && g(X))) && FC(w, X, $)) return !0;
    if (ht === Xt.element && !yC(w) || (X === "noscript" || X === "noembed" || X === "noframes") && ie(Ax, w.innerHTML))
      return vr(w), !0;
    if (S && ht === Xt.text) {
      const Et = w.textContent, Dt = eo(Et);
      Et !== Dt && (ti(t.removed, { element: w.cloneNode() }), w.textContent = Dt);
    }
    return Ke(_t.afterSanitizeElements, w, null), cs(w, $);
  }, Hh = function(w, $, X) {
    if (Br[$] || Nh($, w) || vt && ($ === "id" || $ === "name") && (X in r || X in fC)) return !1;
    if (Z && ie(qr, $) || G && ie(zr, $)) return !0;
    if (!(Nt[$] || I && I($, w))) return jh(w) && io(fe.tagNameCheck, w) && io(fe.attributeNameCheck, $, w) || $ === "is" && fe.allowCustomizedBuiltInElements && io(fe.tagNameCheck, X);
    if (Mh[$]) return !0;
    const ht = ki(X, _r, "");
    return ie(cr, ht) || ($ === "src" || $ === "xlink:href" || $ === "href") && w !== "script" && _e(X, "data:") === 0 && Ah[w] || U && !ie(De, ht) ? !0 : !X;
  }, EC = Wt({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), jh = function(w) {
    return !EC[Re(w)] && ie(Wr, w);
  }, MC = function(w, $, X, ht) {
    if (L && typeof h == "object" && typeof h.getAttributeType == "function" && !X) switch (h.getAttributeType(w, $)) {
      case "TrustedHTML":
        return Ct(ht);
      case "TrustedScriptURL":
        return Bt(ht);
    }
    return ht;
  }, $C = function(w, $, X, ht) {
    try {
      return X ? w.setAttributeNS(X, $, ht) : w.setAttribute($, ht), ro(w) ? (vr(w), !1) : !0;
    } catch {
      return Ci($, w), !1;
    }
  }, Uh = function(w, $) {
    return N && ie(Ex, $) ? !0 : Re(w) === "attributename" && _e($, "href") !== -1;
  }, OC = function(w, $) {
    if (Ke(_t.beforeSanitizeAttributes, w, null), cs(w, $)) return;
    const X = D(w);
    if (!X || ro(w)) return;
    Nt = Wh(_t.uponSanitizeAttribute, Nt, dr, st);
    const ht = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: Nt,
      forceKeepAttr: void 0
    };
    let Et = X.length;
    const Dt = re(F(w));
    for (; Et--; ) {
      const Lt = X[Et];
      if (!Lt) continue;
      const Pt = Lt.name, Lr = Lt.namespaceURI, Ur = Lt.value, $e = re(Pt), pr = Ur;
      let Gt = Pt === "value" ? pr : nx(pr), Fr = !1;
      if (ht.attrName = $e, ht.attrValue = Gt, ht.keepAttr = !0, ht.forceKeepAttr = void 0, Ke(_t.uponSanitizeAttribute, w, ht), Gt = ht.attrValue, It && ($e === "id" || $e === "name") && _e(Gt, Yt) !== 0 && (Ci(Pt, w, Lt), Gt = Yt + Gt, Fr = !0), Uh(Pt, Gt)) {
        Ci(Pt, w, Lt);
        continue;
      }
      if (!ht.forceKeepAttr) {
        if (!ht.keepAttr) {
          Ci(Pt, w, Lt);
          continue;
        }
        if (!nt && ie(lc, Gt)) {
          Ci(Pt, w, Lt);
          continue;
        }
        if (S && (Gt = eo(Gt)), !Hh(Dt, $e, Gt)) {
          Ci(Pt, w, Lt);
          continue;
        }
        Gt = MC(Dt, $e, Lr, Gt), Gt !== pr && $C(w, Pt, Lr, Gt) && Fr && Kh(t.removed);
      }
    }
    Ke(_t.afterSanitizeAttributes, w, null), cs(w, $);
  }, so = function(w, $) {
    AC(w, $), OC(w, $), xi(w.content) && va(w.content);
  }, Yh = function(w) {
    var $;
    if (!Ht.selectedcontent && !g) return;
    const X = ($ = w.querySelectorAll) === null || $ === void 0 ? void 0 : $.call(w, "selectedcontent");
    !X || X.length === 0 || ce(Bn(X), (ht) => {
      const Et = hs(ht);
      let Dt = Et.nextNode();
      for (; Dt = Et.nextNode(); ) so(Dt, ht);
    });
  }, Gh = function(w) {
    return Me !== null && Bi(Me, w);
  }, va = function(w) {
    Me && To(Me, w);
    let $ = null;
    const X = hs(w);
    for (Ke(_t.beforeSanitizeShadowDOM, w, null); $ = X.nextNode(); )
      if (Ke(_t.uponSanitizeShadowNode, $, null), so($, w), E($) === Xt.element) {
        const ht = b($);
        xi(ht) && !Gh(ht) && (La(ht), va(ht));
      }
    Yh(w), S && Ba(w), Ke(_t.afterSanitizeShadowDOM, w, null);
  }, La = function(w) {
    const $ = [{
      node: w,
      shadow: null
    }];
    for (; $.length > 0; ) {
      const X = $.pop();
      if (X.shadow) {
        Gh(X.shadow) || va(X.shadow);
        continue;
      }
      const ht = X.node, Et = E(ht) === Xt.element, Dt = C(ht);
      if (Dt) for (let Lt = Dt.length - 1; Lt >= 0; --Lt) $.push({
        node: Dt[Lt],
        shadow: null
      });
      if (Et) {
        const Lt = B ? B(ht) : null;
        if (typeof Lt == "string" && re(Lt) === "template") {
          const Pt = ht.content;
          xi(Pt) && $.push({
            node: Pt,
            shadow: null
          });
        }
      }
      if (Et) {
        const Lt = b(ht);
        xi(Lt) && $.push({
          node: null,
          shadow: Lt
        }, {
          node: Lt,
          shadow: null
        });
      }
    }
  }, DC = function(w) {
    let $ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, X = null, ht = null, Et = null, Dt = null;
    if (w || (w = ""), typeof w != "string" && !bi(w) && (w = dx(w), typeof w != "string"))
      throw tr("dirty is not a string, aborting");
    if (!t.isSupported) return w;
    V ? (Ht = K, Nt = st) : to($), Js = ls, t.removed = [];
    const Lt = fr && typeof w != "string" && bi(w);
    let Pt = [];
    const Lr = me.saveTracking();
    if (Me = bi(w) ? ko() : null, Lt) {
      me.neutralizePatchLinkage(w), Pt = me.collectLiveNodes(w);
      const Gt = F(w);
      if (typeof Gt == "string") {
        const Fr = re(Gt);
        if (!Ht[Fr] || Pe[Fr])
          throw me.failClosed(w, Pt), tr("root node is forbidden and cannot be sanitized in-place");
      }
      if (ro(w))
        throw me.failClosed(w, Pt), tr("root node is clobbered and cannot be sanitized in-place");
      me.startTracking();
    } else if (bi(w)) {
      X = qh("<!---->");
      const Gt = X.ownerDocument;
      ht = Gt.importNode(w, !0);
      const Fr = ht.nodeType === Xt.element && Q(ht) === je;
      Fr && Gt.body && ht.nodeName === "BODY" ? (Gt.documentElement.replaceChild(ht, Gt.body), X = ht) : Fr && ht.nodeName === "HTML" ? (Gt.replaceChild(ht, Gt.documentElement), X = ht) : X.appendChild(ht), La(X);
    } else {
      if (!ft && !S && !tt && w.indexOf("<") === -1) return pt(w);
      if (X = qh(w), !X) return ft ? null : kt ? O : "";
    }
    const Ur = Lt ? w : X;
    let $e = null;
    try {
      Lt && ($e = me.observeMirrorTargets(Pt), La(w));
      const Gt = hs(Ur);
      for (; Et = Gt.nextNode(); ) so(Et, Ur);
      Lt ? me.sanitizeUnvisitedNodes(w, Pt) : Yh(X);
    } catch (Gt) {
      throw Lt && me.failClosed(w, Pt), Gt;
    } finally {
      $e && me.neutralizeMirrorCopies($e), me.restoreTracking(Lr);
    }
    if (Lt) {
      if (me.neutralizeDiscarded(w, Pt)) throw tr("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return S && _a(w), w;
    }
    if (ft) {
      if (S && _a(X), dt)
        for (Dt = wt.call(X.ownerDocument); X.firstChild; ) Dt.appendChild(X.firstChild);
      else Dt = X;
      return (Nt.shadowroot || Nt.shadowrootmode) && (Dt = $t.call(i, Dt, !0)), Dt;
    }
    S && Ba(X);
    let pr = tt ? X.outerHTML : X.innerHTML;
    return tt && Ht["!doctype"] && X.ownerDocument && X.ownerDocument.doctype && X.ownerDocument.doctype.name && ie(Bx, X.ownerDocument.doctype.name) && (pr = "<!DOCTYPE " + X.ownerDocument.doctype.name + `>
` + pr), pt(pr);
  };
  return t.sanitize = function(ct) {
    let w = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const $ = Js, X = Ht, ht = Nt, Et = t.removed, Dt = Me;
    Js = null;
    try {
      return DC(ct, w);
    } finally {
      Js = $, Me = Dt, $ && (V || to($), Ht = X, Nt = ht, t.removed = Et);
    }
  }, t.setConfig = function() {
    let ct = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    to(ct), V = !0, K = Ht, st = Nt;
  }, t.clearConfig = function() {
    ls = null, V = !1, K = null, st = null, L = v, O = "";
  }, t.isValidAttribute = function(ct, w, $) {
    ls || to({});
    const X = re(ct), ht = re(w);
    return typeof $ == "string" && (Uh(w, $) || !nt && ie(lc, $)) ? !1 : Hh(X, ht, $);
  }, t.addHook = function(ct, w) {
    typeof w == "function" && Be(_t, ct) && ti(_t[ct], w);
  }, t.removeHook = function(ct, w) {
    if (Be(_t, ct)) {
      if (w !== void 0) {
        const $ = rx(_t[ct], w);
        return $ === -1 ? void 0 : ix(_t[ct], $, 1)[0];
      }
      return Kh(_t[ct]);
    }
  }, t.removeHooks = function(ct) {
    Be(_t, ct) && (_t[ct] = []);
  }, t.removeAllHooks = function() {
    _t = hc();
  }, t;
}
var Zi = Ed(), vn = /* @__PURE__ */ p((e, t, { depth: r = 2 } = {}) => {
  const i = { depth: r };
  if (Array.isArray(t) && !Array.isArray(e))
    return t.forEach((s) => vn(e, s, i)), e;
  if (Array.isArray(t) && Array.isArray(e))
    return t.forEach((s) => {
      e.includes(s) || e.push(s);
    }), e;
  if (e == null || r <= 0)
    return e != null && typeof e == "object" && typeof t == "object" ? Object.assign(e, t) : t;
  if (t != null && typeof e == "object" && typeof t == "object") {
    const s = e;
    Object.entries(t).forEach(([o, a]) => {
      if (typeof a == "object") {
        if (a === null)
          return;
        Object.hasOwn(e, o) || Object.defineProperty(e, o, {
          value: void 0,
          writable: !0,
          enumerable: !0,
          configurable: !0
        }), s[o] === void 0 && (s[o] = Array.isArray(a) ? [] : {}), typeof s[o] == "object" && (s[o] = vn(s[o], a, { depth: r - 1 }));
      } else typeof s[o] != "object" && (Object.hasOwn(e, o) ? s[o] = a : Object.defineProperty(e, o, {
        value: a,
        writable: !0,
        enumerable: !0,
        configurable: !0
      }));
    });
  }
  return e;
}, "assignWithDepth"), ue = vn, ar = "#ffffff", nr = "#f2f2f2", At = /* @__PURE__ */ p((e, t) => t ? k(e, { s: -40, l: 10 }) : k(e, { s: -40, l: -10 }), "mkBorder"), Pi, Nx = (Pi = class {
  constructor() {
    this.background = "#f4f4f4", this.primaryColor = "#fff4dd", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#333", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.fontFamily = '"trebuchet ms", verdana, arial, sans-serif', this.fontSize = "16px", this.useGradient = !0, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,1))";
  }
  updateColors() {
    if (this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#333"), this.secondaryColor = this.secondaryColor || k(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || k(this.primaryColor, { h: 180, l: 5 }), this.primaryBorderColor = this.primaryBorderColor || At(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || At(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || At(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || At(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#333", this.secondaryTextColor = this.secondaryTextColor || M(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || M(this.tertiaryColor), this.lineColor = this.lineColor || M(this.background), this.arrowheadColor = this.arrowheadColor || M(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || j(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || M(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || H(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.vertLineColor = this.vertLineColor || "navy", this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.noteFontWeight = this.noteFontWeight || "normal", this.fontWeight = this.fontWeight || "normal", this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.darkMode ? (this.rowOdd = this.rowOdd || j(this.mainBkg, 5) || "#ffffff", this.rowEven = this.rowEven || j(this.mainBkg, 10)) : (this.rowOdd = this.rowOdd || H(this.mainBkg, 75) || "#ffffff", this.rowEven = this.rowEven || H(this.mainBkg, 5)), this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || this.tertiaryColor, this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || k(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || k(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || k(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || k(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || k(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || k(this.primaryColor, { h: 210, l: 150 }), this.cScale9 = this.cScale9 || k(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || k(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || k(this.primaryColor, { h: 330 }), this.darkMode)
      for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
        this["cScale" + r] = j(this["cScale" + r], 75);
    else
      for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
        this["cScale" + r] = j(this["cScale" + r], 25);
    for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
      this["cScaleInv" + r] = this["cScaleInv" + r] || M(this["cScale" + r]);
    for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
      this.darkMode ? this["cScalePeer" + r] = this["cScalePeer" + r] || H(this["cScale" + r], 10) : this["cScalePeer" + r] = this["cScalePeer" + r] || j(this["cScale" + r], 10);
    this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
    for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
      this["cScaleLabel" + r] = this["cScaleLabel" + r] || this.scaleLabelColor;
    const t = this.darkMode ? -4 : -1;
    for (let r = 0; r < 5; r++)
      this["surface" + r] = this["surface" + r] || k(this.mainBkg, { h: 180, s: -15, l: t * (5 + r * 3) }), this["surfacePeer" + r] = this["surfacePeer" + r] || k(this.mainBkg, { h: 180, s: -15, l: t * (8 + r * 3) });
    this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || k(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || k(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || k(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || k(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || k(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || k(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || k(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || k(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || k(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || k(this.primaryColor, { h: 60, l: -10 }), this.pie8 = this.pie8 || k(this.primaryColor, { h: -60, l: -10 }), this.pie9 = this.pie9 || k(this.primaryColor, { h: 120, l: 0 }), this.pie10 = this.pie10 || k(this.primaryColor, { h: 60, l: -20 }), this.pie11 = this.pie11 || k(this.primaryColor, { h: -60, l: -20 }), this.pie12 = this.pie12 || k(this.primaryColor, { h: 120, l: -10 }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.venn1 = this.venn1 ?? k(this.primaryColor, { l: -30 }), this.venn2 = this.venn2 ?? k(this.secondaryColor, { l: -30 }), this.venn3 = this.venn3 ?? k(this.tertiaryColor, { l: -30 }), this.venn4 = this.venn4 ?? k(this.primaryColor, { h: 60, l: -30 }), this.venn5 = this.venn5 ?? k(this.primaryColor, { h: -60, l: -30 }), this.venn6 = this.venn6 ?? k(this.secondaryColor, { h: 60, l: -30 }), this.venn7 = this.venn7 ?? k(this.primaryColor, { h: 120, l: -30 }), this.venn8 = this.venn8 ?? k(this.secondaryColor, { h: 120, l: -30 }), this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
      domainFontSize: this.cynefin?.domainFontSize || 16,
      itemFontSize: this.cynefin?.itemFontSize || 12,
      boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
      boundaryWidth: this.cynefin?.boundaryWidth || 2,
      cliffColor: this.cynefin?.cliffColor || "#8B0000",
      cliffWidth: this.cynefin?.cliffWidth || 4,
      arrowColor: this.cynefin?.arrowColor || this.lineColor,
      arrowWidth: this.cynefin?.arrowWidth || 2,
      complexBg: this.cynefin?.complexBg || "#E8F5E9",
      complicatedBg: this.cynefin?.complicatedBg || "#E3F2FD",
      chaoticBg: this.cynefin?.chaoticBg || "#FBE9E7",
      clearBg: this.cynefin?.clearBg || "#FFF8E1",
      confusionBg: this.cynefin?.confusionBg || "#F3E5F5",
      textColor: this.cynefin?.textColor || this.textColor,
      labelColor: this.cynefin?.labelColor || this.primaryTextColor
    }, this.radar = {
      axisColor: this.radar?.axisColor || this.lineColor,
      axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
      axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
      curveOpacity: this.radar?.curveOpacity || 0.5,
      curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
      graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
      graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
      graticuleOpacity: this.radar?.graticuleOpacity || 0.3,
      legendBoxSize: this.radar?.legendBoxSize || 12,
      legendFontSize: this.radar?.legendFontSize || 12
    }, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
      backgroundColor: this.wardley?.backgroundColor || this.background,
      axisColor: this.wardley?.axisColor || this.lineColor,
      axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
      gridColor: this.wardley?.gridColor || this.gridColor,
      componentFill: this.wardley?.componentFill || this.background,
      componentStroke: this.wardley?.componentStroke || this.lineColor,
      componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
      linkStroke: this.wardley?.linkStroke || this.lineColor,
      evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
      annotationStroke: this.wardley?.annotationStroke || this.lineColor,
      annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
      annotationFill: this.wardley?.annotationFill || this.background
    }, this.archEdgeColor = this.archEdgeColor || "#777", this.archEdgeArrowColor = this.archEdgeArrowColor || "#777", this.archEdgeWidth = this.archEdgeWidth || "3", this.archGroupBorderColor = this.archGroupBorderColor || "#000", this.archGroupBorderWidth = this.archGroupBorderWidth || "2px", this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || k(this.primaryColor, { r: 5, g: 5, b: 5 }), this.quadrant3Fill = this.quadrant3Fill || k(this.primaryColor, { r: 10, g: 10, b: 10 }), this.quadrant4Fill = this.quadrant4Fill || k(this.primaryColor, { r: 15, g: 15, b: 15 }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || k(this.primaryTextColor, { r: -5, g: -5, b: -5 }), this.quadrant3TextFill = this.quadrant3TextFill || k(this.primaryTextColor, { r: -10, g: -10, b: -10 }), this.quadrant4TextFill = this.quadrant4TextFill || k(this.primaryTextColor, { r: -15, g: -15, b: -15 }), this.quadrantPointFill = this.quadrantPointFill || Xe(this.quadrant1Fill) ? H(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
    }, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || k(this.primaryColor, { h: -30 }), this.git4 = this.git4 || k(this.primaryColor, { h: -60 }), this.git5 = this.git5 || k(this.primaryColor, { h: -90 }), this.git6 = this.git6 || k(this.primaryColor, { h: 60 }), this.git7 = this.git7 || k(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || ar, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || nr, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor;
  }
  calculate(t) {
    if (typeof t != "object") {
      this.updateColors();
      return;
    }
    const r = Object.keys(t);
    r.forEach((i) => {
      this[i] = t[i];
    }), this.updateColors(), r.forEach((i) => {
      this[i] = t[i];
    });
  }
}, p(Pi, "Theme"), Pi), qx = /* @__PURE__ */ p((e) => {
  const t = new Nx();
  return t.calculate(e), t;
}, "getThemeVariables"), Ii, zx = (Ii = class {
  constructor() {
    this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = H(this.primaryColor, 16), this.tertiaryColor = k(this.primaryColor, { h: -160 }), this.primaryBorderColor = M(this.background), this.secondaryBorderColor = At(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = At(this.tertiaryColor, this.darkMode), this.primaryTextColor = M(this.primaryColor), this.secondaryTextColor = M(this.secondaryColor), this.tertiaryTextColor = M(this.tertiaryColor), this.lineColor = M(this.background), this.textColor = M(this.background), this.mainBkg = "#1f2020", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = H(M("#323D47"), 10), this.lineColor = "calculated", this.border1 = "#ccc", this.border2 = Dr(255, 255, 255, 0.25), this.arrowheadColor = "calculated", this.fontFamily = '"trebuchet ms", verdana, arial, sans-serif', this.fontSize = "16px", this.labelBackground = "#181818", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "#F9FFFE", this.edgeLabelBackground = "calculated", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "calculated", this.actorLineColor = "calculated", this.signalColor = "calculated", this.signalTextColor = "calculated", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "calculated", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "#fff5ad", this.noteTextColor = "calculated", this.activationBorderColor = "calculated", this.activationBkgColor = "calculated", this.sequenceNumberColor = "black", this.clusterBkg = "#302F3D", this.sectionBkgColor = j("#EAE8D9", 30), this.altSectionBkgColor = "calculated", this.sectionBkgColor2 = "#EAE8D9", this.excludeBkgColor = j(this.sectionBkgColor, 10), this.taskBorderColor = Dr(255, 255, 255, 70), this.taskBkgColor = "calculated", this.taskTextColor = "calculated", this.taskTextLightColor = "calculated", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = Dr(255, 255, 255, 50), this.activeTaskBkgColor = "#81B1DB", this.gridColor = "calculated", this.doneTaskBkgColor = "calculated", this.doneTaskBorderColor = "grey", this.critBorderColor = "#E83737", this.critBkgColor = "#E83737", this.taskTextDarkColor = "calculated", this.todayLineColor = "#DB5757", this.vertLineColor = "#00BFFF", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.rowOdd = this.rowOdd || H(this.mainBkg, 5) || "#ffffff", this.rowEven = this.rowEven || j(this.mainBkg, 10), this.labelColor = "calculated", this.errorBkgColor = "#a44141", this.errorTextColor = "#ddd", this.useGradient = !0, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,1))", this.noteFontWeight = this.noteFontWeight || "normal", this.fontWeight = this.fontWeight || "normal";
  }
  updateColors() {
    this.secondBkg = H(this.mainBkg, 16), this.lineColor = this.mainContrastColor, this.arrowheadColor = this.mainContrastColor, this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.edgeLabelBackground = H(this.labelBackground, 25), this.actorBorder = this.border1, this.actorBkg = this.mainBkg, this.actorTextColor = this.mainContrastColor, this.actorLineColor = this.actorBorder, this.signalColor = this.mainContrastColor, this.signalTextColor = this.mainContrastColor, this.labelBoxBkgColor = this.actorBkg, this.labelBoxBorderColor = this.actorBorder, this.labelTextColor = this.mainContrastColor, this.loopTextColor = this.mainContrastColor, this.noteBorderColor = this.secondaryBorderColor, this.noteBkgColor = this.secondBkg, this.noteTextColor = this.secondaryTextColor, this.activationBorderColor = this.border1, this.activationBkgColor = this.secondBkg, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.background, this.taskBkgColor = H(this.mainBkg, 23), this.taskTextColor = this.darkTextColor, this.taskTextLightColor = this.mainContrastColor, this.taskTextOutsideColor = this.taskTextLightColor, this.gridColor = this.mainContrastColor, this.doneTaskBkgColor = this.mainContrastColor, this.taskTextDarkColor = M(this.doneTaskBkgColor), this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#555", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.primaryBorderColor, this.specialStateColor = "#f4f4f4", this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = k(this.primaryColor, { h: 64 }), this.fillType3 = k(this.secondaryColor, { h: 64 }), this.fillType4 = k(this.primaryColor, { h: -64 }), this.fillType5 = k(this.secondaryColor, { h: -64 }), this.fillType6 = k(this.primaryColor, { h: 128 }), this.fillType7 = k(this.secondaryColor, { h: 128 }), this.cScale1 = this.cScale1 || "#0b0000", this.cScale2 = this.cScale2 || "#4d1037", this.cScale3 = this.cScale3 || "#3f5258", this.cScale4 = this.cScale4 || "#4f2f1b", this.cScale5 = this.cScale5 || "#6e0a0a", this.cScale6 = this.cScale6 || "#3b0048", this.cScale7 = this.cScale7 || "#995a01", this.cScale8 = this.cScale8 || "#154706", this.cScale9 = this.cScale9 || "#161722", this.cScale10 = this.cScale10 || "#00296f", this.cScale11 = this.cScale11 || "#01629c", this.cScale12 = this.cScale12 || "#010029", this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || k(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || k(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || k(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || k(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || k(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || k(this.primaryColor, { h: 210 }), this.cScale9 = this.cScale9 || k(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || k(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || k(this.primaryColor, { h: 330 });
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++)
      this["cScaleInv" + t] = this["cScaleInv" + t] || M(this["cScale" + t]);
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++)
      this["cScalePeer" + t] = this["cScalePeer" + t] || H(this["cScale" + t], 10);
    for (let t = 0; t < 5; t++)
      this["surface" + t] = this["surface" + t] || k(this.mainBkg, { h: 30, s: -30, l: -(-10 + t * 4) }), this["surfacePeer" + t] = this["surfacePeer" + t] || k(this.mainBkg, { h: 30, s: -30, l: -(-7 + t * 4) });
    this.scaleLabelColor = this.scaleLabelColor || (this.darkMode ? "black" : this.labelTextColor);
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++)
      this["cScaleLabel" + t] = this["cScaleLabel" + t] || this.scaleLabelColor;
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++)
      this["pie" + t] = this["cScale" + t];
    this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.mainContrastColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.mainContrastColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7";
    for (let t = 0; t < 8; t++)
      this["venn" + (t + 1)] = this["venn" + (t + 1)] ?? H(this["cScale" + t], 30);
    this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
      domainFontSize: this.cynefin?.domainFontSize || 16,
      itemFontSize: this.cynefin?.itemFontSize || 12,
      boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
      boundaryWidth: this.cynefin?.boundaryWidth || 2,
      cliffColor: this.cynefin?.cliffColor || "#FF6B6B",
      cliffWidth: this.cynefin?.cliffWidth || 4,
      arrowColor: this.cynefin?.arrowColor || this.lineColor,
      arrowWidth: this.cynefin?.arrowWidth || 2,
      complexBg: this.cynefin?.complexBg || "#1B5E20",
      complicatedBg: this.cynefin?.complicatedBg || "#0D47A1",
      chaoticBg: this.cynefin?.chaoticBg || "#BF360C",
      clearBg: this.cynefin?.clearBg || "#F57F17",
      confusionBg: this.cynefin?.confusionBg || "#4A148C",
      textColor: this.cynefin?.textColor || this.textColor,
      labelColor: this.cynefin?.labelColor || this.primaryTextColor
    }, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || k(this.primaryColor, { r: 5, g: 5, b: 5 }), this.quadrant3Fill = this.quadrant3Fill || k(this.primaryColor, { r: 10, g: 10, b: 10 }), this.quadrant4Fill = this.quadrant4Fill || k(this.primaryColor, { r: 15, g: 15, b: 15 }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || k(this.primaryTextColor, { r: -5, g: -5, b: -5 }), this.quadrant3TextFill = this.quadrant3TextFill || k(this.primaryTextColor, { r: -10, g: -10, b: -10 }), this.quadrant4TextFill = this.quadrant4TextFill || k(this.primaryTextColor, { r: -15, g: -15, b: -15 }), this.quadrantPointFill = this.quadrantPointFill || Xe(this.quadrant1Fill) ? H(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#3498db,#2ecc71,#e74c3c,#f1c40f,#bdc3c7,#ffffff,#34495e,#9b59b6,#1abc9c,#e67e22"
    }, this.packet = {
      startByteColor: this.primaryTextColor,
      endByteColor: this.primaryTextColor,
      labelColor: this.primaryTextColor,
      titleColor: this.primaryTextColor,
      blockStrokeColor: this.primaryTextColor,
      blockFillColor: this.background
    }, this.radar = {
      axisColor: this.radar?.axisColor || this.lineColor,
      axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
      axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
      curveOpacity: this.radar?.curveOpacity || 0.5,
      curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
      graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
      graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
      graticuleOpacity: this.radar?.graticuleOpacity || 0.3,
      legendBoxSize: this.radar?.legendBoxSize || 12,
      legendFontSize: this.radar?.legendFontSize || 12
    }, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#ff6b6b", this.wardley = {
      backgroundColor: this.wardley?.backgroundColor || this.background,
      axisColor: this.wardley?.axisColor || this.lineColor,
      axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
      gridColor: this.wardley?.gridColor || this.gridColor,
      componentFill: this.wardley?.componentFill || this.mainBkg,
      componentStroke: this.wardley?.componentStroke || this.lineColor,
      componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
      linkStroke: this.wardley?.linkStroke || this.lineColor,
      evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
      annotationStroke: this.wardley?.annotationStroke || this.lineColor,
      annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
      annotationFill: this.wardley?.annotationFill || this.mainBkg
    }, this.classText = this.primaryTextColor, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = H(this.secondaryColor, 20), this.git1 = H(this.pie2 || this.secondaryColor, 20), this.git2 = H(this.pie3 || this.tertiaryColor, 20), this.git3 = H(this.pie4 || k(this.primaryColor, { h: -30 }), 20), this.git4 = H(this.pie5 || k(this.primaryColor, { h: -60 }), 20), this.git5 = H(this.pie6 || k(this.primaryColor, { h: -90 }), 10), this.git6 = H(this.pie7 || k(this.primaryColor, { h: 60 }), 10), this.git7 = H(this.pie8 || k(this.primaryColor, { h: 120 }), 20), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.gitBranchLabel0 = this.gitBranchLabel0 || M(this.labelTextColor), this.gitBranchLabel1 = this.gitBranchLabel1 || this.labelTextColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.labelTextColor, this.gitBranchLabel3 = this.gitBranchLabel3 || M(this.labelTextColor), this.gitBranchLabel4 = this.gitBranchLabel4 || this.labelTextColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.labelTextColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.labelTextColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.labelTextColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "#2d2d2d", this.emUiStroke = this.emUiStroke || "#555", this.emProcessorFill = this.emProcessorFill || H("#5a3d5c", 10), this.emProcessorStroke = this.emProcessorStroke || "#8a6d8c", this.emReadModelFill = this.emReadModelFill || H("#3d5a2d", 10), this.emReadModelStroke = this.emReadModelStroke || "#6d8c5c", this.emCommandFill = this.emCommandFill || H("#2d3d5a", 10), this.emCommandStroke = this.emCommandStroke || "#5c6d8c", this.emEventFill = this.emEventFill || H("#5a452d", 10), this.emEventStroke = this.emEventStroke || "#8c755c", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || H(this.background, 5), this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || H(this.background, 12), this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || H(this.background, 12), this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || H(this.background, 2), this.nodeBorder = this.nodeBorder || "#999";
  }
  calculate(t) {
    if (typeof t != "object") {
      this.updateColors();
      return;
    }
    const r = Object.keys(t);
    r.forEach((i) => {
      this[i] = t[i];
    }), this.updateColors(), r.forEach((i) => {
      this[i] = t[i];
    });
  }
}, p(Ii, "Theme"), Ii), Wx = /* @__PURE__ */ p((e) => {
  const t = new zx();
  return t.calculate(e), t;
}, "getThemeVariables"), Ri, Hx = (Ri = class {
  constructor() {
    this.background = "#f4f4f4", this.primaryColor = "#ECECFF", this.secondaryColor = k(this.primaryColor, { h: 120 }), this.secondaryColor = "#ffffde", this.tertiaryColor = k(this.primaryColor, { h: -160 }), this.primaryBorderColor = At(this.primaryColor, this.darkMode), this.secondaryBorderColor = At(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = At(this.tertiaryColor, this.darkMode), this.primaryTextColor = M(this.primaryColor), this.secondaryTextColor = M(this.secondaryColor), this.tertiaryTextColor = M(this.tertiaryColor), this.lineColor = M(this.background), this.textColor = M(this.background), this.background = "white", this.mainBkg = "#ECECFF", this.secondBkg = "#ffffde", this.lineColor = "#333333", this.border1 = "#9370DB", this.primaryBorderColor = At(this.primaryColor, this.darkMode), this.border2 = "#aaaa33", this.arrowheadColor = "#333333", this.fontFamily = '"trebuchet ms", verdana, arial, sans-serif', this.fontSize = "16px", this.labelBackground = "rgba(232,232,232, 0.8)", this.textColor = "#333", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "calculated", this.edgeLabelBackground = "calculated", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "black", this.actorLineColor = "calculated", this.signalColor = "calculated", this.signalTextColor = "calculated", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "calculated", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "#fff5ad", this.noteTextColor = "calculated", this.activationBorderColor = "#666", this.activationBkgColor = "#f4f4f4", this.sequenceNumberColor = "white", this.clusterBkg = "#FBFBFF", this.sectionBkgColor = "calculated", this.altSectionBkgColor = "calculated", this.sectionBkgColor2 = "calculated", this.excludeBkgColor = "#eeeeee", this.taskBorderColor = "calculated", this.taskBkgColor = "calculated", this.taskTextLightColor = "calculated", this.taskTextColor = this.taskTextLightColor, this.taskTextDarkColor = "calculated", this.taskTextOutsideColor = this.taskTextDarkColor, this.taskTextClickableColor = "calculated", this.activeTaskBorderColor = "calculated", this.activeTaskBkgColor = "calculated", this.gridColor = "calculated", this.doneTaskBkgColor = "calculated", this.doneTaskBorderColor = "calculated", this.critBorderColor = "calculated", this.critBkgColor = "calculated", this.todayLineColor = "calculated", this.vertLineColor = "calculated", this.sectionBkgColor = Dr(102, 102, 255, 0.49), this.altSectionBkgColor = "white", this.sectionBkgColor2 = "#fff400", this.taskBorderColor = "#534fbc", this.taskBkgColor = "#8a90dd", this.taskTextLightColor = "white", this.taskTextColor = "calculated", this.taskTextDarkColor = "black", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = "#534fbc", this.activeTaskBkgColor = "#bfc7ff", this.gridColor = "lightgrey", this.doneTaskBkgColor = "lightgrey", this.doneTaskBorderColor = "grey", this.critBorderColor = "#ff8888", this.critBkgColor = "red", this.todayLineColor = "red", this.vertLineColor = "navy", this.noteFontWeight = this.noteFontWeight || "normal", this.fontWeight = this.fontWeight || "normal", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.rowOdd = "calculated", this.rowEven = "calculated", this.labelColor = "black", this.errorBkgColor = "#552222", this.errorTextColor = "#552222", this.useGradient = !1, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow(1px 2px 2px rgba(185, 185, 185, 1))", this.updateColors();
  }
  updateColors() {
    this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || k(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || k(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || k(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || k(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || k(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || k(this.primaryColor, { h: 210 }), this.cScale9 = this.cScale9 || k(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || k(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || k(this.primaryColor, { h: 330 }), this.cScalePeer1 = this.cScalePeer1 || j(this.secondaryColor, 45), this.cScalePeer2 = this.cScalePeer2 || j(this.tertiaryColor, 40);
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++)
      this["cScale" + t] = j(this["cScale" + t], 10), this["cScalePeer" + t] = this["cScalePeer" + t] || j(this["cScale" + t], 25);
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++)
      this["cScaleInv" + t] = this["cScaleInv" + t] || k(this["cScale" + t], { h: 180 });
    for (let t = 0; t < 5; t++)
      this["surface" + t] = this["surface" + t] || k(this.mainBkg, { h: 30, l: -(5 + t * 5) }), this["surfacePeer" + t] = this["surfacePeer" + t] || k(this.mainBkg, { h: 30, l: -(7 + t * 5) });
    if (this.scaleLabelColor = this.scaleLabelColor !== "calculated" && this.scaleLabelColor ? this.scaleLabelColor : this.labelTextColor, this.labelTextColor !== "calculated") {
      this.cScaleLabel0 = this.cScaleLabel0 || M(this.labelTextColor), this.cScaleLabel3 = this.cScaleLabel3 || M(this.labelTextColor);
      for (let t = 0; t < this.THEME_COLOR_LIMIT; t++)
        this["cScaleLabel" + t] = this["cScaleLabel" + t] || this.labelTextColor;
    }
    this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.titleColor = this.textColor, this.edgeLabelBackground = this.labelBackground, this.actorBorder = this.border1, this.actorBkg = this.mainBkg, this.labelBoxBkgColor = this.actorBkg, this.signalColor = this.textColor, this.signalTextColor = this.textColor, this.labelBoxBorderColor = this.actorBorder, this.labelTextColor = this.actorTextColor, this.loopTextColor = this.actorTextColor, this.noteBorderColor = this.border2, this.noteTextColor = this.actorTextColor, this.actorLineColor = this.actorBorder, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.taskTextColor = this.taskTextLightColor, this.taskTextOutsideColor = this.taskTextDarkColor, this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.rowOdd = this.rowOdd || H(this.primaryColor, 75) || "#ffffff", this.rowEven = this.rowEven || H(this.primaryColor, 1), this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.specialStateColor = this.lineColor, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.classText = this.primaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = k(this.primaryColor, { h: 64 }), this.fillType3 = k(this.secondaryColor, { h: 64 }), this.fillType4 = k(this.primaryColor, { h: -64 }), this.fillType5 = k(this.secondaryColor, { h: -64 }), this.fillType6 = k(this.primaryColor, { h: 128 }), this.fillType7 = k(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || k(this.tertiaryColor, { l: -40 }), this.pie4 = this.pie4 || k(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || k(this.secondaryColor, { l: -30 }), this.pie6 = this.pie6 || k(this.tertiaryColor, { l: -20 }), this.pie7 = this.pie7 || k(this.primaryColor, { h: 60, l: -20 }), this.pie8 = this.pie8 || k(this.primaryColor, { h: -60, l: -40 }), this.pie9 = this.pie9 || k(this.primaryColor, { h: 120, l: -40 }), this.pie10 = this.pie10 || k(this.primaryColor, { h: 60, l: -40 }), this.pie11 = this.pie11 || k(this.primaryColor, { h: -90, l: -40 }), this.pie12 = this.pie12 || k(this.primaryColor, { h: 120, l: -30 }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.venn1 = this.venn1 ?? k(this.primaryColor, { l: -30 }), this.venn2 = this.venn2 ?? k(this.secondaryColor, { l: -30 }), this.venn3 = this.venn3 ?? k(this.tertiaryColor, { l: -40 }), this.venn4 = this.venn4 ?? k(this.primaryColor, { h: 60, l: -30 }), this.venn5 = this.venn5 ?? k(this.primaryColor, { h: -60, l: -30 }), this.venn6 = this.venn6 ?? k(this.secondaryColor, { h: 60, l: -30 }), this.venn7 = this.venn7 ?? k(this.primaryColor, { h: 120, l: -30 }), this.venn8 = this.venn8 ?? k(this.secondaryColor, { h: 120, l: -30 }), this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
      domainFontSize: this.cynefin?.domainFontSize || 16,
      itemFontSize: this.cynefin?.itemFontSize || 12,
      boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
      boundaryWidth: this.cynefin?.boundaryWidth || 2,
      cliffColor: this.cynefin?.cliffColor || "#8B0000",
      cliffWidth: this.cynefin?.cliffWidth || 4,
      arrowColor: this.cynefin?.arrowColor || this.lineColor,
      arrowWidth: this.cynefin?.arrowWidth || 2,
      complexBg: this.cynefin?.complexBg || "#E8F5E9",
      complicatedBg: this.cynefin?.complicatedBg || "#E3F2FD",
      chaoticBg: this.cynefin?.chaoticBg || "#FBE9E7",
      clearBg: this.cynefin?.clearBg || "#FFF8E1",
      confusionBg: this.cynefin?.confusionBg || "#F3E5F5",
      textColor: this.cynefin?.textColor || this.textColor,
      labelColor: this.cynefin?.labelColor || this.primaryTextColor
    }, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || k(this.primaryColor, { r: 5, g: 5, b: 5 }), this.quadrant3Fill = this.quadrant3Fill || k(this.primaryColor, { r: 10, g: 10, b: 10 }), this.quadrant4Fill = this.quadrant4Fill || k(this.primaryColor, { r: 15, g: 15, b: 15 }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || k(this.primaryTextColor, { r: -5, g: -5, b: -5 }), this.quadrant3TextFill = this.quadrant3TextFill || k(this.primaryTextColor, { r: -10, g: -10, b: -10 }), this.quadrant4TextFill = this.quadrant4TextFill || k(this.primaryTextColor, { r: -15, g: -15, b: -15 }), this.quadrantPointFill = this.quadrantPointFill || Xe(this.quadrant1Fill) ? H(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.radar = {
      axisColor: this.radar?.axisColor || this.lineColor,
      axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
      axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
      curveOpacity: this.radar?.curveOpacity || 0.5,
      curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
      graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
      graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
      graticuleOpacity: this.radar?.graticuleOpacity || 0.3,
      legendBoxSize: this.radar?.legendBoxSize || 12,
      legendFontSize: this.radar?.legendFontSize || 12
    }, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
      backgroundColor: this.wardley?.backgroundColor || this.background,
      axisColor: this.wardley?.axisColor || this.lineColor,
      axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
      gridColor: this.wardley?.gridColor || this.gridColor,
      componentFill: this.wardley?.componentFill || this.background,
      componentStroke: this.wardley?.componentStroke || this.lineColor,
      componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
      linkStroke: this.wardley?.linkStroke || this.lineColor,
      evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
      annotationStroke: this.wardley?.annotationStroke || this.lineColor,
      annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
      annotationFill: this.wardley?.annotationFill || this.background
    }, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#ECECFF,#8493A6,#FFC3A0,#DCDDE1,#B8E994,#D1A36F,#C3CDE6,#FFB6C1,#496078,#F8F3E3"
    }, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || this.labelBackground, this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || k(this.primaryColor, { h: -30 }), this.git4 = this.git4 || k(this.primaryColor, { h: -60 }), this.git5 = this.git5 || k(this.primaryColor, { h: -90 }), this.git6 = this.git6 || k(this.primaryColor, { h: 60 }), this.git7 = this.git7 || k(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || j(M(this.git0), 25), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.gitBranchLabel0 = this.gitBranchLabel0 || M(this.labelTextColor), this.gitBranchLabel1 = this.gitBranchLabel1 || this.labelTextColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.labelTextColor, this.gitBranchLabel3 = this.gitBranchLabel3 || M(this.labelTextColor), this.gitBranchLabel4 = this.gitBranchLabel4 || this.labelTextColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.labelTextColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.labelTextColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.labelTextColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || ar, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || nr;
  }
  calculate(t) {
    if (Object.keys(this).forEach((i) => {
      this[i] === "calculated" && (this[i] = void 0);
    }), typeof t != "object") {
      this.updateColors();
      return;
    }
    const r = Object.keys(t);
    r.forEach((i) => {
      this[i] = t[i];
    }), this.updateColors(), r.forEach((i) => {
      this[i] = t[i];
    });
  }
}, p(Ri, "Theme"), Ri), jx = /* @__PURE__ */ p((e) => {
  const t = new Hx();
  return t.calculate(e), t;
}, "getThemeVariables"), Ni, Ux = (Ni = class {
  constructor() {
    this.background = "#f4f4f4", this.primaryColor = "#cde498", this.secondaryColor = "#cdffb2", this.background = "white", this.mainBkg = "#cde498", this.secondBkg = "#cdffb2", this.lineColor = "green", this.border1 = "#13540c", this.border2 = "#6eaa49", this.arrowheadColor = "green", this.fontFamily = '"trebuchet ms", verdana, arial, sans-serif', this.fontSize = "16px", this.tertiaryColor = H("#cde498", 10), this.primaryBorderColor = At(this.primaryColor, this.darkMode), this.secondaryBorderColor = At(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = At(this.tertiaryColor, this.darkMode), this.primaryTextColor = M(this.primaryColor), this.secondaryTextColor = M(this.secondaryColor), this.tertiaryTextColor = M(this.primaryColor), this.lineColor = M(this.background), this.textColor = M(this.background), this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "#333", this.edgeLabelBackground = "#e8e8e8", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "black", this.actorLineColor = "calculated", this.signalColor = "#333", this.signalTextColor = "#333", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "#326932", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "#fff5ad", this.noteTextColor = "calculated", this.activationBorderColor = "#666", this.activationBkgColor = "#f4f4f4", this.sequenceNumberColor = "white", this.sectionBkgColor = "#6eaa49", this.altSectionBkgColor = "white", this.sectionBkgColor2 = "#6eaa49", this.excludeBkgColor = "#eeeeee", this.taskBorderColor = "calculated", this.taskBkgColor = "#487e3a", this.taskTextLightColor = "white", this.taskTextColor = "calculated", this.taskTextDarkColor = "black", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = "calculated", this.activeTaskBkgColor = "calculated", this.gridColor = "lightgrey", this.doneTaskBkgColor = "lightgrey", this.doneTaskBorderColor = "grey", this.critBorderColor = "#ff8888", this.critBkgColor = "red", this.todayLineColor = "red", this.vertLineColor = "#00BFFF", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal", this.labelColor = "black", this.errorBkgColor = "#552222", this.errorTextColor = "#552222", this.useGradient = !0, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,0.5))";
  }
  updateColors() {
    this.actorBorder = j(this.mainBkg, 20), this.actorBkg = this.mainBkg, this.labelBoxBkgColor = this.actorBkg, this.labelTextColor = this.actorTextColor, this.loopTextColor = this.actorTextColor, this.noteBorderColor = this.border2, this.noteTextColor = this.actorTextColor, this.actorLineColor = this.actorBorder, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || k(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || k(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || k(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || k(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || k(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || k(this.primaryColor, { h: 210 }), this.cScale9 = this.cScale9 || k(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || k(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || k(this.primaryColor, { h: 330 }), this.cScalePeer1 = this.cScalePeer1 || j(this.secondaryColor, 45), this.cScalePeer2 = this.cScalePeer2 || j(this.tertiaryColor, 40);
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++)
      this["cScale" + t] = j(this["cScale" + t], 10), this["cScalePeer" + t] = this["cScalePeer" + t] || j(this["cScale" + t], 25);
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++)
      this["cScaleInv" + t] = this["cScaleInv" + t] || k(this["cScale" + t], { h: 180 });
    this.scaleLabelColor = this.scaleLabelColor !== "calculated" && this.scaleLabelColor ? this.scaleLabelColor : this.labelTextColor;
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++)
      this["cScaleLabel" + t] = this["cScaleLabel" + t] || this.scaleLabelColor;
    for (let t = 0; t < 5; t++)
      this["surface" + t] = this["surface" + t] || k(this.mainBkg, { h: 30, s: -30, l: -(5 + t * 5) }), this["surfacePeer" + t] = this["surfacePeer" + t] || k(this.mainBkg, { h: 30, s: -30, l: -(8 + t * 5) });
    this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.taskBorderColor = this.border1, this.taskTextColor = this.taskTextLightColor, this.taskTextOutsideColor = this.taskTextDarkColor, this.activeTaskBorderColor = this.taskBorderColor, this.activeTaskBkgColor = this.mainBkg, this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.rowOdd = this.rowOdd || H(this.mainBkg, 75) || "#ffffff", this.rowEven = this.rowEven || H(this.mainBkg, 20), this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.primaryBorderColor, this.specialStateColor = this.lineColor, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.classText = this.primaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = k(this.primaryColor, { h: 64 }), this.fillType3 = k(this.secondaryColor, { h: 64 }), this.fillType4 = k(this.primaryColor, { h: -64 }), this.fillType5 = k(this.secondaryColor, { h: -64 }), this.fillType6 = k(this.primaryColor, { h: 128 }), this.fillType7 = k(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || k(this.primaryColor, { l: -30 }), this.pie5 = this.pie5 || k(this.secondaryColor, { l: -30 }), this.pie6 = this.pie6 || k(this.tertiaryColor, { h: 40, l: -40 }), this.pie7 = this.pie7 || k(this.primaryColor, { h: 60, l: -10 }), this.pie8 = this.pie8 || k(this.primaryColor, { h: -60, l: -10 }), this.pie9 = this.pie9 || k(this.primaryColor, { h: 120, l: 0 }), this.pie10 = this.pie10 || k(this.primaryColor, { h: 60, l: -50 }), this.pie11 = this.pie11 || k(this.primaryColor, { h: -60, l: -50 }), this.pie12 = this.pie12 || k(this.primaryColor, { h: 120, l: -50 }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.venn1 = this.venn1 ?? k(this.primaryColor, { l: -30 }), this.venn2 = this.venn2 ?? k(this.secondaryColor, { l: -30 }), this.venn3 = this.venn3 ?? k(this.tertiaryColor, { l: -30 }), this.venn4 = this.venn4 ?? k(this.primaryColor, { h: 60, l: -30 }), this.venn5 = this.venn5 ?? k(this.primaryColor, { h: -60, l: -30 }), this.venn6 = this.venn6 ?? k(this.secondaryColor, { h: 60, l: -30 }), this.venn7 = this.venn7 ?? k(this.primaryColor, { h: 120, l: -30 }), this.venn8 = this.venn8 ?? k(this.secondaryColor, { h: 120, l: -30 }), this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
      domainFontSize: this.cynefin?.domainFontSize || 16,
      itemFontSize: this.cynefin?.itemFontSize || 12,
      boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
      boundaryWidth: this.cynefin?.boundaryWidth || 2,
      cliffColor: this.cynefin?.cliffColor || "#8B4513",
      cliffWidth: this.cynefin?.cliffWidth || 4,
      arrowColor: this.cynefin?.arrowColor || this.lineColor,
      arrowWidth: this.cynefin?.arrowWidth || 2,
      complexBg: this.cynefin?.complexBg || "#C8E6C9",
      complicatedBg: this.cynefin?.complicatedBg || "#DCEDC8",
      chaoticBg: this.cynefin?.chaoticBg || "#FFE0B2",
      clearBg: this.cynefin?.clearBg || "#FFF9C4",
      confusionBg: this.cynefin?.confusionBg || "#D7CCC8",
      textColor: this.cynefin?.textColor || this.textColor,
      labelColor: this.cynefin?.labelColor || this.primaryTextColor
    }, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || k(this.primaryColor, { r: 5, g: 5, b: 5 }), this.quadrant3Fill = this.quadrant3Fill || k(this.primaryColor, { r: 10, g: 10, b: 10 }), this.quadrant4Fill = this.quadrant4Fill || k(this.primaryColor, { r: 15, g: 15, b: 15 }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || k(this.primaryTextColor, { r: -5, g: -5, b: -5 }), this.quadrant3TextFill = this.quadrant3TextFill || k(this.primaryTextColor, { r: -10, g: -10, b: -10 }), this.quadrant4TextFill = this.quadrant4TextFill || k(this.primaryTextColor, { r: -15, g: -15, b: -15 }), this.quadrantPointFill = this.quadrantPointFill || Xe(this.quadrant1Fill) ? H(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.packet = {
      startByteColor: this.primaryTextColor,
      endByteColor: this.primaryTextColor,
      labelColor: this.primaryTextColor,
      titleColor: this.primaryTextColor,
      blockStrokeColor: this.primaryTextColor,
      blockFillColor: this.mainBkg
    }, this.radar = {
      axisColor: this.radar?.axisColor || this.lineColor,
      axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
      axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
      curveOpacity: this.radar?.curveOpacity || 0.5,
      curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
      graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
      graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
      graticuleOpacity: this.radar?.graticuleOpacity || 0.3,
      legendBoxSize: this.radar?.legendBoxSize || 12,
      legendFontSize: this.radar?.legendFontSize || 12
    }, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
      backgroundColor: this.wardley?.backgroundColor || this.background,
      axisColor: this.wardley?.axisColor || this.lineColor,
      axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
      gridColor: this.wardley?.gridColor || this.gridColor,
      componentFill: this.wardley?.componentFill || this.background,
      componentStroke: this.wardley?.componentStroke || this.lineColor,
      componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
      linkStroke: this.wardley?.linkStroke || this.lineColor,
      evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
      annotationStroke: this.wardley?.annotationStroke || this.lineColor,
      annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
      annotationFill: this.wardley?.annotationFill || this.background
    }, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#CDE498,#FF6B6B,#A0D2DB,#D7BDE2,#F0F0F0,#FFC3A0,#7FD8BE,#FF9A8B,#FAF3E0,#FFF176"
    }, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || this.edgeLabelBackground, this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || k(this.primaryColor, { h: -30 }), this.git4 = this.git4 || k(this.primaryColor, { h: -60 }), this.git5 = this.git5 || k(this.primaryColor, { h: -90 }), this.git6 = this.git6 || k(this.primaryColor, { h: 60 }), this.git7 = this.git7 || k(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.gitBranchLabel0 = this.gitBranchLabel0 || M(this.labelTextColor), this.gitBranchLabel1 = this.gitBranchLabel1 || this.labelTextColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.labelTextColor, this.gitBranchLabel3 = this.gitBranchLabel3 || M(this.labelTextColor), this.gitBranchLabel4 = this.gitBranchLabel4 || this.labelTextColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.labelTextColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.labelTextColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.labelTextColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || ar, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || nr;
  }
  calculate(t) {
    if (typeof t != "object") {
      this.updateColors();
      return;
    }
    const r = Object.keys(t);
    r.forEach((i) => {
      this[i] = t[i];
    }), this.updateColors(), r.forEach((i) => {
      this[i] = t[i];
    });
  }
}, p(Ni, "Theme"), Ni), Yx = /* @__PURE__ */ p((e) => {
  const t = new Ux();
  return t.calculate(e), t;
}, "getThemeVariables"), qi, Gx = (qi = class {
  constructor() {
    this.primaryColor = "#eee", this.contrast = "#707070", this.secondaryColor = H(this.contrast, 55), this.background = "#ffffff", this.tertiaryColor = k(this.primaryColor, { h: -160 }), this.primaryBorderColor = At(this.primaryColor, this.darkMode), this.secondaryBorderColor = At(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = At(this.tertiaryColor, this.darkMode), this.primaryTextColor = M(this.primaryColor), this.secondaryTextColor = M(this.secondaryColor), this.tertiaryTextColor = M(this.tertiaryColor), this.lineColor = M(this.background), this.textColor = M(this.background), this.mainBkg = "#eee", this.secondBkg = "calculated", this.lineColor = "#666", this.border1 = "#999", this.border2 = "calculated", this.note = "#ffa", this.text = "#333", this.critical = "#d42", this.done = "#bbb", this.arrowheadColor = "#333333", this.fontFamily = '"trebuchet ms", verdana, arial, sans-serif', this.fontSize = "16px", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "calculated", this.edgeLabelBackground = "white", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "calculated", this.actorLineColor = this.actorBorder, this.signalColor = "calculated", this.signalTextColor = "calculated", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "calculated", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "calculated", this.noteTextColor = "calculated", this.activationBorderColor = "#666", this.activationBkgColor = "#f4f4f4", this.sequenceNumberColor = "white", this.sectionBkgColor = "calculated", this.altSectionBkgColor = "white", this.sectionBkgColor2 = "calculated", this.excludeBkgColor = "#eeeeee", this.taskBorderColor = "calculated", this.taskBkgColor = "calculated", this.taskTextLightColor = "white", this.taskTextColor = "calculated", this.taskTextDarkColor = "calculated", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = "calculated", this.activeTaskBkgColor = "calculated", this.gridColor = "calculated", this.doneTaskBkgColor = "calculated", this.doneTaskBorderColor = "calculated", this.critBkgColor = "calculated", this.critBorderColor = "calculated", this.todayLineColor = "calculated", this.vertLineColor = "calculated", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal", this.rowOdd = this.rowOdd || H(this.mainBkg, 75) || "#ffffff", this.rowEven = this.rowEven || "#f4f4f4", this.labelColor = "black", this.errorBkgColor = "#552222", this.errorTextColor = "#552222", this.useGradient = !0, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,1))";
  }
  updateColors() {
    this.secondBkg = H(this.contrast, 55), this.border2 = this.contrast, this.actorBorder = H(this.border1, 23), this.actorBkg = this.mainBkg, this.actorTextColor = this.text, this.actorLineColor = this.actorBorder, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.signalColor = this.text, this.signalTextColor = this.text, this.labelBoxBkgColor = this.actorBkg, this.labelBoxBorderColor = this.actorBorder, this.labelTextColor = this.text, this.loopTextColor = this.text, this.noteBorderColor = "#999", this.noteBkgColor = "#666", this.noteTextColor = "#fff", this.cScale0 = this.cScale0 || "#555", this.cScale1 = this.cScale1 || "#F4F4F4", this.cScale2 = this.cScale2 || "#555", this.cScale3 = this.cScale3 || "#BBB", this.cScale4 = this.cScale4 || "#777", this.cScale5 = this.cScale5 || "#999", this.cScale6 = this.cScale6 || "#DDD", this.cScale7 = this.cScale7 || "#FFF", this.cScale8 = this.cScale8 || "#DDD", this.cScale9 = this.cScale9 || "#BBB", this.cScale10 = this.cScale10 || "#999", this.cScale11 = this.cScale11 || "#777";
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++)
      this["cScaleInv" + t] = this["cScaleInv" + t] || M(this["cScale" + t]);
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++)
      this.darkMode ? this["cScalePeer" + t] = this["cScalePeer" + t] || H(this["cScale" + t], 10) : this["cScalePeer" + t] = this["cScalePeer" + t] || j(this["cScale" + t], 10);
    this.scaleLabelColor = this.scaleLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.cScaleLabel0 = this.cScaleLabel0 || this.cScale1, this.cScaleLabel2 = this.cScaleLabel2 || this.cScale1;
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++)
      this["cScaleLabel" + t] = this["cScaleLabel" + t] || this.scaleLabelColor;
    for (let t = 0; t < 5; t++)
      this["surface" + t] = this["surface" + t] || k(this.mainBkg, { l: -(5 + t * 5) }), this["surfacePeer" + t] = this["surfacePeer" + t] || k(this.mainBkg, { l: -(8 + t * 5) });
    this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.titleColor = this.text, this.sectionBkgColor = H(this.contrast, 30), this.sectionBkgColor2 = H(this.contrast, 30), this.taskBorderColor = j(this.contrast, 10), this.taskBkgColor = this.contrast, this.taskTextColor = this.taskTextLightColor, this.taskTextDarkColor = this.text, this.taskTextOutsideColor = this.taskTextDarkColor, this.activeTaskBorderColor = this.taskBorderColor, this.activeTaskBkgColor = this.mainBkg, this.gridColor = H(this.border1, 30), this.doneTaskBkgColor = this.done, this.doneTaskBorderColor = this.lineColor, this.critBkgColor = this.critical, this.critBorderColor = j(this.critBkgColor, 10), this.todayLineColor = this.critBkgColor, this.vertLineColor = this.critBkgColor, this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.transitionColor = this.transitionColor || "#000", this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f4f4f4", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.stateBorder = this.stateBorder || "#000", this.innerEndBackground = this.primaryBorderColor, this.specialStateColor = "#222", this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.classText = this.primaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = k(this.primaryColor, { h: 64 }), this.fillType3 = k(this.secondaryColor, { h: 64 }), this.fillType4 = k(this.primaryColor, { h: -64 }), this.fillType5 = k(this.secondaryColor, { h: -64 }), this.fillType6 = k(this.primaryColor, { h: 128 }), this.fillType7 = k(this.secondaryColor, { h: 128 });
    for (let t = 0; t < this.THEME_COLOR_LIMIT; t++)
      this["pie" + t] = this["cScale" + t];
    this.pie12 = this.pie0, this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7";
    for (let t = 0; t < 8; t++)
      this["venn" + (t + 1)] = this["venn" + (t + 1)] ?? this["cScale" + t];
    this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
      domainFontSize: this.cynefin?.domainFontSize || 16,
      itemFontSize: this.cynefin?.itemFontSize || 12,
      boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
      boundaryWidth: this.cynefin?.boundaryWidth || 2,
      cliffColor: this.cynefin?.cliffColor || "#8B0000",
      cliffWidth: this.cynefin?.cliffWidth || 4,
      arrowColor: this.cynefin?.arrowColor || this.lineColor,
      arrowWidth: this.cynefin?.arrowWidth || 2,
      complexBg: this.cynefin?.complexBg || "#E8F5E9",
      complicatedBg: this.cynefin?.complicatedBg || "#E3F2FD",
      chaoticBg: this.cynefin?.chaoticBg || "#FBE9E7",
      clearBg: this.cynefin?.clearBg || "#FFF8E1",
      confusionBg: this.cynefin?.confusionBg || "#F3E5F5",
      textColor: this.cynefin?.textColor || this.textColor,
      labelColor: this.cynefin?.labelColor || this.primaryTextColor
    }, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || k(this.primaryColor, { r: 5, g: 5, b: 5 }), this.quadrant3Fill = this.quadrant3Fill || k(this.primaryColor, { r: 10, g: 10, b: 10 }), this.quadrant4Fill = this.quadrant4Fill || k(this.primaryColor, { r: 15, g: 15, b: 15 }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || k(this.primaryTextColor, { r: -5, g: -5, b: -5 }), this.quadrant3TextFill = this.quadrant3TextFill || k(this.primaryTextColor, { r: -10, g: -10, b: -10 }), this.quadrant4TextFill = this.quadrant4TextFill || k(this.primaryTextColor, { r: -15, g: -15, b: -15 }), this.quadrantPointFill = this.quadrantPointFill || Xe(this.quadrant1Fill) ? H(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#EEE,#6BB8E4,#8ACB88,#C7ACD6,#E8DCC2,#FFB2A8,#FFF380,#7E8D91,#FFD8B1,#FAF3E0"
    }, this.radar = {
      axisColor: this.radar?.axisColor || this.lineColor,
      axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
      axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
      curveOpacity: this.radar?.curveOpacity || 0.5,
      curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
      graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
      graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
      graticuleOpacity: this.radar?.graticuleOpacity || 0.3,
      legendBoxSize: this.radar?.legendBoxSize || 12,
      legendFontSize: this.radar?.legendFontSize || 12
    }, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
      backgroundColor: this.wardley?.backgroundColor || this.background,
      axisColor: this.wardley?.axisColor || this.lineColor,
      axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
      gridColor: this.wardley?.gridColor || this.gridColor,
      componentFill: this.wardley?.componentFill || this.background,
      componentStroke: this.wardley?.componentStroke || this.lineColor,
      componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
      linkStroke: this.wardley?.linkStroke || this.lineColor,
      evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
      annotationStroke: this.wardley?.annotationStroke || this.lineColor,
      annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
      annotationFill: this.wardley?.annotationFill || this.background
    }, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || this.edgeLabelBackground, this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = j(this.pie1, 25) || this.primaryColor, this.git1 = this.pie2 || this.secondaryColor, this.git2 = this.pie3 || this.tertiaryColor, this.git3 = this.pie4 || k(this.primaryColor, { h: -30 }), this.git4 = this.pie5 || k(this.primaryColor, { h: -60 }), this.git5 = this.pie6 || k(this.primaryColor, { h: -90 }), this.git6 = this.pie7 || k(this.primaryColor, { h: 60 }), this.git7 = this.pie8 || k(this.primaryColor, { h: 120 }), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || this.labelTextColor, this.gitBranchLabel0 = this.branchLabelColor, this.gitBranchLabel1 = "white", this.gitBranchLabel2 = this.branchLabelColor, this.gitBranchLabel3 = "white", this.gitBranchLabel4 = this.branchLabelColor, this.gitBranchLabel5 = this.branchLabelColor, this.gitBranchLabel6 = this.branchLabelColor, this.gitBranchLabel7 = this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || ar, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || nr;
  }
  calculate(t) {
    if (typeof t != "object") {
      this.updateColors();
      return;
    }
    const r = Object.keys(t);
    r.forEach((i) => {
      this[i] = t[i];
    }), this.updateColors(), r.forEach((i) => {
      this[i] = t[i];
    });
  }
}, p(qi, "Theme"), qi), Xx = /* @__PURE__ */ p((e) => {
  const t = new Gx();
  return t.calculate(e), t;
}, "getThemeVariables"), zi, Vx = (zi = class {
  constructor() {
    this.background = "#ffffff", this.primaryColor = "#cccccc", this.mainBkg = "#ffffff", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#333", this.THEME_COLOR_LIMIT = 12, this.radius = 3, this.strokeWidth = 2, this.primaryBorderColor = At(this.primaryColor, this.darkMode), this.fontFamily = "arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#000000", this.stateBorder = "#000000", this.useGradient = !0, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "drop-shadow( 0px 1px 2px rgba(0, 0, 0, 0.25));", this.tertiaryColor = "#ffffff", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal";
  }
  updateColors() {
    this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#333"), this.secondaryColor = this.secondaryColor || k(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || k(this.primaryColor, { h: 180, l: 5 }), this.primaryBorderColor = this.primaryBorderColor || At(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || At(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || At(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || At(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#333", this.secondaryTextColor = this.secondaryTextColor || M(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || M(this.tertiaryColor), this.lineColor = this.lineColor || M(this.background), this.arrowheadColor = this.arrowheadColor || M(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || j(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || M(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor;
    const t = "#ECECFE", r = "#E9E9F1", i = k(t, { h: 180, l: 5 });
    if (this.sectionBkgColor = this.sectionBkgColor || i, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || r, this.sectionBkgColor2 = this.sectionBkgColor2 || t, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || t, this.activeTaskBorderColor = this.activeTaskBorderColor || t, this.activeTaskBkgColor = this.activeTaskBkgColor || H(t, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || t, this.cScale1 = this.cScale1 || r, this.cScale2 = this.cScale2 || i, this.cScale3 = this.cScale3 || k(t, { h: 30 }), this.cScale4 = this.cScale4 || k(t, { h: 60 }), this.cScale5 = this.cScale5 || k(t, { h: 90 }), this.cScale6 = this.cScale6 || k(t, { h: 120 }), this.cScale7 = this.cScale7 || k(t, { h: 150 }), this.cScale8 = this.cScale8 || k(t, { h: 210, l: 150 }), this.cScale9 = this.cScale9 || k(t, { h: 270 }), this.cScale10 = this.cScale10 || k(t, { h: 300 }), this.cScale11 = this.cScale11 || k(t, { h: 330 }), this.darkMode)
      for (let o = 0; o < this.THEME_COLOR_LIMIT; o++)
        this["cScale" + o] = j(this["cScale" + o], 75);
    else
      for (let o = 0; o < this.THEME_COLOR_LIMIT; o++)
        this["cScale" + o] = j(this["cScale" + o], 25);
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++)
      this["cScaleInv" + o] = this["cScaleInv" + o] || M(this["cScale" + o]);
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++)
      this.darkMode ? this["cScalePeer" + o] = this["cScalePeer" + o] || H(this["cScale" + o], 10) : this["cScalePeer" + o] = this["cScalePeer" + o] || j(this["cScale" + o], 10);
    this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++)
      this["cScaleLabel" + o] = this["cScaleLabel" + o] || this.scaleLabelColor;
    const s = this.darkMode ? -4 : -1;
    for (let o = 0; o < 5; o++)
      this["surface" + o] = this["surface" + o] || k(this.mainBkg, { h: 180, s: -15, l: s * (5 + o * 3) }), this["surfacePeer" + o] = this["surfacePeer" + o] || k(this.mainBkg, { h: 180, s: -15, l: s * (8 + o * 3) });
    this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || t, this.fillType1 = this.fillType1 || r, this.fillType2 = this.fillType2 || k(t, { h: 64 }), this.fillType3 = this.fillType3 || k(r, { h: 64 }), this.fillType4 = this.fillType4 || k(t, { h: -64 }), this.fillType5 = this.fillType5 || k(r, { h: -64 }), this.fillType6 = this.fillType6 || k(t, { h: 128 }), this.fillType7 = this.fillType7 || k(r, { h: 128 }), this.pie1 = this.pie1 || t, this.pie2 = this.pie2 || r, this.pie3 = this.pie3 || i, this.pie4 = this.pie4 || k(t, { l: -10 }), this.pie5 = this.pie5 || k(r, { l: -10 }), this.pie6 = this.pie6 || k(i, { l: -10 }), this.pie7 = this.pie7 || k(t, { h: 60, l: -10 }), this.pie8 = this.pie8 || k(t, { h: -60, l: -10 }), this.pie9 = this.pie9 || k(t, { h: 120, l: 0 }), this.pie10 = this.pie10 || k(t, { h: 60, l: -20 }), this.pie11 = this.pie11 || k(t, { h: -60, l: -20 }), this.pie12 = this.pie12 || k(t, { h: 120, l: -10 }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || t, this.quadrant2Fill = this.quadrant2Fill || k(t, { r: 5, g: 5, b: 5 }), this.quadrant3Fill = this.quadrant3Fill || k(t, { r: 10, g: 10, b: 10 }), this.quadrant4Fill = this.quadrant4Fill || k(t, { r: 15, g: 15, b: 15 }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || k(this.primaryTextColor, { r: -5, g: -5, b: -5 }), this.quadrant3TextFill = this.quadrant3TextFill || k(this.primaryTextColor, { r: -10, g: -10, b: -10 }), this.quadrant4TextFill = this.quadrant4TextFill || k(this.primaryTextColor, { r: -15, g: -15, b: -15 }), this.quadrantPointFill = this.quadrantPointFill || Xe(this.quadrant1Fill) ? H(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
    }, this.requirementBackground = this.requirementBackground || t, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || t, this.git1 = this.git1 || r, this.git2 = this.git2 || i, this.git3 = this.git3 || k(t, { h: -30 }), this.git4 = this.git4 || k(t, { h: -60 }), this.git5 = this.git5 || k(t, { h: -90 }), this.git6 = this.git6 || k(t, { h: 60 }), this.git7 = this.git7 || k(t, { h: 120 }), this.darkMode ? (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || ar, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || nr;
  }
  calculate(t) {
    if (typeof t != "object") {
      this.updateColors();
      return;
    }
    const r = Object.keys(t);
    r.forEach((i) => {
      this[i] = t[i];
    }), this.updateColors(), r.forEach((i) => {
      this[i] = t[i];
    });
  }
}, p(zi, "Theme"), zi), Kx = /* @__PURE__ */ p((e) => {
  const t = new Vx();
  return t.calculate(e), t;
}, "getThemeVariables"), Wi, Zx = (Wi = class {
  constructor() {
    this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = H(this.primaryColor, 16), this.tertiaryColor = k(this.primaryColor, { h: -160 }), this.primaryBorderColor = M(this.background), this.secondaryBorderColor = At(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = At(this.tertiaryColor, this.darkMode), this.primaryTextColor = M(this.primaryColor), this.secondaryTextColor = M(this.secondaryColor), this.tertiaryTextColor = M(this.tertiaryColor), this.mainBkg = "#2a2020", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = H(M("#323D47"), 10), this.border1 = "#ccc", this.border2 = Dr(255, 255, 255, 0.25), this.arrowheadColor = M(this.background), this.fontFamily = "arial, sans-serif", this.fontSize = "14px", this.labelBackground = "#181818", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 3, this.strokeWidth = 1, this.noteBkgColor = "#fff5ad", this.noteTextColor = "#333", this.THEME_COLOR_LIMIT = 12, this.fontFamily = "arial, sans-serif", this.fontSize = "14px", this.useGradient = !0, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,0.2))", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal";
  }
  updateColors() {
    if (this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#333"), this.secondaryColor = this.secondaryColor || k(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || k(this.primaryColor, { h: 180, l: 5 }), this.primaryBorderColor = this.primaryBorderColor || At(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || At(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || At(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || At(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#333", this.secondaryTextColor = this.secondaryTextColor || M(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || M(this.tertiaryColor), this.lineColor = this.lineColor || M(this.background), this.arrowheadColor = this.arrowheadColor || M(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.border1, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || j(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || M(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || H(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || k(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || k(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || k(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || k(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || k(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || k(this.primaryColor, { h: 210, l: 150 }), this.cScale9 = this.cScale9 || k(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || k(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || k(this.primaryColor, { h: 330 }), this.darkMode)
      for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
        this["cScale" + r] = j(this["cScale" + r], 75);
    else
      for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
        this["cScale" + r] = j(this["cScale" + r], 25);
    for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
      this["cScaleInv" + r] = this["cScaleInv" + r] || M(this["cScale" + r]);
    for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
      this.darkMode ? this["cScalePeer" + r] = this["cScalePeer" + r] || H(this["cScale" + r], 10) : this["cScalePeer" + r] = this["cScalePeer" + r] || j(this["cScale" + r], 10);
    this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
    for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
      this["cScaleLabel" + r] = this["cScaleLabel" + r] || this.scaleLabelColor;
    const t = this.darkMode ? -4 : -1;
    for (let r = 0; r < 5; r++)
      this["surface" + r] = this["surface" + r] || k(this.mainBkg, { h: 180, s: -15, l: t * (5 + r * 3) }), this["surfacePeer" + r] = this["surfacePeer" + r] || k(this.mainBkg, { h: 180, s: -15, l: t * (8 + r * 3) });
    this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || k(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || k(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || k(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || k(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || k(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || k(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || k(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || k(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || k(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || k(this.primaryColor, { h: 60, l: -10 }), this.pie8 = this.pie8 || k(this.primaryColor, { h: -60, l: -10 }), this.pie9 = this.pie9 || k(this.primaryColor, { h: 120, l: 0 }), this.pie10 = this.pie10 || k(this.primaryColor, { h: 60, l: -20 }), this.pie11 = this.pie11 || k(this.primaryColor, { h: -60, l: -20 }), this.pie12 = this.pie12 || k(this.primaryColor, { h: 120, l: -10 }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || k(this.primaryColor, { r: 5, g: 5, b: 5 }), this.quadrant3Fill = this.quadrant3Fill || k(this.primaryColor, { r: 10, g: 10, b: 10 }), this.quadrant4Fill = this.quadrant4Fill || k(this.primaryColor, { r: 15, g: 15, b: 15 }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || k(this.primaryTextColor, { r: -5, g: -5, b: -5 }), this.quadrant3TextFill = this.quadrant3TextFill || k(this.primaryTextColor, { r: -10, g: -10, b: -10 }), this.quadrant4TextFill = this.quadrant4TextFill || k(this.primaryTextColor, { r: -15, g: -15, b: -15 }), this.quadrantPointFill = this.quadrantPointFill || Xe(this.quadrant1Fill) ? H(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
    }, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || "#0b0000", this.git1 = this.git1 || "#4d1037", this.git2 = this.git2 || "#3f5258", this.git3 = this.git3 || "#4f2f1b", this.git4 = this.git4 || "#6e0a0a", this.git5 = this.git5 || "#3b0048", this.git6 = this.git6 || "#995a01", this.git7 = this.git7 || "#154706", this.gitDarkMode = !0, this.gitDarkMode ? (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || ar, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || nr;
  }
  calculate(t) {
    if (typeof t != "object") {
      this.updateColors();
      return;
    }
    const r = Object.keys(t);
    r.forEach((i) => {
      this[i] = t[i];
    }), this.updateColors(), r.forEach((i) => {
      this[i] = t[i];
    });
  }
}, p(Wi, "Theme"), Wi), Qx = /* @__PURE__ */ p((e) => {
  const t = new Zx();
  return t.calculate(e), t;
}, "getThemeVariables"), Hi, Jx = (Hi = class {
  constructor() {
    this.background = "#ffffff", this.primaryColor = "#cccccc", this.mainBkg = "#ffffff", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#28253D", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.primaryBorderColor = At("#28253D", this.darkMode), this.fontFamily = '"Recursive Variable", arial, sans-serif', this.fontSize = "14px", this.nodeBorder = "#28253D", this.stateBorder = "#28253D", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.tertiaryColor = "#ffffff", this.clusterBkg = "#F9F9FB", this.clusterBorder = "#BDBCCC", this.noteBorderColor = "#FACC15", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.actorBorder = "#28253D", this.filterColor = "#000000";
  }
  updateColors() {
    this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#28253D"), this.secondaryColor = this.secondaryColor || k(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || k(this.primaryColor, { h: 180, l: 5 }), this.primaryBorderColor = this.primaryBorderColor || At(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || At(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || At(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || At(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#FEF9C3", this.noteTextColor = this.noteTextColor || "#28253D", this.secondaryTextColor = this.secondaryTextColor || M(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || M(this.tertiaryColor), this.lineColor = this.lineColor || M(this.background), this.arrowheadColor = this.arrowheadColor || M(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.noteFontWeight = 600, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || j(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || M(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor;
    const t = "#ECECFE", r = "#E9E9F1", i = k(t, { h: 180, l: 5 });
    this.sectionBkgColor = this.sectionBkgColor || i, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || r, this.sectionBkgColor2 = this.sectionBkgColor2 || t, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || t, this.activeTaskBorderColor = this.activeTaskBorderColor || t, this.activeTaskBkgColor = this.activeTaskBkgColor || H(t, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.compositeTitleBackground = "#F9F9FB", this.altBackground = "#F9F9FB", this.stateEdgeLabelBackground = "#FFFFFF", this.fontWeight = 600, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor;
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++)
      this["cScale" + o] = this.mainBkg;
    if (this.darkMode)
      for (let o = 0; o < this.THEME_COLOR_LIMIT; o++)
        this["cScale" + o] = j(this["cScale" + o], 75);
    else
      for (let o = 0; o < this.THEME_COLOR_LIMIT; o++)
        this["cScale" + o] = j(this["cScale" + o], 25);
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++)
      this["cScaleInv" + o] = this["cScaleInv" + o] || M(this["cScale" + o]);
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++)
      this.darkMode ? this["cScalePeer" + o] = this["cScalePeer" + o] || H(this["cScale" + o], 10) : this["cScalePeer" + o] = this["cScalePeer" + o] || j(this["cScale" + o], 10);
    this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++)
      this["cScaleLabel" + o] = this["cScaleLabel" + o] || this.scaleLabelColor;
    const s = this.darkMode ? -4 : -1;
    for (let o = 0; o < 5; o++)
      this["surface" + o] = this["surface" + o] || k(this.mainBkg, { h: 180, s: -15, l: s * (5 + o * 3) }), this["surfacePeer" + o] = this["surfacePeer" + o] || k(this.mainBkg, { h: 180, s: -15, l: s * (8 + o * 3) });
    this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || t, this.fillType1 = this.fillType1 || r, this.fillType2 = this.fillType2 || k(t, { h: 64 }), this.fillType3 = this.fillType3 || k(r, { h: 64 }), this.fillType4 = this.fillType4 || k(t, { h: -64 }), this.fillType5 = this.fillType5 || k(r, { h: -64 }), this.fillType6 = this.fillType6 || k(t, { h: 128 }), this.fillType7 = this.fillType7 || k(r, { h: 128 }), this.pie1 = this.pie1 || t, this.pie2 = this.pie2 || r, this.pie3 = this.pie3 || i, this.pie4 = this.pie4 || k(t, { l: -10 }), this.pie5 = this.pie5 || k(r, { l: -10 }), this.pie6 = this.pie6 || k(i, { l: -10 }), this.pie7 = this.pie7 || k(t, { h: 60, l: -10 }), this.pie8 = this.pie8 || k(t, { h: -60, l: -10 }), this.pie9 = this.pie9 || k(t, { h: 120, l: 0 }), this.pie10 = this.pie10 || k(t, { h: 60, l: -20 }), this.pie11 = this.pie11 || k(t, { h: -60, l: -20 }), this.pie12 = this.pie12 || k(t, { h: 120, l: -10 }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || t, this.quadrant2Fill = this.quadrant2Fill || k(t, { r: 5, g: 5, b: 5 }), this.quadrant3Fill = this.quadrant3Fill || k(t, { r: 10, g: 10, b: 10 }), this.quadrant4Fill = this.quadrant4Fill || k(t, { r: 15, g: 15, b: 15 }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || k(this.primaryTextColor, { r: -5, g: -5, b: -5 }), this.quadrant3TextFill = this.quadrant3TextFill || k(this.primaryTextColor, { r: -10, g: -10, b: -10 }), this.quadrant4TextFill = this.quadrant4TextFill || k(this.primaryTextColor, { r: -15, g: -15, b: -15 }), this.quadrantPointFill = this.quadrantPointFill || Xe(this.quadrant1Fill) ? H(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
    }, this.requirementBackground = this.requirementBackground || t, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#FFFFFF", this.git0 = this.git0 || t, this.git1 = this.git1 || r, this.git2 = this.git2 || i, this.git3 = this.git3 || k(t, { h: -30 }), this.git4 = this.git4 || k(t, { h: -60 }), this.git5 = this.git5 || k(t, { h: -90 }), this.git6 = this.git6 || k(t, { h: 60 }), this.git7 = this.git7 || k(t, { h: 120 }), this.darkMode ? (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.erEdgeLabelBackground = "#FFFFFF", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || ar, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || nr;
  }
  calculate(t) {
    if (typeof t != "object") {
      this.updateColors();
      return;
    }
    const r = Object.keys(t);
    r.forEach((i) => {
      this[i] = t[i];
    }), this.updateColors(), r.forEach((i) => {
      this[i] = t[i];
    });
  }
}, p(Hi, "Theme"), Hi), t0 = /* @__PURE__ */ p((e) => {
  const t = new Jx();
  return t.calculate(e), t;
}, "getThemeVariables"), ji, e0 = (ji = class {
  constructor() {
    this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = H(this.primaryColor, 16), this.tertiaryColor = k(this.primaryColor, { h: -160 }), this.primaryBorderColor = M(this.background), this.secondaryBorderColor = At(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = At(this.tertiaryColor, this.darkMode), this.primaryTextColor = M(this.primaryColor), this.secondaryTextColor = M(this.secondaryColor), this.tertiaryTextColor = M(this.tertiaryColor), this.mainBkg = "#111113", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = H(M("#323D47"), 10), this.border1 = "#ccc", this.border2 = Dr(255, 255, 255, 0.25), this.arrowheadColor = M(this.background), this.fontFamily = '"Recursive Variable", arial, sans-serif', this.fontSize = "14px", this.labelBackground = "#111113", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.noteBkgColor = this.noteBkgColor ?? "#FEF9C3", this.noteTextColor = this.noteTextColor ?? "#28253D", this.THEME_COLOR_LIMIT = 12, this.fontFamily = '"Recursive Variable", arial, sans-serif', this.fontSize = "14px", this.nodeBorder = "#FFFFFF", this.stateBorder = "#FFFFFF", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.clusterBkg = "#1E1A2E", this.clusterBorder = "#BDBCCC", this.noteBorderColor = "#FACC15", this.noteFontWeight = 600, this.filterColor = "#FFFFFF";
  }
  updateColors() {
    if (this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#FFFFFF"), this.secondaryColor = this.secondaryColor || k(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || k(this.primaryColor, { h: 180, l: 5 }), this.primaryBorderColor = this.primaryBorderColor || At(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || At(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || At(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || At(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#FFFFFF", this.secondaryTextColor = this.secondaryTextColor || M(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || M(this.tertiaryColor), this.lineColor = this.lineColor || M(this.background), this.arrowheadColor = this.arrowheadColor || M(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.border1, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.actorBorder = "#FFFFFF", this.signalColor = "#FFFFFF", this.labelBoxBorderColor = "#BDBCCC", this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || j(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || M(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || H(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.compositeBackground = "#16141F", this.altBackground = "#16141F", this.compositeTitleBackground = "#16141F", this.stateEdgeLabelBackground = "#16141F", this.fontWeight = 600, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || k(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || k(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || k(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || k(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || k(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || k(this.primaryColor, { h: 210, l: 150 }), this.cScale9 = this.cScale9 || k(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || k(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || k(this.primaryColor, { h: 330 }), this.darkMode)
      for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
        this["cScale" + r] = j(this["cScale" + r], 75);
    else
      for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
        this["cScale" + r] = j(this["cScale" + r], 25);
    for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
      this["cScaleInv" + r] = this["cScaleInv" + r] || M(this["cScale" + r]);
    for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
      this.darkMode ? this["cScalePeer" + r] = this["cScalePeer" + r] || H(this["cScale" + r], 10) : this["cScalePeer" + r] = this["cScalePeer" + r] || j(this["cScale" + r], 10);
    this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
    for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
      this["cScaleLabel" + r] = this["cScaleLabel" + r] || this.scaleLabelColor;
    const t = this.darkMode ? -4 : -1;
    for (let r = 0; r < 5; r++)
      this["surface" + r] = this["surface" + r] || k(this.mainBkg, { h: 180, s: -15, l: t * (5 + r * 3) }), this["surfacePeer" + r] = this["surfacePeer" + r] || k(this.mainBkg, { h: 180, s: -15, l: t * (8 + r * 3) });
    this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || k(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || k(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || k(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || k(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || k(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || k(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || k(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || k(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || k(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || k(this.primaryColor, { h: 60, l: -10 }), this.pie8 = this.pie8 || k(this.primaryColor, { h: -60, l: -10 }), this.pie9 = this.pie9 || k(this.primaryColor, { h: 120, l: 0 }), this.pie10 = this.pie10 || k(this.primaryColor, { h: 60, l: -20 }), this.pie11 = this.pie11 || k(this.primaryColor, { h: -60, l: -20 }), this.pie12 = this.pie12 || k(this.primaryColor, { h: 120, l: -10 }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || k(this.primaryColor, { r: 5, g: 5, b: 5 }), this.quadrant3Fill = this.quadrant3Fill || k(this.primaryColor, { r: 10, g: 10, b: 10 }), this.quadrant4Fill = this.quadrant4Fill || k(this.primaryColor, { r: 15, g: 15, b: 15 }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || k(this.primaryTextColor, { r: -5, g: -5, b: -5 }), this.quadrant3TextFill = this.quadrant3TextFill || k(this.primaryTextColor, { r: -10, g: -10, b: -10 }), this.quadrant4TextFill = this.quadrant4TextFill || k(this.primaryTextColor, { r: -15, g: -15, b: -15 }), this.quadrantPointFill = this.quadrantPointFill || Xe(this.quadrant1Fill) ? H(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
    }, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#16141F", this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || k(this.primaryColor, { h: -30 }), this.git4 = this.git4 || k(this.primaryColor, { h: -60 }), this.git5 = this.git5 || k(this.primaryColor, { h: -90 }), this.git6 = this.git6 || k(this.primaryColor, { h: 60 }), this.git7 = this.git7 || k(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.erEdgeLabelBackground = "#16141F", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || ar, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || nr;
  }
  calculate(t) {
    if (typeof t != "object") {
      this.updateColors();
      return;
    }
    const r = Object.keys(t);
    r.forEach((i) => {
      this[i] = t[i];
    }), this.updateColors(), r.forEach((i) => {
      this[i] = t[i];
    });
  }
}, p(ji, "Theme"), ji), r0 = /* @__PURE__ */ p((e) => {
  const t = new e0();
  return t.calculate(e), t;
}, "getThemeVariables"), Ui, i0 = (Ui = class {
  constructor() {
    this.background = "#ffffff", this.primaryColor = "#cccccc", this.mainBkg = "#ffffff", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#28253D", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.primaryBorderColor = At(this.primaryColor, this.darkMode), this.fontFamily = '"Recursive Variable", arial, sans-serif', this.fontSize = "14px", this.nodeBorder = "#28253D", this.stateBorder = "#28253D", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.tertiaryColor = "#ffffff", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.actorBorder = "#28253D", this.noteBorderColor = "#FACC15", this.noteFontWeight = 600, this.borderColorArray = [
      "#E879F9",
      //Fuchsia-400
      "#2DD4BF",
      //Teal-400
      "#FB923C",
      //Orange-400
      "#22D3EE",
      // Cyan-400
      "#4ADE80",
      // Green-400
      "#A78BFA",
      //Violet-400
      "#F87171",
      //red-400
      "#FACC15",
      //yellow-400
      "#818CF8",
      //indigo-400
      "#A3E635 ",
      //Lime-400
      "#38BDF8",
      //Sky-400
      "#FB7185"
      //Rose-400
    ], this.bkgColorArray = [
      "#FDF4FF",
      //Fuchsia-50
      "#F0FDFA",
      //Teal-50
      "#FFF7ED",
      //Orange-50
      "#ECFEFF",
      // Cyan-50
      "#F0FDF4",
      // Green-50
      "#F5F3FF",
      //Violet-50
      "#FEF2F2",
      //red-50
      "#FEFCE8",
      //yellow-50
      "#EEF2FF",
      //indigo-50
      "#F7FEE7",
      //Lime-50
      "#F0F9FF",
      //Sky-50
      "#FFF1F2"
      //Rose-50
    ], this.filterColor = "#000000";
  }
  updateColors() {
    this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#28253D"), this.secondaryColor = this.secondaryColor || k(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || k(this.primaryColor, { h: 180, l: 5 }), this.primaryBorderColor = this.primaryBorderColor || At(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || At(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || At(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || At(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#28253D", this.secondaryTextColor = this.secondaryTextColor || M(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || M(this.tertiaryColor), this.lineColor = this.lineColor || M(this.background), this.arrowheadColor = this.arrowheadColor || M(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || j(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || M(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor;
    const t = "#ECECFE", r = "#E9E9F1", i = k(t, { h: 180, l: 5 });
    this.sectionBkgColor = this.sectionBkgColor || i, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || r, this.sectionBkgColor2 = this.sectionBkgColor2 || t, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || t, this.activeTaskBorderColor = this.activeTaskBorderColor || t, this.activeTaskBkgColor = this.activeTaskBkgColor || H(t, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || "#f4a8ff", this.cScale1 = this.cScale1 || "#46ecd5", this.cScale2 = this.cScale2 || "#ffb86a", this.cScale3 = this.cScale3 || "#dab2ff", this.cScale4 = this.cScale4 || "#7bf1a8", this.cScale5 = this.cScale5 || "#c4b4ff", this.cScale6 = this.cScale6 || "#ffa2a2", this.cScale7 = this.cScale7 || "#ffdf20", this.cScale8 = this.cScale8 || "#a3b3ff", this.cScale9 = this.cScale9 || "#bbf451", this.cScale10 = this.cScale10 || "#74d4ff", this.cScale11 = this.cScale11 || "#ffa1ad";
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++)
      this["cScaleInv" + o] = this["cScaleInv" + o] || M(this["cScale" + o]);
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++)
      this.darkMode ? this["cScalePeer" + o] = this["cScalePeer" + o] || H(this["cScale" + o], 10) : this["cScalePeer" + o] = this["cScalePeer" + o] || j(this["cScale" + o], 10);
    this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
    for (let o = 0; o < this.THEME_COLOR_LIMIT; o++)
      this["cScaleLabel" + o] = this["cScaleLabel" + o] || this.scaleLabelColor;
    const s = this.darkMode ? -4 : -1;
    for (let o = 0; o < 5; o++)
      this["surface" + o] = this["surface" + o] || k(this.mainBkg, { h: 180, s: -15, l: s * (5 + o * 3) }), this["surfacePeer" + o] = this["surfacePeer" + o] || k(this.mainBkg, { h: 180, s: -15, l: s * (8 + o * 3) });
    this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || t, this.fillType1 = this.fillType1 || r, this.fillType2 = this.fillType2 || k(t, { h: 64 }), this.fillType3 = this.fillType3 || k(r, { h: 64 }), this.fillType4 = this.fillType4 || k(t, { h: -64 }), this.fillType5 = this.fillType5 || k(r, { h: -64 }), this.fillType6 = this.fillType6 || k(t, { h: 128 }), this.fillType7 = this.fillType7 || k(r, { h: 128 }), this.pie1 = this.pie1 || t, this.pie2 = this.pie2 || r, this.pie3 = this.pie3 || i, this.pie4 = this.pie4 || k(t, { l: -10 }), this.pie5 = this.pie5 || k(r, { l: -10 }), this.pie6 = this.pie6 || k(i, { l: -10 }), this.pie7 = this.pie7 || k(t, { h: 60, l: -10 }), this.pie8 = this.pie8 || k(t, { h: -60, l: -10 }), this.pie9 = this.pie9 || k(t, { h: 120, l: 0 }), this.pie10 = this.pie10 || k(t, { h: 60, l: -20 }), this.pie11 = this.pie11 || k(t, { h: -60, l: -20 }), this.pie12 = this.pie12 || k(t, { h: 120, l: -10 }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || t, this.quadrant2Fill = this.quadrant2Fill || k(t, { r: 5, g: 5, b: 5 }), this.quadrant3Fill = this.quadrant3Fill || k(t, { r: 10, g: 10, b: 10 }), this.quadrant4Fill = this.quadrant4Fill || k(t, { r: 15, g: 15, b: 15 }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || k(this.primaryTextColor, { r: -5, g: -5, b: -5 }), this.quadrant3TextFill = this.quadrant3TextFill || k(this.primaryTextColor, { r: -10, g: -10, b: -10 }), this.quadrant4TextFill = this.quadrant4TextFill || k(this.primaryTextColor, { r: -15, g: -15, b: -15 }), this.quadrantPointFill = this.quadrantPointFill || Xe(this.quadrant1Fill) ? H(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
    }, this.requirementBackground = this.requirementBackground || t, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || t, this.git1 = this.git1 || r, this.git2 = this.git2 || i, this.git3 = this.git3 || k(t, { h: -30 }), this.git4 = this.git4 || k(t, { h: -60 }), this.git5 = this.git5 || k(t, { h: -90 }), this.git6 = this.git6 || k(t, { h: 60 }), this.git7 = this.git7 || k(t, { h: 120 }), this.darkMode ? (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.fontWeight = 600, this.erEdgeLabelBackground = "#FFFFFF", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || ar, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || nr;
  }
  calculate(t) {
    if (typeof t != "object") {
      this.updateColors();
      return;
    }
    const r = Object.keys(t);
    r.forEach((i) => {
      this[i] = t[i];
    }), this.updateColors(), r.forEach((i) => {
      this[i] = t[i];
    });
  }
}, p(Ui, "Theme"), Ui), s0 = /* @__PURE__ */ p((e) => {
  const t = new i0();
  return t.calculate(e), t;
}, "getThemeVariables"), Yi, o0 = (Yi = class {
  constructor() {
    this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = H(this.primaryColor, 16), this.tertiaryColor = k(this.primaryColor, { h: -160 }), this.primaryBorderColor = M(this.background), this.secondaryBorderColor = At(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = At(this.tertiaryColor, this.darkMode), this.primaryTextColor = M(this.primaryColor), this.secondaryTextColor = M(this.secondaryColor), this.tertiaryTextColor = M(this.tertiaryColor), this.mainBkg = "#111113", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = H(M("#323D47"), 10), this.border1 = "#ccc", this.border2 = Dr(255, 255, 255, 0.25), this.arrowheadColor = M(this.background), this.fontFamily = '"Recursive Variable", arial, sans-serif', this.fontSize = "14px", this.labelBackground = "#111113", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.noteBkgColor = this.noteBkgColor ?? "#FEF9C3", this.noteTextColor = this.noteTextColor ?? "#28253D", this.THEME_COLOR_LIMIT = 12, this.fontFamily = '"Recursive Variable", arial, sans-serif', this.fontSize = "14px", this.nodeBorder = "#FFFFFF", this.stateBorder = "#FFFFFF", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.clusterBkg = "#1E1A2E", this.clusterBorder = "#BDBCCC", this.noteBorderColor = "#FACC15", this.noteFontWeight = 600, this.borderColorArray = [
      "#E879F9",
      //Fuchsia-400
      "#2DD4BF",
      //Teal-400
      "#FB923C",
      //Orange-400
      "#22D3EE",
      // Cyan-400
      "#4ADE80",
      // Green-400
      "#A78BFA",
      //Violet-400
      "#F87171",
      //red-400
      "#FACC15",
      //yellow-400
      "#818CF8",
      //indigo-400
      "#A3E635 ",
      //Lime-400
      "#38BDF8",
      //Sky-400
      "#FB7185"
      //Rose-400
    ], this.bkgColorArray = [], this.filterColor = "#FFFFFF";
  }
  updateColors() {
    this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#FFFFFF"), this.secondaryColor = this.secondaryColor || k(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || k(this.primaryColor, { h: 180, l: 5 }), this.primaryBorderColor = this.primaryBorderColor || At(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || At(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || At(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || At(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#FFFFFF", this.secondaryTextColor = this.secondaryTextColor || M(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || M(this.tertiaryColor), this.lineColor = this.lineColor || M(this.background), this.arrowheadColor = this.arrowheadColor || M(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.border1, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.actorBorder = "#FFFFFF", this.signalColor = "#FFFFFF", this.labelBoxBorderColor = "#BDBCCC", this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || j(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || M(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.rootLabelColor = "#FFFFFF", this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || H(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || "#f4a8ff", this.cScale1 = this.cScale1 || "#46ecd5", this.cScale2 = this.cScale2 || "#ffb86a", this.cScale3 = this.cScale3 || "#dab2ff", this.cScale4 = this.cScale4 || "#7bf1a8", this.cScale5 = this.cScale5 || "#c4b4ff", this.cScale6 = this.cScale6 || "#ffa2a2", this.cScale7 = this.cScale7 || "#ffdf20", this.cScale8 = this.cScale8 || "#a3b3ff", this.cScale9 = this.cScale9 || "#bbf451", this.cScale10 = this.cScale10 || "#74d4ff", this.cScale11 = this.cScale11 || "#ffa1ad";
    for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
      this["cScaleInv" + r] = this["cScaleInv" + r] || M(this["cScale" + r]);
    for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
      this.darkMode ? this["cScalePeer" + r] = this["cScalePeer" + r] || H(this["cScale" + r], 10) : this["cScalePeer" + r] = this["cScalePeer" + r] || j(this["cScale" + r], 10);
    this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
    for (let r = 0; r < this.THEME_COLOR_LIMIT; r++)
      this["cScaleLabel" + r] = j(this["cScale" + r], 75);
    const t = this.darkMode ? -4 : -1;
    for (let r = 0; r < 5; r++)
      this["surface" + r] = this["surface" + r] || k(this.mainBkg, { h: 180, s: -15, l: t * (5 + r * 3) }), this["surfacePeer" + r] = this["surfacePeer" + r] || k(this.mainBkg, { h: 180, s: -15, l: t * (8 + r * 3) });
    this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || k(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || k(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || k(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || k(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || k(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || k(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || k(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || k(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || k(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || k(this.primaryColor, { h: 60, l: -10 }), this.pie8 = this.pie8 || k(this.primaryColor, { h: -60, l: -10 }), this.pie9 = this.pie9 || k(this.primaryColor, { h: 120, l: 0 }), this.pie10 = this.pie10 || k(this.primaryColor, { h: 60, l: -20 }), this.pie11 = this.pie11 || k(this.primaryColor, { h: -60, l: -20 }), this.pie12 = this.pie12 || k(this.primaryColor, { h: 120, l: -10 }), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || k(this.primaryColor, { r: 5, g: 5, b: 5 }), this.quadrant3Fill = this.quadrant3Fill || k(this.primaryColor, { r: 10, g: 10, b: 10 }), this.quadrant4Fill = this.quadrant4Fill || k(this.primaryColor, { r: 15, g: 15, b: 15 }), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || k(this.primaryTextColor, { r: -5, g: -5, b: -5 }), this.quadrant3TextFill = this.quadrant3TextFill || k(this.primaryTextColor, { r: -10, g: -10, b: -10 }), this.quadrant4TextFill = this.quadrant4TextFill || k(this.primaryTextColor, { r: -15, g: -15, b: -15 }), this.quadrantPointFill = this.quadrantPointFill || Xe(this.quadrant1Fill) ? H(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
      backgroundColor: this.xyChart?.backgroundColor || this.background,
      titleColor: this.xyChart?.titleColor || this.primaryTextColor,
      legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
      xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
      xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
      xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
      xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
      yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
      yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
      yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
      yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
      plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
    }, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || k(this.primaryColor, { h: -30 }), this.git4 = this.git4 || k(this.primaryColor, { h: -60 }), this.git5 = this.git5 || k(this.primaryColor, { h: -90 }), this.git6 = this.git6 || k(this.primaryColor, { h: 60 }), this.git7 = this.git7 || k(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = H(this.git0, 25), this.git1 = H(this.git1, 25), this.git2 = H(this.git2, 25), this.git3 = H(this.git3, 25), this.git4 = H(this.git4, 25), this.git5 = H(this.git5, 25), this.git6 = H(this.git6, 25), this.git7 = H(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.fontWeight = 600, this.erEdgeLabelBackground = "#16141F", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || ar, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || nr;
  }
  calculate(t) {
    if (typeof t != "object") {
      this.updateColors();
      return;
    }
    const r = Object.keys(t);
    r.forEach((i) => {
      this[i] = t[i];
    }), this.updateColors(), r.forEach((i) => {
      this[i] = t[i];
    });
  }
}, p(Yi, "Theme"), Yi), a0 = /* @__PURE__ */ p((e) => {
  const t = new o0();
  return t.calculate(e), t;
}, "getThemeVariables"), Cr = {
  base: {
    getThemeVariables: qx
  },
  dark: {
    getThemeVariables: Wx
  },
  default: {
    getThemeVariables: jx
  },
  forest: {
    getThemeVariables: Yx
  },
  neutral: {
    getThemeVariables: Xx
  },
  neo: {
    getThemeVariables: Kx
  },
  "neo-dark": {
    getThemeVariables: Qx
  },
  redux: {
    getThemeVariables: t0
  },
  "redux-dark": {
    getThemeVariables: r0
  },
  "redux-color": {
    getThemeVariables: s0
  },
  "redux-dark-color": {
    getThemeVariables: a0
  }
}, pe = {
  flowchart: {
    useMaxWidth: !0,
    titleTopMargin: 25,
    subGraphTitleMargin: {
      top: 0,
      bottom: 0
    },
    diagramPadding: 8,
    htmlLabels: null,
    nodeSpacing: 50,
    rankSpacing: 50,
    curve: "basis",
    padding: 15,
    defaultRenderer: "dagre-wrapper",
    wrappingWidth: 200,
    inheritDir: !1
  },
  swimlane: {
    useMaxWidth: !0,
    lineHops: "arc",
    ignoreCrossLaneEdges: !0,
    optimizeRanksByCrossings: !0,
    automaticLaneOrdering: !1
  },
  sequence: {
    useMaxWidth: !0,
    hideUnusedParticipants: !1,
    activationWidth: 10,
    diagramMarginX: 50,
    diagramMarginY: 10,
    actorMargin: 50,
    width: 150,
    height: 65,
    boxMargin: 10,
    boxTextMargin: 5,
    noteMargin: 10,
    messageMargin: 35,
    messageAlign: "center",
    mirrorActors: !0,
    forceMenus: !1,
    bottomMarginAdj: 1,
    rightAngles: !1,
    showSequenceNumbers: !1,
    actorFontSize: 14,
    actorFontFamily: '"Open Sans", sans-serif',
    actorFontWeight: 400,
    noteFontSize: 14,
    noteFontFamily: '"trebuchet ms", verdana, arial, sans-serif',
    noteFontWeight: 400,
    noteAlign: "center",
    messageFontSize: 16,
    messageFontFamily: '"trebuchet ms", verdana, arial, sans-serif',
    messageFontWeight: 400,
    wrap: !1,
    wrapPadding: 10,
    labelBoxWidth: 50,
    labelBoxHeight: 20
  },
  gantt: {
    useMaxWidth: !0,
    titleTopMargin: 25,
    barHeight: 20,
    barGap: 4,
    topPadding: 50,
    rightPadding: 75,
    leftPadding: 75,
    gridLineStartPadding: 35,
    fontSize: 11,
    sectionFontSize: 11,
    numberSectionStyles: 4,
    axisFormat: "%Y-%m-%d",
    topAxis: !1,
    displayMode: "",
    weekday: "sunday"
  },
  journey: {
    useMaxWidth: !0,
    diagramMarginX: 50,
    diagramMarginY: 10,
    leftMargin: 150,
    maxLabelWidth: 360,
    width: 150,
    height: 50,
    boxMargin: 10,
    boxTextMargin: 5,
    noteMargin: 10,
    messageMargin: 35,
    messageAlign: "center",
    bottomMarginAdj: 1,
    rightAngles: !1,
    taskFontSize: 14,
    taskFontFamily: '"Open Sans", sans-serif',
    taskMargin: 50,
    activationWidth: 10,
    textPlacement: "fo",
    actorColours: [
      "#8FBC8F",
      "#7CFC00",
      "#00FFFF",
      "#20B2AA",
      "#B0E0E6",
      "#FFFFE0"
    ],
    sectionFills: [
      "#191970",
      "#8B008B",
      "#4B0082",
      "#2F4F4F",
      "#800000",
      "#8B4513",
      "#00008B"
    ],
    sectionColours: [
      "#fff"
    ],
    titleColor: "",
    titleFontFamily: '"trebuchet ms", verdana, arial, sans-serif',
    titleFontSize: "4ex"
  },
  class: {
    useMaxWidth: !0,
    titleTopMargin: 25,
    arrowMarkerAbsolute: !1,
    dividerMargin: 10,
    padding: 5,
    textHeight: 10,
    defaultRenderer: "dagre-wrapper",
    htmlLabels: !1,
    hideEmptyMembersBox: !1,
    hierarchicalNamespaces: !0
  },
  state: {
    useMaxWidth: !0,
    titleTopMargin: 25,
    dividerMargin: 10,
    sizeUnit: 5,
    padding: 8,
    textHeight: 10,
    titleShift: -15,
    noteMargin: 10,
    forkWidth: 70,
    forkHeight: 7,
    miniPadding: 2,
    fontSizeFactor: 5.02,
    fontSize: 24,
    labelHeight: 16,
    edgeLengthFactor: "20",
    compositTitleSize: 35,
    radius: 5,
    defaultRenderer: "dagre-wrapper"
  },
  er: {
    useMaxWidth: !0,
    titleTopMargin: 25,
    diagramPadding: 20,
    layoutDirection: "TB",
    minEntityWidth: 100,
    minEntityHeight: 75,
    entityPadding: 15,
    nodeSpacing: 140,
    rankSpacing: 80,
    stroke: "gray",
    fill: "honeydew",
    fontSize: 12
  },
  pie: {
    useMaxWidth: !0,
    textPosition: 0.75,
    donutHole: 0,
    legendPosition: "right",
    highlightSlice: ""
  },
  quadrantChart: {
    useMaxWidth: !0,
    chartWidth: 500,
    chartHeight: 500,
    titleFontSize: 20,
    titlePadding: 10,
    quadrantPadding: 5,
    xAxisLabelPadding: 5,
    yAxisLabelPadding: 5,
    xAxisLabelFontSize: 16,
    yAxisLabelFontSize: 16,
    quadrantLabelFontSize: 16,
    quadrantTextTopPadding: 5,
    pointTextPadding: 5,
    pointLabelFontSize: 12,
    pointRadius: 5,
    xAxisPosition: "top",
    yAxisPosition: "left",
    quadrantInternalBorderStrokeWidth: 1,
    quadrantExternalBorderStrokeWidth: 2
  },
  xyChart: {
    useMaxWidth: !0,
    width: 700,
    height: 500,
    titleFontSize: 20,
    titlePadding: 10,
    showDataLabel: !1,
    showDataLabelOutsideBar: !1,
    showTitle: !0,
    showLegend: !0,
    legendFontSize: 14,
    legendPadding: 10,
    xAxis: {
      $ref: "#/$defs/XYChartAxisConfig",
      showLabel: !0,
      labelFontSize: 14,
      labelPadding: 5,
      showTitle: !0,
      titleFontSize: 16,
      titlePadding: 5,
      showTick: !0,
      tickLength: 5,
      tickWidth: 2,
      showAxisLine: !0,
      axisLineWidth: 2,
      labelRotation: 0
    },
    yAxis: {
      $ref: "#/$defs/XYChartAxisConfig",
      showLabel: !0,
      labelFontSize: 14,
      labelPadding: 5,
      showTitle: !0,
      titleFontSize: 16,
      titlePadding: 5,
      showTick: !0,
      tickLength: 5,
      tickWidth: 2,
      showAxisLine: !0,
      axisLineWidth: 2,
      labelRotation: 0
    },
    chartOrientation: "vertical",
    plotReservedSpacePercent: 50
  },
  requirement: {
    useMaxWidth: !0,
    rect_fill: "#f9f9f9",
    text_color: "#333",
    rect_border_size: "0.5px",
    rect_border_color: "#bbb",
    rect_min_width: 200,
    rect_min_height: 200,
    fontSize: 14,
    rect_padding: 10,
    line_height: 20
  },
  mindmap: {
    useMaxWidth: !0,
    padding: 10,
    maxNodeWidth: 200,
    layoutAlgorithm: "cose-bilkent"
  },
  ishikawa: {
    useMaxWidth: !0,
    diagramPadding: 20
  },
  kanban: {
    useMaxWidth: !0,
    padding: 8,
    sectionWidth: 200,
    ticketBaseUrl: ""
  },
  timeline: {
    useMaxWidth: !0,
    diagramMarginX: 50,
    diagramMarginY: 10,
    leftMargin: 150,
    width: 150,
    height: 50,
    boxMargin: 10,
    boxTextMargin: 5,
    noteMargin: 10,
    messageMargin: 35,
    messageAlign: "center",
    bottomMarginAdj: 1,
    rightAngles: !1,
    taskFontSize: 14,
    taskFontFamily: '"Open Sans", sans-serif',
    taskMargin: 50,
    activationWidth: 10,
    textPlacement: "fo",
    actorColours: [
      "#8FBC8F",
      "#7CFC00",
      "#00FFFF",
      "#20B2AA",
      "#B0E0E6",
      "#FFFFE0"
    ],
    sectionFills: [
      "#191970",
      "#8B008B",
      "#4B0082",
      "#2F4F4F",
      "#800000",
      "#8B4513",
      "#00008B"
    ],
    sectionColours: [
      "#fff"
    ],
    disableMulticolor: !1
  },
  gitGraph: {
    useMaxWidth: !0,
    titleTopMargin: 25,
    diagramPadding: 8,
    nodeLabel: {
      width: 75,
      height: 100,
      x: -25,
      y: 0
    },
    mainBranchName: "main",
    mainBranchOrder: 0,
    showCommitLabel: !0,
    showBranches: !0,
    rotateCommitLabel: !0,
    parallelCommits: !1,
    arrowMarkerAbsolute: !1
  },
  c4: {
    useMaxWidth: !0,
    diagramMarginX: 50,
    diagramMarginY: 10,
    c4ShapeMargin: 50,
    c4ShapePadding: 20,
    width: 216,
    height: 60,
    boxMargin: 10,
    c4ShapeInRow: 4,
    nextLinePaddingX: 0,
    c4BoundaryInRow: 2,
    personFontSize: 14,
    personFontFamily: '"Open Sans", sans-serif',
    personFontWeight: "normal",
    external_personFontSize: 14,
    external_personFontFamily: '"Open Sans", sans-serif',
    external_personFontWeight: "normal",
    systemFontSize: 14,
    systemFontFamily: '"Open Sans", sans-serif',
    systemFontWeight: "normal",
    external_systemFontSize: 14,
    external_systemFontFamily: '"Open Sans", sans-serif',
    external_systemFontWeight: "normal",
    system_dbFontSize: 14,
    system_dbFontFamily: '"Open Sans", sans-serif',
    system_dbFontWeight: "normal",
    external_system_dbFontSize: 14,
    external_system_dbFontFamily: '"Open Sans", sans-serif',
    external_system_dbFontWeight: "normal",
    system_queueFontSize: 14,
    system_queueFontFamily: '"Open Sans", sans-serif',
    system_queueFontWeight: "normal",
    external_system_queueFontSize: 14,
    external_system_queueFontFamily: '"Open Sans", sans-serif',
    external_system_queueFontWeight: "normal",
    boundaryFontSize: 14,
    boundaryFontFamily: '"Open Sans", sans-serif',
    boundaryFontWeight: "normal",
    messageFontSize: 12,
    messageFontFamily: '"Open Sans", sans-serif',
    messageFontWeight: "normal",
    containerFontSize: 14,
    containerFontFamily: '"Open Sans", sans-serif',
    containerFontWeight: "normal",
    external_containerFontSize: 14,
    external_containerFontFamily: '"Open Sans", sans-serif',
    external_containerFontWeight: "normal",
    container_dbFontSize: 14,
    container_dbFontFamily: '"Open Sans", sans-serif',
    container_dbFontWeight: "normal",
    external_container_dbFontSize: 14,
    external_container_dbFontFamily: '"Open Sans", sans-serif',
    external_container_dbFontWeight: "normal",
    container_queueFontSize: 14,
    container_queueFontFamily: '"Open Sans", sans-serif',
    container_queueFontWeight: "normal",
    external_container_queueFontSize: 14,
    external_container_queueFontFamily: '"Open Sans", sans-serif',
    external_container_queueFontWeight: "normal",
    componentFontSize: 14,
    componentFontFamily: '"Open Sans", sans-serif',
    componentFontWeight: "normal",
    external_componentFontSize: 14,
    external_componentFontFamily: '"Open Sans", sans-serif',
    external_componentFontWeight: "normal",
    component_dbFontSize: 14,
    component_dbFontFamily: '"Open Sans", sans-serif',
    component_dbFontWeight: "normal",
    external_component_dbFontSize: 14,
    external_component_dbFontFamily: '"Open Sans", sans-serif',
    external_component_dbFontWeight: "normal",
    component_queueFontSize: 14,
    component_queueFontFamily: '"Open Sans", sans-serif',
    component_queueFontWeight: "normal",
    external_component_queueFontSize: 14,
    external_component_queueFontFamily: '"Open Sans", sans-serif',
    external_component_queueFontWeight: "normal",
    wrap: !0,
    wrapPadding: 10,
    person_bg_color: "#08427B",
    person_border_color: "#073B6F",
    external_person_bg_color: "#686868",
    external_person_border_color: "#8A8A8A",
    system_bg_color: "#1168BD",
    system_border_color: "#3C7FC0",
    system_db_bg_color: "#1168BD",
    system_db_border_color: "#3C7FC0",
    system_queue_bg_color: "#1168BD",
    system_queue_border_color: "#3C7FC0",
    external_system_bg_color: "#999999",
    external_system_border_color: "#8A8A8A",
    external_system_db_bg_color: "#999999",
    external_system_db_border_color: "#8A8A8A",
    external_system_queue_bg_color: "#999999",
    external_system_queue_border_color: "#8A8A8A",
    container_bg_color: "#438DD5",
    container_border_color: "#3C7FC0",
    container_db_bg_color: "#438DD5",
    container_db_border_color: "#3C7FC0",
    container_queue_bg_color: "#438DD5",
    container_queue_border_color: "#3C7FC0",
    external_container_bg_color: "#B3B3B3",
    external_container_border_color: "#A6A6A6",
    external_container_db_bg_color: "#B3B3B3",
    external_container_db_border_color: "#A6A6A6",
    external_container_queue_bg_color: "#B3B3B3",
    external_container_queue_border_color: "#A6A6A6",
    component_bg_color: "#85BBF0",
    component_border_color: "#78A8D8",
    component_db_bg_color: "#85BBF0",
    component_db_border_color: "#78A8D8",
    component_queue_bg_color: "#85BBF0",
    component_queue_border_color: "#78A8D8",
    external_component_bg_color: "#CCCCCC",
    external_component_border_color: "#BFBFBF",
    external_component_db_bg_color: "#CCCCCC",
    external_component_db_border_color: "#BFBFBF",
    external_component_queue_bg_color: "#CCCCCC",
    external_component_queue_border_color: "#BFBFBF"
  },
  sankey: {
    useMaxWidth: !0,
    width: 600,
    height: 400,
    linkColor: "gradient",
    nodeAlignment: "justify",
    showValues: !0,
    prefix: "",
    suffix: "",
    nodeWidth: 10,
    nodePadding: 12,
    labelStyle: "legacy"
  },
  block: {
    useMaxWidth: !0,
    padding: 8
  },
  packet: {
    useMaxWidth: !0,
    rowHeight: 32,
    bitWidth: 32,
    bitsPerRow: 32,
    showBits: !0,
    paddingX: 5,
    paddingY: 5
  },
  treeView: {
    useMaxWidth: !0,
    rowIndent: 10,
    paddingX: 5,
    paddingY: 5,
    lineThickness: 1,
    showIcons: !1,
    defaultIconPack: "",
    filenameIcons: {},
    extensionIcons: {}
  },
  architecture: {
    useMaxWidth: !0,
    padding: 40,
    iconSize: 80,
    fontSize: 16,
    randomize: !1,
    nodeSeparation: 75,
    idealEdgeLengthMultiplier: 1.5,
    edgeElasticity: 0.45,
    numIter: 2500,
    seed: 1
  },
  eventmodeling: {
    useMaxWidth: !0,
    padding: 30,
    rowHeight: 32
  },
  radar: {
    useMaxWidth: !0,
    width: 600,
    height: 600,
    marginTop: 50,
    marginRight: 50,
    marginBottom: 50,
    marginLeft: 50,
    axisScaleFactor: 1,
    axisLabelFactor: 1.05,
    curveTension: 0.17
  },
  venn: {
    useMaxWidth: !0,
    width: 800,
    height: 450,
    padding: 8,
    useDebugLayout: !1
  },
  cynefin: {
    useMaxWidth: !0,
    width: 800,
    height: 600,
    padding: 40,
    showDomainDescriptions: !0,
    boundaryAmplitude: 8,
    seed: 0
  },
  theme: "default",
  look: "classic",
  handDrawnSeed: 0,
  layout: "dagre",
  maxTextSize: 5e4,
  maxEdges: 500,
  darkMode: !1,
  fontFamily: '"trebuchet ms", verdana, arial, sans-serif;',
  logLevel: 5,
  securityLevel: "strict",
  startOnLoad: !0,
  arrowMarkerAbsolute: !1,
  secure: [
    "secure",
    "securityLevel",
    "startOnLoad",
    "maxTextSize",
    "suppressErrorRendering",
    "maxEdges"
  ],
  legacyMathML: !1,
  forceLegacyMathML: !1,
  deterministicIds: !1,
  fontSize: 16,
  markdownAutoWrap: !0,
  suppressErrorRendering: !1
}, Md = {
  ...pe,
  // Set, even though they're `undefined` so that `configKeys` finds these keys
  // TODO: Should we replace these with `null` so that they can go in the JSON Schema?
  deterministicIDSeed: void 0,
  elk: {
    // mergeEdges is needed here to be considered
    mergeEdges: !1,
    nodePlacementStrategy: "BRANDES_KOEPF",
    nodePlacementAlignment: "NONE",
    forceNodeModelOrder: !1,
    considerModelOrder: "NODES_AND_EDGES",
    keepEntryNodeOnTop: !1
  },
  themeCSS: void 0,
  // add non-JSON default config values
  themeVariables: Cr.default.getThemeVariables(),
  sequence: {
    ...pe.sequence,
    messageFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.messageFontFamily,
        fontSize: this.messageFontSize,
        fontWeight: this.messageFontWeight
      };
    }, "messageFont"),
    noteFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.noteFontFamily,
        fontSize: this.noteFontSize,
        fontWeight: this.noteFontWeight
      };
    }, "noteFont"),
    actorFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.actorFontFamily,
        fontSize: this.actorFontSize,
        fontWeight: this.actorFontWeight
      };
    }, "actorFont")
  },
  class: {
    defaultRenderer: "dagre-wrapper",
    hideEmptyMembersBox: !1,
    hierarchicalNamespaces: !0
    // `padding` is intentionally left undefined so the unified (v2) renderer keeps
    // its own node sizing — setting the schema default of 5 here would change class
    // node dimensions.
  },
  gantt: {
    ...pe.gantt,
    tickInterval: void 0,
    useWidth: void 0
    // can probably be removed since `configKeys` already includes this
  },
  c4: {
    ...pe.c4,
    useWidth: void 0,
    personFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.personFontFamily,
        fontSize: this.personFontSize,
        fontWeight: this.personFontWeight
      };
    }, "personFont"),
    flowchart: {
      ...pe.flowchart,
      inheritDir: !1
      // default to legacy behavior
    },
    external_personFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_personFontFamily,
        fontSize: this.external_personFontSize,
        fontWeight: this.external_personFontWeight
      };
    }, "external_personFont"),
    systemFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.systemFontFamily,
        fontSize: this.systemFontSize,
        fontWeight: this.systemFontWeight
      };
    }, "systemFont"),
    external_systemFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_systemFontFamily,
        fontSize: this.external_systemFontSize,
        fontWeight: this.external_systemFontWeight
      };
    }, "external_systemFont"),
    system_dbFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.system_dbFontFamily,
        fontSize: this.system_dbFontSize,
        fontWeight: this.system_dbFontWeight
      };
    }, "system_dbFont"),
    external_system_dbFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_system_dbFontFamily,
        fontSize: this.external_system_dbFontSize,
        fontWeight: this.external_system_dbFontWeight
      };
    }, "external_system_dbFont"),
    system_queueFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.system_queueFontFamily,
        fontSize: this.system_queueFontSize,
        fontWeight: this.system_queueFontWeight
      };
    }, "system_queueFont"),
    external_system_queueFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_system_queueFontFamily,
        fontSize: this.external_system_queueFontSize,
        fontWeight: this.external_system_queueFontWeight
      };
    }, "external_system_queueFont"),
    containerFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.containerFontFamily,
        fontSize: this.containerFontSize,
        fontWeight: this.containerFontWeight
      };
    }, "containerFont"),
    external_containerFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_containerFontFamily,
        fontSize: this.external_containerFontSize,
        fontWeight: this.external_containerFontWeight
      };
    }, "external_containerFont"),
    container_dbFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.container_dbFontFamily,
        fontSize: this.container_dbFontSize,
        fontWeight: this.container_dbFontWeight
      };
    }, "container_dbFont"),
    external_container_dbFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_container_dbFontFamily,
        fontSize: this.external_container_dbFontSize,
        fontWeight: this.external_container_dbFontWeight
      };
    }, "external_container_dbFont"),
    container_queueFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.container_queueFontFamily,
        fontSize: this.container_queueFontSize,
        fontWeight: this.container_queueFontWeight
      };
    }, "container_queueFont"),
    external_container_queueFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_container_queueFontFamily,
        fontSize: this.external_container_queueFontSize,
        fontWeight: this.external_container_queueFontWeight
      };
    }, "external_container_queueFont"),
    componentFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.componentFontFamily,
        fontSize: this.componentFontSize,
        fontWeight: this.componentFontWeight
      };
    }, "componentFont"),
    external_componentFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_componentFontFamily,
        fontSize: this.external_componentFontSize,
        fontWeight: this.external_componentFontWeight
      };
    }, "external_componentFont"),
    component_dbFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.component_dbFontFamily,
        fontSize: this.component_dbFontSize,
        fontWeight: this.component_dbFontWeight
      };
    }, "component_dbFont"),
    external_component_dbFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_component_dbFontFamily,
        fontSize: this.external_component_dbFontSize,
        fontWeight: this.external_component_dbFontWeight
      };
    }, "external_component_dbFont"),
    component_queueFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.component_queueFontFamily,
        fontSize: this.component_queueFontSize,
        fontWeight: this.component_queueFontWeight
      };
    }, "component_queueFont"),
    external_component_queueFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.external_component_queueFontFamily,
        fontSize: this.external_component_queueFontSize,
        fontWeight: this.external_component_queueFontWeight
      };
    }, "external_component_queueFont"),
    boundaryFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.boundaryFontFamily,
        fontSize: this.boundaryFontSize,
        fontWeight: this.boundaryFontWeight
      };
    }, "boundaryFont"),
    messageFont: /* @__PURE__ */ p(function() {
      return {
        fontFamily: this.messageFontFamily,
        fontSize: this.messageFontSize,
        fontWeight: this.messageFontWeight
      };
    }, "messageFont")
  },
  pie: {
    ...pe.pie,
    useWidth: 984
  },
  xyChart: {
    ...pe.xyChart,
    useWidth: void 0
  },
  requirement: {
    ...pe.requirement,
    useWidth: void 0
  },
  packet: {
    ...pe.packet
  },
  eventmodeling: {
    ...pe.eventmodeling
  },
  treeView: {
    ...pe.treeView,
    useWidth: void 0
  },
  radar: {
    ...pe.radar
  },
  railroad: {
    ...pe.railroad,
    // Railroad colors and typography derive from the active theme unless explicitly overridden.
    fontSize: void 0,
    fontFamily: void 0,
    terminalFill: void 0,
    terminalStroke: void 0,
    terminalTextColor: void 0,
    nonTerminalFill: void 0,
    nonTerminalStroke: void 0,
    nonTerminalTextColor: void 0,
    lineColor: void 0,
    markerFill: void 0,
    commentFill: void 0,
    commentStroke: void 0,
    commentTextColor: void 0,
    specialFill: void 0,
    specialStroke: void 0,
    ruleNameColor: void 0
  },
  ishikawa: {
    ...pe.ishikawa
  },
  sankey: {
    ...pe.sankey,
    // Set so that `configKeys` includes this key for sanitizeDirective
    nodeColors: void 0
  },
  treemap: {
    useMaxWidth: !0,
    padding: 10,
    diagramPadding: 8,
    showValues: !0,
    nodeWidth: 100,
    nodeHeight: 40,
    borderWidth: 1,
    valueFontSize: 12,
    labelFontSize: 14,
    valueFormat: ","
  },
  venn: {
    ...pe.venn
  },
  cynefin: {
    ...pe.cynefin
  }
}, $d = /* @__PURE__ */ p((e, t = "") => Object.keys(e).reduce((r, i) => Array.isArray(e[i]) ? r : typeof e[i] == "object" && e[i] !== null ? [...r, t + i, ...$d(e[i], "")] : [...r, t + i], []), "keyify"), n0 = new Set($d(Md, "")), Od = Md, l0 = {
  // CSS colors (sankey)
  nodeColors: /^#[\da-f]{3,8}$|^rgb\([\d\s%,.]+\)$|^hsl\([\d\s%,.]+\)$|^[a-z]+$/i,
  // iconify icon references (treeView filenameIcons/extensionIcons)
  filenameIcons: /^[\w-]+(?::[\w-]+)?$/,
  extensionIcons: /^[\w-]+(?::[\w-]+)?$/
}, h0 = /* @__PURE__ */ p((e, t) => {
  for (const r of Object.keys(e)) {
    const i = e[r];
    (r.startsWith("__") || r.includes("proto") || r.includes("constr") || typeof i != "string" || !t.test(i)) && (q.debug("sanitize deleting dictionary entry:", r, i), delete e[r]);
  }
}, "sanitizeDictionaryConfig"), Mo = /* @__PURE__ */ p((e) => {
  if (q.debug("sanitizeDirective called with", e), !(typeof e != "object" || e == null)) {
    if (Array.isArray(e)) {
      e.forEach((t) => Mo(t));
      return;
    }
    for (const t of Object.keys(e)) {
      if (q.debug("Checking key", t), t.startsWith("__") || t.includes("proto") || t.includes("constr") || !n0.has(t) || e[t] == null) {
        q.debug("sanitize deleting key: ", t), delete e[t];
        continue;
      }
      if (typeof e[t] == "object") {
        const i = l0[t];
        i ? h0(e[t], i) : (q.debug("sanitizing object", t), Mo(e[t]));
        continue;
      }
      const r = ["themeCSS", "fontFamily", "altFontFamily"];
      for (const i of r)
        t.includes(i) && (q.debug("sanitizing css option", t), e[t] = Dd(e[t]));
    }
    if (e.themeVariables)
      for (const t of Object.keys(e.themeVariables)) {
        const r = e.themeVariables[t];
        r?.match && !r.match(/^[\d "#%(),.;A-Za-z]+$/) && (e.themeVariables[t] = "");
      }
    q.debug("After sanitization", e);
  }
}, "sanitizeDirective"), Dd = /* @__PURE__ */ p((e) => {
  let t = 0, r = 0;
  for (const i of e) {
    if (t < r)
      return "{ /* ERROR: Unbalanced CSS */ }";
    i === "{" ? t++ : i === "}" && r++;
  }
  return t !== r ? "{ /* ERROR: Unbalanced CSS */ }" : e;
}, "sanitizeCss"), Qi = Object.freeze(Od), lr = /* @__PURE__ */ p((e) => !(e === !1 || ["false", "null", "0"].includes(String(e).trim().toLowerCase())), "evaluate"), Ae = ue({}, Qi), $o, si = [], Fs = ue({}, Qi), js = /* @__PURE__ */ p((e, t) => {
  let r = ue({}, e), i = {};
  for (const s of t)
    Rd(s), i = ue(i, s);
  if (r = ue(r, i), i.theme && i.theme in Cr) {
    const s = ue({}, $o), o = ue(
      s.themeVariables || {},
      i.themeVariables
    );
    r.theme && r.theme in Cr && (r.themeVariables = Cr[r.theme].getThemeVariables(o));
  }
  return Fs = r, g0(Fs), Fs;
}, "updateCurrentConfig"), c0 = /* @__PURE__ */ p((e) => (Ae = ue({}, Qi), Ae = ue(Ae, e), e.theme && Cr[e.theme] && (Ae.themeVariables = Cr[e.theme].getThemeVariables(e.themeVariables)), js(Ae, si), Ae), "setSiteConfig"), u0 = /* @__PURE__ */ p((e) => {
  $o = ue({}, e);
}, "saveConfigFromInitialize"), d0 = /* @__PURE__ */ p((e) => (Ae = ue(Ae, e), js(Ae, si), Ae), "updateSiteConfig"), Pd = /* @__PURE__ */ p(() => ue({}, Ae), "getSiteConfig"), Id = /* @__PURE__ */ p((e) => (js(Fs, [e]), Qt()), "setConfig"), Qt = /* @__PURE__ */ p(() => ue({}, Fs), "getConfig"), Rd = /* @__PURE__ */ p((e) => {
  e && (["secure", ...Ae.secure ?? []].forEach((t) => {
    Object.hasOwn(e, t) && (q.debug(`Denied attempt to modify a secure key ${t}`, e[t]), delete e[t]);
  }), Object.keys(e).forEach((t) => {
    t.startsWith("__") && delete e[t];
  }), Object.keys(e).forEach((t) => {
    typeof e[t] == "string" && (e[t].includes("<") || e[t].includes(">") || e[t].includes("url(data:")) && delete e[t], typeof e[t] == "object" && Rd(e[t]);
  }));
}, "sanitize"), f0 = /* @__PURE__ */ p((e) => {
  Mo(e), e.fontFamily && !e.themeVariables?.fontFamily && (e.themeVariables = {
    ...e.themeVariables,
    fontFamily: e.fontFamily
  }), si.push(e), js(Ae, si);
}, "addDirective"), Oo = /* @__PURE__ */ p((e = Ae) => {
  si = [], js(e, si);
}, "reset"), p0 = {
  LAZY_LOAD_DEPRECATED: "The configuration options lazyLoadedDiagrams and loadExternalDiagramsAtStartup are deprecated. Please use registerExternalDiagrams instead.",
  FLOWCHART_HTML_LABELS_DEPRECATED: "flowchart.htmlLabels is deprecated. Please use global htmlLabels instead."
}, cc = {}, Nd = /* @__PURE__ */ p((e) => {
  cc[e] || (q.warn(p0[e]), cc[e] = !0);
}, "issueWarning"), g0 = /* @__PURE__ */ p((e) => {
  e && (e.lazyLoadedDiagrams || e.loadExternalDiagramsAtStartup) && Nd("LAZY_LOAD_DEPRECATED");
}, "checkConfig"), zE = /* @__PURE__ */ p(() => {
  let e = {};
  $o && (e = ue(e, $o));
  for (const t of si)
    e = ue(e, t);
  return e;
}, "getUserDefinedConfig"), Se = /* @__PURE__ */ p((e) => (e.flowchart?.htmlLabels != null && Nd("FLOWCHART_HTML_LABELS_DEPRECATED"), lr(e.htmlLabels ?? e.flowchart?.htmlLabels ?? !0)), "getEffectiveHtmlLabels"), qd = /^([^\S\n\r]*)-{3}\s*[\n\r](.*?)[\n\r]\1-{3}\s*[\n\r]+/s, As = /%{2}{\s*(?:(\w+)\s*:|(\w+))\s*(?:(\w+)|((?:(?!}%{2}).|\r?\n)*))?\s*(?:}%{2})?/gi, m0 = /\s*%%.*\n/gm, Gi, zd = (Gi = class extends Error {
  constructor(t) {
    super(t), this.name = "UnknownDiagramError";
  }
}, p(Gi, "UnknownDiagramError"), Gi), oi = {}, dl = /* @__PURE__ */ p(function(e, t) {
  e = e.replace(qd, "").replace(As, "").replace(m0, `
`);
  for (const [r, { detector: i }] of Object.entries(oi))
    if (i(e, t))
      return r;
  throw new zd(
    `No diagram type detected matching given configuration for text: ${e}`
  );
}, "detectType"), Ln = /* @__PURE__ */ p((...e) => {
  for (const { id: t, detector: r, loader: i } of e)
    Wd(t, r, i);
}, "registerLazyLoadedDiagrams"), Wd = /* @__PURE__ */ p((e, t, r) => {
  oi[e] && q.warn(`Detector with key ${e} already exists. Overwriting.`), oi[e] = { detector: t, loader: r }, q.debug(`Detector with key ${e} added${r ? " with loader" : ""}`);
}, "addDetector"), y0 = /* @__PURE__ */ p((e) => oi[e].loader, "getDiagramLoader"), Us = /<br\s*\/?>/gi, C0 = /* @__PURE__ */ p((e) => e ? Ud(e).replace(/\\n/g, "#br#").split("#br#") : [""], "getRows"), x0 = /* @__PURE__ */ (() => {
  let e = !1;
  return () => {
    e || (Hd(), e = !0);
  };
})();
function Hd() {
  const e = "data-temp-href-target";
  Zi.addHook("beforeSanitizeAttributes", (t) => {
    t.tagName === "A" && t.hasAttribute("target") && t.setAttribute(e, t.getAttribute("target") ?? "");
  }), Zi.addHook("afterSanitizeAttributes", (t) => {
    t.tagName === "A" && t.hasAttribute(e) && (t.setAttribute("target", t.getAttribute(e) ?? ""), t.removeAttribute(e), t.getAttribute("target") === "_blank" && t.setAttribute("rel", "noopener"));
  });
}
p(Hd, "setupDompurifyHooks");
var jd = /* @__PURE__ */ p((e) => (x0(), Zi.sanitize(e)), "removeScript"), uc = /* @__PURE__ */ p((e, t) => {
  if (Se(t)) {
    const r = t.securityLevel;
    r === "antiscript" || r === "strict" || r === "sandbox" ? e = jd(e) : r !== "loose" && (e = Ud(e), e = e.replace(/</g, "&lt;").replace(/>/g, "&gt;"), e = e.replace(/=/g, "&equals;"), e = S0(e));
  }
  return e;
}, "sanitizeMore"), qe = /* @__PURE__ */ p((e, t) => e && (t.dompurifyConfig ? e = Zi.sanitize(uc(e, t), t.dompurifyConfig).toString() : e = Zi.sanitize(uc(e, t), {
  FORBID_TAGS: ["style"]
}).toString(), e), "sanitizeText"), b0 = /* @__PURE__ */ p((e, t) => typeof e == "string" ? qe(e, t) : e.flat().map((r) => qe(r, t)), "sanitizeTextOrArray"), k0 = /* @__PURE__ */ p((e) => Us.test(e), "hasBreaks"), T0 = /* @__PURE__ */ p((e) => e.split(Us), "splitBreaks"), S0 = /* @__PURE__ */ p((e) => e.replace(/#br#/g, "<br/>"), "placeholderToBreak"), Ud = /* @__PURE__ */ p((e) => e.replace(Us, "#br#"), "breakToPlaceholder"), w0 = /* @__PURE__ */ p((e) => {
  let t = "";
  return e && (t = window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.search, t = CSS.escape(t)), t;
}, "getUrl"), _0 = /* @__PURE__ */ p(function(...e) {
  const t = e.filter((r) => !isNaN(r));
  return Math.max(...t);
}, "getMax"), B0 = /* @__PURE__ */ p(function(...e) {
  const t = e.filter((r) => !isNaN(r));
  return Math.min(...t);
}, "getMin"), dc = /* @__PURE__ */ p(function(e) {
  const t = e.split(/(,)/), r = [];
  for (let i = 0; i < t.length; i++) {
    let s = t[i];
    if (s === "," && i > 0 && i + 1 < t.length) {
      const o = t[i - 1], a = t[i + 1];
      v0(o, a) && (s = o + "," + a, i++, r.pop());
    }
    r.push(L0(s));
  }
  return r.join("");
}, "parseGenericTypes"), Fn = /* @__PURE__ */ p((e, t) => Math.max(0, e.split(t).length - 1), "countOccurrence"), v0 = /* @__PURE__ */ p((e, t) => {
  const r = Fn(e, "~"), i = Fn(t, "~");
  return r === 1 && i === 1;
}, "shouldCombineSets"), L0 = /* @__PURE__ */ p((e) => {
  const t = Fn(e, "~");
  let r = !1;
  if (t <= 1)
    return e;
  t % 2 !== 0 && e.startsWith("~") && (e = e.substring(1), r = !0);
  const i = [...e];
  let s = i.indexOf("~"), o = i.lastIndexOf("~");
  for (; s !== -1 && o !== -1 && s !== o; )
    i[s] = "<", i[o] = ">", s = i.indexOf("~"), o = i.lastIndexOf("~");
  return r && i.unshift("~"), i.join("");
}, "processSet"), fc = /* @__PURE__ */ p(() => window.MathMLElement !== void 0, "isMathMLSupported"), An = /\$\$(.*?)\$\$/g, Ps = /* @__PURE__ */ p((e) => (e.match(An)?.length ?? 0) > 0, "hasKatex"), WE = /* @__PURE__ */ p(async (e, t) => {
  const r = document.createElement("div");
  r.innerHTML = await Yd(e, t), r.id = "katex-temp", r.style.visibility = "hidden", r.style.position = "absolute", r.style.top = "0", document.querySelector("body")?.insertAdjacentElement("beforeend", r);
  const s = { width: r.clientWidth, height: r.clientHeight };
  return r.remove(), s;
}, "calculateMathMLDimensions"), F0 = /* @__PURE__ */ p(async (e, t) => {
  if (!Ps(e))
    return e;
  if (!(fc() || t.legacyMathML || t.forceLegacyMathML))
    return e.replace(An, "MathML is unsupported in this environment.");
  {
    const { default: r } = await import("./index-DouXi4lD.js").then((s) => s.k), i = t.forceLegacyMathML || !fc() && t.legacyMathML ? "htmlAndMathml" : "mathml";
    return e.split(Us).map(
      (s) => Ps(s) ? `<div style="display: flex; align-items: center; justify-content: center; white-space: nowrap;">${s}</div>` : `<div>${s}</div>`
    ).join("").replace(
      An,
      (s, o) => r.renderToString(o, {
        throwOnError: !0,
        displayMode: !0,
        output: i
      }).replace(/\n/g, " ").replace(/<annotation.*<\/annotation>/g, "")
    );
  }
}, "renderKatexUnsanitized"), Yd = /* @__PURE__ */ p(async (e, t) => qe(await F0(e, t), t), "renderKatexSanitized"), Ys = {
  getRows: C0,
  sanitizeText: qe,
  sanitizeTextOrArray: b0,
  hasBreaks: k0,
  splitBreaks: T0,
  lineBreakRegex: Us,
  removeScript: jd,
  getUrl: w0,
  evaluate: lr,
  getMax: _0,
  getMin: B0
}, A0 = /* @__PURE__ */ p(function(e, t) {
  for (let r of t)
    e.attr(r[0], r[1]);
}, "d3Attrs"), E0 = /* @__PURE__ */ p(function(e, t, r) {
  let i = /* @__PURE__ */ new Map();
  return r ? (i.set("width", "100%"), i.set("style", `max-width: ${t}px;`)) : (i.set("height", e), i.set("width", t)), i;
}, "calculateSvgSizeAttrs"), Gd = /* @__PURE__ */ p(function(e, t, r, i) {
  const s = E0(t, r, i);
  A0(e, s);
}, "configureSvgSize"), M0 = /* @__PURE__ */ p(function(e, t, r, i) {
  const s = t.node().getBBox(), o = s.width, a = s.height;
  q.info(`SVG bounds: ${o}x${a}`, s);
  let n = 0, l = 0;
  q.info(`Graph bounds: ${n}x${l}`, e), n = o + r * 2, l = a + r * 2, q.info(`Calculated bounds: ${n}x${l}`), Gd(t, l, n, i);
  const c = `${s.x - r} ${s.y - r} ${s.width + 2 * r} ${s.height + 2 * r}`;
  t.attr("viewBox", c);
}, "setupGraphViewbox"), So = {};
function En(e) {
  return [...e.cssRules].map((t) => t.cssText).join(`
`);
}
p(En, "cssStyleSheetToString");
var $0 = /* @__PURE__ */ p((e, t, r, i) => {
  let s = "";
  return e in So && So[e] ? s = So[e]({ ...r, svgId: i }) : q.warn(`No theme found for ${e}`), `& {
    font-family: ${r.fontFamily};
    font-size: ${r.fontSize};
    fill: ${r.textColor}
  }
  @keyframes edge-animation-frame {
    from {
      stroke-dashoffset: 0;
    }
  }
  @keyframes dash {
    to {
      stroke-dashoffset: 0;
    }
  }
  & .edge-animation-slow {
    stroke-dasharray: 9,5 !important;
    stroke-dashoffset: 900;
    animation: dash 50s linear infinite;
    stroke-linecap: round;
  }
  & .edge-animation-fast {
    stroke-dasharray: 9,5 !important;
    stroke-dashoffset: 900;
    animation: dash 20s linear infinite;
    stroke-linecap: round;
  }
  /* Classes common for multiple diagrams */

  & .error-icon {
    fill: ${r.errorBkgColor};
  }
  & .error-text {
    fill: ${r.errorTextColor};
    stroke: ${r.errorTextColor};
  }

  & .edge-thickness-normal {
    stroke-width: ${r.strokeWidth ?? 1}px;
  }
  & .edge-thickness-thick {
    stroke-width: 3.5px
  }
  & .edge-pattern-solid {
    stroke-dasharray: 0;
  }
  & .edge-thickness-invisible {
    stroke-width: 0;
    fill: none;
  }
  & .edge-pattern-dashed{
    stroke-dasharray: 3;
  }
  .edge-pattern-dotted {
    stroke-dasharray: 2;
  }

  & .marker {
    fill: ${r.lineColor};
    stroke: ${r.lineColor};
  }
  & .marker.cross {
    stroke: ${r.lineColor};
  }

  & svg {
    font-family: ${r.fontFamily};
    font-size: ${r.fontSize};
  }
   & p {
    margin: 0
   }

  ${s}
  .node .neo-node {
    stroke: ${r.nodeBorder};
  }

  [data-look="neo"].node rect, [data-look="neo"].cluster rect, [data-look="neo"].node polygon {
    stroke: ${r.useGradient ? "url(" + i + "-gradient)" : r.nodeBorder};
    filter: ${r.dropShadow ? r.dropShadow.replace("url(#drop-shadow)", `url(${i}-drop-shadow)`) : "none"};
  }
  [data-look="neo"].swimlane.cluster rect {
    filter: none;
  }


  [data-look="neo"].node path {
    stroke: ${r.useGradient ? "url(" + i + "-gradient)" : r.nodeBorder};
    stroke-width: ${r.strokeWidth ?? 1}px;
  }

  [data-look="neo"].node .outer-path {
    filter: ${r.dropShadow ? r.dropShadow.replace("url(#drop-shadow)", `url(${i}-drop-shadow)`) : "none"};
  }

  [data-look="neo"].node .neo-line path {
    stroke: ${r.nodeBorder};
    filter: none;
  }

  [data-look="neo"].node circle{
    stroke: ${r.useGradient ? "url(" + i + "-gradient)" : r.nodeBorder};
    filter: ${r.dropShadow ? r.dropShadow.replace("url(#drop-shadow)", `url(${i}-drop-shadow)`) : "none"};
  }

  [data-look="neo"].node circle .state-start{
    fill: #000000;
  }

  [data-look="neo"].icon-shape .icon {
    fill: ${r.useGradient ? "url(" + i + "-gradient)" : r.nodeBorder};
    filter: ${r.dropShadow ? r.dropShadow.replace("url(#drop-shadow)", `url(${i}-drop-shadow)`) : "none"};
  }

    [data-look="neo"].icon-shape .icon-neo path {
    stroke: ${r.useGradient ? "url(" + i + "-gradient)" : r.nodeBorder};
    filter: ${r.dropShadow ? r.dropShadow.replace("url(#drop-shadow)", `url(${i}-drop-shadow)`) : "none"};
  }

  ${t}
`;
}, "getStyles"), O0 = /* @__PURE__ */ p((e, t) => {
  t !== void 0 && (So[e] = t);
}, "addStylesForDiagram"), D0 = $0, Xd = {};
PC(Xd, {
  clear: () => P0,
  getAccDescription: () => q0,
  getAccTitle: () => R0,
  getDiagramTitle: () => W0,
  setAccDescription: () => N0,
  setAccTitle: () => I0,
  setDiagramTitle: () => z0
});
var fl = "", pl = "", gl = "", ml = /* @__PURE__ */ p((e) => qe(e, Qt()), "sanitizeText"), P0 = /* @__PURE__ */ p(() => {
  fl = "", gl = "", pl = "";
}, "clear"), I0 = /* @__PURE__ */ p((e) => {
  fl = ml(e).replace(/^\s+/g, "");
}, "setAccTitle"), R0 = /* @__PURE__ */ p(() => fl, "getAccTitle"), N0 = /* @__PURE__ */ p((e) => {
  gl = ml(e).replace(/\n\s+/g, `
`);
}, "setAccDescription"), q0 = /* @__PURE__ */ p(() => gl, "getAccDescription"), z0 = /* @__PURE__ */ p((e) => {
  pl = ml(e);
}, "setDiagramTitle"), W0 = /* @__PURE__ */ p(() => pl, "getDiagramTitle"), pc = q, H0 = cl, Rt = Qt, HE = Id, jE = Qi, yl = /* @__PURE__ */ p((e) => qe(e, Rt()), "sanitizeText"), j0 = M0, U0 = /* @__PURE__ */ p(() => Xd, "getCommonDb"), Do = {}, Po = /* @__PURE__ */ p((e, t, r) => {
  Do[e] && pc.warn(`Diagram with id ${e} already registered. Overwriting.`), Do[e] = t, r && Wd(e, r), O0(e, t.styles), t.injectUtils?.(
    pc,
    H0,
    Rt,
    yl,
    j0,
    U0(),
    () => {
    }
  );
}, "registerDiagram"), Mn = /* @__PURE__ */ p((e) => {
  if (e in Do)
    return Do[e];
  throw new Y0(e);
}, "getDiagram"), Xi, Y0 = (Xi = class extends Error {
  constructor(t) {
    super(`Diagram ${t} not found.`);
  }
}, p(Xi, "DiagramNotFoundError"), Xi), $n = "http://www.w3.org/1999/xhtml", gc = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: $n,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Vd(e) {
  var t = e += "", r = t.indexOf(":");
  return r >= 0 && (t = e.slice(0, r)) !== "xmlns" && (e = e.slice(r + 1)), gc.hasOwnProperty(t) ? { space: gc[t], local: e } : e;
}
function G0(e) {
  return function() {
    var t = this.ownerDocument, r = this.namespaceURI;
    return r === $n && t.documentElement.namespaceURI === $n ? t.createElement(e) : t.createElementNS(r, e);
  };
}
function X0(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Kd(e) {
  var t = Vd(e);
  return (t.local ? X0 : G0)(t);
}
function V0() {
}
function Zd(e) {
  return e == null ? V0 : function() {
    return this.querySelector(e);
  };
}
function K0(e) {
  typeof e != "function" && (e = Zd(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var o = t[s], a = o.length, n = i[s] = new Array(a), l, c, h = 0; h < a; ++h)
      (l = o[h]) && (c = e.call(l, l.__data__, h, o)) && ("__data__" in l && (c.__data__ = l.__data__), n[h] = c);
  return new ze(i, this._parents);
}
function Z0(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function Q0() {
  return [];
}
function J0(e) {
  return e == null ? Q0 : function() {
    return this.querySelectorAll(e);
  };
}
function tb(e) {
  return function() {
    return Z0(e.apply(this, arguments));
  };
}
function eb(e) {
  typeof e == "function" ? e = tb(e) : e = J0(e);
  for (var t = this._groups, r = t.length, i = [], s = [], o = 0; o < r; ++o)
    for (var a = t[o], n = a.length, l, c = 0; c < n; ++c)
      (l = a[c]) && (i.push(e.call(l, l.__data__, c, a)), s.push(l));
  return new ze(i, s);
}
function rb(e) {
  return function() {
    return this.matches(e);
  };
}
function Qd(e) {
  return function(t) {
    return t.matches(e);
  };
}
var ib = Array.prototype.find;
function sb(e) {
  return function() {
    return ib.call(this.children, e);
  };
}
function ob() {
  return this.firstElementChild;
}
function ab(e) {
  return this.select(e == null ? ob : sb(typeof e == "function" ? e : Qd(e)));
}
var nb = Array.prototype.filter;
function lb() {
  return Array.from(this.children);
}
function hb(e) {
  return function() {
    return nb.call(this.children, e);
  };
}
function cb(e) {
  return this.selectAll(e == null ? lb : hb(typeof e == "function" ? e : Qd(e)));
}
function ub(e) {
  typeof e != "function" && (e = rb(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var o = t[s], a = o.length, n = i[s] = [], l, c = 0; c < a; ++c)
      (l = o[c]) && e.call(l, l.__data__, c, o) && n.push(l);
  return new ze(i, this._parents);
}
function Jd(e) {
  return new Array(e.length);
}
function db() {
  return new ze(this._enter || this._groups.map(Jd), this._parents);
}
function Io(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Io.prototype = {
  constructor: Io,
  appendChild: function(e) {
    return this._parent.insertBefore(e, this._next);
  },
  insertBefore: function(e, t) {
    return this._parent.insertBefore(e, t);
  },
  querySelector: function(e) {
    return this._parent.querySelector(e);
  },
  querySelectorAll: function(e) {
    return this._parent.querySelectorAll(e);
  }
};
function fb(e) {
  return function() {
    return e;
  };
}
function pb(e, t, r, i, s, o) {
  for (var a = 0, n, l = t.length, c = o.length; a < c; ++a)
    (n = t[a]) ? (n.__data__ = o[a], i[a] = n) : r[a] = new Io(e, o[a]);
  for (; a < l; ++a)
    (n = t[a]) && (s[a] = n);
}
function gb(e, t, r, i, s, o, a) {
  var n, l, c = /* @__PURE__ */ new Map(), h = t.length, u = o.length, d = new Array(h), f;
  for (n = 0; n < h; ++n)
    (l = t[n]) && (d[n] = f = a.call(l, l.__data__, n, t) + "", c.has(f) ? s[n] = l : c.set(f, l));
  for (n = 0; n < u; ++n)
    f = a.call(e, o[n], n, o) + "", (l = c.get(f)) ? (i[n] = l, l.__data__ = o[n], c.delete(f)) : r[n] = new Io(e, o[n]);
  for (n = 0; n < h; ++n)
    (l = t[n]) && c.get(d[n]) === l && (s[n] = l);
}
function mb(e) {
  return e.__data__;
}
function yb(e, t) {
  if (!arguments.length) return Array.from(this, mb);
  var r = t ? gb : pb, i = this._parents, s = this._groups;
  typeof e != "function" && (e = fb(e));
  for (var o = s.length, a = new Array(o), n = new Array(o), l = new Array(o), c = 0; c < o; ++c) {
    var h = i[c], u = s[c], d = u.length, f = Cb(e.call(h, h && h.__data__, c, i)), m = f.length, y = n[c] = new Array(m), C = a[c] = new Array(m), x = l[c] = new Array(d);
    r(h, u, y, C, x, f, t);
    for (var b = 0, T = 0, _, B; b < m; ++b)
      if (_ = y[b]) {
        for (b >= T && (T = b + 1); !(B = C[T]) && ++T < m; ) ;
        _._next = B || null;
      }
  }
  return a = new ze(a, i), a._enter = n, a._exit = l, a;
}
function Cb(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function xb() {
  return new ze(this._exit || this._groups.map(Jd), this._parents);
}
function bb(e, t, r) {
  var i = this.enter(), s = this, o = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (s = t(s), s && (s = s.selection())), r == null ? o.remove() : r(o), i && s ? i.merge(s).order() : s;
}
function kb(e) {
  for (var t = e.selection ? e.selection() : e, r = this._groups, i = t._groups, s = r.length, o = i.length, a = Math.min(s, o), n = new Array(s), l = 0; l < a; ++l)
    for (var c = r[l], h = i[l], u = c.length, d = n[l] = new Array(u), f, m = 0; m < u; ++m)
      (f = c[m] || h[m]) && (d[m] = f);
  for (; l < s; ++l)
    n[l] = r[l];
  return new ze(n, this._parents);
}
function Tb() {
  for (var e = this._groups, t = -1, r = e.length; ++t < r; )
    for (var i = e[t], s = i.length - 1, o = i[s], a; --s >= 0; )
      (a = i[s]) && (o && a.compareDocumentPosition(o) ^ 4 && o.parentNode.insertBefore(a, o), o = a);
  return this;
}
function Sb(e) {
  e || (e = wb);
  function t(u, d) {
    return u && d ? e(u.__data__, d.__data__) : !u - !d;
  }
  for (var r = this._groups, i = r.length, s = new Array(i), o = 0; o < i; ++o) {
    for (var a = r[o], n = a.length, l = s[o] = new Array(n), c, h = 0; h < n; ++h)
      (c = a[h]) && (l[h] = c);
    l.sort(t);
  }
  return new ze(s, this._parents).order();
}
function wb(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function _b() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function Bb() {
  return Array.from(this);
}
function vb() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, o = i.length; s < o; ++s) {
      var a = i[s];
      if (a) return a;
    }
  return null;
}
function Lb() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function Fb() {
  return !this.node();
}
function Ab(e) {
  for (var t = this._groups, r = 0, i = t.length; r < i; ++r)
    for (var s = t[r], o = 0, a = s.length, n; o < a; ++o)
      (n = s[o]) && e.call(n, n.__data__, o, s);
  return this;
}
function Eb(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function Mb(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function $b(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function Ob(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function Db(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttribute(e) : this.setAttribute(e, r);
  };
}
function Pb(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, r);
  };
}
function Ib(e, t) {
  var r = Vd(e);
  if (arguments.length < 2) {
    var i = this.node();
    return r.local ? i.getAttributeNS(r.space, r.local) : i.getAttribute(r);
  }
  return this.each((t == null ? r.local ? Mb : Eb : typeof t == "function" ? r.local ? Pb : Db : r.local ? Ob : $b)(r, t));
}
function tf(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function Rb(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Nb(e, t, r) {
  return function() {
    this.style.setProperty(e, t, r);
  };
}
function qb(e, t, r) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, r);
  };
}
function zb(e, t, r) {
  return arguments.length > 1 ? this.each((t == null ? Rb : typeof t == "function" ? qb : Nb)(e, t, r ?? "")) : Wb(this.node(), e);
}
function Wb(e, t) {
  return e.style.getPropertyValue(t) || tf(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Hb(e) {
  return function() {
    delete this[e];
  };
}
function jb(e, t) {
  return function() {
    this[e] = t;
  };
}
function Ub(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? delete this[e] : this[e] = r;
  };
}
function Yb(e, t) {
  return arguments.length > 1 ? this.each((t == null ? Hb : typeof t == "function" ? Ub : jb)(e, t)) : this.node()[e];
}
function ef(e) {
  return e.trim().split(/^|\s+/);
}
function Cl(e) {
  return e.classList || new rf(e);
}
function rf(e) {
  this._node = e, this._names = ef(e.getAttribute("class") || "");
}
rf.prototype = {
  add: function(e) {
    var t = this._names.indexOf(e);
    t < 0 && (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function(e) {
    var t = this._names.indexOf(e);
    t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function(e) {
    return this._names.indexOf(e) >= 0;
  }
};
function sf(e, t) {
  for (var r = Cl(e), i = -1, s = t.length; ++i < s; ) r.add(t[i]);
}
function of(e, t) {
  for (var r = Cl(e), i = -1, s = t.length; ++i < s; ) r.remove(t[i]);
}
function Gb(e) {
  return function() {
    sf(this, e);
  };
}
function Xb(e) {
  return function() {
    of(this, e);
  };
}
function Vb(e, t) {
  return function() {
    (t.apply(this, arguments) ? sf : of)(this, e);
  };
}
function Kb(e, t) {
  var r = ef(e + "");
  if (arguments.length < 2) {
    for (var i = Cl(this.node()), s = -1, o = r.length; ++s < o; ) if (!i.contains(r[s])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? Vb : t ? Gb : Xb)(r, t));
}
function Zb() {
  this.textContent = "";
}
function Qb(e) {
  return function() {
    this.textContent = e;
  };
}
function Jb(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function t1(e) {
  return arguments.length ? this.each(e == null ? Zb : (typeof e == "function" ? Jb : Qb)(e)) : this.node().textContent;
}
function e1() {
  this.innerHTML = "";
}
function r1(e) {
  return function() {
    this.innerHTML = e;
  };
}
function i1(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function s1(e) {
  return arguments.length ? this.each(e == null ? e1 : (typeof e == "function" ? i1 : r1)(e)) : this.node().innerHTML;
}
function o1() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function a1() {
  return this.each(o1);
}
function n1() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function l1() {
  return this.each(n1);
}
function h1(e) {
  var t = typeof e == "function" ? e : Kd(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function c1() {
  return null;
}
function u1(e, t) {
  var r = typeof e == "function" ? e : Kd(e), i = t == null ? c1 : typeof t == "function" ? t : Zd(t);
  return this.select(function() {
    return this.insertBefore(r.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function d1() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function f1() {
  return this.each(d1);
}
function p1() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function g1() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function m1(e) {
  return this.select(e ? g1 : p1);
}
function y1(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function C1(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function x1(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var r = "", i = t.indexOf(".");
    return i >= 0 && (r = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: r };
  });
}
function b1(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var r = 0, i = -1, s = t.length, o; r < s; ++r)
        o = t[r], (!e.type || o.type === e.type) && o.name === e.name ? this.removeEventListener(o.type, o.listener, o.options) : t[++i] = o;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function k1(e, t, r) {
  return function() {
    var i = this.__on, s, o = C1(t);
    if (i) {
      for (var a = 0, n = i.length; a < n; ++a)
        if ((s = i[a]).type === e.type && s.name === e.name) {
          this.removeEventListener(s.type, s.listener, s.options), this.addEventListener(s.type, s.listener = o, s.options = r), s.value = t;
          return;
        }
    }
    this.addEventListener(e.type, o, r), s = { type: e.type, name: e.name, value: t, listener: o, options: r }, i ? i.push(s) : this.__on = [s];
  };
}
function T1(e, t, r) {
  var i = x1(e + ""), s, o = i.length, a;
  if (arguments.length < 2) {
    var n = this.node().__on;
    if (n) {
      for (var l = 0, c = n.length, h; l < c; ++l)
        for (s = 0, h = n[l]; s < o; ++s)
          if ((a = i[s]).type === h.type && a.name === h.name)
            return h.value;
    }
    return;
  }
  for (n = t ? k1 : b1, s = 0; s < o; ++s) this.each(n(i[s], t, r));
  return this;
}
function af(e, t, r) {
  var i = tf(e), s = i.CustomEvent;
  typeof s == "function" ? s = new s(t, r) : (s = i.document.createEvent("Event"), r ? (s.initEvent(t, r.bubbles, r.cancelable), s.detail = r.detail) : s.initEvent(t, !1, !1)), e.dispatchEvent(s);
}
function S1(e, t) {
  return function() {
    return af(this, e, t);
  };
}
function w1(e, t) {
  return function() {
    return af(this, e, t.apply(this, arguments));
  };
}
function _1(e, t) {
  return this.each((typeof t == "function" ? w1 : S1)(e, t));
}
function* B1() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, o = i.length, a; s < o; ++s)
      (a = i[s]) && (yield a);
}
var v1 = [null];
function ze(e, t) {
  this._groups = e, this._parents = t;
}
function L1() {
  return this;
}
ze.prototype = {
  constructor: ze,
  select: K0,
  selectAll: eb,
  selectChild: ab,
  selectChildren: cb,
  filter: ub,
  data: yb,
  enter: db,
  exit: xb,
  join: bb,
  merge: kb,
  selection: L1,
  order: Tb,
  sort: Sb,
  call: _b,
  nodes: Bb,
  node: vb,
  size: Lb,
  empty: Fb,
  each: Ab,
  attr: Ib,
  style: zb,
  property: Yb,
  classed: Kb,
  text: t1,
  html: s1,
  raise: a1,
  lower: l1,
  append: h1,
  insert: u1,
  remove: f1,
  clone: m1,
  datum: y1,
  on: T1,
  dispatch: _1,
  [Symbol.iterator]: B1
};
function Ot(e) {
  return typeof e == "string" ? new ze([[document.querySelector(e)]], [document.documentElement]) : new ze([[e]], v1);
}
var F1 = 0;
function mc() {
  this._ = "@" + (++F1).toString(36);
}
mc.prototype = {
  constructor: mc,
  get: function(e) {
    for (var t = this._; !(t in e); ) if (!(e = e.parentNode)) return;
    return e[t];
  },
  set: function(e, t) {
    return e[this._] = t;
  },
  remove: function(e) {
    return this._ in e && delete e[this._];
  },
  toString: function() {
    return this._;
  }
};
const ks = Math.PI, On = 2 * ks, Kr = 1e-6, A1 = On - Kr;
function nf(e) {
  this._ += e[0];
  for (let t = 1, r = e.length; t < r; ++t)
    this._ += arguments[t] + e[t];
}
function E1(e) {
  let t = Math.floor(e);
  if (!(t >= 0)) throw new Error(`invalid digits: ${e}`);
  if (t > 15) return nf;
  const r = 10 ** t;
  return function(i) {
    this._ += i[0];
    for (let s = 1, o = i.length; s < o; ++s)
      this._ += Math.round(arguments[s] * r) / r + i[s];
  };
}
function lf(e, t, r, i) {
  return e === r && t === i;
}
function M1(e) {
  const t = Math.floor(e);
  if (!(t <= 15)) return lf;
  const r = 10 ** t, i = function(s) {
    return Math.round(s * r);
  };
  return function(s, o, a, n) {
    return i(s) === i(a) && i(o) === i(n);
  };
}
class $1 {
  constructor(t) {
    this._x0 = this._y0 = // start of current subpath
    this._x1 = this._y1 = null, this._ = "", this._append = t == null ? nf : E1(t), this._equal = t == null ? lf : M1(t);
  }
  moveTo(t, r) {
    this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +r}`;
  }
  closePath() {
    this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
  }
  lineTo(t, r) {
    this._append`L${this._x1 = +t},${this._y1 = +r}`;
  }
  quadraticCurveTo(t, r, i, s) {
    this._append`Q${+t},${+r},${this._x1 = +i},${this._y1 = +s}`;
  }
  bezierCurveTo(t, r, i, s, o, a) {
    this._append`C${+t},${+r},${+i},${+s},${this._x1 = +o},${this._y1 = +a}`;
  }
  arcTo(t, r, i, s, o) {
    if (t = +t, r = +r, i = +i, s = +s, o = +o, o < 0) throw new Error(`negative radius: ${o}`);
    let a = this._x1, n = this._y1, l = i - t, c = s - r, h = a - t, u = n - r, d = h * h + u * u;
    if (this._x1 === null)
      this._append`M${this._x1 = t},${this._y1 = r}`;
    else if (d > Kr) if (!(Math.abs(u * l - c * h) > Kr) || !o)
      this._append`L${this._x1 = t},${this._y1 = r}`;
    else {
      let f = i - a, m = s - n, y = l * l + c * c, C = f * f + m * m, x = Math.sqrt(y), b = Math.sqrt(d), T = o * Math.tan((ks - Math.acos((y + d - C) / (2 * x * b))) / 2), _ = T / b, B = T / x;
      Math.abs(_ - 1) > Kr && this._append`L${t + _ * h},${r + _ * u}`, this._append`A${o},${o},0,0,${+(u * f > h * m)},${this._x1 = t + B * l},${this._y1 = r + B * c}`;
    }
  }
  arc(t, r, i, s, o, a) {
    if (t = +t, r = +r, i = +i, a = !!a, i < 0) throw new Error(`negative radius: ${i}`);
    let n = i * Math.cos(s), l = i * Math.sin(s), c = t + n, h = r + l, u = 1 ^ a, d = a ? s - o : o - s;
    if (this._x1 === null ? this._append`M${c},${h}` : (Math.abs(this._x1 - c) > Kr || Math.abs(this._y1 - h) > Kr) && this._append`L${c},${h}`, !!i) {
      if (d < 0 && (d = d % On + On), d > A1)
        this._append`A${i},${i},0,1,${u},${t - n},${r - l}A${i},${i},0,1,${u},${this._x1 = c},${this._y1 = h}`;
      else if (d > Kr) {
        const f = t + i * Math.cos(o), m = r + i * Math.sin(o);
        if (d >= ks && this._equal(c, h, f, m)) {
          d /= 2;
          let y = s + d;
          this._append`A${i},${i},0,${+(d >= ks)},${u},${t + i * Math.cos(y)},${r + i * Math.sin(y)}`;
        }
        this._append`A${i},${i},0,${+(d >= ks)},${u},${this._x1 = f},${this._y1 = m}`;
      }
    }
  }
  rect(t, r, i, s) {
    this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +r}h${i = +i}v${+s}h${-i}Z`;
  }
  toString() {
    return this._;
  }
}
function oe(e) {
  return function() {
    return e;
  };
}
const yc = Math.abs, ye = Math.atan2, Yr = Math.cos, O1 = Math.max, Pa = Math.min, Ze = Math.sin, Ai = Math.sqrt, be = 1e-12, Is = Math.PI, Ro = Is / 2, wo = 2 * Is;
function D1(e) {
  return e > 1 ? 0 : e < -1 ? Is : Math.acos(e);
}
function Cc(e) {
  return e >= 1 ? Ro : e <= -1 ? -Ro : Math.asin(e);
}
function hf(e) {
  let t = 3;
  return e.digits = function(r) {
    if (!arguments.length) return t;
    if (r == null)
      t = null;
    else {
      const i = Math.floor(r);
      if (!(i >= 0)) throw new RangeError(`invalid digits: ${r}`);
      t = i;
    }
    return e;
  }, () => new $1(t);
}
function P1(e) {
  return e.innerRadius;
}
function I1(e) {
  return e.outerRadius;
}
function R1(e) {
  return e.startAngle;
}
function N1(e) {
  return e.endAngle;
}
function q1(e) {
  return e && e.padAngle;
}
function z1(e, t, r, i, s, o, a, n) {
  var l = r - e, c = i - t, h = a - s, u = n - o, d = u * l - h * c;
  if (!(d * d < be))
    return d = (h * (t - o) - u * (e - s)) / d, [e + d * l, t + d * c];
}
function ao(e, t, r, i, s, o, a) {
  var n = e - r, l = t - i, c = (a ? o : -o) / Ai(n * n + l * l), h = c * l, u = -c * n, d = e + h, f = t + u, m = r + h, y = i + u, C = (d + m) / 2, x = (f + y) / 2, b = m - d, T = y - f, _ = b * b + T * T, B = s - o, A = d * y - m * f, E = (T < 0 ? -1 : 1) * Ai(O1(0, B * B * _ - A * A)), F = (A * T - b * E) / _, Y = (-A * b - T * E) / _, W = (A * T + b * E) / _, R = (-A * b + T * E) / _, Q = F - C, D = Y - x, L = W - C, O = R - x;
  return Q * Q + D * D > L * L + O * O && (F = W, Y = R), {
    cx: F,
    cy: Y,
    x01: -h,
    y01: -u,
    x11: F * (s / B - 1),
    y11: Y * (s / B - 1)
  };
}
function UE() {
  var e = P1, t = I1, r = oe(0), i = null, s = R1, o = N1, a = q1, n = null, l = hf(c);
  function c() {
    var h, u, d = +e.apply(this, arguments), f = +t.apply(this, arguments), m = s.apply(this, arguments) - Ro, y = o.apply(this, arguments) - Ro, C = yc(y - m), x = y > m;
    if (n || (n = h = l()), f < d && (u = f, f = d, d = u), !(f > be)) n.moveTo(0, 0);
    else if (C > wo - be)
      n.moveTo(f * Yr(m), f * Ze(m)), n.arc(0, 0, f, m, y, !x), d > be && (n.moveTo(d * Yr(y), d * Ze(y)), n.arc(0, 0, d, y, m, x));
    else {
      var b = m, T = y, _ = m, B = y, A = C, E = C, F = a.apply(this, arguments) / 2, Y = F > be && (i ? +i.apply(this, arguments) : Ai(d * d + f * f)), W = Pa(yc(f - d) / 2, +r.apply(this, arguments)), R = W, Q = W, D, L;
      if (Y > be) {
        var O = Cc(Y / d * Ze(F)), v = Cc(Y / f * Ze(F));
        (A -= O * 2) > be ? (O *= x ? 1 : -1, _ += O, B -= O) : (A = 0, _ = B = (m + y) / 2), (E -= v * 2) > be ? (v *= x ? 1 : -1, b += v, T -= v) : (E = 0, b = T = (m + y) / 2);
      }
      var z = f * Yr(b), P = f * Ze(b), it = d * Yr(B), J = d * Ze(B);
      if (W > be) {
        var Ct = f * Yr(T), Bt = f * Ze(T), pt = d * Yr(_), at = d * Ze(_), rt;
        if (C < Is)
          if (rt = z1(z, P, pt, at, Ct, Bt, it, J)) {
            var ot = z - rt[0], lt = P - rt[1], wt = Ct - rt[0], mt = Bt - rt[1], $t = 1 / Ze(D1((ot * wt + lt * mt) / (Ai(ot * ot + lt * lt) * Ai(wt * wt + mt * mt))) / 2), _t = Ai(rt[0] * rt[0] + rt[1] * rt[1]);
            R = Pa(W, (d - _t) / ($t - 1)), Q = Pa(W, (f - _t) / ($t + 1));
          } else
            R = Q = 0;
      }
      E > be ? Q > be ? (D = ao(pt, at, z, P, f, Q, x), L = ao(Ct, Bt, it, J, f, Q, x), n.moveTo(D.cx + D.x01, D.cy + D.y01), Q < W ? n.arc(D.cx, D.cy, Q, ye(D.y01, D.x01), ye(L.y01, L.x01), !x) : (n.arc(D.cx, D.cy, Q, ye(D.y01, D.x01), ye(D.y11, D.x11), !x), n.arc(0, 0, f, ye(D.cy + D.y11, D.cx + D.x11), ye(L.cy + L.y11, L.cx + L.x11), !x), n.arc(L.cx, L.cy, Q, ye(L.y11, L.x11), ye(L.y01, L.x01), !x))) : (n.moveTo(z, P), n.arc(0, 0, f, b, T, !x)) : n.moveTo(z, P), !(d > be) || !(A > be) ? n.lineTo(it, J) : R > be ? (D = ao(it, J, Ct, Bt, d, -R, x), L = ao(z, P, pt, at, d, -R, x), n.lineTo(D.cx + D.x01, D.cy + D.y01), R < W ? n.arc(D.cx, D.cy, R, ye(D.y01, D.x01), ye(L.y01, L.x01), !x) : (n.arc(D.cx, D.cy, R, ye(D.y01, D.x01), ye(D.y11, D.x11), !x), n.arc(0, 0, d, ye(D.cy + D.y11, D.cx + D.x11), ye(L.cy + L.y11, L.cx + L.x11), x), n.arc(L.cx, L.cy, R, ye(L.y11, L.x11), ye(L.y01, L.x01), !x))) : n.arc(0, 0, d, B, _, x);
    }
    if (n.closePath(), h) return n = null, h + "" || null;
  }
  return c.centroid = function() {
    var h = (+e.apply(this, arguments) + +t.apply(this, arguments)) / 2, u = (+s.apply(this, arguments) + +o.apply(this, arguments)) / 2 - Is / 2;
    return [Yr(u) * h, Ze(u) * h];
  }, c.innerRadius = function(h) {
    return arguments.length ? (e = typeof h == "function" ? h : oe(+h), c) : e;
  }, c.outerRadius = function(h) {
    return arguments.length ? (t = typeof h == "function" ? h : oe(+h), c) : t;
  }, c.cornerRadius = function(h) {
    return arguments.length ? (r = typeof h == "function" ? h : oe(+h), c) : r;
  }, c.padRadius = function(h) {
    return arguments.length ? (i = h == null ? null : typeof h == "function" ? h : oe(+h), c) : i;
  }, c.startAngle = function(h) {
    return arguments.length ? (s = typeof h == "function" ? h : oe(+h), c) : s;
  }, c.endAngle = function(h) {
    return arguments.length ? (o = typeof h == "function" ? h : oe(+h), c) : o;
  }, c.padAngle = function(h) {
    return arguments.length ? (a = typeof h == "function" ? h : oe(+h), c) : a;
  }, c.context = function(h) {
    return arguments.length ? (n = h ?? null, c) : n;
  }, c;
}
function cf(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function uf(e) {
  this._context = e;
}
uf.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
      // falls through
      default:
        this._context.lineTo(e, t);
        break;
    }
  }
};
function Es(e) {
  return new uf(e);
}
function W1(e) {
  return e[0];
}
function H1(e) {
  return e[1];
}
function j1(e, t) {
  var r = oe(!0), i = null, s = Es, o = null, a = hf(n);
  e = typeof e == "function" ? e : e === void 0 ? W1 : oe(e), t = typeof t == "function" ? t : t === void 0 ? H1 : oe(t);
  function n(l) {
    var c, h = (l = cf(l)).length, u, d = !1, f;
    for (i == null && (o = s(f = a())), c = 0; c <= h; ++c)
      !(c < h && r(u = l[c], c, l)) === d && ((d = !d) ? o.lineStart() : o.lineEnd()), d && o.point(+e(u, c, l), +t(u, c, l));
    if (f) return o = null, f + "" || null;
  }
  return n.x = function(l) {
    return arguments.length ? (e = typeof l == "function" ? l : oe(+l), n) : e;
  }, n.y = function(l) {
    return arguments.length ? (t = typeof l == "function" ? l : oe(+l), n) : t;
  }, n.defined = function(l) {
    return arguments.length ? (r = typeof l == "function" ? l : oe(!!l), n) : r;
  }, n.curve = function(l) {
    return arguments.length ? (s = l, i != null && (o = s(i)), n) : s;
  }, n.context = function(l) {
    return arguments.length ? (l == null ? i = o = null : o = s(i = l), n) : i;
  }, n;
}
function U1(e, t) {
  return t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
function Y1(e) {
  return e;
}
function YE() {
  var e = Y1, t = U1, r = null, i = oe(0), s = oe(wo), o = oe(0);
  function a(n) {
    var l, c = (n = cf(n)).length, h, u, d = 0, f = new Array(c), m = new Array(c), y = +i.apply(this, arguments), C = Math.min(wo, Math.max(-wo, s.apply(this, arguments) - y)), x, b = Math.min(Math.abs(C) / c, o.apply(this, arguments)), T = b * (C < 0 ? -1 : 1), _;
    for (l = 0; l < c; ++l)
      (_ = m[f[l] = l] = +e(n[l], l, n)) > 0 && (d += _);
    for (t != null ? f.sort(function(B, A) {
      return t(m[B], m[A]);
    }) : r != null && f.sort(function(B, A) {
      return r(n[B], n[A]);
    }), l = 0, u = d ? (C - c * T) / d : 0; l < c; ++l, y = x)
      h = f[l], _ = m[h], x = y + (_ > 0 ? _ * u : 0) + T, m[h] = {
        data: n[h],
        index: l,
        value: _,
        startAngle: y,
        endAngle: x,
        padAngle: b
      };
    return m;
  }
  return a.value = function(n) {
    return arguments.length ? (e = typeof n == "function" ? n : oe(+n), a) : e;
  }, a.sortValues = function(n) {
    return arguments.length ? (t = n, r = null, a) : t;
  }, a.sort = function(n) {
    return arguments.length ? (r = n, t = null, a) : r;
  }, a.startAngle = function(n) {
    return arguments.length ? (i = typeof n == "function" ? n : oe(+n), a) : i;
  }, a.endAngle = function(n) {
    return arguments.length ? (s = typeof n == "function" ? n : oe(+n), a) : s;
  }, a.padAngle = function(n) {
    return arguments.length ? (o = typeof n == "function" ? n : oe(+n), a) : o;
  }, a;
}
class df {
  constructor(t, r) {
    this._context = t, this._x = r;
  }
  areaStart() {
    this._line = 0;
  }
  areaEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  }
  point(t, r) {
    switch (t = +t, r = +r, this._point) {
      case 0: {
        this._point = 1, this._line ? this._context.lineTo(t, r) : this._context.moveTo(t, r);
        break;
      }
      case 1:
        this._point = 2;
      // falls through
      default: {
        this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + t) / 2, this._y0, this._x0, r, t, r) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + r) / 2, t, this._y0, t, r);
        break;
      }
    }
    this._x0 = t, this._y0 = r;
  }
}
function ff(e) {
  return new df(e, !0);
}
function pf(e) {
  return new df(e, !1);
}
function Pr() {
}
function No(e, t, r) {
  e._context.bezierCurveTo(
    (2 * e._x0 + e._x1) / 3,
    (2 * e._y0 + e._y1) / 3,
    (e._x0 + 2 * e._x1) / 3,
    (e._y0 + 2 * e._y1) / 3,
    (e._x0 + 4 * e._x1 + t) / 6,
    (e._y0 + 4 * e._y1 + r) / 6
  );
}
function ra(e) {
  this._context = e;
}
ra.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 3:
        No(this, this._x1, this._y1);
      // falls through
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
      // falls through
      default:
        No(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function Dn(e) {
  return new ra(e);
}
function gf(e) {
  this._context = e;
}
gf.prototype = {
  areaStart: Pr,
  areaEnd: Pr,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1: {
        this._context.moveTo(this._x2, this._y2), this._context.closePath();
        break;
      }
      case 2: {
        this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
        break;
      }
      case 3: {
        this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4);
        break;
      }
    }
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._x2 = e, this._y2 = t;
        break;
      case 1:
        this._point = 2, this._x3 = e, this._y3 = t;
        break;
      case 2:
        this._point = 3, this._x4 = e, this._y4 = t, this._context.moveTo((this._x0 + 4 * this._x1 + e) / 6, (this._y0 + 4 * this._y1 + t) / 6);
        break;
      default:
        No(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function G1(e) {
  return new gf(e);
}
function mf(e) {
  this._context = e;
}
mf.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        var r = (this._x0 + 4 * this._x1 + e) / 6, i = (this._y0 + 4 * this._y1 + t) / 6;
        this._line ? this._context.lineTo(r, i) : this._context.moveTo(r, i);
        break;
      case 3:
        this._point = 4;
      // falls through
      default:
        No(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function X1(e) {
  return new mf(e);
}
function yf(e, t) {
  this._basis = new ra(e), this._beta = t;
}
yf.prototype = {
  lineStart: function() {
    this._x = [], this._y = [], this._basis.lineStart();
  },
  lineEnd: function() {
    var e = this._x, t = this._y, r = e.length - 1;
    if (r > 0)
      for (var i = e[0], s = t[0], o = e[r] - i, a = t[r] - s, n = -1, l; ++n <= r; )
        l = n / r, this._basis.point(
          this._beta * e[n] + (1 - this._beta) * (i + l * o),
          this._beta * t[n] + (1 - this._beta) * (s + l * a)
        );
    this._x = this._y = null, this._basis.lineEnd();
  },
  point: function(e, t) {
    this._x.push(+e), this._y.push(+t);
  }
};
var V1 = (function e(t) {
  function r(i) {
    return t === 1 ? new ra(i) : new yf(i, t);
  }
  return r.beta = function(i) {
    return e(+i);
  }, r;
})(0.85);
function qo(e, t, r) {
  e._context.bezierCurveTo(
    e._x1 + e._k * (e._x2 - e._x0),
    e._y1 + e._k * (e._y2 - e._y0),
    e._x2 + e._k * (e._x1 - t),
    e._y2 + e._k * (e._y1 - r),
    e._x2,
    e._y2
  );
}
function xl(e, t) {
  this._context = e, this._k = (1 - t) / 6;
}
xl.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x2, this._y2);
        break;
      case 3:
        qo(this, this._x1, this._y1);
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2, this._x1 = e, this._y1 = t;
        break;
      case 2:
        this._point = 3;
      // falls through
      default:
        qo(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
var Cf = (function e(t) {
  function r(i) {
    return new xl(i, t);
  }
  return r.tension = function(i) {
    return e(+i);
  }, r;
})(0);
function bl(e, t) {
  this._context = e, this._k = (1 - t) / 6;
}
bl.prototype = {
  areaStart: Pr,
  areaEnd: Pr,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1: {
        this._context.moveTo(this._x3, this._y3), this._context.closePath();
        break;
      }
      case 2: {
        this._context.lineTo(this._x3, this._y3), this._context.closePath();
        break;
      }
      case 3: {
        this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
        break;
      }
    }
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._x3 = e, this._y3 = t;
        break;
      case 1:
        this._point = 2, this._context.moveTo(this._x4 = e, this._y4 = t);
        break;
      case 2:
        this._point = 3, this._x5 = e, this._y5 = t;
        break;
      default:
        qo(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
var K1 = (function e(t) {
  function r(i) {
    return new bl(i, t);
  }
  return r.tension = function(i) {
    return e(+i);
  }, r;
})(0);
function kl(e, t) {
  this._context = e, this._k = (1 - t) / 6;
}
kl.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
        break;
      case 3:
        this._point = 4;
      // falls through
      default:
        qo(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
var Z1 = (function e(t) {
  function r(i) {
    return new kl(i, t);
  }
  return r.tension = function(i) {
    return e(+i);
  }, r;
})(0);
function Tl(e, t, r) {
  var i = e._x1, s = e._y1, o = e._x2, a = e._y2;
  if (e._l01_a > be) {
    var n = 2 * e._l01_2a + 3 * e._l01_a * e._l12_a + e._l12_2a, l = 3 * e._l01_a * (e._l01_a + e._l12_a);
    i = (i * n - e._x0 * e._l12_2a + e._x2 * e._l01_2a) / l, s = (s * n - e._y0 * e._l12_2a + e._y2 * e._l01_2a) / l;
  }
  if (e._l23_a > be) {
    var c = 2 * e._l23_2a + 3 * e._l23_a * e._l12_a + e._l12_2a, h = 3 * e._l23_a * (e._l23_a + e._l12_a);
    o = (o * c + e._x1 * e._l23_2a - t * e._l12_2a) / h, a = (a * c + e._y1 * e._l23_2a - r * e._l12_2a) / h;
  }
  e._context.bezierCurveTo(i, s, o, a, e._x2, e._y2);
}
function xf(e, t) {
  this._context = e, this._alpha = t;
}
xf.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x2, this._y2);
        break;
      case 3:
        this.point(this._x2, this._y2);
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    if (e = +e, t = +t, this._point) {
      var r = this._x2 - e, i = this._y2 - t;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(r * r + i * i, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
      // falls through
      default:
        Tl(this, e, t);
        break;
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
var bf = (function e(t) {
  function r(i) {
    return t ? new xf(i, t) : new xl(i, 0);
  }
  return r.alpha = function(i) {
    return e(+i);
  }, r;
})(0.5);
function kf(e, t) {
  this._context = e, this._alpha = t;
}
kf.prototype = {
  areaStart: Pr,
  areaEnd: Pr,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1: {
        this._context.moveTo(this._x3, this._y3), this._context.closePath();
        break;
      }
      case 2: {
        this._context.lineTo(this._x3, this._y3), this._context.closePath();
        break;
      }
      case 3: {
        this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
        break;
      }
    }
  },
  point: function(e, t) {
    if (e = +e, t = +t, this._point) {
      var r = this._x2 - e, i = this._y2 - t;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(r * r + i * i, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1, this._x3 = e, this._y3 = t;
        break;
      case 1:
        this._point = 2, this._context.moveTo(this._x4 = e, this._y4 = t);
        break;
      case 2:
        this._point = 3, this._x5 = e, this._y5 = t;
        break;
      default:
        Tl(this, e, t);
        break;
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
var Q1 = (function e(t) {
  function r(i) {
    return t ? new kf(i, t) : new bl(i, 0);
  }
  return r.alpha = function(i) {
    return e(+i);
  }, r;
})(0.5);
function Tf(e, t) {
  this._context = e, this._alpha = t;
}
Tf.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    if (e = +e, t = +t, this._point) {
      var r = this._x2 - e, i = this._y2 - t;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(r * r + i * i, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
        break;
      case 3:
        this._point = 4;
      // falls through
      default:
        Tl(this, e, t);
        break;
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
var J1 = (function e(t) {
  function r(i) {
    return t ? new Tf(i, t) : new kl(i, 0);
  }
  return r.alpha = function(i) {
    return e(+i);
  }, r;
})(0.5);
function Sf(e) {
  this._context = e;
}
Sf.prototype = {
  areaStart: Pr,
  areaEnd: Pr,
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    this._point && this._context.closePath();
  },
  point: function(e, t) {
    e = +e, t = +t, this._point ? this._context.lineTo(e, t) : (this._point = 1, this._context.moveTo(e, t));
  }
};
function tk(e) {
  return new Sf(e);
}
function xc(e) {
  return e < 0 ? -1 : 1;
}
function bc(e, t, r) {
  var i = e._x1 - e._x0, s = t - e._x1, o = (e._y1 - e._y0) / (i || s < 0 && -0), a = (r - e._y1) / (s || i < 0 && -0), n = (o * s + a * i) / (i + s);
  return (xc(o) + xc(a)) * Math.min(Math.abs(o), Math.abs(a), 0.5 * Math.abs(n)) || 0;
}
function kc(e, t) {
  var r = e._x1 - e._x0;
  return r ? (3 * (e._y1 - e._y0) / r - t) / 2 : t;
}
function Ia(e, t, r) {
  var i = e._x0, s = e._y0, o = e._x1, a = e._y1, n = (o - i) / 3;
  e._context.bezierCurveTo(i + n, s + n * t, o - n, a - n * r, o, a);
}
function zo(e) {
  this._context = e;
}
zo.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
      case 3:
        Ia(this, this._t0, kc(this, this._t0));
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    var r = NaN;
    if (e = +e, t = +t, !(e === this._x1 && t === this._y1)) {
      switch (this._point) {
        case 0:
          this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3, Ia(this, kc(this, r = bc(this, e, t)), r);
          break;
        default:
          Ia(this, this._t0, r = bc(this, e, t));
          break;
      }
      this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t, this._t0 = r;
    }
  }
};
function wf(e) {
  this._context = new _f(e);
}
(wf.prototype = Object.create(zo.prototype)).point = function(e, t) {
  zo.prototype.point.call(this, t, e);
};
function _f(e) {
  this._context = e;
}
_f.prototype = {
  moveTo: function(e, t) {
    this._context.moveTo(t, e);
  },
  closePath: function() {
    this._context.closePath();
  },
  lineTo: function(e, t) {
    this._context.lineTo(t, e);
  },
  bezierCurveTo: function(e, t, r, i, s, o) {
    this._context.bezierCurveTo(t, e, i, r, o, s);
  }
};
function Bf(e) {
  return new zo(e);
}
function vf(e) {
  return new wf(e);
}
function Lf(e) {
  this._context = e;
}
Lf.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = [], this._y = [];
  },
  lineEnd: function() {
    var e = this._x, t = this._y, r = e.length;
    if (r)
      if (this._line ? this._context.lineTo(e[0], t[0]) : this._context.moveTo(e[0], t[0]), r === 2)
        this._context.lineTo(e[1], t[1]);
      else
        for (var i = Tc(e), s = Tc(t), o = 0, a = 1; a < r; ++o, ++a)
          this._context.bezierCurveTo(i[0][o], s[0][o], i[1][o], s[1][o], e[a], t[a]);
    (this._line || this._line !== 0 && r === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
  },
  point: function(e, t) {
    this._x.push(+e), this._y.push(+t);
  }
};
function Tc(e) {
  var t, r = e.length - 1, i, s = new Array(r), o = new Array(r), a = new Array(r);
  for (s[0] = 0, o[0] = 2, a[0] = e[0] + 2 * e[1], t = 1; t < r - 1; ++t) s[t] = 1, o[t] = 4, a[t] = 4 * e[t] + 2 * e[t + 1];
  for (s[r - 1] = 2, o[r - 1] = 7, a[r - 1] = 8 * e[r - 1] + e[r], t = 1; t < r; ++t) i = s[t] / o[t - 1], o[t] -= i, a[t] -= i * a[t - 1];
  for (s[r - 1] = a[r - 1] / o[r - 1], t = r - 2; t >= 0; --t) s[t] = (a[t] - s[t + 1]) / o[t];
  for (o[r - 1] = (e[r] + s[r - 1]) / 2, t = 0; t < r - 1; ++t) o[t] = 2 * e[t + 1] - s[t + 1];
  return [s, o];
}
function Ff(e) {
  return new Lf(e);
}
function ia(e, t) {
  this._context = e, this._t = t;
}
ia.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = this._y = NaN, this._point = 0;
  },
  lineEnd: function() {
    0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line);
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
      // falls through
      default: {
        if (this._t <= 0)
          this._context.lineTo(this._x, t), this._context.lineTo(e, t);
        else {
          var r = this._x * (1 - this._t) + e * this._t;
          this._context.lineTo(r, this._y), this._context.lineTo(r, t);
        }
        break;
      }
    }
    this._x = e, this._y = t;
  }
};
function Af(e) {
  return new ia(e, 0.5);
}
function Ef(e) {
  return new ia(e, 0);
}
function Mf(e) {
  return new ia(e, 1);
}
var ek = /* @__PURE__ */ p((e) => {
  const { securityLevel: t } = Rt();
  let r = Ot("body");
  if (t === "sandbox") {
    const o = Ot(`#i${e}`).node()?.contentDocument ?? document;
    r = Ot(o.body);
  }
  return r.select(`#${e}`);
}, "selectSvgElement"), rk = /* @__PURE__ */ p((e) => {
  const { handDrawnSeed: t } = Rt();
  return {
    fill: e,
    hachureAngle: 120,
    // angle of hachure,
    hachureGap: 4,
    fillWeight: 2,
    roughness: 0.7,
    stroke: e,
    seed: t
  };
}, "solidStateFill"), ik = /* @__PURE__ */ p((e) => Array.isArray(e) ? e : e ? e.split(";").map((t) => t.trim()).filter(Boolean) : [], "normalizeStyleList"), rs = /* @__PURE__ */ p((e) => {
  const t = sk([
    ...e.cssCompiledStyles || [],
    ...e.cssStyles || [],
    ...ik(e.labelStyle)
  ]);
  return { stylesMap: t, stylesArray: [...t] };
}, "compileStyles"), sk = /* @__PURE__ */ p((e) => {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r) => {
    const [i, s] = r.split(":");
    t.set(i.trim(), s?.trim());
  }), t;
}, "styles2Map"), $f = /* @__PURE__ */ p((e) => e === "color" || e === "font-size" || e === "font-family" || e === "font-weight" || e === "font-style" || e === "text-decoration" || e === "text-align" || e === "text-transform" || e === "line-height" || e === "letter-spacing" || e === "word-spacing" || e === "text-shadow" || e === "text-overflow" || e === "white-space" || e === "word-wrap" || e === "word-break" || e === "overflow-wrap" || e === "hyphens", "isLabelStyle"), bt = /* @__PURE__ */ p((e) => {
  const { stylesArray: t } = rs(e), r = [], i = [], s = [], o = [];
  return t.forEach((a) => {
    const n = a[0];
    $f(n) ? r.push(a.join(":") + " !important") : (i.push(a.join(":") + " !important"), n.includes("stroke") && s.push(a.join(":") + " !important"), n === "fill" && o.push(a.join(":") + " !important"));
  }), {
    labelStyles: r.join(";"),
    nodeStyles: i.join(";"),
    stylesArray: t,
    borderStyles: s,
    backgroundStyles: o
  };
}, "styles2String"), gt = /* @__PURE__ */ p((e, t) => {
  const { themeVariables: r, handDrawnSeed: i } = Rt(), { nodeBorder: s, mainBkg: o } = r, { stylesMap: a } = rs(e);
  return Object.assign(
    {
      roughness: 0.7,
      fill: a.get("fill") || o,
      fillStyle: "hachure",
      // solid fill
      fillWeight: 4,
      hachureGap: 5.2,
      stroke: a.get("stroke") || s,
      seed: i,
      strokeWidth: a.get("stroke-width")?.replace("px", "") || 1.3,
      fillLineDash: [0, 0],
      strokeLineDash: ok(a.get("stroke-dasharray"))
    },
    t
  );
}, "userNodeOverrides"), ok = /* @__PURE__ */ p((e) => {
  if (!e)
    return [0, 0];
  const t = e.trim().split(/\s+/).map(Number);
  if (t.length === 1) {
    const s = isNaN(t[0]) ? 0 : t[0];
    return [s, s];
  }
  const r = isNaN(t[0]) ? 0 : t[0], i = isNaN(t[1]) ? 0 : t[1];
  return [r, i];
}, "getStrokeDashArray");
const ak = Object.freeze({
  left: 0,
  top: 0,
  width: 16,
  height: 16
}), Wo = Object.freeze({
  rotate: 0,
  vFlip: !1,
  hFlip: !1
}), Of = Object.freeze({
  ...ak,
  ...Wo
}), nk = Object.freeze({
  ...Of,
  body: "",
  hidden: !1
}), lk = Object.freeze({
  width: null,
  height: null
}), hk = Object.freeze({
  ...lk,
  ...Wo
}), ck = (e, t, r, i = "") => {
  const s = e.split(":");
  if (e.slice(0, 1) === "@") {
    if (s.length < 2 || s.length > 3) return null;
    i = s.shift().slice(1);
  }
  if (s.length > 3 || !s.length) return null;
  if (s.length > 1) {
    const n = s.pop(), l = s.pop(), c = {
      provider: s.length > 0 ? s[0] : i,
      prefix: l,
      name: n
    };
    return Ra(c) ? c : null;
  }
  const o = s[0], a = o.split("-");
  if (a.length > 1) {
    const n = {
      provider: i,
      prefix: a.shift(),
      name: a.join("-")
    };
    return Ra(n) ? n : null;
  }
  if (r && i === "") {
    const n = {
      provider: i,
      prefix: "",
      name: o
    };
    return Ra(n, r) ? n : null;
  }
  return null;
}, Ra = (e, t) => e ? !!((t && e.prefix === "" || e.prefix) && e.name) : !1;
function uk(e, t) {
  const r = {};
  !e.hFlip != !t.hFlip && (r.hFlip = !0), !e.vFlip != !t.vFlip && (r.vFlip = !0);
  const i = ((e.rotate || 0) + (t.rotate || 0)) % 4;
  return i && (r.rotate = i), r;
}
function Sc(e, t) {
  const r = uk(e, t);
  for (const i in nk) i in Wo ? i in e && !(i in r) && (r[i] = Wo[i]) : i in t ? r[i] = t[i] : i in e && (r[i] = e[i]);
  return r;
}
function dk(e, t) {
  const r = e.icons, i = e.aliases || /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ Object.create(null);
  function o(a) {
    if (r[a]) return s[a] = [];
    if (!(a in s)) {
      s[a] = null;
      const n = i[a] && i[a].parent, l = n && o(n);
      l && (s[a] = [n].concat(l));
    }
    return s[a];
  }
  return (t || Object.keys(r).concat(Object.keys(i))).forEach(o), s;
}
function wc(e, t, r) {
  const i = e.icons, s = e.aliases || /* @__PURE__ */ Object.create(null);
  let o = {};
  function a(n) {
    o = Sc(i[n] || s[n], o);
  }
  return a(t), r.forEach(a), Sc(e, o);
}
function fk(e, t) {
  if (e.icons[t]) return wc(e, t, []);
  const r = dk(e, [t])[t];
  return r ? wc(e, t, r) : null;
}
const pk = /(-?[0-9.]*[0-9]+[0-9.]*)/g, gk = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function _c(e, t, r) {
  if (t === 1) return e;
  if (r = r || 100, typeof e == "number") return Math.ceil(e * t * r) / r;
  if (typeof e != "string") return e;
  const i = e.split(pk);
  if (i === null || !i.length) return e;
  const s = [];
  let o = i.shift(), a = gk.test(o);
  for (; ; ) {
    if (a) {
      const n = parseFloat(o);
      isNaN(n) ? s.push(o) : s.push(Math.ceil(n * t * r) / r);
    } else s.push(o);
    if (o = i.shift(), o === void 0) return s.join("");
    a = !a;
  }
}
function mk(e, t = "defs") {
  let r = "";
  const i = e.indexOf("<" + t);
  for (; i >= 0; ) {
    const s = e.indexOf(">", i), o = e.indexOf("</" + t);
    if (s === -1 || o === -1) break;
    const a = e.indexOf(">", o);
    if (a === -1) break;
    r += e.slice(s + 1, o).trim(), e = e.slice(0, i).trim() + e.slice(a + 1);
  }
  return {
    defs: r,
    content: e
  };
}
function yk(e, t) {
  return e ? "<defs>" + e + "</defs>" + t : t;
}
function Ck(e, t, r) {
  const i = mk(e);
  return yk(i.defs, t + i.content + r);
}
const xk = (e) => e === "unset" || e === "undefined" || e === "none";
function bk(e, t) {
  const r = {
    ...Of,
    ...e
  }, i = {
    ...hk,
    ...t
  }, s = {
    left: r.left,
    top: r.top,
    width: r.width,
    height: r.height
  };
  let o = r.body;
  [r, i].forEach((y) => {
    const C = [], x = y.hFlip, b = y.vFlip;
    let T = y.rotate;
    x ? b ? T += 2 : (C.push("translate(" + (s.width + s.left).toString() + " " + (0 - s.top).toString() + ")"), C.push("scale(-1 1)"), s.top = s.left = 0) : b && (C.push("translate(" + (0 - s.left).toString() + " " + (s.height + s.top).toString() + ")"), C.push("scale(1 -1)"), s.top = s.left = 0);
    let _;
    switch (T < 0 && (T -= Math.floor(T / 4) * 4), T = T % 4, T) {
      case 1:
        _ = s.height / 2 + s.top, C.unshift("rotate(90 " + _.toString() + " " + _.toString() + ")");
        break;
      case 2:
        C.unshift("rotate(180 " + (s.width / 2 + s.left).toString() + " " + (s.height / 2 + s.top).toString() + ")");
        break;
      case 3:
        _ = s.width / 2 + s.left, C.unshift("rotate(-90 " + _.toString() + " " + _.toString() + ")");
    }
    T % 2 === 1 && (s.left !== s.top && (_ = s.left, s.left = s.top, s.top = _), s.width !== s.height && (_ = s.width, s.width = s.height, s.height = _)), C.length && (o = Ck(o, '<g transform="' + C.join(" ") + '">', "</g>"));
  });
  const a = i.width, n = i.height, l = s.width, c = s.height;
  let h, u;
  a === null ? (u = n === null ? "1em" : n === "auto" ? c : n, h = _c(u, l / c)) : (h = a === "auto" ? l : a, u = n === null ? _c(h, c / l) : n === "auto" ? c : n);
  const d = {}, f = (y, C) => {
    xk(C) || (d[y] = C.toString());
  };
  f("width", h), f("height", u);
  const m = [
    s.left,
    s.top,
    l,
    c
  ];
  return d.viewBox = m.join(" "), {
    attributes: d,
    viewBox: m,
    body: o
  };
}
const kk = /\sid="(\S+)"/g, Bc = /* @__PURE__ */ new Map();
function Tk(e) {
  e = e.replace(/[0-9]+$/, "") || "a";
  const t = Bc.get(e) || 0;
  return Bc.set(e, t + 1), t ? `${e}${t}` : e;
}
function Sk(e) {
  const t = [];
  let r;
  for (; r = kk.exec(e); ) t.push(r[1]);
  if (!t.length) return e;
  const i = "suffix" + (Math.random() * 16777216 | Date.now()).toString(16);
  return t.forEach((s) => {
    const o = Tk(s), a = s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    e = e.replace(new RegExp('([#;"])(' + a + ')([")]|\\.[a-z])', "g"), "$1" + o + i + "$3");
  }), e = e.replace(new RegExp(i, "g"), ""), e;
}
function wk(e, t) {
  let r = e.indexOf("xlink:") === -1 ? "" : ' xmlns:xlink="http://www.w3.org/1999/xlink"';
  for (const i in t) r += " " + i + '="' + t[i] + '"';
  return '<svg xmlns="http://www.w3.org/2000/svg"' + r + ">" + e + "</svg>";
}
var _k = {
  body: '<g><rect width="80" height="80" style="fill: #087ebf; stroke-width: 0px;"/><text transform="translate(21.16 64.67)" style="fill: #fff; font-family: ArialMT, Arial; font-size: 67.75px;"><tspan x="0" y="0">?</tspan></text></g>',
  height: 80,
  width: 80
}, Pn = /* @__PURE__ */ new Map(), Df = /* @__PURE__ */ new Map(), Bk = /* @__PURE__ */ p((e) => {
  for (const t of e) {
    if (!t.name)
      throw new Error(
        'Invalid icon loader. Must have a "name" property with non-empty string value.'
      );
    if (q.debug("Registering icon pack:", t.name), "loader" in t)
      Df.set(t.name, t.loader);
    else if ("icons" in t)
      Pn.set(t.name, t.icons);
    else
      throw q.error("Invalid icon loader:", t), new Error('Invalid icon loader. Must have either "icons" or "loader" property.');
  }
}, "registerIconPacks"), Pf = /* @__PURE__ */ p(async (e, t) => {
  const r = ck(e, !0, t !== void 0);
  if (!r)
    throw new Error(`Invalid icon name: ${e}`);
  const i = r.prefix || t;
  if (!i)
    throw new Error(`Icon name must contain a prefix: ${e}`);
  let s = Pn.get(i);
  if (!s) {
    const a = Df.get(i);
    if (!a)
      throw new Error(`Icon set not found: ${r.prefix}`);
    try {
      s = { ...await a(), prefix: i }, Pn.set(i, s);
    } catch (n) {
      throw q.error(n), new Error(`Failed to load icon set: ${r.prefix}`);
    }
  }
  const o = fk(s, r.name);
  if (!o)
    throw new Error(`Icon not found: ${e}`);
  return o;
}, "getRegisteredIconData"), vk = /* @__PURE__ */ p(async (e) => {
  try {
    return await Pf(e), !0;
  } catch {
    return !1;
  }
}, "isIconAvailable"), Gs = /* @__PURE__ */ p(async (e, t, r) => {
  let i;
  try {
    i = await Pf(e, t?.fallbackPrefix);
  } catch (a) {
    q.error(a), i = _k;
  }
  const s = bk(i, t), o = wk(Sk(s.body), {
    ...s.attributes,
    ...r
  });
  return qe(o, Qt());
}, "getIconSVG"), no = {}, he = {}, vc;
function Lk() {
  return vc || (vc = 1, Object.defineProperty(he, "__esModule", { value: !0 }), he.BLANK_URL = he.relativeFirstCharacters = he.whitespaceEscapeCharsRegex = he.urlSchemeRegex = he.ctrlCharactersRegex = he.htmlCtrlEntityRegex = he.htmlEntitiesRegex = he.invalidProtocolRegex = void 0, he.invalidProtocolRegex = /^([^\w]*)(javascript|data|vbscript)/im, he.htmlEntitiesRegex = /&#(\w+)(^\w|;)?/g, he.htmlCtrlEntityRegex = /&(newline|tab);/gi, he.ctrlCharactersRegex = /[\u0000-\u001F\u007F-\u009F\u2000-\u200D\uFEFF]/gim, he.urlSchemeRegex = /^.+(:|&colon;)/gim, he.whitespaceEscapeCharsRegex = /(\\|%5[cC])((%(6[eE]|72|74))|[nrt])/g, he.relativeFirstCharacters = [".", "/"], he.BLANK_URL = "about:blank"), he;
}
var Lc;
function Fk() {
  if (Lc) return no;
  Lc = 1, Object.defineProperty(no, "__esModule", { value: !0 }), no.sanitizeUrl = o;
  var e = Lk();
  function t(a) {
    return e.relativeFirstCharacters.indexOf(a[0]) > -1;
  }
  function r(a) {
    var n = a.replace(e.ctrlCharactersRegex, "");
    return n.replace(e.htmlEntitiesRegex, function(l, c) {
      return String.fromCharCode(c);
    });
  }
  function i(a) {
    return URL.canParse(a);
  }
  function s(a) {
    try {
      return decodeURIComponent(a);
    } catch {
      return a;
    }
  }
  function o(a) {
    if (!a)
      return e.BLANK_URL;
    var n, l = s(a.trim());
    do
      l = r(l).replace(e.htmlCtrlEntityRegex, "").replace(e.ctrlCharactersRegex, "").replace(e.whitespaceEscapeCharsRegex, "").trim(), l = s(l), n = l.match(e.ctrlCharactersRegex) || l.match(e.htmlEntitiesRegex) || l.match(e.htmlCtrlEntityRegex) || l.match(e.whitespaceEscapeCharsRegex);
    while (n && n.length > 0);
    var c = l;
    if (!c)
      return e.BLANK_URL;
    if (t(c))
      return c;
    var h = c.trimStart(), u = h.match(e.urlSchemeRegex);
    if (!u)
      return c;
    var d = u[0].toLowerCase().trim();
    if (e.invalidProtocolRegex.test(d))
      return e.BLANK_URL;
    var f = h.replace(/\\/g, "/");
    if (d === "mailto:" || d.includes("://"))
      return f;
    if (d === "http:" || d === "https:") {
      if (!i(f))
        return e.BLANK_URL;
      var m = new URL(f);
      return m.protocol = m.protocol.toLowerCase(), m.hostname = m.hostname.toLowerCase(), m.toString();
    }
    return f;
  }
  return no;
}
var Ak = Fk();
function Na(e) {
  if (typeof e != "object" || e == null) return !1;
  if (Object.getPrototypeOf(e) === null) return !0;
  if (Object.prototype.toString.call(e) !== "[object Object]") {
    var t;
    const i = e[Symbol.toStringTag];
    return i == null || !(!((t = Object.getOwnPropertyDescriptor(e, Symbol.toStringTag)) === null || t === void 0) && t.writable) ? !1 : e.toString() === `[object ${i}]`;
  }
  let r = e;
  for (; Object.getPrototypeOf(r) !== null; ) r = Object.getPrototypeOf(r);
  return Object.getPrototypeOf(e) === r;
}
function Ek(e) {
  return Number.isSafeInteger(e) && e >= 0;
}
function If(e) {
  return e != null && typeof e != "function" && Ek(e.length);
}
function Mk(e) {
  return e === "__proto__";
}
const $k = Object.prototype.hasOwnProperty;
function Fc(e, t) {
  return $k.call(e, t);
}
function Sl(e) {
  return e == null || typeof e != "object" && typeof e != "function";
}
function Rf(e) {
  return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
const Ok = "[object RegExp]", Nf = "[object String]", qf = "[object Number]", zf = "[object Boolean]", Wf = "[object Arguments]", Dk = "[object Symbol]", Pk = "[object Date]", Ik = "[object Map]", Rk = "[object Set]", Nk = "[object Array]", qk = "[object ArrayBuffer]", zk = "[object Object]", Wk = "[object DataView]", Hk = "[object Uint8Array]", jk = "[object Uint8ClampedArray]", Uk = "[object Uint16Array]", Yk = "[object Uint32Array]", Gk = "[object Int8Array]", Xk = "[object Int16Array]", Vk = "[object Int32Array]", Kk = "[object Float32Array]", Zk = "[object Float64Array]", Ac = typeof globalThis == "object" && globalThis || typeof window == "object" && window || typeof self == "object" && self || typeof global == "object" && global || /* @__PURE__ */ (function() {
  return this;
})();
function wl(e) {
  return typeof Ac.Buffer < "u" && Ac.Buffer.isBuffer(e);
}
function Qk(e) {
  return wl(e);
}
function Hf(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function Ms(e) {
  return Hf(e);
}
function jf(e) {
  return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
function Jk(e, t) {
  return Ei(e, void 0, e, /* @__PURE__ */ new Map());
}
function Ei(e, t, r, i, s) {
  if (Sl(e)) return e;
  if (i.has(e)) return i.get(e);
  if (Array.isArray(e)) {
    const a = new Array(e.length);
    i.set(e, a);
    for (let n = 0; n < e.length; n++) a[n] = Ei(e[n], n, r, i);
    return Fc(e, "index") && (a.index = e.index), Fc(e, "input") && (a.input = e.input), a;
  }
  if (e instanceof Date) return new Date(e.getTime());
  if (e instanceof RegExp) {
    const a = new RegExp(e.source, e.flags);
    return a.lastIndex = e.lastIndex, a;
  }
  if (e instanceof Map) {
    const a = /* @__PURE__ */ new Map();
    return i.set(e, a), e.forEach((n, l) => {
      a.set(l, Ei(n, l, r, i));
    }), a;
  }
  if (e instanceof Set) {
    const a = /* @__PURE__ */ new Set();
    return i.set(e, a), e.forEach((n) => {
      a.add(Ei(n, void 0, r, i));
    }), a;
  }
  if (Qk(e)) return e.subarray();
  if (Ms(e)) {
    const a = new (Object.getPrototypeOf(e)).constructor(e.length);
    i.set(e, a);
    for (let n = 0; n < e.length; n++) a[n] = Ei(e[n], n, r, i);
    return a;
  }
  if (e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
  if (e instanceof DataView) {
    const a = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
    return i.set(e, a), Ti(a, e, r, i), a;
  }
  if (typeof File < "u" && e instanceof File) {
    const a = new File([e], e.name, { type: e.type });
    return i.set(e, a), Ti(a, e, r, i), a;
  }
  if (typeof Blob < "u" && e instanceof Blob) {
    const a = new Blob([e], { type: e.type });
    return i.set(e, a), Ti(a, e, r, i), a;
  }
  const o = Rf(e);
  if (o === "[object Error]")
    return e === r ? {} : e;
  switch (o) {
    case qf:
    case Nf:
    case zf: {
      const a = new e.constructor(e.valueOf());
      return i.set(e, a), Ti(a, e, r, i), a;
    }
    case Wf: {
      const a = {};
      return i.set(e, a), Ti(a, e, r, i), a.length = e.length, a[Symbol.iterator] = e[Symbol.iterator], a;
    }
  }
  if (typeof e == "object" && t2(o)) {
    const a = o === "[object Object]" && typeof e.constructor != "function" ? {} : Object.create(Object.getPrototypeOf(e));
    return i.set(e, a), Ti(a, e, r, i), a;
  }
  return e;
}
function Ti(e, t, r, i, s) {
  const o = [...Object.keys(t), ...jf(t)];
  for (let a = 0; a < o.length; a++) {
    const n = o[a], l = Object.getOwnPropertyDescriptor(e, n);
    (l == null || l.writable) && (e[n] = Ei(t[n], n, r, i));
  }
}
function t2(e) {
  switch (e) {
    case Wf:
    case Nk:
    case qk:
    case Wk:
    case zf:
    case Pk:
    case Kk:
    case Zk:
    case Gk:
    case Xk:
    case Vk:
    case Ik:
    case qf:
    case zk:
    case Ok:
    case Rk:
    case Nf:
    case Dk:
    case Hk:
    case jk:
    case Uk:
    case Yk:
      return !0;
    default:
      return !1;
  }
}
function Ec(e) {
  return Jk(e);
}
function In(e) {
  return e !== null && typeof e == "object" && Rf(e) === "[object Arguments]";
}
function Rn(e) {
  return typeof e == "object" && e !== null;
}
function e2(e) {
  return Rn(e) && If(e);
}
function r2(e) {
  const t = e?.constructor;
  return e === (typeof t == "function" ? t.prototype : Object.prototype);
}
function Xs(e, t) {
  if (typeof e != "function" || t != null && typeof t != "function") throw new TypeError("Expected a function");
  const r = function(...i) {
    const s = t ? t.apply(this, i) : i[0], o = r.cache;
    if (o.has(s)) return o.get(s);
    const a = e.apply(this, i);
    return r.cache = o.set(s, a) || o, a;
  };
  return r.cache = new (Xs.Cache || Map)(), r;
}
Xs.Cache = Map;
function i2(e) {
  if (Sl(e)) return e;
  if (Array.isArray(e) || Hf(e) || e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
  const t = Object.getPrototypeOf(e);
  if (t == null) return Object.assign(Object.create(t), e);
  const r = t.constructor;
  if (e instanceof Date || e instanceof Map || e instanceof Set) return new r(e);
  if (e instanceof RegExp) {
    const i = new r(e);
    return i.lastIndex = e.lastIndex, i;
  }
  if (e instanceof DataView) return new r(e.buffer.slice(0));
  if (e instanceof Error) {
    let i;
    return typeof AggregateError < "u" && e instanceof AggregateError ? i = new r(e.errors, e.message, { cause: e.cause }) : i = new r(e.message, { cause: e.cause }), i.stack = e.stack, Object.assign(i, e), i;
  }
  if (typeof File < "u" && e instanceof File) return new r([e], e.name, {
    type: e.type,
    lastModified: e.lastModified
  });
  if (typeof e == "object") {
    const i = Object.create(t);
    return Object.assign(i, e);
  }
  return e;
}
function s2(e, ...t) {
  const r = t.slice(0, -1), i = t[t.length - 1];
  let s = e;
  for (let o = 0; o < r.length; o++) {
    const a = r[o];
    s = _o(s, a, i, /* @__PURE__ */ new Map());
  }
  return s;
}
function _o(e, t, r, i) {
  if (Sl(e) && (e = Object(e)), t == null || typeof t != "object") return e;
  if (i.has(t)) return i2(i.get(t));
  if (i.set(t, e), Array.isArray(t)) {
    t = t.slice();
    for (let o = 0; o < t.length; o++) o in t || (t[o] = void 0);
  }
  const s = [...Object.keys(t), ...jf(t)];
  for (let o = 0; o < s.length; o++) {
    const a = s[o];
    if (Mk(a)) continue;
    let n = t[a], l = e[a];
    if (In(n) && (n = Object.assign({}, n)), In(l) && (l = Object.assign({}, l)), wl(n) && (n = Ec(n)), Array.isArray(n))
      if (Array.isArray(l)) {
        const h = [], u = Reflect.ownKeys(l);
        for (let d = 0; d < u.length; d++) {
          const f = u[d];
          h[f] = l[f];
        }
        l = h;
      } else if (e2(l)) {
        const h = [];
        for (let u = 0; u < l.length; u++) h[u] = l[u];
        l = h;
      } else l = [];
    const c = r(l, n, a, e, t, i);
    c !== void 0 ? e[a] = c : Array.isArray(n) || Rn(l) && Rn(n) && (Na(l) || Na(n) || Ms(l) || Ms(n)) ? e[a] = _o(l, n, r, i) : l == null && Na(n) ? e[a] = _o({}, n, r, i) : l == null && Ms(n) ? e[a] = Ec(n) : (l === void 0 || n !== void 0) && (e[a] = n);
  }
  return e;
}
function o2() {
}
function a2(e, ...t) {
  return s2(e, ...t, o2);
}
function Mc(e) {
  if (e == null) return !0;
  if (If(e))
    return typeof e.splice != "function" && typeof e != "string" && !wl(e) && !Ms(e) && !In(e) ? !1 : e.length === 0;
  if (typeof e == "object" || typeof e == "function") {
    if (e instanceof Map || e instanceof Set) return e.size === 0;
    const t = Object.keys(e);
    return r2(e) ? t.filter((r) => r !== "constructor").length === 0 : t.length === 0;
  }
  return !0;
}
var n2 = "​", l2 = {
  curveBasis: Dn,
  curveBasisClosed: G1,
  curveBasisOpen: X1,
  curveBumpX: ff,
  curveBumpY: pf,
  curveBundle: V1,
  curveCardinalClosed: K1,
  curveCardinalOpen: Z1,
  curveCardinal: Cf,
  curveCatmullRomClosed: Q1,
  curveCatmullRomOpen: J1,
  curveCatmullRom: bf,
  curveLinear: Es,
  curveLinearClosed: tk,
  curveMonotoneX: Bf,
  curveMonotoneY: vf,
  curveNatural: Ff,
  curveStep: Af,
  curveStepAfter: Mf,
  curveStepBefore: Ef
}, h2 = /\s*(?:(\w+)(?=:):|(\w+))\s*(?:(\w+)|((?:(?!}%{2}).|\r?\n)*))?\s*(?:}%{2})?/gi, c2 = /* @__PURE__ */ p(function(e, t) {
  const r = Uf(e, /(?:init\b)|(?:initialize\b)/);
  let i = {};
  if (Array.isArray(r)) {
    const a = r.map((n) => n.args);
    Mo(a), i = ue(i, [...a]);
  } else
    i = r.args;
  if (!i)
    return;
  let s = dl(e, t);
  const o = "config";
  return i[o] !== void 0 && (s === "flowchart-v2" && (s = "flowchart"), i[s] = i[o], delete i[o]), i;
}, "detectInit"), Uf = /* @__PURE__ */ p(function(e, t = null) {
  try {
    const r = new RegExp(
      `[%]{2}(?![{]${h2.source})(?=[}][%]{2}).*
`,
      "ig"
    );
    e = e.trim().replace(r, "").replace(/'/gm, '"'), q.debug(
      `Detecting diagram directive${t !== null ? " type:" + t : ""} based on the text:${e}`
    );
    let i;
    const s = [];
    for (; (i = As.exec(e)) !== null; )
      if (i.index === As.lastIndex && As.lastIndex++, i && !t || t && i[1]?.match(t) || t && i[2]?.match(t)) {
        const o = i[1] ? i[1] : i[2], a = i[3] ? i[3].trim() : i[4] ? JSON.parse(i[4].trim()) : null;
        s.push({ type: o, args: a });
      }
    return s.length === 0 ? { type: e, args: null } : s.length === 1 ? s[0] : s;
  } catch (r) {
    return q.error(
      `ERROR: ${r.message} - Unable to parse directive type: '${t}' based on the text: '${e}'`
    ), { type: void 0, args: null };
  }
}, "detectDirective"), u2 = /* @__PURE__ */ p(function(e) {
  return e.replace(As, "");
}, "removeDirectives"), d2 = /* @__PURE__ */ p(function(e, t) {
  for (const [r, i] of t.entries())
    if (i.match(e))
      return r;
  return -1;
}, "isSubstringInArray");
function _l(e, t) {
  if (!e)
    return t;
  const r = `curve${e.charAt(0).toUpperCase() + e.slice(1)}`;
  return l2[r] ?? t;
}
p(_l, "interpolateToCurve");
function Yf(e, t) {
  const r = e.trim();
  if (r)
    return t.securityLevel !== "loose" ? Ak.sanitizeUrl(r) : r;
}
p(Yf, "formatUrl");
var f2 = /* @__PURE__ */ p((e, ...t) => {
  const r = e.split("."), i = r.length - 1, s = r[i];
  let o = window;
  for (let a = 0; a < i; a++)
    if (o = o[r[a]], !o) {
      q.error(`Function name: ${e} not found in window`);
      return;
    }
  o[s](...t);
}, "runFunc");
function Bl(e, t) {
  return !e || !t ? 0 : Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2));
}
p(Bl, "distance");
function Gf(e) {
  let t, r = 0;
  e.forEach((s) => {
    r += Bl(s, t), t = s;
  });
  const i = r / 2;
  return vl(e, i);
}
p(Gf, "traverseEdge");
function Xf(e) {
  return e.length === 1 ? e[0] : Gf(e);
}
p(Xf, "calcLabelPosition");
var $c = /* @__PURE__ */ p((e, t = 2) => {
  const r = Math.pow(10, t);
  return Math.round(e * r) / r;
}, "roundNumber"), vl = /* @__PURE__ */ p((e, t) => {
  let r, i = t;
  for (const s of e) {
    if (r) {
      const o = Bl(s, r);
      if (o === 0)
        return r;
      if (o < i)
        i -= o;
      else {
        const a = i / o;
        if (a <= 0)
          return r;
        if (a >= 1)
          return { x: s.x, y: s.y };
        if (a > 0 && a < 1)
          return {
            x: $c((1 - a) * r.x + a * s.x, 5),
            y: $c((1 - a) * r.y + a * s.y, 5)
          };
      }
    }
    r = s;
  }
  throw new Error("Could not find a suitable point for the given distance");
}, "calculatePoint"), p2 = /* @__PURE__ */ p((e, t, r) => {
  q.info(`our points ${JSON.stringify(t)}`), t[0] !== r && (t = t.reverse());
  const s = vl(t, 25), o = e ? 10 : 5, a = Math.atan2(t[0].y - s.y, t[0].x - s.x), n = { x: 0, y: 0 };
  return n.x = Math.sin(a) * o + (t[0].x + s.x) / 2, n.y = -Math.cos(a) * o + (t[0].y + s.y) / 2, n;
}, "calcCardinalityPosition");
function Vf(e, t, r) {
  const i = structuredClone(r);
  q.info("our points", i), t !== "start_left" && t !== "start_right" && i.reverse();
  const s = 25 + e, o = vl(i, s), a = 10 + e * 0.5, n = Math.atan2(i[0].y - o.y, i[0].x - o.x), l = { x: 0, y: 0 };
  return t === "start_left" ? (l.x = Math.sin(n + Math.PI) * a + (i[0].x + o.x) / 2, l.y = -Math.cos(n + Math.PI) * a + (i[0].y + o.y) / 2) : t === "end_right" ? (l.x = Math.sin(n - Math.PI) * a + (i[0].x + o.x) / 2 - 5, l.y = -Math.cos(n - Math.PI) * a + (i[0].y + o.y) / 2 - 5) : t === "end_left" ? (l.x = Math.sin(n) * a + (i[0].x + o.x) / 2 - 5, l.y = -Math.cos(n) * a + (i[0].y + o.y) / 2 - 5) : (l.x = Math.sin(n) * a + (i[0].x + o.x) / 2, l.y = -Math.cos(n) * a + (i[0].y + o.y) / 2), l;
}
p(Vf, "calcTerminalLabelPosition");
function Kf(e) {
  let t = "", r = "";
  for (const i of e)
    i !== void 0 && (i.startsWith("color:") || i.startsWith("text-align:") ? r = r + i + ";" : t = t + i + ";");
  return { style: t, labelStyle: r };
}
p(Kf, "getStylesFromArray");
var Oc = 0, g2 = /* @__PURE__ */ p(() => (Oc++, "id-" + Math.random().toString(36).substr(2, 12) + "-" + Oc), "generateId");
function Zf(e) {
  let t = "";
  const r = "0123456789abcdef", i = r.length;
  for (let s = 0; s < e; s++)
    t += r.charAt(Math.floor(Math.random() * i));
  return t;
}
p(Zf, "makeRandomHex");
var m2 = /* @__PURE__ */ p((e) => Zf(e.length), "random"), y2 = /* @__PURE__ */ p(function() {
  return {
    x: 0,
    y: 0,
    fill: void 0,
    anchor: "start",
    style: "#666",
    width: 100,
    height: 100,
    textMargin: 0,
    rx: 0,
    ry: 0,
    valign: void 0,
    text: ""
  };
}, "getTextObj"), C2 = /* @__PURE__ */ p(function(e, t) {
  const r = t.text.replace(Ys.lineBreakRegex, " "), [, i] = sa(t.fontSize), s = e.append("text");
  s.attr("x", t.x), s.attr("y", t.y), s.style("text-anchor", t.anchor), s.style("font-family", t.fontFamily), s.style("font-size", i), s.style("font-weight", t.fontWeight), s.attr("fill", t.fill), t.class !== void 0 && s.attr("class", t.class);
  const o = s.append("tspan");
  return o.attr("x", t.x + t.textMargin * 2), o.attr("fill", t.fill), o.text(r), s;
}, "drawSimpleText"), x2 = Xs(
  (e, t, r) => {
    if (!e || (r = Object.assign(
      { fontSize: 12, fontWeight: 400, fontFamily: "Arial", joinWith: "<br/>" },
      r
    ), Ys.lineBreakRegex.test(e)))
      return e;
    const i = e.split(" ").filter(Boolean), s = [];
    let o = "";
    return i.forEach((a, n) => {
      const l = br(`${a} `, r), c = br(o, r);
      if (l > t) {
        const { hyphenatedStrings: d, remainingWord: f } = b2(a, t, "-", r);
        s.push(o, ...d), o = f;
      } else c + l >= t ? (s.push(o), o = a) : o = [o, a].filter(Boolean).join(" ");
      n + 1 === i.length && s.push(o);
    }), s.filter((a) => a !== "").join(r.joinWith);
  },
  (e, t, r) => `${e}${t}${r.fontSize}${r.fontWeight}${r.fontFamily}${r.joinWith}`
), b2 = Xs(
  (e, t, r = "-", i) => {
    i = Object.assign(
      { fontSize: 12, fontWeight: 400, fontFamily: "Arial", margin: 0 },
      i
    );
    const s = [...e], o = [];
    let a = "";
    return s.forEach((n, l) => {
      const c = `${a}${n}`;
      if (br(c, i) >= t) {
        const u = l + 1, d = s.length === u, f = `${c}${r}`;
        o.push(d ? c : f), a = "";
      } else
        a = c;
    }), { hyphenatedStrings: o, remainingWord: a };
  },
  (e, t, r = "-", i) => `${e}${t}${r}${i.fontSize}${i.fontWeight}${i.fontFamily}`
);
function Qf(e, t) {
  return Ll(e, t).height;
}
p(Qf, "calculateTextHeight");
function br(e, t) {
  return Ll(e, t).width;
}
p(br, "calculateTextWidth");
var Ll = Xs(
  (e, t) => {
    const { fontSize: r = 12, fontFamily: i = "Arial", fontWeight: s = 400 } = t;
    if (!e)
      return { width: 0, height: 0 };
    const [, o] = sa(r), a = ["sans-serif", i], n = e.split(Ys.lineBreakRegex), l = [], c = Ot("body");
    if (!c.remove)
      return { width: 0, height: 0, lineHeight: 0 };
    const h = c.append("svg");
    for (const d of a) {
      let f = 0;
      const m = { width: 0, height: 0, lineHeight: 0 };
      for (const y of n) {
        const C = y2();
        C.text = y || n2;
        const x = C2(h, C).style("font-size", o).style("font-weight", s).style("font-family", d), b = (x._groups || x)[0][0].getBBox();
        if (b.width === 0 && b.height === 0)
          throw new Error("svg element not in render tree");
        m.width = Math.round(Math.max(m.width, b.width)), f = Math.round(b.height), m.height += f, m.lineHeight = Math.round(Math.max(m.lineHeight, f));
      }
      l.push(m);
    }
    h.remove();
    const u = isNaN(l[1].height) || isNaN(l[1].width) || isNaN(l[1].lineHeight) || l[0].height > l[1].height && l[0].width > l[1].width && l[0].lineHeight > l[1].lineHeight ? 0 : 1;
    return l[u];
  },
  (e, t) => `${e}${t.fontSize}${t.fontWeight}${t.fontFamily}`
), Vi, k2 = (Vi = class {
  constructor(t = !1, r) {
    this.count = 0, this.count = r ? r.length : 0, this.next = t ? () => this.count++ : () => Date.now();
  }
}, p(Vi, "InitIDGenerator"), Vi), lo, T2 = /* @__PURE__ */ p(function(e) {
  return lo = lo || document.createElement("div"), e = escape(e).replace(/%26/g, "&").replace(/%23/g, "#").replace(/%3B/g, ";"), lo.innerHTML = e, unescape(lo.textContent);
}, "entityDecode");
function Fl(e) {
  return "str" in e;
}
p(Fl, "isDetailedError");
var S2 = /* @__PURE__ */ p((e, t, r, i) => {
  if (!i)
    return;
  const s = e.node()?.getBBox();
  s && e.append("text").text(i).attr("text-anchor", "middle").attr("x", s.x + s.width / 2).attr("y", -r).attr("class", t);
}, "insertTitle"), sa = /* @__PURE__ */ p((e) => {
  if (typeof e == "number")
    return [e, e + "px"];
  const t = parseInt(e ?? "", 10);
  return Number.isNaN(t) ? [void 0, void 0] : e === String(t) ? [t, e + "px"] : [t, e];
}, "parseFontSize");
function Al(e, t) {
  return a2({}, e, t);
}
p(Al, "cleanAndMerge");
var Te = {
  assignWithDepth: ue,
  wrapLabel: x2,
  calculateTextHeight: Qf,
  calculateTextWidth: br,
  calculateTextDimensions: Ll,
  cleanAndMerge: Al,
  detectInit: c2,
  detectDirective: Uf,
  isSubstringInArray: d2,
  interpolateToCurve: _l,
  calcLabelPosition: Xf,
  calcCardinalityPosition: p2,
  calcTerminalLabelPosition: Vf,
  formatUrl: Yf,
  getStylesFromArray: Kf,
  generateId: g2,
  random: m2,
  runFunc: f2,
  entityDecode: T2,
  insertTitle: S2,
  isLabelCoordinateInPath: Jf,
  parseFontSize: sa,
  InitIDGenerator: k2
}, w2 = /* @__PURE__ */ p(function(e) {
  let t = e;
  return t = t.replace(/style.*:\S*#.*;/g, function(r) {
    return r.substring(0, r.length - 1);
  }), t = t.replace(/classDef.*:\S*#.*;/g, function(r) {
    return r.substring(0, r.length - 1);
  }), t = t.replace(/#\w+;/g, function(r) {
    const i = r.substring(1, r.length - 1);
    return /^\+?\d+$/.test(i) ? "ﬂ°°" + i + "¶ß" : "ﬂ°" + i + "¶ß";
  }), t;
}, "encodeEntities"), Ir = /* @__PURE__ */ p(function(e) {
  return e.replace(/ﬂ°°/g, "&#").replace(/ﬂ°/g, "&").replace(/¶ß/g, ";");
}, "decodeEntities"), GE = /* @__PURE__ */ p((e, t, {
  counter: r = 0,
  prefix: i,
  suffix: s
}, o) => o || `${i ? `${i}_` : ""}${e}_${t}_${r}${s ? `_${s}` : ""}`, "getEdgeId");
function le(e) {
  return e ?? null;
}
p(le, "handleUndefinedAttr");
function Jf(e, t) {
  const r = Math.round(e.x), i = Math.round(e.y), s = t.replace(
    /(\d+\.\d+)/g,
    (o) => Math.round(parseFloat(o)).toString()
  );
  return s.includes(r.toString()) || s.includes(i.toString());
}
p(Jf, "isLabelCoordinateInPath");
var Bo = { exports: {} }, Dc = Bo.exports, Pc;
function _2() {
  return Pc || (Pc = 1, (function(e) {
    (function(t) {
      var r = function() {
      }, i = t.requestAnimationFrame || t.webkitRequestAnimationFrame || t.mozRequestAnimationFrame || t.msRequestAnimationFrame || function(h) {
        return setTimeout(h, 16);
      };
      function s() {
        var h = this;
        h.reads = [], h.writes = [], h.raf = i.bind(t);
      }
      s.prototype = {
        constructor: s,
        /**
         * We run this inside a try catch
         * so that if any jobs error, we
         * are able to recover and continue
         * to flush the batch until it's empty.
         *
         * @param {Array} tasks
         */
        runTasks: function(h) {
          for (var u; u = h.shift(); ) u();
        },
        /**
         * Adds a job to the read batch and
         * schedules a new frame if need be.
         *
         * @param  {Function} fn
         * @param  {Object} ctx the context to be bound to `fn` (optional).
         * @public
         */
        measure: function(h, u) {
          var d = u ? h.bind(u) : h;
          return this.reads.push(d), o(this), d;
        },
        /**
         * Adds a job to the
         * write batch and schedules
         * a new frame if need be.
         *
         * @param  {Function} fn
         * @param  {Object} ctx the context to be bound to `fn` (optional).
         * @public
         */
        mutate: function(h, u) {
          var d = u ? h.bind(u) : h;
          return this.writes.push(d), o(this), d;
        },
        /**
         * Clears a scheduled 'read' or 'write' task.
         *
         * @param {Object} task
         * @return {Boolean} success
         * @public
         */
        clear: function(h) {
          return n(this.reads, h) || n(this.writes, h);
        },
        /**
         * Extend this FastDom with some
         * custom functionality.
         *
         * Because fastdom must *always* be a
         * singleton, we're actually extending
         * the fastdom instance. This means tasks
         * scheduled by an extension still enter
         * fastdom's global task queue.
         *
         * The 'super' instance can be accessed
         * from `this.fastdom`.
         *
         * @example
         *
         * var myFastdom = fastdom.extend({
         *   initialize: function() {
         *     // runs on creation
         *   },
         *
         *   // override a method
         *   measure: function(fn) {
         *     // do extra stuff ...
         *
         *     // then call the original
         *     return this.fastdom.measure(fn);
         *   },
         *
         *   ...
         * });
         *
         * @param  {Object} props  properties to mixin
         * @return {FastDom}
         */
        extend: function(h) {
          if (typeof h != "object") throw new Error("expected object");
          var u = Object.create(this);
          return l(u, h), u.fastdom = this, u.initialize && u.initialize(), u;
        },
        // override this with a function
        // to prevent Errors in console
        // when tasks throw
        catch: null
      };
      function o(h) {
        h.scheduled || (h.scheduled = !0, h.raf(a.bind(null, h)));
      }
      function a(h) {
        var u = h.writes, d = h.reads, f;
        try {
          r("flushing reads", d.length), h.runTasks(d), r("flushing writes", u.length), h.runTasks(u);
        } catch (m) {
          f = m;
        }
        if (h.scheduled = !1, (d.length || u.length) && o(h), f)
          if (r("task errored", f.message), h.catch) h.catch(f);
          else throw f;
      }
      function n(h, u) {
        var d = h.indexOf(u);
        return !!~d && !!h.splice(d, 1);
      }
      function l(h, u) {
        for (var d in u)
          u.hasOwnProperty(d) && (h[d] = u[d]);
      }
      var c = t.fastdom = t.fastdom || new s();
      e.exports = c;
    })(typeof window < "u" ? window : typeof Dc < "u" ? Dc : globalThis);
  })(Bo)), Bo.exports;
}
var B2 = _2();
const v2 = /* @__PURE__ */ hl(B2);
var qa = { exports: {} }, Ic;
function L2() {
  return Ic || (Ic = 1, (function(e) {
    (function() {
      var t = {
        initialize: function() {
          this._tasks = /* @__PURE__ */ new Map();
        },
        mutate: function(i, s) {
          return r(this, "mutate", i, s);
        },
        measure: function(i, s) {
          return r(this, "measure", i, s);
        },
        clear: function(i) {
          var s = this._tasks, o = s.get(i);
          this.fastdom.clear(o), s.delete(i);
        }
      };
      function r(i, s, o, a) {
        var n = i._tasks, l = i.fastdom, c, h = new Promise(function(u, d) {
          c = l[s](function() {
            n.delete(h);
            try {
              u(a ? o.call(a) : o());
            } catch (f) {
              d(f);
            }
          }, a);
        });
        return n.set(h, c), h;
      }
      e.exports = t;
    })();
  })(qa)), qa.exports;
}
var F2 = L2();
const A2 = /* @__PURE__ */ hl(F2);
function El() {
  return { async: !1, breaks: !1, extensions: null, gfm: !0, hooks: null, pedantic: !1, renderer: null, silent: !1, tokenizer: null, walkTokens: null };
}
var ui = El();
function tp(e) {
  ui = e;
}
var $s = { exec: () => null };
function jt(e, t = "") {
  let r = typeof e == "string" ? e : e.source, i = { replace: (s, o) => {
    let a = typeof o == "string" ? o : o.source;
    return a = a.replace(ve.caret, "$1"), r = r.replace(s, a), i;
  }, getRegex: () => new RegExp(r, t) };
  return i;
}
var E2 = (() => {
  try {
    return !!new RegExp("(?<=1)(?<!1)");
  } catch {
    return !1;
  }
})(), ve = { codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm, outputLinkReplace: /\\([\[\]])/g, indentCodeCompensation: /^(\s+)(?:```)/, beginningSpace: /^\s+/, endingHash: /#$/, startingSpaceChar: /^ /, endingSpaceChar: / $/, nonSpaceChar: /[^ ]/, newLineCharGlobal: /\n/g, tabCharGlobal: /\t/g, multipleSpaceGlobal: /\s+/g, blankLine: /^[ \t]*$/, doubleBlankLine: /\n[ \t]*\n[ \t]*$/, blockquoteStart: /^ {0,3}>/, blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g, blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm, listReplaceTabs: /^\t+/, listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g, listIsTask: /^\[[ xX]\] /, listReplaceTask: /^\[[ xX]\] +/, anyLine: /\n.*\n/, hrefBrackets: /^<(.*)>$/, tableDelimiter: /[:|]/, tableAlignChars: /^\||\| *$/g, tableRowBlankLine: /\n[ \t]*$/, tableAlignRight: /^ *-+: *$/, tableAlignCenter: /^ *:-+: *$/, tableAlignLeft: /^ *:-+ *$/, startATag: /^<a /i, endATag: /^<\/a>/i, startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i, endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i, startAngleBracket: /^</, endAngleBracket: />$/, pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/, unicodeAlphaNumeric: /[\p{L}\p{N}]/u, escapeTest: /[&<>"']/, escapeReplace: /[&<>"']/g, escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig, caret: /(^|[^\[])\^/g, percentDecode: /%25/g, findPipe: /\|/g, splitPipe: / \|/, slashPipe: /\\\|/g, carriageReturn: /\r\n|\r/g, spaceLine: /^ +$/gm, notSpaceStart: /^\S*/, endingNewline: /\n$/, listItemRegex: (e) => new RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`), nextBulletRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`), hrRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`), fencesBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:\`\`\`|~~~)`), headingBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}#`), htmlBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}<(?:[a-z].*>|!--)`, "i") }, M2 = /^(?:[ \t]*(?:\n|$))+/, $2 = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, O2 = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, Vs = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, D2 = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, Ml = /(?:[*+-]|\d{1,9}[.)])/, ep = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, rp = jt(ep).replace(/bull/g, Ml).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), P2 = jt(ep).replace(/bull/g, Ml).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), $l = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, I2 = /^[^\n]+/, Ol = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/, R2 = jt(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Ol).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), N2 = jt(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, Ml).getRegex(), oa = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", Dl = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, q2 = jt("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", Dl).replace("tag", oa).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), ip = jt($l).replace("hr", Vs).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", oa).getRegex(), z2 = jt(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", ip).getRegex(), Pl = { blockquote: z2, code: $2, def: R2, fences: O2, heading: D2, hr: Vs, html: q2, lheading: rp, list: N2, newline: M2, paragraph: ip, table: $s, text: I2 }, Rc = jt("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", Vs).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", oa).getRegex(), W2 = { ...Pl, lheading: P2, table: Rc, paragraph: jt($l).replace("hr", Vs).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", Rc).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", oa).getRegex() }, H2 = { ...Pl, html: jt(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", Dl).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(), def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/, heading: /^(#{1,6})(.*)(?:\n+|$)/, fences: $s, lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/, paragraph: jt($l).replace("hr", Vs).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", rp).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex() }, j2 = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, U2 = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, sp = /^( {2,}|\\)\n(?!\s*$)/, Y2 = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, aa = /[\p{P}\p{S}]/u, Il = /[\s\p{P}\p{S}]/u, op = /[^\s\p{P}\p{S}]/u, G2 = jt(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, Il).getRegex(), ap = /(?!~)[\p{P}\p{S}]/u, X2 = /(?!~)[\s\p{P}\p{S}]/u, V2 = /(?:[^\s\p{P}\p{S}]|~)/u, K2 = jt(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", E2 ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), np = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, Z2 = jt(np, "u").replace(/punct/g, aa).getRegex(), Q2 = jt(np, "u").replace(/punct/g, ap).getRegex(), lp = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", J2 = jt(lp, "gu").replace(/notPunctSpace/g, op).replace(/punctSpace/g, Il).replace(/punct/g, aa).getRegex(), tT = jt(lp, "gu").replace(/notPunctSpace/g, V2).replace(/punctSpace/g, X2).replace(/punct/g, ap).getRegex(), eT = jt("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, op).replace(/punctSpace/g, Il).replace(/punct/g, aa).getRegex(), rT = jt(/\\(punct)/, "gu").replace(/punct/g, aa).getRegex(), iT = jt(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), sT = jt(Dl).replace("(?:-->|$)", "-->").getRegex(), oT = jt("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", sT).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), Ho = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+[^`]*?`+(?!`)|[^\[\]\\`])*?/, aT = jt(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", Ho).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), hp = jt(/^!?\[(label)\]\[(ref)\]/).replace("label", Ho).replace("ref", Ol).getRegex(), cp = jt(/^!?\[(ref)\](?:\[\])?/).replace("ref", Ol).getRegex(), nT = jt("reflink|nolink(?!\\()", "g").replace("reflink", hp).replace("nolink", cp).getRegex(), Nc = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, Rl = { _backpedal: $s, anyPunctuation: rT, autolink: iT, blockSkip: K2, br: sp, code: U2, del: $s, emStrongLDelim: Z2, emStrongRDelimAst: J2, emStrongRDelimUnd: eT, escape: j2, link: aT, nolink: cp, punctuation: G2, reflink: hp, reflinkSearch: nT, tag: oT, text: Y2, url: $s }, lT = { ...Rl, link: jt(/^!?\[(label)\]\((.*?)\)/).replace("label", Ho).getRegex(), reflink: jt(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", Ho).getRegex() }, Nn = { ...Rl, emStrongRDelimAst: tT, emStrongLDelim: Q2, url: jt(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol", Nc).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(), _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/, del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/, text: jt(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol", Nc).getRegex() }, hT = { ...Nn, br: jt(sp).replace("{2,}", "*").getRegex(), text: jt(Nn.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex() }, ho = { normal: Pl, gfm: W2, pedantic: H2 }, ds = { normal: Rl, gfm: Nn, breaks: hT, pedantic: lT }, cT = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }, qc = (e) => cT[e];
function Qe(e, t) {
  if (t) {
    if (ve.escapeTest.test(e)) return e.replace(ve.escapeReplace, qc);
  } else if (ve.escapeTestNoEncode.test(e)) return e.replace(ve.escapeReplaceNoEncode, qc);
  return e;
}
function zc(e) {
  try {
    e = encodeURI(e).replace(ve.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function Wc(e, t) {
  let r = e.replace(ve.findPipe, (o, a, n) => {
    let l = !1, c = a;
    for (; --c >= 0 && n[c] === "\\"; ) l = !l;
    return l ? "|" : " |";
  }), i = r.split(ve.splitPipe), s = 0;
  if (i[0].trim() || i.shift(), i.length > 0 && !i.at(-1)?.trim() && i.pop(), t) if (i.length > t) i.splice(t);
  else for (; i.length < t; ) i.push("");
  for (; s < i.length; s++) i[s] = i[s].trim().replace(ve.slashPipe, "|");
  return i;
}
function fs(e, t, r) {
  let i = e.length;
  if (i === 0) return "";
  let s = 0;
  for (; s < i && e.charAt(i - s - 1) === t; )
    s++;
  return e.slice(0, i - s);
}
function uT(e, t) {
  if (e.indexOf(t[1]) === -1) return -1;
  let r = 0;
  for (let i = 0; i < e.length; i++) if (e[i] === "\\") i++;
  else if (e[i] === t[0]) r++;
  else if (e[i] === t[1] && (r--, r < 0)) return i;
  return r > 0 ? -2 : -1;
}
function Hc(e, t, r, i, s) {
  let o = t.href, a = t.title || null, n = e[1].replace(s.other.outputLinkReplace, "$1");
  i.state.inLink = !0;
  let l = { type: e[0].charAt(0) === "!" ? "image" : "link", raw: r, href: o, title: a, text: n, tokens: i.inlineTokens(n) };
  return i.state.inLink = !1, l;
}
function dT(e, t, r) {
  let i = e.match(r.other.indentCodeCompensation);
  if (i === null) return t;
  let s = i[1];
  return t.split(`
`).map((o) => {
    let a = o.match(r.other.beginningSpace);
    if (a === null) return o;
    let [n] = a;
    return n.length >= s.length ? o.slice(s.length) : o;
  }).join(`
`);
}
var jo = class {
  options;
  rules;
  lexer;
  constructor(t) {
    this.options = t || ui;
  }
  space(t) {
    let r = this.rules.block.newline.exec(t);
    if (r && r[0].length > 0) return { type: "space", raw: r[0] };
  }
  code(t) {
    let r = this.rules.block.code.exec(t);
    if (r) {
      let i = r[0].replace(this.rules.other.codeRemoveIndent, "");
      return { type: "code", raw: r[0], codeBlockStyle: "indented", text: this.options.pedantic ? i : fs(i, `
`) };
    }
  }
  fences(t) {
    let r = this.rules.block.fences.exec(t);
    if (r) {
      let i = r[0], s = dT(i, r[3] || "", this.rules);
      return { type: "code", raw: i, lang: r[2] ? r[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : r[2], text: s };
    }
  }
  heading(t) {
    let r = this.rules.block.heading.exec(t);
    if (r) {
      let i = r[2].trim();
      if (this.rules.other.endingHash.test(i)) {
        let s = fs(i, "#");
        (this.options.pedantic || !s || this.rules.other.endingSpaceChar.test(s)) && (i = s.trim());
      }
      return { type: "heading", raw: r[0], depth: r[1].length, text: i, tokens: this.lexer.inline(i) };
    }
  }
  hr(t) {
    let r = this.rules.block.hr.exec(t);
    if (r) return { type: "hr", raw: fs(r[0], `
`) };
  }
  blockquote(t) {
    let r = this.rules.block.blockquote.exec(t);
    if (r) {
      let i = fs(r[0], `
`).split(`
`), s = "", o = "", a = [];
      for (; i.length > 0; ) {
        let n = !1, l = [], c;
        for (c = 0; c < i.length; c++) if (this.rules.other.blockquoteStart.test(i[c])) l.push(i[c]), n = !0;
        else if (!n) l.push(i[c]);
        else break;
        i = i.slice(c);
        let h = l.join(`
`), u = h.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        s = s ? `${s}
${h}` : h, o = o ? `${o}
${u}` : u;
        let d = this.lexer.state.top;
        if (this.lexer.state.top = !0, this.lexer.blockTokens(u, a, !0), this.lexer.state.top = d, i.length === 0) break;
        let f = a.at(-1);
        if (f?.type === "code") break;
        if (f?.type === "blockquote") {
          let m = f, y = m.raw + `
` + i.join(`
`), C = this.blockquote(y);
          a[a.length - 1] = C, s = s.substring(0, s.length - m.raw.length) + C.raw, o = o.substring(0, o.length - m.text.length) + C.text;
          break;
        } else if (f?.type === "list") {
          let m = f, y = m.raw + `
` + i.join(`
`), C = this.list(y);
          a[a.length - 1] = C, s = s.substring(0, s.length - f.raw.length) + C.raw, o = o.substring(0, o.length - m.raw.length) + C.raw, i = y.substring(a.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return { type: "blockquote", raw: s, tokens: a, text: o };
    }
  }
  list(t) {
    let r = this.rules.block.list.exec(t);
    if (r) {
      let i = r[1].trim(), s = i.length > 1, o = { type: "list", raw: "", ordered: s, start: s ? +i.slice(0, -1) : "", loose: !1, items: [] };
      i = s ? `\\d{1,9}\\${i.slice(-1)}` : `\\${i}`, this.options.pedantic && (i = s ? i : "[*+-]");
      let a = this.rules.other.listItemRegex(i), n = !1;
      for (; t; ) {
        let c = !1, h = "", u = "";
        if (!(r = a.exec(t)) || this.rules.block.hr.test(t)) break;
        h = r[0], t = t.substring(h.length);
        let d = r[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, (b) => " ".repeat(3 * b.length)), f = t.split(`
`, 1)[0], m = !d.trim(), y = 0;
        if (this.options.pedantic ? (y = 2, u = d.trimStart()) : m ? y = r[1].length + 1 : (y = r[2].search(this.rules.other.nonSpaceChar), y = y > 4 ? 1 : y, u = d.slice(y), y += r[1].length), m && this.rules.other.blankLine.test(f) && (h += f + `
`, t = t.substring(f.length + 1), c = !0), !c) {
          let b = this.rules.other.nextBulletRegex(y), T = this.rules.other.hrRegex(y), _ = this.rules.other.fencesBeginRegex(y), B = this.rules.other.headingBeginRegex(y), A = this.rules.other.htmlBeginRegex(y);
          for (; t; ) {
            let E = t.split(`
`, 1)[0], F;
            if (f = E, this.options.pedantic ? (f = f.replace(this.rules.other.listReplaceNesting, "  "), F = f) : F = f.replace(this.rules.other.tabCharGlobal, "    "), _.test(f) || B.test(f) || A.test(f) || b.test(f) || T.test(f)) break;
            if (F.search(this.rules.other.nonSpaceChar) >= y || !f.trim()) u += `
` + F.slice(y);
            else {
              if (m || d.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || _.test(d) || B.test(d) || T.test(d)) break;
              u += `
` + f;
            }
            !m && !f.trim() && (m = !0), h += E + `
`, t = t.substring(E.length + 1), d = F.slice(y);
          }
        }
        o.loose || (n ? o.loose = !0 : this.rules.other.doubleBlankLine.test(h) && (n = !0));
        let C = null, x;
        this.options.gfm && (C = this.rules.other.listIsTask.exec(u), C && (x = C[0] !== "[ ] ", u = u.replace(this.rules.other.listReplaceTask, ""))), o.items.push({ type: "list_item", raw: h, task: !!C, checked: x, loose: !1, text: u, tokens: [] }), o.raw += h;
      }
      let l = o.items.at(-1);
      if (l) l.raw = l.raw.trimEnd(), l.text = l.text.trimEnd();
      else return;
      o.raw = o.raw.trimEnd();
      for (let c = 0; c < o.items.length; c++) if (this.lexer.state.top = !1, o.items[c].tokens = this.lexer.blockTokens(o.items[c].text, []), !o.loose) {
        let h = o.items[c].tokens.filter((d) => d.type === "space"), u = h.length > 0 && h.some((d) => this.rules.other.anyLine.test(d.raw));
        o.loose = u;
      }
      if (o.loose) for (let c = 0; c < o.items.length; c++) o.items[c].loose = !0;
      return o;
    }
  }
  html(t) {
    let r = this.rules.block.html.exec(t);
    if (r) return { type: "html", block: !0, raw: r[0], pre: r[1] === "pre" || r[1] === "script" || r[1] === "style", text: r[0] };
  }
  def(t) {
    let r = this.rules.block.def.exec(t);
    if (r) {
      let i = r[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), s = r[2] ? r[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", o = r[3] ? r[3].substring(1, r[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : r[3];
      return { type: "def", tag: i, raw: r[0], href: s, title: o };
    }
  }
  table(t) {
    let r = this.rules.block.table.exec(t);
    if (!r || !this.rules.other.tableDelimiter.test(r[2])) return;
    let i = Wc(r[1]), s = r[2].replace(this.rules.other.tableAlignChars, "").split("|"), o = r[3]?.trim() ? r[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], a = { type: "table", raw: r[0], header: [], align: [], rows: [] };
    if (i.length === s.length) {
      for (let n of s) this.rules.other.tableAlignRight.test(n) ? a.align.push("right") : this.rules.other.tableAlignCenter.test(n) ? a.align.push("center") : this.rules.other.tableAlignLeft.test(n) ? a.align.push("left") : a.align.push(null);
      for (let n = 0; n < i.length; n++) a.header.push({ text: i[n], tokens: this.lexer.inline(i[n]), header: !0, align: a.align[n] });
      for (let n of o) a.rows.push(Wc(n, a.header.length).map((l, c) => ({ text: l, tokens: this.lexer.inline(l), header: !1, align: a.align[c] })));
      return a;
    }
  }
  lheading(t) {
    let r = this.rules.block.lheading.exec(t);
    if (r) return { type: "heading", raw: r[0], depth: r[2].charAt(0) === "=" ? 1 : 2, text: r[1], tokens: this.lexer.inline(r[1]) };
  }
  paragraph(t) {
    let r = this.rules.block.paragraph.exec(t);
    if (r) {
      let i = r[1].charAt(r[1].length - 1) === `
` ? r[1].slice(0, -1) : r[1];
      return { type: "paragraph", raw: r[0], text: i, tokens: this.lexer.inline(i) };
    }
  }
  text(t) {
    let r = this.rules.block.text.exec(t);
    if (r) return { type: "text", raw: r[0], text: r[0], tokens: this.lexer.inline(r[0]) };
  }
  escape(t) {
    let r = this.rules.inline.escape.exec(t);
    if (r) return { type: "escape", raw: r[0], text: r[1] };
  }
  tag(t) {
    let r = this.rules.inline.tag.exec(t);
    if (r) return !this.lexer.state.inLink && this.rules.other.startATag.test(r[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(r[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(r[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(r[0]) && (this.lexer.state.inRawBlock = !1), { type: "html", raw: r[0], inLink: this.lexer.state.inLink, inRawBlock: this.lexer.state.inRawBlock, block: !1, text: r[0] };
  }
  link(t) {
    let r = this.rules.inline.link.exec(t);
    if (r) {
      let i = r[2].trim();
      if (!this.options.pedantic && this.rules.other.startAngleBracket.test(i)) {
        if (!this.rules.other.endAngleBracket.test(i)) return;
        let a = fs(i.slice(0, -1), "\\");
        if ((i.length - a.length) % 2 === 0) return;
      } else {
        let a = uT(r[2], "()");
        if (a === -2) return;
        if (a > -1) {
          let n = (r[0].indexOf("!") === 0 ? 5 : 4) + r[1].length + a;
          r[2] = r[2].substring(0, a), r[0] = r[0].substring(0, n).trim(), r[3] = "";
        }
      }
      let s = r[2], o = "";
      if (this.options.pedantic) {
        let a = this.rules.other.pedanticHrefTitle.exec(s);
        a && (s = a[1], o = a[3]);
      } else o = r[3] ? r[3].slice(1, -1) : "";
      return s = s.trim(), this.rules.other.startAngleBracket.test(s) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(i) ? s = s.slice(1) : s = s.slice(1, -1)), Hc(r, { href: s && s.replace(this.rules.inline.anyPunctuation, "$1"), title: o && o.replace(this.rules.inline.anyPunctuation, "$1") }, r[0], this.lexer, this.rules);
    }
  }
  reflink(t, r) {
    let i;
    if ((i = this.rules.inline.reflink.exec(t)) || (i = this.rules.inline.nolink.exec(t))) {
      let s = (i[2] || i[1]).replace(this.rules.other.multipleSpaceGlobal, " "), o = r[s.toLowerCase()];
      if (!o) {
        let a = i[0].charAt(0);
        return { type: "text", raw: a, text: a };
      }
      return Hc(i, o, i[0], this.lexer, this.rules);
    }
  }
  emStrong(t, r, i = "") {
    let s = this.rules.inline.emStrongLDelim.exec(t);
    if (!(!s || s[3] && i.match(this.rules.other.unicodeAlphaNumeric)) && (!(s[1] || s[2]) || !i || this.rules.inline.punctuation.exec(i))) {
      let o = [...s[0]].length - 1, a, n, l = o, c = 0, h = s[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      for (h.lastIndex = 0, r = r.slice(-1 * t.length + o); (s = h.exec(r)) != null; ) {
        if (a = s[1] || s[2] || s[3] || s[4] || s[5] || s[6], !a) continue;
        if (n = [...a].length, s[3] || s[4]) {
          l += n;
          continue;
        } else if ((s[5] || s[6]) && o % 3 && !((o + n) % 3)) {
          c += n;
          continue;
        }
        if (l -= n, l > 0) continue;
        n = Math.min(n, n + l + c);
        let u = [...s[0]][0].length, d = t.slice(0, o + s.index + u + n);
        if (Math.min(o, n) % 2) {
          let m = d.slice(1, -1);
          return { type: "em", raw: d, text: m, tokens: this.lexer.inlineTokens(m) };
        }
        let f = d.slice(2, -2);
        return { type: "strong", raw: d, text: f, tokens: this.lexer.inlineTokens(f) };
      }
    }
  }
  codespan(t) {
    let r = this.rules.inline.code.exec(t);
    if (r) {
      let i = r[2].replace(this.rules.other.newLineCharGlobal, " "), s = this.rules.other.nonSpaceChar.test(i), o = this.rules.other.startingSpaceChar.test(i) && this.rules.other.endingSpaceChar.test(i);
      return s && o && (i = i.substring(1, i.length - 1)), { type: "codespan", raw: r[0], text: i };
    }
  }
  br(t) {
    let r = this.rules.inline.br.exec(t);
    if (r) return { type: "br", raw: r[0] };
  }
  del(t) {
    let r = this.rules.inline.del.exec(t);
    if (r) return { type: "del", raw: r[0], text: r[2], tokens: this.lexer.inlineTokens(r[2]) };
  }
  autolink(t) {
    let r = this.rules.inline.autolink.exec(t);
    if (r) {
      let i, s;
      return r[2] === "@" ? (i = r[1], s = "mailto:" + i) : (i = r[1], s = i), { type: "link", raw: r[0], text: i, href: s, tokens: [{ type: "text", raw: i, text: i }] };
    }
  }
  url(t) {
    let r;
    if (r = this.rules.inline.url.exec(t)) {
      let i, s;
      if (r[2] === "@") i = r[0], s = "mailto:" + i;
      else {
        let o;
        do
          o = r[0], r[0] = this.rules.inline._backpedal.exec(r[0])?.[0] ?? "";
        while (o !== r[0]);
        i = r[0], r[1] === "www." ? s = "http://" + r[0] : s = r[0];
      }
      return { type: "link", raw: r[0], text: i, href: s, tokens: [{ type: "text", raw: i, text: i }] };
    }
  }
  inlineText(t) {
    let r = this.rules.inline.text.exec(t);
    if (r) {
      let i = this.lexer.state.inRawBlock;
      return { type: "text", raw: r[0], text: r[0], escaped: i };
    }
  }
}, Ue = class qn {
  tokens;
  options;
  state;
  tokenizer;
  inlineQueue;
  constructor(t) {
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = t || ui, this.options.tokenizer = this.options.tokenizer || new jo(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = { inLink: !1, inRawBlock: !1, top: !0 };
    let r = { other: ve, block: ho.normal, inline: ds.normal };
    this.options.pedantic ? (r.block = ho.pedantic, r.inline = ds.pedantic) : this.options.gfm && (r.block = ho.gfm, this.options.breaks ? r.inline = ds.breaks : r.inline = ds.gfm), this.tokenizer.rules = r;
  }
  static get rules() {
    return { block: ho, inline: ds };
  }
  static lex(t, r) {
    return new qn(r).lex(t);
  }
  static lexInline(t, r) {
    return new qn(r).inlineTokens(t);
  }
  lex(t) {
    t = t.replace(ve.carriageReturn, `
`), this.blockTokens(t, this.tokens);
    for (let r = 0; r < this.inlineQueue.length; r++) {
      let i = this.inlineQueue[r];
      this.inlineTokens(i.src, i.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(t, r = [], i = !1) {
    for (this.options.pedantic && (t = t.replace(ve.tabCharGlobal, "    ").replace(ve.spaceLine, "")); t; ) {
      let s;
      if (this.options.extensions?.block?.some((a) => (s = a.call({ lexer: this }, t, r)) ? (t = t.substring(s.raw.length), r.push(s), !0) : !1)) continue;
      if (s = this.tokenizer.space(t)) {
        t = t.substring(s.raw.length);
        let a = r.at(-1);
        s.raw.length === 1 && a !== void 0 ? a.raw += `
` : r.push(s);
        continue;
      }
      if (s = this.tokenizer.code(t)) {
        t = t.substring(s.raw.length);
        let a = r.at(-1);
        a?.type === "paragraph" || a?.type === "text" ? (a.raw += (a.raw.endsWith(`
`) ? "" : `
`) + s.raw, a.text += `
` + s.text, this.inlineQueue.at(-1).src = a.text) : r.push(s);
        continue;
      }
      if (s = this.tokenizer.fences(t)) {
        t = t.substring(s.raw.length), r.push(s);
        continue;
      }
      if (s = this.tokenizer.heading(t)) {
        t = t.substring(s.raw.length), r.push(s);
        continue;
      }
      if (s = this.tokenizer.hr(t)) {
        t = t.substring(s.raw.length), r.push(s);
        continue;
      }
      if (s = this.tokenizer.blockquote(t)) {
        t = t.substring(s.raw.length), r.push(s);
        continue;
      }
      if (s = this.tokenizer.list(t)) {
        t = t.substring(s.raw.length), r.push(s);
        continue;
      }
      if (s = this.tokenizer.html(t)) {
        t = t.substring(s.raw.length), r.push(s);
        continue;
      }
      if (s = this.tokenizer.def(t)) {
        t = t.substring(s.raw.length);
        let a = r.at(-1);
        a?.type === "paragraph" || a?.type === "text" ? (a.raw += (a.raw.endsWith(`
`) ? "" : `
`) + s.raw, a.text += `
` + s.raw, this.inlineQueue.at(-1).src = a.text) : this.tokens.links[s.tag] || (this.tokens.links[s.tag] = { href: s.href, title: s.title }, r.push(s));
        continue;
      }
      if (s = this.tokenizer.table(t)) {
        t = t.substring(s.raw.length), r.push(s);
        continue;
      }
      if (s = this.tokenizer.lheading(t)) {
        t = t.substring(s.raw.length), r.push(s);
        continue;
      }
      let o = t;
      if (this.options.extensions?.startBlock) {
        let a = 1 / 0, n = t.slice(1), l;
        this.options.extensions.startBlock.forEach((c) => {
          l = c.call({ lexer: this }, n), typeof l == "number" && l >= 0 && (a = Math.min(a, l));
        }), a < 1 / 0 && a >= 0 && (o = t.substring(0, a + 1));
      }
      if (this.state.top && (s = this.tokenizer.paragraph(o))) {
        let a = r.at(-1);
        i && a?.type === "paragraph" ? (a.raw += (a.raw.endsWith(`
`) ? "" : `
`) + s.raw, a.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = a.text) : r.push(s), i = o.length !== t.length, t = t.substring(s.raw.length);
        continue;
      }
      if (s = this.tokenizer.text(t)) {
        t = t.substring(s.raw.length);
        let a = r.at(-1);
        a?.type === "text" ? (a.raw += (a.raw.endsWith(`
`) ? "" : `
`) + s.raw, a.text += `
` + s.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = a.text) : r.push(s);
        continue;
      }
      if (t) {
        let a = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(a);
          break;
        } else throw new Error(a);
      }
    }
    return this.state.top = !0, r;
  }
  inline(t, r = []) {
    return this.inlineQueue.push({ src: t, tokens: r }), r;
  }
  inlineTokens(t, r = []) {
    let i = t, s = null;
    if (this.tokens.links) {
      let l = Object.keys(this.tokens.links);
      if (l.length > 0) for (; (s = this.tokenizer.rules.inline.reflinkSearch.exec(i)) != null; ) l.includes(s[0].slice(s[0].lastIndexOf("[") + 1, -1)) && (i = i.slice(0, s.index) + "[" + "a".repeat(s[0].length - 2) + "]" + i.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
    }
    for (; (s = this.tokenizer.rules.inline.anyPunctuation.exec(i)) != null; ) i = i.slice(0, s.index) + "++" + i.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
    let o;
    for (; (s = this.tokenizer.rules.inline.blockSkip.exec(i)) != null; ) o = s[2] ? s[2].length : 0, i = i.slice(0, s.index + o) + "[" + "a".repeat(s[0].length - o - 2) + "]" + i.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
    i = this.options.hooks?.emStrongMask?.call({ lexer: this }, i) ?? i;
    let a = !1, n = "";
    for (; t; ) {
      a || (n = ""), a = !1;
      let l;
      if (this.options.extensions?.inline?.some((h) => (l = h.call({ lexer: this }, t, r)) ? (t = t.substring(l.raw.length), r.push(l), !0) : !1)) continue;
      if (l = this.tokenizer.escape(t)) {
        t = t.substring(l.raw.length), r.push(l);
        continue;
      }
      if (l = this.tokenizer.tag(t)) {
        t = t.substring(l.raw.length), r.push(l);
        continue;
      }
      if (l = this.tokenizer.link(t)) {
        t = t.substring(l.raw.length), r.push(l);
        continue;
      }
      if (l = this.tokenizer.reflink(t, this.tokens.links)) {
        t = t.substring(l.raw.length);
        let h = r.at(-1);
        l.type === "text" && h?.type === "text" ? (h.raw += l.raw, h.text += l.text) : r.push(l);
        continue;
      }
      if (l = this.tokenizer.emStrong(t, i, n)) {
        t = t.substring(l.raw.length), r.push(l);
        continue;
      }
      if (l = this.tokenizer.codespan(t)) {
        t = t.substring(l.raw.length), r.push(l);
        continue;
      }
      if (l = this.tokenizer.br(t)) {
        t = t.substring(l.raw.length), r.push(l);
        continue;
      }
      if (l = this.tokenizer.del(t)) {
        t = t.substring(l.raw.length), r.push(l);
        continue;
      }
      if (l = this.tokenizer.autolink(t)) {
        t = t.substring(l.raw.length), r.push(l);
        continue;
      }
      if (!this.state.inLink && (l = this.tokenizer.url(t))) {
        t = t.substring(l.raw.length), r.push(l);
        continue;
      }
      let c = t;
      if (this.options.extensions?.startInline) {
        let h = 1 / 0, u = t.slice(1), d;
        this.options.extensions.startInline.forEach((f) => {
          d = f.call({ lexer: this }, u), typeof d == "number" && d >= 0 && (h = Math.min(h, d));
        }), h < 1 / 0 && h >= 0 && (c = t.substring(0, h + 1));
      }
      if (l = this.tokenizer.inlineText(c)) {
        t = t.substring(l.raw.length), l.raw.slice(-1) !== "_" && (n = l.raw.slice(-1)), a = !0;
        let h = r.at(-1);
        h?.type === "text" ? (h.raw += l.raw, h.text += l.text) : r.push(l);
        continue;
      }
      if (t) {
        let h = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(h);
          break;
        } else throw new Error(h);
      }
    }
    return r;
  }
}, Uo = class {
  options;
  parser;
  constructor(t) {
    this.options = t || ui;
  }
  space(t) {
    return "";
  }
  code({ text: t, lang: r, escaped: i }) {
    let s = (r || "").match(ve.notSpaceStart)?.[0], o = t.replace(ve.endingNewline, "") + `
`;
    return s ? '<pre><code class="language-' + Qe(s) + '">' + (i ? o : Qe(o, !0)) + `</code></pre>
` : "<pre><code>" + (i ? o : Qe(o, !0)) + `</code></pre>
`;
  }
  blockquote({ tokens: t }) {
    return `<blockquote>
${this.parser.parse(t)}</blockquote>
`;
  }
  html({ text: t }) {
    return t;
  }
  def(t) {
    return "";
  }
  heading({ tokens: t, depth: r }) {
    return `<h${r}>${this.parser.parseInline(t)}</h${r}>
`;
  }
  hr(t) {
    return `<hr>
`;
  }
  list(t) {
    let r = t.ordered, i = t.start, s = "";
    for (let n = 0; n < t.items.length; n++) {
      let l = t.items[n];
      s += this.listitem(l);
    }
    let o = r ? "ol" : "ul", a = r && i !== 1 ? ' start="' + i + '"' : "";
    return "<" + o + a + `>
` + s + "</" + o + `>
`;
  }
  listitem(t) {
    let r = "";
    if (t.task) {
      let i = this.checkbox({ checked: !!t.checked });
      t.loose ? t.tokens[0]?.type === "paragraph" ? (t.tokens[0].text = i + " " + t.tokens[0].text, t.tokens[0].tokens && t.tokens[0].tokens.length > 0 && t.tokens[0].tokens[0].type === "text" && (t.tokens[0].tokens[0].text = i + " " + Qe(t.tokens[0].tokens[0].text), t.tokens[0].tokens[0].escaped = !0)) : t.tokens.unshift({ type: "text", raw: i + " ", text: i + " ", escaped: !0 }) : r += i + " ";
    }
    return r += this.parser.parse(t.tokens, !!t.loose), `<li>${r}</li>
`;
  }
  checkbox({ checked: t }) {
    return "<input " + (t ? 'checked="" ' : "") + 'disabled="" type="checkbox">';
  }
  paragraph({ tokens: t }) {
    return `<p>${this.parser.parseInline(t)}</p>
`;
  }
  table(t) {
    let r = "", i = "";
    for (let o = 0; o < t.header.length; o++) i += this.tablecell(t.header[o]);
    r += this.tablerow({ text: i });
    let s = "";
    for (let o = 0; o < t.rows.length; o++) {
      let a = t.rows[o];
      i = "";
      for (let n = 0; n < a.length; n++) i += this.tablecell(a[n]);
      s += this.tablerow({ text: i });
    }
    return s && (s = `<tbody>${s}</tbody>`), `<table>
<thead>
` + r + `</thead>
` + s + `</table>
`;
  }
  tablerow({ text: t }) {
    return `<tr>
${t}</tr>
`;
  }
  tablecell(t) {
    let r = this.parser.parseInline(t.tokens), i = t.header ? "th" : "td";
    return (t.align ? `<${i} align="${t.align}">` : `<${i}>`) + r + `</${i}>
`;
  }
  strong({ tokens: t }) {
    return `<strong>${this.parser.parseInline(t)}</strong>`;
  }
  em({ tokens: t }) {
    return `<em>${this.parser.parseInline(t)}</em>`;
  }
  codespan({ text: t }) {
    return `<code>${Qe(t, !0)}</code>`;
  }
  br(t) {
    return "<br>";
  }
  del({ tokens: t }) {
    return `<del>${this.parser.parseInline(t)}</del>`;
  }
  link({ href: t, title: r, tokens: i }) {
    let s = this.parser.parseInline(i), o = zc(t);
    if (o === null) return s;
    t = o;
    let a = '<a href="' + t + '"';
    return r && (a += ' title="' + Qe(r) + '"'), a += ">" + s + "</a>", a;
  }
  image({ href: t, title: r, text: i, tokens: s }) {
    s && (i = this.parser.parseInline(s, this.parser.textRenderer));
    let o = zc(t);
    if (o === null) return Qe(i);
    t = o;
    let a = `<img src="${t}" alt="${i}"`;
    return r && (a += ` title="${Qe(r)}"`), a += ">", a;
  }
  text(t) {
    return "tokens" in t && t.tokens ? this.parser.parseInline(t.tokens) : "escaped" in t && t.escaped ? t.text : Qe(t.text);
  }
}, Nl = class {
  strong({ text: t }) {
    return t;
  }
  em({ text: t }) {
    return t;
  }
  codespan({ text: t }) {
    return t;
  }
  del({ text: t }) {
    return t;
  }
  html({ text: t }) {
    return t;
  }
  text({ text: t }) {
    return t;
  }
  link({ text: t }) {
    return "" + t;
  }
  image({ text: t }) {
    return "" + t;
  }
  br() {
    return "";
  }
}, Ye = class zn {
  options;
  renderer;
  textRenderer;
  constructor(t) {
    this.options = t || ui, this.options.renderer = this.options.renderer || new Uo(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new Nl();
  }
  static parse(t, r) {
    return new zn(r).parse(t);
  }
  static parseInline(t, r) {
    return new zn(r).parseInline(t);
  }
  parse(t, r = !0) {
    let i = "";
    for (let s = 0; s < t.length; s++) {
      let o = t[s];
      if (this.options.extensions?.renderers?.[o.type]) {
        let n = o, l = this.options.extensions.renderers[n.type].call({ parser: this }, n);
        if (l !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "def", "paragraph", "text"].includes(n.type)) {
          i += l || "";
          continue;
        }
      }
      let a = o;
      switch (a.type) {
        case "space": {
          i += this.renderer.space(a);
          continue;
        }
        case "hr": {
          i += this.renderer.hr(a);
          continue;
        }
        case "heading": {
          i += this.renderer.heading(a);
          continue;
        }
        case "code": {
          i += this.renderer.code(a);
          continue;
        }
        case "table": {
          i += this.renderer.table(a);
          continue;
        }
        case "blockquote": {
          i += this.renderer.blockquote(a);
          continue;
        }
        case "list": {
          i += this.renderer.list(a);
          continue;
        }
        case "html": {
          i += this.renderer.html(a);
          continue;
        }
        case "def": {
          i += this.renderer.def(a);
          continue;
        }
        case "paragraph": {
          i += this.renderer.paragraph(a);
          continue;
        }
        case "text": {
          let n = a, l = this.renderer.text(n);
          for (; s + 1 < t.length && t[s + 1].type === "text"; ) n = t[++s], l += `
` + this.renderer.text(n);
          r ? i += this.renderer.paragraph({ type: "paragraph", raw: l, text: l, tokens: [{ type: "text", raw: l, text: l, escaped: !0 }] }) : i += l;
          continue;
        }
        default: {
          let n = 'Token with "' + a.type + '" type was not found.';
          if (this.options.silent) return console.error(n), "";
          throw new Error(n);
        }
      }
    }
    return i;
  }
  parseInline(t, r = this.renderer) {
    let i = "";
    for (let s = 0; s < t.length; s++) {
      let o = t[s];
      if (this.options.extensions?.renderers?.[o.type]) {
        let n = this.options.extensions.renderers[o.type].call({ parser: this }, o);
        if (n !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(o.type)) {
          i += n || "";
          continue;
        }
      }
      let a = o;
      switch (a.type) {
        case "escape": {
          i += r.text(a);
          break;
        }
        case "html": {
          i += r.html(a);
          break;
        }
        case "link": {
          i += r.link(a);
          break;
        }
        case "image": {
          i += r.image(a);
          break;
        }
        case "strong": {
          i += r.strong(a);
          break;
        }
        case "em": {
          i += r.em(a);
          break;
        }
        case "codespan": {
          i += r.codespan(a);
          break;
        }
        case "br": {
          i += r.br(a);
          break;
        }
        case "del": {
          i += r.del(a);
          break;
        }
        case "text": {
          i += r.text(a);
          break;
        }
        default: {
          let n = 'Token with "' + a.type + '" type was not found.';
          if (this.options.silent) return console.error(n), "";
          throw new Error(n);
        }
      }
    }
    return i;
  }
}, Ts = class {
  options;
  block;
  constructor(t) {
    this.options = t || ui;
  }
  static passThroughHooks = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"]);
  static passThroughHooksRespectAsync = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens"]);
  preprocess(t) {
    return t;
  }
  postprocess(t) {
    return t;
  }
  processAllTokens(t) {
    return t;
  }
  emStrongMask(t) {
    return t;
  }
  provideLexer() {
    return this.block ? Ue.lex : Ue.lexInline;
  }
  provideParser() {
    return this.block ? Ye.parse : Ye.parseInline;
  }
}, fT = class {
  defaults = El();
  options = this.setOptions;
  parse = this.parseMarkdown(!0);
  parseInline = this.parseMarkdown(!1);
  Parser = Ye;
  Renderer = Uo;
  TextRenderer = Nl;
  Lexer = Ue;
  Tokenizer = jo;
  Hooks = Ts;
  constructor(...t) {
    this.use(...t);
  }
  walkTokens(t, r) {
    let i = [];
    for (let s of t) switch (i = i.concat(r.call(this, s)), s.type) {
      case "table": {
        let o = s;
        for (let a of o.header) i = i.concat(this.walkTokens(a.tokens, r));
        for (let a of o.rows) for (let n of a) i = i.concat(this.walkTokens(n.tokens, r));
        break;
      }
      case "list": {
        let o = s;
        i = i.concat(this.walkTokens(o.items, r));
        break;
      }
      default: {
        let o = s;
        this.defaults.extensions?.childTokens?.[o.type] ? this.defaults.extensions.childTokens[o.type].forEach((a) => {
          let n = o[a].flat(1 / 0);
          i = i.concat(this.walkTokens(n, r));
        }) : o.tokens && (i = i.concat(this.walkTokens(o.tokens, r)));
      }
    }
    return i;
  }
  use(...t) {
    let r = this.defaults.extensions || { renderers: {}, childTokens: {} };
    return t.forEach((i) => {
      let s = { ...i };
      if (s.async = this.defaults.async || s.async || !1, i.extensions && (i.extensions.forEach((o) => {
        if (!o.name) throw new Error("extension name required");
        if ("renderer" in o) {
          let a = r.renderers[o.name];
          a ? r.renderers[o.name] = function(...n) {
            let l = o.renderer.apply(this, n);
            return l === !1 && (l = a.apply(this, n)), l;
          } : r.renderers[o.name] = o.renderer;
        }
        if ("tokenizer" in o) {
          if (!o.level || o.level !== "block" && o.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
          let a = r[o.level];
          a ? a.unshift(o.tokenizer) : r[o.level] = [o.tokenizer], o.start && (o.level === "block" ? r.startBlock ? r.startBlock.push(o.start) : r.startBlock = [o.start] : o.level === "inline" && (r.startInline ? r.startInline.push(o.start) : r.startInline = [o.start]));
        }
        "childTokens" in o && o.childTokens && (r.childTokens[o.name] = o.childTokens);
      }), s.extensions = r), i.renderer) {
        let o = this.defaults.renderer || new Uo(this.defaults);
        for (let a in i.renderer) {
          if (!(a in o)) throw new Error(`renderer '${a}' does not exist`);
          if (["options", "parser"].includes(a)) continue;
          let n = a, l = i.renderer[n], c = o[n];
          o[n] = (...h) => {
            let u = l.apply(o, h);
            return u === !1 && (u = c.apply(o, h)), u || "";
          };
        }
        s.renderer = o;
      }
      if (i.tokenizer) {
        let o = this.defaults.tokenizer || new jo(this.defaults);
        for (let a in i.tokenizer) {
          if (!(a in o)) throw new Error(`tokenizer '${a}' does not exist`);
          if (["options", "rules", "lexer"].includes(a)) continue;
          let n = a, l = i.tokenizer[n], c = o[n];
          o[n] = (...h) => {
            let u = l.apply(o, h);
            return u === !1 && (u = c.apply(o, h)), u;
          };
        }
        s.tokenizer = o;
      }
      if (i.hooks) {
        let o = this.defaults.hooks || new Ts();
        for (let a in i.hooks) {
          if (!(a in o)) throw new Error(`hook '${a}' does not exist`);
          if (["options", "block"].includes(a)) continue;
          let n = a, l = i.hooks[n], c = o[n];
          Ts.passThroughHooks.has(a) ? o[n] = (h) => {
            if (this.defaults.async && Ts.passThroughHooksRespectAsync.has(a)) return (async () => {
              let d = await l.call(o, h);
              return c.call(o, d);
            })();
            let u = l.call(o, h);
            return c.call(o, u);
          } : o[n] = (...h) => {
            if (this.defaults.async) return (async () => {
              let d = await l.apply(o, h);
              return d === !1 && (d = await c.apply(o, h)), d;
            })();
            let u = l.apply(o, h);
            return u === !1 && (u = c.apply(o, h)), u;
          };
        }
        s.hooks = o;
      }
      if (i.walkTokens) {
        let o = this.defaults.walkTokens, a = i.walkTokens;
        s.walkTokens = function(n) {
          let l = [];
          return l.push(a.call(this, n)), o && (l = l.concat(o.call(this, n))), l;
        };
      }
      this.defaults = { ...this.defaults, ...s };
    }), this;
  }
  setOptions(t) {
    return this.defaults = { ...this.defaults, ...t }, this;
  }
  lexer(t, r) {
    return Ue.lex(t, r ?? this.defaults);
  }
  parser(t, r) {
    return Ye.parse(t, r ?? this.defaults);
  }
  parseMarkdown(t) {
    return (r, i) => {
      let s = { ...i }, o = { ...this.defaults, ...s }, a = this.onError(!!o.silent, !!o.async);
      if (this.defaults.async === !0 && s.async === !1) return a(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof r > "u" || r === null) return a(new Error("marked(): input parameter is undefined or null"));
      if (typeof r != "string") return a(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(r) + ", string expected"));
      if (o.hooks && (o.hooks.options = o, o.hooks.block = t), o.async) return (async () => {
        let n = o.hooks ? await o.hooks.preprocess(r) : r, l = await (o.hooks ? await o.hooks.provideLexer() : t ? Ue.lex : Ue.lexInline)(n, o), c = o.hooks ? await o.hooks.processAllTokens(l) : l;
        o.walkTokens && await Promise.all(this.walkTokens(c, o.walkTokens));
        let h = await (o.hooks ? await o.hooks.provideParser() : t ? Ye.parse : Ye.parseInline)(c, o);
        return o.hooks ? await o.hooks.postprocess(h) : h;
      })().catch(a);
      try {
        o.hooks && (r = o.hooks.preprocess(r));
        let n = (o.hooks ? o.hooks.provideLexer() : t ? Ue.lex : Ue.lexInline)(r, o);
        o.hooks && (n = o.hooks.processAllTokens(n)), o.walkTokens && this.walkTokens(n, o.walkTokens);
        let l = (o.hooks ? o.hooks.provideParser() : t ? Ye.parse : Ye.parseInline)(n, o);
        return o.hooks && (l = o.hooks.postprocess(l)), l;
      } catch (n) {
        return a(n);
      }
    };
  }
  onError(t, r) {
    return (i) => {
      if (i.message += `
Please report this to https://github.com/markedjs/marked.`, t) {
        let s = "<p>An error occurred:</p><pre>" + Qe(i.message + "", !0) + "</pre>";
        return r ? Promise.resolve(s) : s;
      }
      if (r) return Promise.reject(i);
      throw i;
    };
  }
}, ai = new fT();
function Ut(e, t) {
  return ai.parse(e, t);
}
Ut.options = Ut.setOptions = function(e) {
  return ai.setOptions(e), Ut.defaults = ai.defaults, tp(Ut.defaults), Ut;
};
Ut.getDefaults = El;
Ut.defaults = ui;
Ut.use = function(...e) {
  return ai.use(...e), Ut.defaults = ai.defaults, tp(Ut.defaults), Ut;
};
Ut.walkTokens = function(e, t) {
  return ai.walkTokens(e, t);
};
Ut.parseInline = ai.parseInline;
Ut.Parser = Ye;
Ut.parser = Ye.parse;
Ut.Renderer = Uo;
Ut.TextRenderer = Nl;
Ut.Lexer = Ue;
Ut.lexer = Ue.lex;
Ut.Tokenizer = jo;
Ut.Hooks = Ts;
Ut.parse = Ut;
Ut.options;
Ut.setOptions;
Ut.use;
Ut.walkTokens;
Ut.parseInline;
Ye.parse;
Ue.lex;
function up(e) {
  for (var t = [], r = 1; r < arguments.length; r++)
    t[r - 1] = arguments[r];
  var i = Array.from(typeof e == "string" ? [e] : e);
  i[i.length - 1] = i[i.length - 1].replace(/\r?\n([\t ]*)$/, "");
  var s = i.reduce(function(n, l) {
    var c = l.match(/\n([\t ]+|(?!\s).)/g);
    return c ? n.concat(c.map(function(h) {
      var u, d;
      return (d = (u = h.match(/[\t ]/g)) === null || u === void 0 ? void 0 : u.length) !== null && d !== void 0 ? d : 0;
    })) : n;
  }, []);
  if (s.length) {
    var o = new RegExp(`
[	 ]{`.concat(Math.min.apply(Math, s), "}"), "g");
    i = i.map(function(n) {
      return n.replace(o, `
`);
    });
  }
  i[0] = i[0].replace(/^\r?\n/, "");
  var a = i[0];
  return t.forEach(function(n, l) {
    var c = a.match(/(?:^|\n)( *)$/), h = c ? c[1] : "", u = n;
    typeof n == "string" && n.includes(`
`) && (u = String(n).split(`
`).map(function(d, f) {
      return f === 0 ? d : "".concat(h).concat(d);
    }).join(`
`)), a += u + i[l + 1];
  }), a;
}
var Wn = typeof performance < "u" && typeof performance.now == "function", Si = /* @__PURE__ */ p(() => Wn ? performance.now() : 0, "now"), za = "🧜 ", pT = "Mermaid render", gT = "Mermaid", mT = {
  parse: "tertiary",
  prepare: "secondary",
  measure: "primary",
  layout: "primary-dark",
  layoutCore: "error",
  draw: "primary-light",
  paint: "secondary-dark",
  serialize: "tertiary-dark",
  render: "primary-light"
}, Ki;
Ki = class {
  constructor() {
    this.enabled = !1, this.autoPrint = !0, this.records = [], this.maxRecords = 200, this.roots = [], this.stack = [], this.buckets = {};
  }
  enable() {
    return this.enabled = !0, this;
  }
  disable() {
    return this.enabled = !1, this;
  }
  /** Begin a new top-level measurement (one per diagram render). */
  start(t) {
    this.enabled && (this.roots = [], this.stack = [], this.buckets = {}, this.begin(t));
  }
  /**
   * Accumulate the wall-clock of a synchronous sub-operation into a named bucket,
   * summed over every call within the render — for hot operations that run too
   * often to be individual tree spans (e.g. per-node `getBBox`). Returns the
   * function's result. No-op (just calls `fn`) unless enabled.
   */
  tickSync(t, r) {
    if (!this.enabled)
      return r();
    const i = Si();
    try {
      return r();
    } finally {
      this.buckets[t] = (this.buckets[t] ?? 0) + (Si() - i);
    }
  }
  /**
   * Async variant of {@link tickSync}. WARNING: only meaningful for operations
   * that run one-at-a-time. Do NOT use it for calls awaited concurrently (e.g.
   * `Promise.all(nodes.map(...))`) — their wall-clocks overlap and the summed
   * bucket balloons far past the real elapsed time. For concurrent CPU
   * attribution use a DevTools CPU profile instead.
   */
  async tick(t, r) {
    if (!this.enabled)
      return r();
    const i = Si();
    try {
      return await r();
    } finally {
      this.buckets[t] = (this.buckets[t] ?? 0) + (Si() - i);
    }
  }
  /** End the current top-level measurement and optionally print a summary. */
  stop() {
    if (!this.enabled)
      return;
    for (; this.stack.length > 0; )
      this.end();
    const t = this.roots.at(-1), r = this.runLabel ?? t?.name;
    return t && (this.records.push({ label: r ?? t.name, tree: t, buckets: { ...this.buckets } }), this.records.length > this.maxRecords && this.records.splice(0, this.records.length - this.maxRecords), this.autoPrint && this.printSummary(t, r)), this.runLabel = void 0, t;
  }
  /** Open a child span. Pair with {@link end}. No-op unless enabled. */
  begin(t) {
    if (!this.enabled)
      return;
    const r = { name: t, start: Si(), duration: -1, children: [] }, i = this.stack.at(-1);
    if (i ? i.children.push(r) : this.roots.push(r), this.stack.push(r), Wn && typeof performance.mark == "function")
      try {
        performance.mark(`${za}${t} ▶`);
      } catch {
      }
  }
  /** Close the most recently opened span. No-op unless enabled. */
  end() {
    if (!this.enabled)
      return;
    const t = this.stack.pop();
    if (!t)
      return;
    const r = Si();
    if (t.duration = r - t.start, Wn && typeof performance.measure == "function")
      try {
        performance.measure(`${za}${t.name}`, {
          start: t.start,
          end: r,
          detail: {
            devtools: {
              dataType: "track-entry",
              track: pT,
              trackGroup: gT,
              color: mT[t.name] ?? "primary",
              tooltipText: `${t.name} — ${t.duration.toFixed(1)} ms`
            }
          }
        });
      } catch {
      }
  }
  /**
   * Measure an async phase. Returns the wrapped function's result and rethrows
   * any error after closing the span, so instrumentation never swallows
   * failures or leaks an open span. No measurement overhead unless enabled.
   */
  async span(t, r) {
    if (!this.enabled)
      return r();
    this.begin(t);
    try {
      return await r();
    } finally {
      this.end();
    }
  }
  /** The most recent completed render tree, or `undefined`. */
  report() {
    return this.records.at(-1)?.tree ?? this.roots.at(-1);
  }
  /** Drop all collected records and any in-progress spans. */
  clear() {
    this.records.length = 0, this.roots = [], this.stack = [], this.runLabel = void 0;
  }
  reset() {
    this.roots = [], this.stack = [];
  }
  printSummary(t = this.report(), r) {
    if (!t)
      return;
    const i = t.duration, s = r && r !== t.name ? `${t.name} [${r}]` : t.name, o = ["ms        %    phase"], a = /* @__PURE__ */ p((l, c) => {
      const h = "  ".repeat(c), u = l.duration.toFixed(1).padStart(8), d = i > 0 ? `${(l.duration / i * 100).toFixed(0).padStart(3)}%` : "   -";
      o.push(`${u}  ${d}  ${h}${l.name}`);
      for (const f of l.children)
        a(f, c + 1);
      if (l.children.length > 0) {
        const f = l.children.reduce((y, C) => y + C.duration, 0), m = l.duration - f;
        if (m > 0.5) {
          const y = m.toFixed(1).padStart(8);
          o.push(`${y}       ${h}  (self)`);
        }
      }
    }, "walk");
    a(t, 0);
    const n = Object.keys(this.buckets);
    if (n.length > 0) {
      o.push("—— buckets (summed) ——");
      for (const l of n)
        o.push(`${this.buckets[l].toFixed(1).padStart(8)}       ${l}`);
    }
    console.log(`${za}mermaid render profile · ${s}
${o.join(`
`)}`);
  }
}, p(Ki, "Profiler");
globalThis.injected ??= {
  includeLargeFeatures: !0,
  profiling: !1,
  version: "0.0.0"
};
var yT = (
  // @ts-expect-error -- fastdom types aren't yet ESM-compatible, we need this hack
  v2.extend({
    /**
     * `requestAnimationFrame` is too slow compared to `queueMicrotask`.
     */
    raf(e) {
      typeof queueMicrotask == "function" ? queueMicrotask(e) : setTimeout(e, 0);
    }
  }).extend(A2)
), ni = yT;
function dp(e, { markdownAutoWrap: t }) {
  const i = e.replace(/<br\/>/g, `
`).replace(/\n{2,}/g, `
`);
  return up(i);
}
p(dp, "preprocessMarkdown");
function fp(e) {
  return e.split(/\\n|\n|<br\s*\/?>/gi).map(
    (t) => t.trim().match(/<[^>]+>|[^\s<>]+/g)?.map((r) => ({ content: r, type: "normal" })) ?? []
  );
}
p(fp, "nonMarkdownToLines");
function pp(e, t = {}) {
  const r = dp(e, t), i = Ut.lexer(r), s = [[]];
  let o = 0;
  function a(n, l = "normal") {
    n.type === "text" ? n.text.split(`
`).forEach((h, u) => {
      u !== 0 && (o++, s.push([])), h.split(" ").forEach((d) => {
        d = d.replace(/&#39;/g, "'"), d && s[o].push({ content: d, type: l });
      });
    }) : n.type === "strong" || n.type === "em" ? n.tokens.forEach((c) => {
      a(c, n.type);
    }) : n.type === "html" && s[o].push({ content: n.text, type: "normal" });
  }
  return p(a, "processNode"), i.forEach((n) => {
    n.type === "paragraph" ? n.tokens?.forEach((l) => {
      a(l);
    }) : n.type === "html" ? s[o].push({ content: n.text, type: "normal" }) : s[o].push({ content: n.raw, type: "normal" });
  }), s;
}
p(pp, "markdownToLines");
function gp(e) {
  return e ? `<p>${/**
  * Replace new lines with <br /> tags.
  *
  * Unlike in markdown text, `\n` sequences are treated as line breaks here.
  */
  e.replace(/\\n|\n/g, "<br />")}</p>` : "";
}
p(gp, "nonMarkdownToHTML");
function mp(e, { markdownAutoWrap: t } = {}) {
  const r = Ut.lexer(e);
  function i(s) {
    return s.type === "text" ? t === !1 ? s.text.replace(/\n */g, "<br/>").replace(/ /g, "&nbsp;") : s.text.replace(/\n */g, "<br/>") : s.type === "strong" ? `<strong>${s.tokens?.map(i).join("")}</strong>` : s.type === "em" ? `<em>${s.tokens?.map(i).join("")}</em>` : s.type === "paragraph" ? `<p>${s.tokens?.map(i).join("")}</p>` : s.type === "space" ? "" : s.type === "html" ? `${s.text}` : s.type === "escape" ? s.text : (q.warn(`Unsupported markdown: ${s.type}`), s.raw);
  }
  return p(i, "output"), r.map(i).join("");
}
p(mp, "markdownToHTML");
function yp(e) {
  return Intl.Segmenter ? [...new Intl.Segmenter().segment(e)].map((t) => t.segment) : [...e];
}
p(yp, "splitTextToChars");
function Cp(e, t) {
  const r = yp(t.content);
  return ql(e, [], r, t.type);
}
p(Cp, "splitWordToFitWidth");
function ql(e, t, r, i) {
  if (r.length === 0)
    return [
      { content: t.join(""), type: i },
      { content: "", type: i }
    ];
  const [s, ...o] = r, a = [...t, s];
  return e([{ content: a.join(""), type: i }]) ? ql(e, a, o, i) : (t.length === 0 && s && (t.push(s), r.shift()), [
    { content: t.join(""), type: i },
    { content: r.join(""), type: i }
  ]);
}
p(ql, "splitWordToFitWidthRecursion");
function xp(e, t) {
  if (e.some(({ content: r }) => r.includes(`
`)))
    throw new Error("splitLineToFitWidth does not support newlines in the line");
  return Yo(e, t);
}
p(xp, "splitLineToFitWidth");
function Yo(e, t, r = [], i = []) {
  if (e.length === 0)
    return i.length > 0 && r.push(i), r.length > 0 ? r : [];
  let s = "";
  e[0].content === " " && (s = " ", e.shift());
  const o = e.shift() ?? { content: " ", type: "normal" }, a = [...i];
  if (s !== "" && a.push({ content: s, type: "normal" }), a.push(o), t(a))
    return Yo(e, t, r, a);
  if (i.length > 0)
    r.push(i), e.unshift(o);
  else if (o.content) {
    const [n, l] = Cp(t, o);
    r.push([n]), l.content && e.unshift(l);
  }
  return Yo(e, t, r);
}
p(Yo, "splitLineToFitWidthRecursion");
function Hn(e, t) {
  t && e.attr("style", t);
}
p(Hn, "applyStyle");
var jc = 16384;
async function bp(e, t, r, i, s = !1, o = Qt()) {
  const a = e.append("foreignObject");
  a.attr("width", `${Math.min(10 * r, jc)}px`), a.attr("height", `${Math.min(10 * r, jc)}px`);
  const n = a.append("xhtml:div"), l = Ps(t.label) ? await Yd(t.label.replace(Ys.lineBreakRegex, `
`), o) : qe(t.label, o), c = t.isNode ? "nodeLabel" : "edgeLabel", h = n.append("span");
  return h.html(l), Hn(h, t.labelStyle), h.attr("class", `${c} ${i}`), Hn(n, t.labelStyle), n.style("display", "table-cell"), n.style("white-space", "nowrap"), n.style("line-height", "1.5"), r !== Number.POSITIVE_INFINITY && (n.style("max-width", r + "px"), n.style("text-align", "center")), n.attr("xmlns", "http://www.w3.org/1999/xhtml"), s && n.attr("class", "labelBkg"), (await ni.measure(() => n.node().getBoundingClientRect())).width === r && (n.style("display", "table"), n.style("white-space", "break-spaces"), n.style("width", r + "px")), a.node();
}
p(bp, "addHtmlSpan");
function na(e, t, r, i = !1) {
  const s = e.append("tspan").attr("class", "text-outer-tspan").attr("x", 0).attr("y", t * r - 0.1 + "em").attr("dy", r + "em");
  return i && s.attr("text-anchor", "middle"), s;
}
p(na, "createTspan");
function kp(e, t, r) {
  const i = e.append("text"), s = na(i, 1, t);
  la(s, r);
  const o = s.node().getComputedTextLength();
  return i.remove(), o;
}
p(kp, "computeWidthOfText");
function CT(e, t, r) {
  const i = e.append("text"), s = na(i, 1, t);
  la(s, [{ content: r, type: "normal" }]);
  const o = s.node()?.getBoundingClientRect();
  return o && i.remove(), o;
}
p(CT, "computeDimensionOfText");
function Tp(e, t, r, i = !1, s = !1) {
  const a = t.append("g"), n = a.insert("rect").attr("class", "background").attr("style", "stroke: none"), l = a.append("text").attr("y", "-10.1");
  s && l.attr("text-anchor", "middle");
  let c = 0;
  for (const h of r) {
    const u = /* @__PURE__ */ p((f) => kp(a, 1.1, f) <= e, "checkWidth"), d = u(h) ? [h] : xp(h, u);
    for (const f of d) {
      const m = na(l, c, 1.1, s);
      la(m, f), c++;
    }
  }
  if (i) {
    const h = l.node().getBBox(), u = 2;
    return n.attr("x", h.x - u).attr("y", h.y - u).attr("width", h.width + 2 * u).attr("height", h.height + 2 * u), a.node();
  } else
    return l.node();
}
p(Tp, "createFormattedText");
function jn(e) {
  const t = /&(amp|lt|gt);/g;
  return e.replace(t, (r, i) => {
    switch (i) {
      case "amp":
        return "&";
      case "lt":
        return "<";
      case "gt":
        return ">";
      default:
        return r;
    }
  });
}
p(jn, "decodeHTMLEntities");
function la(e, t) {
  e.text(""), t.forEach((r, i) => {
    const s = e.append("tspan").attr("font-style", r.type === "em" ? "italic" : "normal").attr("class", "text-inner-tspan").attr("font-weight", r.type === "strong" ? "bold" : "normal");
    i === 0 ? s.text(jn(r.content)) : s.text(" " + jn(r.content));
  });
}
p(la, "updateTextContentAndStyles");
async function Sp(e, t = {}) {
  const r = [];
  e.replace(/(fa[bklrs]?):fa-([\w-]+)/g, (s, o, a) => (r.push(
    (async () => {
      const n = `${o}:${a}`;
      return await vk(n) ? await Gs(n, void 0, { class: "label-icon" }) : `<i class='${qe(s, t).replace(":", " ")}'></i>`;
    })()
  ), s));
  const i = await Promise.all(r);
  return e.replace(/(fa[bklrs]?):fa-([\w-]+)/g, () => i.shift() ?? "");
}
p(Sp, "replaceIconSubstring");
var Ve = /* @__PURE__ */ p(async (e, t = "", {
  style: r = "",
  isTitle: i = !1,
  classes: s = "",
  useHtmlLabels: o = !0,
  markdown: a = !0,
  isNode: n = !0,
  /**
   * The width to wrap the text within. Set to `Number.POSITIVE_INFINITY` for no wrapping.
   */
  width: l = 200,
  addSvgBackground: c = !1
} = {}, h) => {
  if (q.debug(
    "XYZ createText",
    t,
    r,
    i,
    s,
    o,
    n,
    "addSvgBackground: ",
    c
  ), o) {
    const u = a ? mp(t, h) : gp(t), d = await Sp(Ir(u), h), f = t.replace(/\\\\/g, "\\"), m = {
      isNode: n,
      label: Ps(t) ? f : d,
      labelStyle: r.replace("fill:", "color:")
    };
    return await bp(e, m, l, s, c, h);
  } else {
    const u = Ir(t.replace(/<br\s*\/?>/g, "<br/>")), d = a ? pp(u.replace("<br>", "<br/>"), h) : fp(u), f = Tp(
      l,
      e,
      d,
      t ? c : !1,
      !n
    );
    if (n) {
      /stroke:/.exec(r) && (r = r.replace("stroke:", "lineColor:"));
      const m = r.replace(/stroke:[^;]+;?/g, "").replace(/stroke-width:[^;]+;?/g, "").replace(/fill:[^;]+;?/g, "").replace(/color:/g, "fill:");
      Ot(f).attr("style", m);
    } else {
      const m = r.replace(/stroke:[^;]+;?/g, "").replace(/stroke-width:[^;]+;?/g, "").replace(/fill:[^;]+;?/g, "").replace(/background:/g, "fill:");
      Ot(f).select("rect").attr("style", m.replace(/background:/g, "fill:"));
      const y = r.replace(/stroke:[^;]+;?/g, "").replace(/stroke-width:[^;]+;?/g, "").replace(/fill:[^;]+;?/g, "").replace(/color:/g, "fill:");
      Ot(f).select("text").attr("style", y);
    }
    return i ? Ot(f).selectAll("tspan.text-outer-tspan").classed("title-row", !0) : Ot(f).selectAll("tspan.text-outer-tspan").classed("row", !0), f;
  }
}, "createText");
function Wa(e, t, r) {
  if (e && e.length) {
    const [i, s] = t, o = Math.PI / 180 * r, a = Math.cos(o), n = Math.sin(o);
    for (const l of e) {
      const [c, h] = l;
      l[0] = (c - i) * a - (h - s) * n + i, l[1] = (c - i) * n + (h - s) * a + s;
    }
  }
}
function xT(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}
function bT(e, t, r, i = 1) {
  const s = r, o = Math.max(t, 0.1), a = e[0] && e[0][0] && typeof e[0][0] == "number" ? [e] : e, n = [0, 0];
  if (s) for (const c of a) Wa(c, n, s);
  const l = (function(c, h, u) {
    const d = [];
    for (const b of c) {
      const T = [...b];
      xT(T[0], T[T.length - 1]) || T.push([T[0][0], T[0][1]]), T.length > 2 && d.push(T);
    }
    const f = [];
    h = Math.max(h, 0.1);
    const m = [];
    for (const b of d) for (let T = 0; T < b.length - 1; T++) {
      const _ = b[T], B = b[T + 1];
      if (_[1] !== B[1]) {
        const A = Math.min(_[1], B[1]);
        m.push({ ymin: A, ymax: Math.max(_[1], B[1]), x: A === _[1] ? _[0] : B[0], islope: (B[0] - _[0]) / (B[1] - _[1]) });
      }
    }
    if (m.sort(((b, T) => b.ymin < T.ymin ? -1 : b.ymin > T.ymin ? 1 : b.x < T.x ? -1 : b.x > T.x ? 1 : b.ymax === T.ymax ? 0 : (b.ymax - T.ymax) / Math.abs(b.ymax - T.ymax))), !m.length) return f;
    let y = [], C = m[0].ymin, x = 0;
    for (; y.length || m.length; ) {
      if (m.length) {
        let b = -1;
        for (let T = 0; T < m.length && !(m[T].ymin > C); T++) b = T;
        m.splice(0, b + 1).forEach(((T) => {
          y.push({ s: C, edge: T });
        }));
      }
      if (y = y.filter(((b) => !(b.edge.ymax <= C))), y.sort(((b, T) => b.edge.x === T.edge.x ? 0 : (b.edge.x - T.edge.x) / Math.abs(b.edge.x - T.edge.x))), (u !== 1 || x % h == 0) && y.length > 1) for (let b = 0; b < y.length; b += 2) {
        const T = b + 1;
        if (T >= y.length) break;
        const _ = y[b].edge, B = y[T].edge;
        f.push([[Math.round(_.x), C], [Math.round(B.x), C]]);
      }
      C += u, y.forEach(((b) => {
        b.edge.x = b.edge.x + u * b.edge.islope;
      })), x++;
    }
    return f;
  })(a, o, i);
  if (s) {
    for (const c of a) Wa(c, n, -s);
    (function(c, h, u) {
      const d = [];
      c.forEach(((f) => d.push(...f))), Wa(d, h, u);
    })(l, n, -s);
  }
  return l;
}
function Ks(e, t) {
  var r;
  const i = t.hachureAngle + 90;
  let s = t.hachureGap;
  s < 0 && (s = 4 * t.strokeWidth), s = Math.round(Math.max(s, 0.1));
  let o = 1;
  return t.roughness >= 1 && (((r = t.randomizer) === null || r === void 0 ? void 0 : r.next()) || Math.random()) > 0.7 && (o = s), bT(e, s, i, o || 1);
}
class zl {
  constructor(t) {
    this.helper = t;
  }
  fillPolygons(t, r) {
    return this._fillPolygons(t, r);
  }
  _fillPolygons(t, r) {
    const i = Ks(t, r);
    return { type: "fillSketch", ops: this.renderLines(i, r) };
  }
  renderLines(t, r) {
    const i = [];
    for (const s of t) i.push(...this.helper.doubleLineOps(s[0][0], s[0][1], s[1][0], s[1][1], r));
    return i;
  }
}
function ha(e) {
  const t = e[0], r = e[1];
  return Math.sqrt(Math.pow(t[0] - r[0], 2) + Math.pow(t[1] - r[1], 2));
}
class kT extends zl {
  fillPolygons(t, r) {
    let i = r.hachureGap;
    i < 0 && (i = 4 * r.strokeWidth), i = Math.max(i, 0.1);
    const s = Ks(t, Object.assign({}, r, { hachureGap: i })), o = Math.PI / 180 * r.hachureAngle, a = [], n = 0.5 * i * Math.cos(o), l = 0.5 * i * Math.sin(o);
    for (const [c, h] of s) ha([c, h]) && a.push([[c[0] - n, c[1] + l], [...h]], [[c[0] + n, c[1] - l], [...h]]);
    return { type: "fillSketch", ops: this.renderLines(a, r) };
  }
}
class TT extends zl {
  fillPolygons(t, r) {
    const i = this._fillPolygons(t, r), s = Object.assign({}, r, { hachureAngle: r.hachureAngle + 90 }), o = this._fillPolygons(t, s);
    return i.ops = i.ops.concat(o.ops), i;
  }
}
class ST {
  constructor(t) {
    this.helper = t;
  }
  fillPolygons(t, r) {
    const i = Ks(t, r = Object.assign({}, r, { hachureAngle: 0 }));
    return this.dotsOnLines(i, r);
  }
  dotsOnLines(t, r) {
    const i = [];
    let s = r.hachureGap;
    s < 0 && (s = 4 * r.strokeWidth), s = Math.max(s, 0.1);
    let o = r.fillWeight;
    o < 0 && (o = r.strokeWidth / 2);
    const a = s / 4;
    for (const n of t) {
      const l = ha(n), c = l / s, h = Math.ceil(c) - 1, u = l - h * s, d = (n[0][0] + n[1][0]) / 2 - s / 4, f = Math.min(n[0][1], n[1][1]);
      for (let m = 0; m < h; m++) {
        const y = f + u + m * s, C = d - a + 2 * Math.random() * a, x = y - a + 2 * Math.random() * a, b = this.helper.ellipse(C, x, o, o, r);
        i.push(...b.ops);
      }
    }
    return { type: "fillSketch", ops: i };
  }
}
class wT {
  constructor(t) {
    this.helper = t;
  }
  fillPolygons(t, r) {
    const i = Ks(t, r);
    return { type: "fillSketch", ops: this.dashedLine(i, r) };
  }
  dashedLine(t, r) {
    const i = r.dashOffset < 0 ? r.hachureGap < 0 ? 4 * r.strokeWidth : r.hachureGap : r.dashOffset, s = r.dashGap < 0 ? r.hachureGap < 0 ? 4 * r.strokeWidth : r.hachureGap : r.dashGap, o = [];
    return t.forEach(((a) => {
      const n = ha(a), l = Math.floor(n / (i + s)), c = (n + s - l * (i + s)) / 2;
      let h = a[0], u = a[1];
      h[0] > u[0] && (h = a[1], u = a[0]);
      const d = Math.atan((u[1] - h[1]) / (u[0] - h[0]));
      for (let f = 0; f < l; f++) {
        const m = f * (i + s), y = m + i, C = [h[0] + m * Math.cos(d) + c * Math.cos(d), h[1] + m * Math.sin(d) + c * Math.sin(d)], x = [h[0] + y * Math.cos(d) + c * Math.cos(d), h[1] + y * Math.sin(d) + c * Math.sin(d)];
        o.push(...this.helper.doubleLineOps(C[0], C[1], x[0], x[1], r));
      }
    })), o;
  }
}
class _T {
  constructor(t) {
    this.helper = t;
  }
  fillPolygons(t, r) {
    const i = r.hachureGap < 0 ? 4 * r.strokeWidth : r.hachureGap, s = r.zigzagOffset < 0 ? i : r.zigzagOffset, o = Ks(t, r = Object.assign({}, r, { hachureGap: i + s }));
    return { type: "fillSketch", ops: this.zigzagLines(o, s, r) };
  }
  zigzagLines(t, r, i) {
    const s = [];
    return t.forEach(((o) => {
      const a = ha(o), n = Math.round(a / (2 * r));
      let l = o[0], c = o[1];
      l[0] > c[0] && (l = o[1], c = o[0]);
      const h = Math.atan((c[1] - l[1]) / (c[0] - l[0]));
      for (let u = 0; u < n; u++) {
        const d = 2 * u * r, f = 2 * (u + 1) * r, m = Math.sqrt(2 * Math.pow(r, 2)), y = [l[0] + d * Math.cos(h), l[1] + d * Math.sin(h)], C = [l[0] + f * Math.cos(h), l[1] + f * Math.sin(h)], x = [y[0] + m * Math.cos(h + Math.PI / 4), y[1] + m * Math.sin(h + Math.PI / 4)];
        s.push(...this.helper.doubleLineOps(y[0], y[1], x[0], x[1], i), ...this.helper.doubleLineOps(x[0], x[1], C[0], C[1], i));
      }
    })), s;
  }
}
const Fe = {};
class BT {
  constructor(t) {
    this.seed = t;
  }
  next() {
    return this.seed ? (2 ** 31 - 1 & (this.seed = Math.imul(48271, this.seed))) / 2 ** 31 : Math.random();
  }
}
const vT = 0, Ha = 1, Uc = 2, co = { A: 7, a: 7, C: 6, c: 6, H: 1, h: 1, L: 2, l: 2, M: 2, m: 2, Q: 4, q: 4, S: 4, s: 4, T: 2, t: 2, V: 1, v: 1, Z: 0, z: 0 };
function ja(e, t) {
  return e.type === t;
}
function Wl(e) {
  const t = [], r = (function(a) {
    const n = new Array();
    for (; a !== ""; ) if (a.match(/^([ \t\r\n,]+)/)) a = a.substr(RegExp.$1.length);
    else if (a.match(/^([aAcChHlLmMqQsStTvVzZ])/)) n[n.length] = { type: vT, text: RegExp.$1 }, a = a.substr(RegExp.$1.length);
    else {
      if (!a.match(/^(([-+]?[0-9]+(\.[0-9]*)?|[-+]?\.[0-9]+)([eE][-+]?[0-9]+)?)/)) return [];
      n[n.length] = { type: Ha, text: `${parseFloat(RegExp.$1)}` }, a = a.substr(RegExp.$1.length);
    }
    return n[n.length] = { type: Uc, text: "" }, n;
  })(e);
  let i = "BOD", s = 0, o = r[s];
  for (; !ja(o, Uc); ) {
    let a = 0;
    const n = [];
    if (i === "BOD") {
      if (o.text !== "M" && o.text !== "m") return Wl("M0,0" + e);
      s++, a = co[o.text], i = o.text;
    } else ja(o, Ha) ? a = co[i] : (s++, a = co[o.text], i = o.text);
    if (!(s + a < r.length)) throw new Error("Path data ended short");
    for (let l = s; l < s + a; l++) {
      const c = r[l];
      if (!ja(c, Ha)) throw new Error("Param not a number: " + i + "," + c.text);
      n[n.length] = +c.text;
    }
    if (typeof co[i] != "number") throw new Error("Bad segment: " + i);
    {
      const l = { key: i, data: n };
      t.push(l), s += a, o = r[s], i === "M" && (i = "L"), i === "m" && (i = "l");
    }
  }
  return t;
}
function wp(e) {
  let t = 0, r = 0, i = 0, s = 0;
  const o = [];
  for (const { key: a, data: n } of e) switch (a) {
    case "M":
      o.push({ key: "M", data: [...n] }), [t, r] = n, [i, s] = n;
      break;
    case "m":
      t += n[0], r += n[1], o.push({ key: "M", data: [t, r] }), i = t, s = r;
      break;
    case "L":
      o.push({ key: "L", data: [...n] }), [t, r] = n;
      break;
    case "l":
      t += n[0], r += n[1], o.push({ key: "L", data: [t, r] });
      break;
    case "C":
      o.push({ key: "C", data: [...n] }), t = n[4], r = n[5];
      break;
    case "c": {
      const l = n.map(((c, h) => h % 2 ? c + r : c + t));
      o.push({ key: "C", data: l }), t = l[4], r = l[5];
      break;
    }
    case "Q":
      o.push({ key: "Q", data: [...n] }), t = n[2], r = n[3];
      break;
    case "q": {
      const l = n.map(((c, h) => h % 2 ? c + r : c + t));
      o.push({ key: "Q", data: l }), t = l[2], r = l[3];
      break;
    }
    case "A":
      o.push({ key: "A", data: [...n] }), t = n[5], r = n[6];
      break;
    case "a":
      t += n[5], r += n[6], o.push({ key: "A", data: [n[0], n[1], n[2], n[3], n[4], t, r] });
      break;
    case "H":
      o.push({ key: "H", data: [...n] }), t = n[0];
      break;
    case "h":
      t += n[0], o.push({ key: "H", data: [t] });
      break;
    case "V":
      o.push({ key: "V", data: [...n] }), r = n[0];
      break;
    case "v":
      r += n[0], o.push({ key: "V", data: [r] });
      break;
    case "S":
      o.push({ key: "S", data: [...n] }), t = n[2], r = n[3];
      break;
    case "s": {
      const l = n.map(((c, h) => h % 2 ? c + r : c + t));
      o.push({ key: "S", data: l }), t = l[2], r = l[3];
      break;
    }
    case "T":
      o.push({ key: "T", data: [...n] }), t = n[0], r = n[1];
      break;
    case "t":
      t += n[0], r += n[1], o.push({ key: "T", data: [t, r] });
      break;
    case "Z":
    case "z":
      o.push({ key: "Z", data: [] }), t = i, r = s;
  }
  return o;
}
function _p(e) {
  const t = [];
  let r = "", i = 0, s = 0, o = 0, a = 0, n = 0, l = 0;
  for (const { key: c, data: h } of e) {
    switch (c) {
      case "M":
        t.push({ key: "M", data: [...h] }), [i, s] = h, [o, a] = h;
        break;
      case "C":
        t.push({ key: "C", data: [...h] }), i = h[4], s = h[5], n = h[2], l = h[3];
        break;
      case "L":
        t.push({ key: "L", data: [...h] }), [i, s] = h;
        break;
      case "H":
        i = h[0], t.push({ key: "L", data: [i, s] });
        break;
      case "V":
        s = h[0], t.push({ key: "L", data: [i, s] });
        break;
      case "S": {
        let u = 0, d = 0;
        r === "C" || r === "S" ? (u = i + (i - n), d = s + (s - l)) : (u = i, d = s), t.push({ key: "C", data: [u, d, ...h] }), n = h[0], l = h[1], i = h[2], s = h[3];
        break;
      }
      case "T": {
        const [u, d] = h;
        let f = 0, m = 0;
        r === "Q" || r === "T" ? (f = i + (i - n), m = s + (s - l)) : (f = i, m = s);
        const y = i + 2 * (f - i) / 3, C = s + 2 * (m - s) / 3, x = u + 2 * (f - u) / 3, b = d + 2 * (m - d) / 3;
        t.push({ key: "C", data: [y, C, x, b, u, d] }), n = f, l = m, i = u, s = d;
        break;
      }
      case "Q": {
        const [u, d, f, m] = h, y = i + 2 * (u - i) / 3, C = s + 2 * (d - s) / 3, x = f + 2 * (u - f) / 3, b = m + 2 * (d - m) / 3;
        t.push({ key: "C", data: [y, C, x, b, f, m] }), n = u, l = d, i = f, s = m;
        break;
      }
      case "A": {
        const u = Math.abs(h[0]), d = Math.abs(h[1]), f = h[2], m = h[3], y = h[4], C = h[5], x = h[6];
        u === 0 || d === 0 ? (t.push({ key: "C", data: [i, s, C, x, C, x] }), i = C, s = x) : (i !== C || s !== x) && (Bp(i, s, C, x, u, d, f, m, y).forEach((function(b) {
          t.push({ key: "C", data: b });
        })), i = C, s = x);
        break;
      }
      case "Z":
        t.push({ key: "Z", data: [] }), i = o, s = a;
    }
    r = c;
  }
  return t;
}
function ps(e, t, r) {
  return [e * Math.cos(r) - t * Math.sin(r), e * Math.sin(r) + t * Math.cos(r)];
}
function Bp(e, t, r, i, s, o, a, n, l, c) {
  const h = (u = a, Math.PI * u / 180);
  var u;
  let d = [], f = 0, m = 0, y = 0, C = 0;
  if (c) [f, m, y, C] = c;
  else {
    [e, t] = ps(e, t, -h), [r, i] = ps(r, i, -h);
    const D = (e - r) / 2, L = (t - i) / 2;
    let O = D * D / (s * s) + L * L / (o * o);
    O > 1 && (O = Math.sqrt(O), s *= O, o *= O);
    const v = s * s, z = o * o, P = v * z - v * L * L - z * D * D, it = v * L * L + z * D * D, J = (n === l ? -1 : 1) * Math.sqrt(Math.abs(P / it));
    y = J * s * L / o + (e + r) / 2, C = J * -o * D / s + (t + i) / 2, f = Math.asin(parseFloat(((t - C) / o).toFixed(9))), m = Math.asin(parseFloat(((i - C) / o).toFixed(9))), e < y && (f = Math.PI - f), r < y && (m = Math.PI - m), f < 0 && (f = 2 * Math.PI + f), m < 0 && (m = 2 * Math.PI + m), l && f > m && (f -= 2 * Math.PI), !l && m > f && (m -= 2 * Math.PI);
  }
  let x = m - f;
  if (Math.abs(x) > 120 * Math.PI / 180) {
    const D = m, L = r, O = i;
    m = l && m > f ? f + 120 * Math.PI / 180 * 1 : f + 120 * Math.PI / 180 * -1, d = Bp(r = y + s * Math.cos(m), i = C + o * Math.sin(m), L, O, s, o, a, 0, l, [m, D, y, C]);
  }
  x = m - f;
  const b = Math.cos(f), T = Math.sin(f), _ = Math.cos(m), B = Math.sin(m), A = Math.tan(x / 4), E = 4 / 3 * s * A, F = 4 / 3 * o * A, Y = [e, t], W = [e + E * T, t - F * b], R = [r + E * B, i - F * _], Q = [r, i];
  if (W[0] = 2 * Y[0] - W[0], W[1] = 2 * Y[1] - W[1], c) return [W, R, Q].concat(d);
  {
    d = [W, R, Q].concat(d);
    const D = [];
    for (let L = 0; L < d.length; L += 3) {
      const O = ps(d[L][0], d[L][1], h), v = ps(d[L + 1][0], d[L + 1][1], h), z = ps(d[L + 2][0], d[L + 2][1], h);
      D.push([O[0], O[1], v[0], v[1], z[0], z[1]]);
    }
    return D;
  }
}
const LT = { randOffset: function(e, t) {
  return Ft(e, t);
}, randOffsetWithRange: function(e, t, r) {
  return Go(e, t, r);
}, ellipse: function(e, t, r, i, s) {
  const o = Lp(r, i, s);
  return Un(e, t, s, o).opset;
}, doubleLineOps: function(e, t, r, i, s) {
  return Rr(e, t, r, i, s, !0);
} };
function vp(e, t, r, i, s) {
  return { type: "path", ops: Rr(e, t, r, i, s) };
}
function vo(e, t, r) {
  const i = (e || []).length;
  if (i > 2) {
    const s = [];
    for (let o = 0; o < i - 1; o++) s.push(...Rr(e[o][0], e[o][1], e[o + 1][0], e[o + 1][1], r));
    return t && s.push(...Rr(e[i - 1][0], e[i - 1][1], e[0][0], e[0][1], r)), { type: "path", ops: s };
  }
  return i === 2 ? vp(e[0][0], e[0][1], e[1][0], e[1][1], r) : { type: "path", ops: [] };
}
function FT(e, t, r, i, s) {
  return (function(o, a) {
    return vo(o, !0, a);
  })([[e, t], [e + r, t], [e + r, t + i], [e, t + i]], s);
}
function Yc(e, t) {
  if (e.length) {
    const r = typeof e[0][0] == "number" ? [e] : e, i = uo(r[0], 1 * (1 + 0.2 * t.roughness), t), s = t.disableMultiStroke ? [] : uo(r[0], 1.5 * (1 + 0.22 * t.roughness), Vc(t));
    for (let o = 1; o < r.length; o++) {
      const a = r[o];
      if (a.length) {
        const n = uo(a, 1 * (1 + 0.2 * t.roughness), t), l = t.disableMultiStroke ? [] : uo(a, 1.5 * (1 + 0.22 * t.roughness), Vc(t));
        for (const c of n) c.op !== "move" && i.push(c);
        for (const c of l) c.op !== "move" && s.push(c);
      }
    }
    return { type: "path", ops: i.concat(s) };
  }
  return { type: "path", ops: [] };
}
function Lp(e, t, r) {
  const i = Math.sqrt(2 * Math.PI * Math.sqrt((Math.pow(e / 2, 2) + Math.pow(t / 2, 2)) / 2)), s = Math.ceil(Math.max(r.curveStepCount, r.curveStepCount / Math.sqrt(200) * i)), o = 2 * Math.PI / s;
  let a = Math.abs(e / 2), n = Math.abs(t / 2);
  const l = 1 - r.curveFitting;
  return a += Ft(a * l, r), n += Ft(n * l, r), { increment: o, rx: a, ry: n };
}
function Un(e, t, r, i) {
  const [s, o] = Kc(i.increment, e, t, i.rx, i.ry, 1, i.increment * Go(0.1, Go(0.4, 1, r), r), r);
  let a = Xo(s, null, r);
  if (!r.disableMultiStroke && r.roughness !== 0) {
    const [n] = Kc(i.increment, e, t, i.rx, i.ry, 1.5, 0, r), l = Xo(n, null, r);
    a = a.concat(l);
  }
  return { estimatedPoints: o, opset: { type: "path", ops: a } };
}
function Gc(e, t, r, i, s, o, a, n, l) {
  const c = e, h = t;
  let u = Math.abs(r / 2), d = Math.abs(i / 2);
  u += Ft(0.01 * u, l), d += Ft(0.01 * d, l);
  let f = s, m = o;
  for (; f < 0; ) f += 2 * Math.PI, m += 2 * Math.PI;
  m - f > 2 * Math.PI && (f = 0, m = 2 * Math.PI);
  const y = 2 * Math.PI / l.curveStepCount, C = Math.min(y / 2, (m - f) / 2), x = Zc(C, c, h, u, d, f, m, 1, l);
  if (!l.disableMultiStroke) {
    const b = Zc(C, c, h, u, d, f, m, 1.5, l);
    x.push(...b);
  }
  return a && (n ? x.push(...Rr(c, h, c + u * Math.cos(f), h + d * Math.sin(f), l), ...Rr(c, h, c + u * Math.cos(m), h + d * Math.sin(m), l)) : x.push({ op: "lineTo", data: [c, h] }, { op: "lineTo", data: [c + u * Math.cos(f), h + d * Math.sin(f)] })), { type: "path", ops: x };
}
function Xc(e, t) {
  const r = _p(wp(Wl(e))), i = [];
  let s = [0, 0], o = [0, 0];
  for (const { key: a, data: n } of r) switch (a) {
    case "M":
      o = [n[0], n[1]], s = [n[0], n[1]];
      break;
    case "L":
      i.push(...Rr(o[0], o[1], n[0], n[1], t)), o = [n[0], n[1]];
      break;
    case "C": {
      const [l, c, h, u, d, f] = n;
      i.push(...AT(l, c, h, u, d, f, o, t)), o = [d, f];
      break;
    }
    case "Z":
      i.push(...Rr(o[0], o[1], s[0], s[1], t)), o = [s[0], s[1]];
  }
  return { type: "path", ops: i };
}
function Ua(e, t) {
  const r = [];
  for (const i of e) if (i.length) {
    const s = t.maxRandomnessOffset || 0, o = i.length;
    if (o > 2) {
      r.push({ op: "move", data: [i[0][0] + Ft(s, t), i[0][1] + Ft(s, t)] });
      for (let a = 1; a < o; a++) r.push({ op: "lineTo", data: [i[a][0] + Ft(s, t), i[a][1] + Ft(s, t)] });
    }
  }
  return { type: "fillPath", ops: r };
}
function wi(e, t) {
  return (function(r, i) {
    let s = r.fillStyle || "hachure";
    if (!Fe[s]) switch (s) {
      case "zigzag":
        Fe[s] || (Fe[s] = new kT(i));
        break;
      case "cross-hatch":
        Fe[s] || (Fe[s] = new TT(i));
        break;
      case "dots":
        Fe[s] || (Fe[s] = new ST(i));
        break;
      case "dashed":
        Fe[s] || (Fe[s] = new wT(i));
        break;
      case "zigzag-line":
        Fe[s] || (Fe[s] = new _T(i));
        break;
      default:
        s = "hachure", Fe[s] || (Fe[s] = new zl(i));
    }
    return Fe[s];
  })(t, LT).fillPolygons(e, t);
}
function Vc(e) {
  const t = Object.assign({}, e);
  return t.randomizer = void 0, e.seed && (t.seed = e.seed + 1), t;
}
function Fp(e) {
  return e.randomizer || (e.randomizer = new BT(e.seed || 0)), e.randomizer.next();
}
function Go(e, t, r, i = 1) {
  return r.roughness * i * (Fp(r) * (t - e) + e);
}
function Ft(e, t, r = 1) {
  return Go(-e, e, t, r);
}
function Rr(e, t, r, i, s, o = !1) {
  const a = o ? s.disableMultiStrokeFill : s.disableMultiStroke, n = Yn(e, t, r, i, s, !0, !1);
  if (a) return n;
  const l = Yn(e, t, r, i, s, !0, !0);
  return n.concat(l);
}
function Yn(e, t, r, i, s, o, a) {
  const n = Math.pow(e - r, 2) + Math.pow(t - i, 2), l = Math.sqrt(n);
  let c = 1;
  c = l < 200 ? 1 : l > 500 ? 0.4 : -16668e-7 * l + 1.233334;
  let h = s.maxRandomnessOffset || 0;
  h * h * 100 > n && (h = l / 10);
  const u = h / 2, d = 0.2 + 0.2 * Fp(s);
  let f = s.bowing * s.maxRandomnessOffset * (i - t) / 200, m = s.bowing * s.maxRandomnessOffset * (e - r) / 200;
  f = Ft(f, s, c), m = Ft(m, s, c);
  const y = [], C = () => Ft(u, s, c), x = () => Ft(h, s, c), b = s.preserveVertices;
  return a ? y.push({ op: "move", data: [e + (b ? 0 : C()), t + (b ? 0 : C())] }) : y.push({ op: "move", data: [e + (b ? 0 : Ft(h, s, c)), t + (b ? 0 : Ft(h, s, c))] }), a ? y.push({ op: "bcurveTo", data: [f + e + (r - e) * d + C(), m + t + (i - t) * d + C(), f + e + 2 * (r - e) * d + C(), m + t + 2 * (i - t) * d + C(), r + (b ? 0 : C()), i + (b ? 0 : C())] }) : y.push({ op: "bcurveTo", data: [f + e + (r - e) * d + x(), m + t + (i - t) * d + x(), f + e + 2 * (r - e) * d + x(), m + t + 2 * (i - t) * d + x(), r + (b ? 0 : x()), i + (b ? 0 : x())] }), y;
}
function uo(e, t, r) {
  if (!e.length) return [];
  const i = [];
  i.push([e[0][0] + Ft(t, r), e[0][1] + Ft(t, r)]), i.push([e[0][0] + Ft(t, r), e[0][1] + Ft(t, r)]);
  for (let s = 1; s < e.length; s++) i.push([e[s][0] + Ft(t, r), e[s][1] + Ft(t, r)]), s === e.length - 1 && i.push([e[s][0] + Ft(t, r), e[s][1] + Ft(t, r)]);
  return Xo(i, null, r);
}
function Xo(e, t, r) {
  const i = e.length, s = [];
  if (i > 3) {
    const o = [], a = 1 - r.curveTightness;
    s.push({ op: "move", data: [e[1][0], e[1][1]] });
    for (let n = 1; n + 2 < i; n++) {
      const l = e[n];
      o[0] = [l[0], l[1]], o[1] = [l[0] + (a * e[n + 1][0] - a * e[n - 1][0]) / 6, l[1] + (a * e[n + 1][1] - a * e[n - 1][1]) / 6], o[2] = [e[n + 1][0] + (a * e[n][0] - a * e[n + 2][0]) / 6, e[n + 1][1] + (a * e[n][1] - a * e[n + 2][1]) / 6], o[3] = [e[n + 1][0], e[n + 1][1]], s.push({ op: "bcurveTo", data: [o[1][0], o[1][1], o[2][0], o[2][1], o[3][0], o[3][1]] });
    }
  } else i === 3 ? (s.push({ op: "move", data: [e[1][0], e[1][1]] }), s.push({ op: "bcurveTo", data: [e[1][0], e[1][1], e[2][0], e[2][1], e[2][0], e[2][1]] })) : i === 2 && s.push(...Yn(e[0][0], e[0][1], e[1][0], e[1][1], r, !0, !0));
  return s;
}
function Kc(e, t, r, i, s, o, a, n) {
  const l = [], c = [];
  if (n.roughness === 0) {
    e /= 4, c.push([t + i * Math.cos(-e), r + s * Math.sin(-e)]);
    for (let h = 0; h <= 2 * Math.PI; h += e) {
      const u = [t + i * Math.cos(h), r + s * Math.sin(h)];
      l.push(u), c.push(u);
    }
    c.push([t + i * Math.cos(0), r + s * Math.sin(0)]), c.push([t + i * Math.cos(e), r + s * Math.sin(e)]);
  } else {
    const h = Ft(0.5, n) - Math.PI / 2;
    c.push([Ft(o, n) + t + 0.9 * i * Math.cos(h - e), Ft(o, n) + r + 0.9 * s * Math.sin(h - e)]);
    const u = 2 * Math.PI + h - 0.01;
    for (let d = h; d < u; d += e) {
      const f = [Ft(o, n) + t + i * Math.cos(d), Ft(o, n) + r + s * Math.sin(d)];
      l.push(f), c.push(f);
    }
    c.push([Ft(o, n) + t + i * Math.cos(h + 2 * Math.PI + 0.5 * a), Ft(o, n) + r + s * Math.sin(h + 2 * Math.PI + 0.5 * a)]), c.push([Ft(o, n) + t + 0.98 * i * Math.cos(h + a), Ft(o, n) + r + 0.98 * s * Math.sin(h + a)]), c.push([Ft(o, n) + t + 0.9 * i * Math.cos(h + 0.5 * a), Ft(o, n) + r + 0.9 * s * Math.sin(h + 0.5 * a)]);
  }
  return [c, l];
}
function Zc(e, t, r, i, s, o, a, n, l) {
  const c = o + Ft(0.1, l), h = [];
  h.push([Ft(n, l) + t + 0.9 * i * Math.cos(c - e), Ft(n, l) + r + 0.9 * s * Math.sin(c - e)]);
  for (let u = c; u <= a; u += e) h.push([Ft(n, l) + t + i * Math.cos(u), Ft(n, l) + r + s * Math.sin(u)]);
  return h.push([t + i * Math.cos(a), r + s * Math.sin(a)]), h.push([t + i * Math.cos(a), r + s * Math.sin(a)]), Xo(h, null, l);
}
function AT(e, t, r, i, s, o, a, n) {
  const l = [], c = [n.maxRandomnessOffset || 1, (n.maxRandomnessOffset || 1) + 0.3];
  let h = [0, 0];
  const u = n.disableMultiStroke ? 1 : 2, d = n.preserveVertices;
  for (let f = 0; f < u; f++) f === 0 ? l.push({ op: "move", data: [a[0], a[1]] }) : l.push({ op: "move", data: [a[0] + (d ? 0 : Ft(c[0], n)), a[1] + (d ? 0 : Ft(c[0], n))] }), h = d ? [s, o] : [s + Ft(c[f], n), o + Ft(c[f], n)], l.push({ op: "bcurveTo", data: [e + Ft(c[f], n), t + Ft(c[f], n), r + Ft(c[f], n), i + Ft(c[f], n), h[0], h[1]] });
  return l;
}
function gs(e) {
  return [...e];
}
function Qc(e, t = 0) {
  const r = e.length;
  if (r < 3) throw new Error("A curve must have at least three points.");
  const i = [];
  if (r === 3) i.push(gs(e[0]), gs(e[1]), gs(e[2]), gs(e[2]));
  else {
    const s = [];
    s.push(e[0], e[0]);
    for (let n = 1; n < e.length; n++) s.push(e[n]), n === e.length - 1 && s.push(e[n]);
    const o = [], a = 1 - t;
    i.push(gs(s[0]));
    for (let n = 1; n + 2 < s.length; n++) {
      const l = s[n];
      o[0] = [l[0], l[1]], o[1] = [l[0] + (a * s[n + 1][0] - a * s[n - 1][0]) / 6, l[1] + (a * s[n + 1][1] - a * s[n - 1][1]) / 6], o[2] = [s[n + 1][0] + (a * s[n][0] - a * s[n + 2][0]) / 6, s[n + 1][1] + (a * s[n][1] - a * s[n + 2][1]) / 6], o[3] = [s[n + 1][0], s[n + 1][1]], i.push(o[1], o[2], o[3]);
    }
  }
  return i;
}
function Lo(e, t) {
  return Math.pow(e[0] - t[0], 2) + Math.pow(e[1] - t[1], 2);
}
function ET(e, t, r) {
  const i = Lo(t, r);
  if (i === 0) return Lo(e, t);
  let s = ((e[0] - t[0]) * (r[0] - t[0]) + (e[1] - t[1]) * (r[1] - t[1])) / i;
  return s = Math.max(0, Math.min(1, s)), Lo(e, Zr(t, r, s));
}
function Zr(e, t, r) {
  return [e[0] + (t[0] - e[0]) * r, e[1] + (t[1] - e[1]) * r];
}
function Gn(e, t, r, i) {
  const s = i || [];
  if ((function(n, l) {
    const c = n[l + 0], h = n[l + 1], u = n[l + 2], d = n[l + 3];
    let f = 3 * h[0] - 2 * c[0] - d[0];
    f *= f;
    let m = 3 * h[1] - 2 * c[1] - d[1];
    m *= m;
    let y = 3 * u[0] - 2 * d[0] - c[0];
    y *= y;
    let C = 3 * u[1] - 2 * d[1] - c[1];
    return C *= C, f < y && (f = y), m < C && (m = C), f + m;
  })(e, t) < r) {
    const n = e[t + 0];
    s.length ? (o = s[s.length - 1], a = n, Math.sqrt(Lo(o, a)) > 1 && s.push(n)) : s.push(n), s.push(e[t + 3]);
  } else {
    const l = e[t + 0], c = e[t + 1], h = e[t + 2], u = e[t + 3], d = Zr(l, c, 0.5), f = Zr(c, h, 0.5), m = Zr(h, u, 0.5), y = Zr(d, f, 0.5), C = Zr(f, m, 0.5), x = Zr(y, C, 0.5);
    Gn([l, d, y, x], 0, r, s), Gn([x, C, m, u], 0, r, s);
  }
  var o, a;
  return s;
}
function MT(e, t) {
  return Vo(e, 0, e.length, t);
}
function Vo(e, t, r, i, s) {
  const o = s || [], a = e[t], n = e[r - 1];
  let l = 0, c = 1;
  for (let h = t + 1; h < r - 1; ++h) {
    const u = ET(e[h], a, n);
    u > l && (l = u, c = h);
  }
  return Math.sqrt(l) > i ? (Vo(e, t, c + 1, i, o), Vo(e, c, r, i, o)) : (o.length || o.push(a), o.push(n)), o;
}
function Ya(e, t = 0.15, r) {
  const i = [], s = (e.length - 1) / 3;
  for (let o = 0; o < s; o++)
    Gn(e, 3 * o, t, i);
  return r && r > 0 ? Vo(i, 0, i.length, r) : i;
}
const Oe = "none";
class Ko {
  constructor(t) {
    this.defaultOptions = { maxRandomnessOffset: 2, roughness: 1, bowing: 1, stroke: "#000", strokeWidth: 1, curveTightness: 0, curveFitting: 0.95, curveStepCount: 9, fillStyle: "hachure", fillWeight: -1, hachureAngle: -41, hachureGap: -1, dashOffset: -1, dashGap: -1, zigzagOffset: -1, seed: 0, disableMultiStroke: !1, disableMultiStrokeFill: !1, preserveVertices: !1, fillShapeRoughnessGain: 0.8 }, this.config = t || {}, this.config.options && (this.defaultOptions = this._o(this.config.options));
  }
  static newSeed() {
    return Math.floor(Math.random() * 2 ** 31);
  }
  _o(t) {
    return t ? Object.assign({}, this.defaultOptions, t) : this.defaultOptions;
  }
  _d(t, r, i) {
    return { shape: t, sets: r || [], options: i || this.defaultOptions };
  }
  line(t, r, i, s, o) {
    const a = this._o(o);
    return this._d("line", [vp(t, r, i, s, a)], a);
  }
  rectangle(t, r, i, s, o) {
    const a = this._o(o), n = [], l = FT(t, r, i, s, a);
    if (a.fill) {
      const c = [[t, r], [t + i, r], [t + i, r + s], [t, r + s]];
      a.fillStyle === "solid" ? n.push(Ua([c], a)) : n.push(wi([c], a));
    }
    return a.stroke !== Oe && n.push(l), this._d("rectangle", n, a);
  }
  ellipse(t, r, i, s, o) {
    const a = this._o(o), n = [], l = Lp(i, s, a), c = Un(t, r, a, l);
    if (a.fill) if (a.fillStyle === "solid") {
      const h = Un(t, r, a, l).opset;
      h.type = "fillPath", n.push(h);
    } else n.push(wi([c.estimatedPoints], a));
    return a.stroke !== Oe && n.push(c.opset), this._d("ellipse", n, a);
  }
  circle(t, r, i, s) {
    const o = this.ellipse(t, r, i, i, s);
    return o.shape = "circle", o;
  }
  linearPath(t, r) {
    const i = this._o(r);
    return this._d("linearPath", [vo(t, !1, i)], i);
  }
  arc(t, r, i, s, o, a, n = !1, l) {
    const c = this._o(l), h = [], u = Gc(t, r, i, s, o, a, n, !0, c);
    if (n && c.fill) if (c.fillStyle === "solid") {
      const d = Object.assign({}, c);
      d.disableMultiStroke = !0;
      const f = Gc(t, r, i, s, o, a, !0, !1, d);
      f.type = "fillPath", h.push(f);
    } else h.push((function(d, f, m, y, C, x, b) {
      const T = d, _ = f;
      let B = Math.abs(m / 2), A = Math.abs(y / 2);
      B += Ft(0.01 * B, b), A += Ft(0.01 * A, b);
      let E = C, F = x;
      for (; E < 0; ) E += 2 * Math.PI, F += 2 * Math.PI;
      F - E > 2 * Math.PI && (E = 0, F = 2 * Math.PI);
      const Y = (F - E) / b.curveStepCount, W = [];
      for (let R = E; R <= F; R += Y) W.push([T + B * Math.cos(R), _ + A * Math.sin(R)]);
      return W.push([T + B * Math.cos(F), _ + A * Math.sin(F)]), W.push([T, _]), wi([W], b);
    })(t, r, i, s, o, a, c));
    return c.stroke !== Oe && h.push(u), this._d("arc", h, c);
  }
  curve(t, r) {
    const i = this._o(r), s = [], o = Yc(t, i);
    if (i.fill && i.fill !== Oe) if (i.fillStyle === "solid") {
      const a = Yc(t, Object.assign(Object.assign({}, i), { disableMultiStroke: !0, roughness: i.roughness ? i.roughness + i.fillShapeRoughnessGain : 0 }));
      s.push({ type: "fillPath", ops: this._mergedShape(a.ops) });
    } else {
      const a = [], n = t;
      if (n.length) {
        const l = typeof n[0][0] == "number" ? [n] : n;
        for (const c of l) c.length < 3 ? a.push(...c) : c.length === 3 ? a.push(...Ya(Qc([c[0], c[0], c[1], c[2]]), 10, (1 + i.roughness) / 2)) : a.push(...Ya(Qc(c), 10, (1 + i.roughness) / 2));
      }
      a.length && s.push(wi([a], i));
    }
    return i.stroke !== Oe && s.push(o), this._d("curve", s, i);
  }
  polygon(t, r) {
    const i = this._o(r), s = [], o = vo(t, !0, i);
    return i.fill && (i.fillStyle === "solid" ? s.push(Ua([t], i)) : s.push(wi([t], i))), i.stroke !== Oe && s.push(o), this._d("polygon", s, i);
  }
  path(t, r) {
    const i = this._o(r), s = [];
    if (!t) return this._d("path", s, i);
    t = (t || "").replace(/\n/g, " ").replace(/(-\s)/g, "-").replace("/(ss)/g", " ");
    const o = i.fill && i.fill !== "transparent" && i.fill !== Oe, a = i.stroke !== Oe, n = !!(i.simplification && i.simplification < 1), l = (function(h, u, d) {
      const f = _p(wp(Wl(h))), m = [];
      let y = [], C = [0, 0], x = [];
      const b = () => {
        x.length >= 4 && y.push(...Ya(x, u)), x = [];
      }, T = () => {
        b(), y.length && (m.push(y), y = []);
      };
      for (const { key: B, data: A } of f) switch (B) {
        case "M":
          T(), C = [A[0], A[1]], y.push(C);
          break;
        case "L":
          b(), y.push([A[0], A[1]]);
          break;
        case "C":
          if (!x.length) {
            const E = y.length ? y[y.length - 1] : C;
            x.push([E[0], E[1]]);
          }
          x.push([A[0], A[1]]), x.push([A[2], A[3]]), x.push([A[4], A[5]]);
          break;
        case "Z":
          b(), y.push([C[0], C[1]]);
      }
      if (T(), !d) return m;
      const _ = [];
      for (const B of m) {
        const A = MT(B, d);
        A.length && _.push(A);
      }
      return _;
    })(t, 1, n ? 4 - 4 * (i.simplification || 1) : (1 + i.roughness) / 2), c = Xc(t, i);
    if (o) if (i.fillStyle === "solid") if (l.length === 1) {
      const h = Xc(t, Object.assign(Object.assign({}, i), { disableMultiStroke: !0, roughness: i.roughness ? i.roughness + i.fillShapeRoughnessGain : 0 }));
      s.push({ type: "fillPath", ops: this._mergedShape(h.ops) });
    } else s.push(Ua(l, i));
    else s.push(wi(l, i));
    return a && (n ? l.forEach(((h) => {
      s.push(vo(h, !1, i));
    })) : s.push(c)), this._d("path", s, i);
  }
  opsToPath(t, r) {
    let i = "";
    for (const s of t.ops) {
      const o = typeof r == "number" && r >= 0 ? s.data.map(((a) => +a.toFixed(r))) : s.data;
      switch (s.op) {
        case "move":
          i += `M${o[0]} ${o[1]} `;
          break;
        case "bcurveTo":
          i += `C${o[0]} ${o[1]}, ${o[2]} ${o[3]}, ${o[4]} ${o[5]} `;
          break;
        case "lineTo":
          i += `L${o[0]} ${o[1]} `;
      }
    }
    return i.trim();
  }
  toPaths(t) {
    const r = t.sets || [], i = t.options || this.defaultOptions, s = [];
    for (const o of r) {
      let a = null;
      switch (o.type) {
        case "path":
          a = { d: this.opsToPath(o), stroke: i.stroke, strokeWidth: i.strokeWidth, fill: Oe };
          break;
        case "fillPath":
          a = { d: this.opsToPath(o), stroke: Oe, strokeWidth: 0, fill: i.fill || Oe };
          break;
        case "fillSketch":
          a = this.fillSketch(o, i);
      }
      a && s.push(a);
    }
    return s;
  }
  fillSketch(t, r) {
    let i = r.fillWeight;
    return i < 0 && (i = r.strokeWidth / 2), { d: this.opsToPath(t), stroke: r.fill || Oe, strokeWidth: i, fill: Oe };
  }
  _mergedShape(t) {
    return t.filter(((r, i) => i === 0 || r.op !== "move"));
  }
}
class $T {
  constructor(t, r) {
    this.canvas = t, this.ctx = this.canvas.getContext("2d"), this.gen = new Ko(r);
  }
  draw(t) {
    const r = t.sets || [], i = t.options || this.getDefaultOptions(), s = this.ctx, o = t.options.fixedDecimalPlaceDigits;
    for (const a of r) switch (a.type) {
      case "path":
        s.save(), s.strokeStyle = i.stroke === "none" ? "transparent" : i.stroke, s.lineWidth = i.strokeWidth, i.strokeLineDash && s.setLineDash(i.strokeLineDash), i.strokeLineDashOffset && (s.lineDashOffset = i.strokeLineDashOffset), this._drawToContext(s, a, o), s.restore();
        break;
      case "fillPath": {
        s.save(), s.fillStyle = i.fill || "";
        const n = t.shape === "curve" || t.shape === "polygon" || t.shape === "path" ? "evenodd" : "nonzero";
        this._drawToContext(s, a, o, n), s.restore();
        break;
      }
      case "fillSketch":
        this.fillSketch(s, a, i);
    }
  }
  fillSketch(t, r, i) {
    let s = i.fillWeight;
    s < 0 && (s = i.strokeWidth / 2), t.save(), i.fillLineDash && t.setLineDash(i.fillLineDash), i.fillLineDashOffset && (t.lineDashOffset = i.fillLineDashOffset), t.strokeStyle = i.fill || "", t.lineWidth = s, this._drawToContext(t, r, i.fixedDecimalPlaceDigits), t.restore();
  }
  _drawToContext(t, r, i, s = "nonzero") {
    t.beginPath();
    for (const o of r.ops) {
      const a = typeof i == "number" && i >= 0 ? o.data.map(((n) => +n.toFixed(i))) : o.data;
      switch (o.op) {
        case "move":
          t.moveTo(a[0], a[1]);
          break;
        case "bcurveTo":
          t.bezierCurveTo(a[0], a[1], a[2], a[3], a[4], a[5]);
          break;
        case "lineTo":
          t.lineTo(a[0], a[1]);
      }
    }
    r.type === "fillPath" ? t.fill(s) : t.stroke();
  }
  get generator() {
    return this.gen;
  }
  getDefaultOptions() {
    return this.gen.defaultOptions;
  }
  line(t, r, i, s, o) {
    const a = this.gen.line(t, r, i, s, o);
    return this.draw(a), a;
  }
  rectangle(t, r, i, s, o) {
    const a = this.gen.rectangle(t, r, i, s, o);
    return this.draw(a), a;
  }
  ellipse(t, r, i, s, o) {
    const a = this.gen.ellipse(t, r, i, s, o);
    return this.draw(a), a;
  }
  circle(t, r, i, s) {
    const o = this.gen.circle(t, r, i, s);
    return this.draw(o), o;
  }
  linearPath(t, r) {
    const i = this.gen.linearPath(t, r);
    return this.draw(i), i;
  }
  polygon(t, r) {
    const i = this.gen.polygon(t, r);
    return this.draw(i), i;
  }
  arc(t, r, i, s, o, a, n = !1, l) {
    const c = this.gen.arc(t, r, i, s, o, a, n, l);
    return this.draw(c), c;
  }
  curve(t, r) {
    const i = this.gen.curve(t, r);
    return this.draw(i), i;
  }
  path(t, r) {
    const i = this.gen.path(t, r);
    return this.draw(i), i;
  }
}
const fo = "http://www.w3.org/2000/svg";
class OT {
  constructor(t, r) {
    this.svg = t, this.gen = new Ko(r);
  }
  draw(t) {
    const r = t.sets || [], i = t.options || this.getDefaultOptions(), s = this.svg.ownerDocument || window.document, o = s.createElementNS(fo, "g"), a = t.options.fixedDecimalPlaceDigits;
    for (const n of r) {
      let l = null;
      switch (n.type) {
        case "path":
          l = s.createElementNS(fo, "path"), l.setAttribute("d", this.opsToPath(n, a)), l.setAttribute("stroke", i.stroke), l.setAttribute("stroke-width", i.strokeWidth + ""), l.setAttribute("fill", "none"), i.strokeLineDash && l.setAttribute("stroke-dasharray", i.strokeLineDash.join(" ").trim()), i.strokeLineDashOffset && l.setAttribute("stroke-dashoffset", `${i.strokeLineDashOffset}`);
          break;
        case "fillPath":
          l = s.createElementNS(fo, "path"), l.setAttribute("d", this.opsToPath(n, a)), l.setAttribute("stroke", "none"), l.setAttribute("stroke-width", "0"), l.setAttribute("fill", i.fill || ""), t.shape !== "curve" && t.shape !== "polygon" || l.setAttribute("fill-rule", "evenodd");
          break;
        case "fillSketch":
          l = this.fillSketch(s, n, i);
      }
      l && o.appendChild(l);
    }
    return o;
  }
  fillSketch(t, r, i) {
    let s = i.fillWeight;
    s < 0 && (s = i.strokeWidth / 2);
    const o = t.createElementNS(fo, "path");
    return o.setAttribute("d", this.opsToPath(r, i.fixedDecimalPlaceDigits)), o.setAttribute("stroke", i.fill || ""), o.setAttribute("stroke-width", s + ""), o.setAttribute("fill", "none"), i.fillLineDash && o.setAttribute("stroke-dasharray", i.fillLineDash.join(" ").trim()), i.fillLineDashOffset && o.setAttribute("stroke-dashoffset", `${i.fillLineDashOffset}`), o;
  }
  get generator() {
    return this.gen;
  }
  getDefaultOptions() {
    return this.gen.defaultOptions;
  }
  opsToPath(t, r) {
    return this.gen.opsToPath(t, r);
  }
  line(t, r, i, s, o) {
    const a = this.gen.line(t, r, i, s, o);
    return this.draw(a);
  }
  rectangle(t, r, i, s, o) {
    const a = this.gen.rectangle(t, r, i, s, o);
    return this.draw(a);
  }
  ellipse(t, r, i, s, o) {
    const a = this.gen.ellipse(t, r, i, s, o);
    return this.draw(a);
  }
  circle(t, r, i, s) {
    const o = this.gen.circle(t, r, i, s);
    return this.draw(o);
  }
  linearPath(t, r) {
    const i = this.gen.linearPath(t, r);
    return this.draw(i);
  }
  polygon(t, r) {
    const i = this.gen.polygon(t, r);
    return this.draw(i);
  }
  arc(t, r, i, s, o, a, n = !1, l) {
    const c = this.gen.arc(t, r, i, s, o, a, n, l);
    return this.draw(c);
  }
  curve(t, r) {
    const i = this.gen.curve(t, r);
    return this.draw(i);
  }
  path(t, r) {
    const i = this.gen.path(t, r);
    return this.draw(i);
  }
}
var yt = { canvas: (e, t) => new $T(e, t), svg: (e, t) => new OT(e, t), generator: (e) => new Ko(e), newSeed: () => Ko.newSeed() }, DT = 1, PT = 3;
async function Hl(e) {
  const t = e.getElementsByTagName("img");
  if (!t || t.length === 0)
    return;
  const r = !jl(e);
  await Promise.all(
    [...t].map(
      (i) => new Promise((s) => {
        function o() {
          if (i.style.display = "flex", i.style.flexDirection = "column", r) {
            const a = Rt().fontSize ? Rt().fontSize : window.getComputedStyle(document.body).fontSize, n = 5, [l = Od.fontSize] = sa(a), c = l * n + "px";
            i.style.minWidth = c, i.style.maxWidth = c;
          } else
            i.style.width = "100%";
          s(i);
        }
        p(o, "setupImage"), setTimeout(() => {
          i.complete && o();
        }), i.addEventListener("error", o), i.addEventListener("load", o);
      })
    )
  );
}
p(Hl, "configureLabelImages");
function jl(e) {
  return e.nodeType === PT ? e.textContent?.trim() !== "" : e.nodeType !== DT || e.tagName.toLowerCase() === "img" ? !1 : [...e.childNodes].some(jl);
}
p(jl, "hasTextBesidesImages");
var Jc = 3, IT = 32, RT = /* @__PURE__ */ p(async (e, t, r) => {
  const i = Rt(), s = e.insert("g").attr("class", r ?? "node default").attr("id", t.domId || t.id), o = s.insert("g").attr("class", "label").attr("style", le(t.labelStyle)), n = [
    { text: typeof t.label == "string" ? t.label : t.label?.[0] ?? "", cssClass: "c4-name" },
    { text: t.stereotype, cssClass: "c4-type" },
    ...(t.description ?? []).map((x) => ({ text: x, cssClass: "c4-descr" }))
  ].filter((x) => x.text), l = t.width ? Math.max(t.width - 2 * (t.padding ?? 0), IT) : Rt().flowchart?.wrappingWidth ?? 200, h = i.c4?.wrap ?? !0 ? l : Number.POSITIVE_INFINITY, u = await Promise.all(
    n.map(async (x) => {
      const b = o.append("g").attr("class", x.cssClass), T = await Ve(
        b,
        qe(Ir(x.text ?? ""), i),
        {
          useHtmlLabels: !1,
          markdown: !1,
          isNode: !0,
          width: h,
          style: t.labelStyle
        },
        i
      );
      return Ot(T).selectAll("tspan.text-outer-tspan").attr("text-anchor", "middle"), Ot(T).selectAll("tspan.text-inner-tspan").attr("font-weight", null).attr("font-style", null), { el: b, box: b.node().getBBox() };
    })
  ), d = Math.max(...u.map(({ box: x }) => x.width), 0);
  let f = 0;
  for (const { el: x, box: b } of u)
    x.attr("transform", `translate(${d / 2 - b.x - b.width / 2}, ${f - b.y})`), f += b.height + Jc;
  const m = u.length > 0 ? f - Jc : 0;
  o.insert("rect", ":first-child"), o.attr("transform", `translate(${-d / 2}, ${-m / 2})`);
  const y = o.node().getBBox(), C = (t.padding ?? 0) / 2;
  return { shapeSvg: s, bbox: y, halfPadding: C, label: o };
}, "c4LabelHelper"), Tt = /* @__PURE__ */ p(async (e, t, r) => {
  if (t.stereotype !== void 0)
    return RT(e, t, r);
  let i;
  const s = t.useHtmlLabels || lr(Rt()?.htmlLabels);
  r ? i = r : i = "node default";
  const o = e.insert("g").attr("class", i).attr("id", t.domId || t.id), a = o.insert("g").attr("class", "label").attr("style", le(t.labelStyle));
  let n;
  t.label === void 0 ? n = "" : n = typeof t.label == "string" ? t.label : t.label[0];
  const l = !!t.icon || !!t.img, c = t.labelType === "markdown", h = await Ve(
    a,
    qe(Ir(n), Rt()),
    {
      useHtmlLabels: s,
      width: t.width || t.wrappingWidth || Rt().flowchart?.wrappingWidth,
      classes: c ? "markdown-node-label" : "",
      style: t.labelStyle,
      addSvgBackground: l,
      markdown: c
    },
    Rt()
  ), u = (t?.padding ?? 0) / 2;
  let d;
  if (s) {
    const f = h.children[0], m = Ot(h);
    await Hl(f), d = await ni.measure(
      () => f.getBoundingClientRect()
    ), m.attr("width", d.width), m.attr("height", d.height);
  } else
    d = await ni.measure(
      () => h.getBBox()
    );
  return s ? a.attr("transform", "translate(" + -d.width / 2 + ", " + -d.height / 2 + ")") : a.attr("transform", "translate(0, " + -d.height / 2 + ")"), t.centerLabel && a.attr("transform", "translate(" + -d.width / 2 + ", " + -d.height / 2 + ")"), a.insert("rect", ":first-child"), { shapeSvg: o, bbox: d, halfPadding: u, label: a };
}, "labelHelper"), Ga = /* @__PURE__ */ p(async (e, t, r) => {
  const i = r.useHtmlLabels ?? Se(Rt()), s = e.insert("g").attr("class", "label").attr("style", r.labelStyle || ""), o = await Ve(s, qe(Ir(t), Rt()), {
    useHtmlLabels: i,
    width: r.width || Rt()?.flowchart?.wrappingWidth,
    style: r.labelStyle,
    addSvgBackground: !!r.icon || !!r.img
  }), a = r.padding / 2;
  let n;
  if (Se(Rt())) {
    const l = o.children[0], c = Ot(o);
    n = await ni.measure(
      () => l.getBoundingClientRect()
    ), c.attr("width", n.width), c.attr("height", n.height);
  } else
    n = await ni.measure(
      () => o.getBBox()
    );
  return i ? s.attr("transform", "translate(" + -n.width / 2 + ", " + -n.height / 2 + ")") : s.attr("transform", "translate(0, " + -n.height / 2 + ")"), r.centerLabel && s.attr("transform", "translate(" + -n.width / 2 + ", " + -n.height / 2 + ")"), s.insert("rect", ":first-child"), { shapeSvg: e, bbox: n, halfPadding: a, label: s };
}, "insertLabel"), xt = /* @__PURE__ */ p((e, t, r) => {
  if (r) {
    e.width = r.width, e.height = r.height;
    return;
  }
  const i = t.node().getBBox();
  e.width = i.width, e.height = i.height;
}, "updateNodeBounds"), St = /* @__PURE__ */ p((e, t) => (e.look === "handDrawn" ? "rough-node" : "node") + " " + e.cssClasses + " " + (t || ""), "getNodeClasses");
function zt(e) {
  const t = e.map((r, i) => `${i === 0 ? "M" : "L"}${r.x},${r.y}`);
  return t.push("Z"), t.join(" ");
}
p(zt, "createPathFromPoints");
function Nr(e, t, r, i, s, o) {
  const a = [], l = r - e, c = i - t, h = l / o, u = 2 * Math.PI / h, d = t + c / 2;
  for (let f = 0; f <= 50; f++) {
    const m = f / 50, y = e + m * l, C = d + s * Math.sin(u * (y - e));
    a.push({ x: y, y: C });
  }
  return a;
}
p(Nr, "generateFullSineWavePoints");
function ir(e, t, r, i, s, o) {
  const a = [], n = s * Math.PI / 180, h = (o * Math.PI / 180 - n) / (i - 1);
  for (let u = 0; u < i; u++) {
    const d = n + u * h, f = e + r * Math.cos(d), m = t + r * Math.sin(d);
    a.push({ x: -f, y: -m });
  }
  return a;
}
p(ir, "generateCirclePoints");
function Xn(e) {
  const t = Array.from(e.childNodes).filter(
    (l) => l.tagName === "path"
  ), r = document.createElementNS("http://www.w3.org/2000/svg", "path"), i = t.map((l) => l.getAttribute("d")).filter((l) => l !== null).join(" ");
  r.setAttribute("d", i);
  const s = t.find((l) => l.getAttribute("fill") !== "none"), o = t.find((l) => l.getAttribute("stroke") !== "none"), a = /* @__PURE__ */ p((l, c) => l?.getAttribute(c) ?? void 0, "getAttr");
  if (s) {
    const l = {
      fill: a(s, "fill"),
      "fill-opacity": a(s, "fill-opacity") ?? "1"
    };
    Object.entries(l).forEach(([c, h]) => {
      h && r.setAttribute(c, h);
    });
  }
  if (o) {
    const l = {
      stroke: a(o, "stroke"),
      "stroke-width": a(o, "stroke-width") ?? "1",
      "stroke-opacity": a(o, "stroke-opacity") ?? "1"
    };
    Object.entries(l).forEach(([c, h]) => {
      h && r.setAttribute(c, h);
    });
  }
  const n = document.createElementNS("http://www.w3.org/2000/svg", "g");
  return n.appendChild(r), n;
}
p(Xn, "mergePaths");
var NT = /* @__PURE__ */ p((e, t) => {
  var r = e.x, i = e.y, s = t.x - r, o = t.y - i, a = e.width / 2, n = e.height / 2, l, c;
  return Math.abs(o) * a > Math.abs(s) * n ? (o < 0 && (n = -n), l = o === 0 ? 0 : n * s / o, c = n) : (s < 0 && (a = -a), l = a, c = s === 0 ? 0 : a * o / s), { x: r + l, y: i + c };
}, "intersectRect"), di = NT, He = /* @__PURE__ */ p((e, t, r, i, s) => [
  "M",
  e + s,
  t,
  // Move to the first point
  "H",
  e + r - s,
  // Draw horizontal line to the beginning of the right corner
  "A",
  s,
  s,
  0,
  0,
  1,
  e + r,
  t + s,
  // Draw arc to the right top corner
  "V",
  t + i - s,
  // Draw vertical line down to the beginning of the right bottom corner
  "A",
  s,
  s,
  0,
  0,
  1,
  e + r - s,
  t + i,
  // Draw arc to the right bottom corner
  "H",
  e + s,
  // Draw horizontal line to the beginning of the left bottom corner
  "A",
  s,
  s,
  0,
  0,
  1,
  e,
  t + i - s,
  // Draw arc to the left bottom corner
  "V",
  t + s,
  // Draw vertical line up to the beginning of the left top corner
  "A",
  s,
  s,
  0,
  0,
  1,
  e + s,
  t,
  // Draw arc to the left top corner
  "Z"
  // Close the path
].join(" "), "createRoundedRectPathD"), qT = /* @__PURE__ */ p(async (e, t, r, i = !1, s = !1) => {
  let o = t || "";
  typeof o == "object" && (o = o[0]);
  const a = Rt(), n = Se(a);
  return await Ve(
    e,
    o,
    {
      style: r,
      isTitle: i,
      useHtmlLabels: n,
      markdown: !1,
      isNode: s,
      width: Number.POSITIVE_INFINITY
    },
    a
  );
}, "createLabel"), $r = qT;
function Ap(e, t) {
  return e.intersect(t);
}
p(Ap, "intersectNode");
var zT = Ap;
function Ep(e, t, r, i) {
  var s = e.x, o = e.y, a = s - i.x, n = o - i.y, l = Math.sqrt(t * t * n * n + r * r * a * a), c = Math.abs(t * r * a / l);
  i.x < s && (c = -c);
  var h = Math.abs(t * r * n / l);
  return i.y < o && (h = -h), { x: s + c, y: o + h };
}
p(Ep, "intersectEllipse");
var Mp = Ep;
function $p(e, t, r) {
  return Mp(e, t, t, r);
}
p($p, "intersectCircle");
var WT = $p;
function Op(e, t, r, i) {
  {
    const s = t.y - e.y, o = e.x - t.x, a = t.x * e.y - e.x * t.y, n = s * r.x + o * r.y + a, l = s * i.x + o * i.y + a, c = 1e-6;
    if (n !== 0 && l !== 0 && Vn(n, l))
      return;
    const h = i.y - r.y, u = r.x - i.x, d = i.x * r.y - r.x * i.y, f = h * e.x + u * e.y + d, m = h * t.x + u * t.y + d;
    if (Math.abs(f) < c && Math.abs(m) < c && Vn(f, m))
      return;
    const y = s * u - h * o;
    if (y === 0)
      return;
    const C = Math.abs(y / 2);
    let x = o * d - u * a;
    const b = x < 0 ? (x - C) / y : (x + C) / y;
    x = h * a - s * d;
    const T = x < 0 ? (x - C) / y : (x + C) / y;
    return { x: b, y: T };
  }
}
p(Op, "intersectLine");
function Vn(e, t) {
  return e * t > 0;
}
p(Vn, "sameSign");
var HT = Op;
function Dp(e, t, r) {
  let i = e.x, s = e.y, o = [], a = Number.POSITIVE_INFINITY, n = Number.POSITIVE_INFINITY;
  typeof t.forEach == "function" ? t.forEach(function(h) {
    a = Math.min(a, h.x), n = Math.min(n, h.y);
  }) : (a = Math.min(a, t.x), n = Math.min(n, t.y));
  let l = i - e.width / 2 - a, c = s - e.height / 2 - n;
  for (let h = 0; h < t.length; h++) {
    let u = t[h], d = t[h < t.length - 1 ? h + 1 : 0], f = HT(
      e,
      r,
      { x: l + u.x, y: c + u.y },
      { x: l + d.x, y: c + d.y }
    );
    f && o.push(f);
  }
  return o.length ? (o.length > 1 && o.sort(function(h, u) {
    let d = h.x - r.x, f = h.y - r.y, m = Math.sqrt(d * d + f * f), y = u.x - r.x, C = u.y - r.y, x = Math.sqrt(y * y + C * C);
    return m < x ? -1 : m === x ? 0 : 1;
  }), o[0]) : e;
}
p(Dp, "intersectPolygon");
var jT = Dp, ut = {
  node: zT,
  circle: WT,
  ellipse: Mp,
  polygon: jT,
  rect: di
};
function Pp(e, t) {
  const { labelStyles: r } = bt(t);
  t.labelStyle = r;
  const i = St(t);
  let s = i;
  i || (s = "anchor");
  const o = e.insert("g").attr("class", s).attr("id", t.domId || t.id), a = 1, { cssStyles: n } = t, l = yt.svg(o), c = gt(t, { fill: "black", stroke: "none", fillStyle: "solid" });
  t.look !== "handDrawn" && (c.roughness = 0);
  const h = l.circle(0, 0, a * 2, c), u = o.insert(() => h, ":first-child");
  return u.attr("class", "anchor").attr("style", le(n)), xt(t, u), t.intersect = function(d) {
    return q.info("Circle intersect", t, a, d), ut.circle(t, a, d);
  }, o;
}
p(Pp, "anchor");
function Kn(e, t, r, i, s, o, a) {
  const l = (e + r) / 2, c = (t + i) / 2, h = Math.atan2(i - t, r - e), u = (r - e) / 2, d = (i - t) / 2, f = u / s, m = d / o, y = Math.sqrt(f ** 2 + m ** 2);
  if (y > 1)
    throw new Error("The given radii are too small to create an arc between the points.");
  const C = Math.sqrt(1 - y ** 2), x = l + C * o * Math.sin(h) * (a ? -1 : 1), b = c - C * s * Math.cos(h) * (a ? -1 : 1), T = Math.atan2((t - b) / o, (e - x) / s);
  let B = Math.atan2((i - b) / o, (r - x) / s) - T;
  a && B < 0 && (B += 2 * Math.PI), !a && B > 0 && (B -= 2 * Math.PI);
  const A = [];
  for (let E = 0; E < 20; E++) {
    const F = E / 19, Y = T + F * B, W = x + s * Math.cos(Y), R = b + o * Math.sin(Y);
    A.push({ x: W, y: R });
  }
  return A;
}
p(Kn, "generateArcPoints");
function Ip(e, t, r) {
  const [i, s] = [t, r].sort((o, a) => a - o);
  return s * (1 - Math.sqrt(1 - (e / i / 2) ** 2));
}
p(Ip, "calculateArcSagitta");
async function Rp(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? 16 : s, a = t.look === "neo" ? 12 : s, n = /* @__PURE__ */ p((Y) => Y + a, "calcTotalHeight"), l = /* @__PURE__ */ p((Y) => {
    const W = Y / 2;
    return [W / (2.5 + Y / 50), W];
  }, "calcEllipseRadius"), { shapeSvg: c, bbox: h } = await Tt(e, t, St(t)), u = n(t?.height ? t?.height : h.height), [d, f] = l(u), m = Ip(u, d, f), C = (t?.width ? t?.width : h.width) + o * 2 + m - m, x = u, { cssStyles: b } = t, T = [
    { x: C / 2, y: -x / 2 },
    { x: -C / 2, y: -x / 2 },
    ...Kn(-C / 2, -x / 2, -C / 2, x / 2, d, f, !1),
    { x: C / 2, y: x / 2 },
    ...Kn(C / 2, x / 2, C / 2, -x / 2, d, f, !0)
  ], _ = yt.svg(c), B = gt(t, {});
  t.look !== "handDrawn" && (B.roughness = 0, B.fillStyle = "solid");
  const A = zt(T), E = _.path(A, B), F = c.insert(() => E, ":first-child");
  return F.attr("class", "basic label-container outer-path"), b && t.look !== "handDrawn" && F.selectAll("path").attr("style", b), i && t.look !== "handDrawn" && F.selectAll("path").attr("style", i), F.attr("transform", `translate(${d / 2}, 0)`), xt(t, F), t.intersect = function(Y) {
    return ut.polygon(t, T, Y);
  }, c;
}
p(Rp, "bowTieRect");
async function Np(e, t, { config: { themeVariables: r } }) {
  const { labelStyles: i, nodeStyles: s } = bt(t);
  t.labelStyle = i;
  const { shapeSvg: o, bbox: a, label: n } = await Tt(e, t, St(t)), l = r?.nodeBorder ?? r?.lineColor ?? "currentColor", c = t.padding ?? 12, h = Math.max(a.width + c * 2, t.width ?? 0, 80), u = Math.max(Math.min(h * 0.08, 12), 5), d = Math.max(a.height + c * 2 + u, t.height ?? 0), f = -d / 2 + u, m = d / 2, y = h * 0.72, C = [
    `M${-h / 2},${f}`,
    `L${-y / 2},${m}`,
    `A${y / 2},${u} 0 0 0 ${y / 2},${m}`,
    `L${h / 2},${f}`,
    `A${h / 2},${u} 0 0 0 ${-h / 2},${f}`,
    "Z"
  ].join(" "), { cssStyles: x } = t, b = o.insert("g", ":first-child").attr("class", "basic label-container");
  if (t.look === "handDrawn") {
    const F = yt.svg(o).path(C, gt(t, {}));
    b.node()?.appendChild(F), x && b.attr("style", x);
  } else
    b.append("path").attr("d", C).attr("style", s);
  b.append("ellipse").attr("cx", 0).attr("cy", f).attr("rx", h / 2).attr("ry", u).attr("style", `fill:none;stroke:${l};stroke-width:1px`), xt(t, b);
  const T = f + (m - f) / 2;
  n.attr(
    "transform",
    `translate(${-(a.width / 2) - (a.x - (a.left ?? 0))}, ${T - a.height / 2 - (a.y - (a.top ?? 0))})`
  );
  const _ = 12, B = /* @__PURE__ */ p((E, F, Y) => Array.from({ length: _ + 1 }, (W, R) => {
    const Q = Math.PI - R * Math.PI / _;
    return { x: E * Math.cos(Q), y: F + Y * u * Math.sin(Q) };
  }), "arc"), A = [...B(h / 2, f, -1), ...B(y / 2, m, 1).reverse()];
  return t.intersect = function(E) {
    return ut.polygon(t, A, E);
  }, o;
}
p(Np, "bucket");
var tu = 20, eu = 8, UT = 80, Xa = 8;
async function qp(e, t) {
  const { themeVariables: r } = Rt(), i = r.clusterBkg, s = r.clusterBorder, { nodeStyles: o } = bt(t), { shapeSvg: a, bbox: n } = await Tt(e, t, St(t)), l = t.padding ?? 8, c = n.height, h = Math.max(n.width + l * 2, UT, t?.width ?? 0), u = Math.max(
    c + eu + tu + l * 2,
    t?.height ?? 0
  ), d = -h / 2, f = -u / 2, m = -28 / 2, y = a.select(".label");
  y && (t.useHtmlLabels ?? Se(Rt()) ? y.attr("transform", `translate(${-n.width / 2}, ${-n.height / 2 + m})`) : y.attr("transform", `translate(0, ${-n.height / 2 + m})`));
  let C;
  if (t.look === "handDrawn") {
    const B = yt.svg(a), A = gt(t, {
      fill: i,
      stroke: s,
      fillStyle: "solid"
    }), E = B.path(
      He(d, f, h, u, Xa),
      A
    );
    C = a.insert(() => E, ":first-child"), C.attr("class", "basic label-container collapsed-group").attr("style", le(t.cssStyles));
  } else
    C = a.insert("rect", ":first-child"), C.attr("class", "basic label-container collapsed-group").attr("style", o).attr("rx", Xa).attr("ry", Xa).attr("x", d).attr("y", f).attr("width", h).attr("height", u).attr("fill", i).attr("stroke", s);
  const x = f + l + c + eu;
  a.append("line").attr("class", "collapsed-separator").attr("x1", d + 8).attr("y1", x).attr("x2", d + h - 8).attr("y2", x).attr("stroke", s).attr("stroke-dasharray", "3, 3");
  const b = x + tu / 2, T = 2.5, _ = 10;
  for (let B = -1; B <= 1; B++)
    a.append("circle").attr("class", "collapsed-indicator").attr("cx", B * _).attr("cy", b).attr("r", T).attr("fill", s);
  return xt(t, C), t.calcIntersect = function(B, A) {
    return ut.rect(B, A);
  }, t.intersect = function(B) {
    return ut.rect(t, B);
  }, a;
}
p(qp, "collapsedGroup");
function hr(e, t, r, i) {
  return e.insert("polygon", ":first-child").attr(
    "points",
    i.map(function(s) {
      return s.x + "," + s.y;
    }).join(" ")
  ).attr("class", "label-container").attr("transform", "translate(" + -t / 2 + "," + r / 2 + ")");
}
p(hr, "insertPolygonShape");
var YT = ["right", "left", "up", "down"], Ul = "point", GT = /* @__PURE__ */ p((e) => {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    switch (r) {
      case "x":
        t.add("right"), t.add("left");
        break;
      case "y":
        t.add("up"), t.add("down");
        break;
      default:
        t.add(r);
        break;
    }
  return t;
}, "expandAndDeduplicateDirections"), XT = /* @__PURE__ */ p((e) => YT.filter((t) => e.has(t)).join("|") || Ul, "getDirectionKey"), ru = {
  "right|left|up|down": /* @__PURE__ */ p(({ height: e, midpoint: t, padding: r, width: i }) => [
    { x: 0, y: 0 },
    { x: t, y: 0 },
    { x: i / 2, y: 2 * r },
    { x: i - t, y: 0 },
    { x: i, y: 0 },
    { x: i, y: -e / 3 },
    { x: i + 2 * r, y: -e / 2 },
    { x: i, y: -2 * e / 3 },
    { x: i, y: -e },
    { x: i - t, y: -e },
    { x: i / 2, y: -e - 2 * r },
    { x: t, y: -e },
    { x: 0, y: -e },
    { x: 0, y: -2 * e / 3 },
    { x: -2 * r, y: -e / 2 },
    { x: 0, y: -e / 3 }
  ], "right|left|up|down"),
  "right|left|up": /* @__PURE__ */ p(({ height: e, midpoint: t, width: r }) => [
    { x: t, y: 0 },
    { x: r - t, y: 0 },
    { x: r, y: -e / 2 },
    { x: r - t, y: -e },
    { x: t, y: -e },
    { x: 0, y: -e / 2 }
  ], "right|left|up"),
  "right|left|down": /* @__PURE__ */ p(({ height: e, midpoint: t, width: r }) => [
    { x: 0, y: 0 },
    { x: t, y: -e },
    { x: r - t, y: -e },
    { x: r, y: 0 }
  ], "right|left|down"),
  "right|up|down": /* @__PURE__ */ p(({ height: e, midpoint: t, width: r }) => [
    { x: 0, y: 0 },
    { x: r, y: -t },
    { x: r, y: -e + t },
    { x: 0, y: -e }
  ], "right|up|down"),
  "left|up|down": /* @__PURE__ */ p(({ height: e, midpoint: t, width: r }) => [
    { x: r, y: 0 },
    { x: 0, y: -t },
    { x: 0, y: -e + t },
    { x: r, y: -e }
  ], "left|up|down"),
  "right|left": /* @__PURE__ */ p(({ height: e, midpoint: t, padding: r, width: i }) => [
    { x: t, y: 0 },
    { x: t, y: -r },
    { x: i - t, y: -r },
    { x: i - t, y: 0 },
    { x: i, y: -e / 2 },
    { x: i - t, y: -e },
    { x: i - t, y: -e + r },
    { x: t, y: -e + r },
    { x: t, y: -e },
    { x: 0, y: -e / 2 }
  ], "right|left"),
  "up|down": /* @__PURE__ */ p(({ height: e, midpoint: t, padding: r, width: i }) => [
    { x: i / 2, y: 0 },
    { x: 0, y: -r },
    { x: t, y: -r },
    { x: t, y: -e + r },
    { x: 0, y: -e + r },
    { x: i / 2, y: -e },
    { x: i, y: -e + r },
    { x: i - t, y: -e + r },
    { x: i - t, y: -r },
    { x: i, y: -r }
  ], "up|down"),
  "right|up": /* @__PURE__ */ p(({ height: e, midpoint: t, width: r }) => [
    { x: 0, y: 0 },
    { x: r, y: -t },
    { x: 0, y: -e }
  ], "right|up"),
  "right|down": /* @__PURE__ */ p(({ height: e, width: t }) => [
    { x: 0, y: 0 },
    { x: t, y: 0 },
    { x: 0, y: -e }
  ], "right|down"),
  "left|up": /* @__PURE__ */ p(({ height: e, midpoint: t, width: r }) => [
    { x: r, y: 0 },
    { x: 0, y: -t },
    { x: r, y: -e }
  ], "left|up"),
  "left|down": /* @__PURE__ */ p(({ height: e, width: t }) => [
    { x: t, y: 0 },
    { x: 0, y: 0 },
    { x: t, y: -e }
  ], "left|down"),
  right: /* @__PURE__ */ p(({ height: e, midpoint: t, padding: r, width: i }) => [
    { x: t, y: -r },
    { x: t, y: -r },
    { x: i - t, y: -r },
    { x: i - t, y: 0 },
    { x: i, y: -e / 2 },
    { x: i - t, y: -e },
    { x: i - t, y: -e + r },
    { x: t, y: -e + r },
    { x: t, y: -e + r }
  ], "right"),
  left: /* @__PURE__ */ p(({ height: e, midpoint: t, padding: r, width: i }) => [
    { x: t, y: 0 },
    { x: t, y: -r },
    { x: i - t, y: -r },
    { x: i - t, y: -e + r },
    { x: t, y: -e + r },
    { x: t, y: -e },
    { x: 0, y: -e / 2 }
  ], "left"),
  up: /* @__PURE__ */ p(({ height: e, midpoint: t, padding: r, width: i }) => [
    { x: t, y: -r },
    { x: t, y: -e + r },
    { x: 0, y: -e + r },
    { x: i / 2, y: -e },
    { x: i, y: -e + r },
    { x: i - t, y: -e + r },
    { x: i - t, y: -r }
  ], "up"),
  down: /* @__PURE__ */ p(({ height: e, midpoint: t, padding: r, width: i }) => [
    { x: i / 2, y: 0 },
    { x: 0, y: -r },
    { x: t, y: -r },
    { x: t, y: -e + r },
    { x: i - t, y: -e + r },
    { x: i - t, y: -r },
    { x: i, y: -r }
  ], "down"),
  [Ul]: () => [{ x: 0, y: 0 }]
}, VT = /* @__PURE__ */ p((e, t, r, i) => {
  const s = GT(e), o = (r.padding ?? 0) / 2, a = t.height + 4 * o, n = a / 2, l = i ?? t.width + 2 * n + 2 * o, c = XT(s);
  return (ru[c] ?? ru[Ul])({ height: a, midpoint: n, padding: o, width: l });
}, "getArrowPoints");
async function zp(e, t) {
  const r = t, { shapeSvg: i, bbox: s } = await Tt(e, r, St(r)), o = r.padding ?? 0, a = s.height + 2 * o, n = a / 2, l = s.width + 2 * n + o, c = r.width ?? 0, u = r.positioned && (r.widthInColumns ?? 1) > 1 && c > l ? c : l, d = VT(r.directions ?? [], s, r, u), f = hr(i, u, a, d);
  return f.attr("style", r.style ?? null), xt(r, f), r.intersect = function(m) {
    return ut.polygon(r, d, m);
  }, i;
}
p(zp, "block_arrow");
async function Wp(e, t, { config: { themeVariables: r } }) {
  const { labelStyles: i, nodeStyles: s } = bt(t);
  t.labelStyle = i;
  const { shapeSvg: o, bbox: a, label: n } = await Tt(e, t, St(t)), l = r?.nodeBorder ?? r?.lineColor ?? "currentColor", c = t.padding ?? 12, h = 18, u = 12, d = Math.max(a.width + c * 2, t.width ?? 0, 90), f = Math.max(a.height + c * 2 + h, t.height ?? 0), m = -f / 2, { cssStyles: y } = t, C = o.insert("g", ":first-child").attr("class", "basic label-container");
  if (t.look === "handDrawn") {
    const T = yt.svg(o).path(
      He(-d / 2, m, d, f, u),
      gt(t, {})
    );
    C.node()?.appendChild(T), y && C.attr("style", y);
  } else
    C.append("rect").attr("x", -d / 2).attr("y", m).attr("width", d).attr("height", f).attr("rx", u).attr("ry", u).attr("style", s);
  C.append("line").attr("x1", -d / 2).attr("y1", m + h).attr("x2", d / 2).attr("y2", m + h).attr("style", `stroke:${l};stroke-width:1px`);
  for (let b = 0; b < 3; b++)
    C.append("circle").attr("cx", -d / 2 + 12 + b * 9).attr("cy", m + h / 2).attr("r", 2.5).attr("style", `fill:${l};stroke:none`);
  C.append("rect").attr("class", "browser-address-bar").attr("x", -d / 2 + 44).attr("y", m + 4).attr("width", Math.max(d - 56, 10)).attr("height", h - 8).attr("rx", 3).attr("ry", 3).attr("style", `fill:none;stroke:${l};stroke-width:1px;opacity:0.6`), xt(t, C);
  const x = m + h + (f - h) / 2;
  return n.attr(
    "transform",
    `translate(${-(a.width / 2) - (a.x - (a.left ?? 0))}, ${x - a.height / 2 - (a.y - (a.top ?? 0))})`
  ), t.intersect = function(b) {
    return ut.rect(t, b);
  }, o;
}
p(Wp, "browser");
var po = 12;
async function Hp(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? 28 : s, a = t.look === "neo" ? 24 : s, { shapeSvg: n, bbox: l } = await Tt(e, t, St(t)), c = (t?.width ?? l.width) + (t.look === "neo" ? o * 2 : o + po), h = (t?.height ?? l.height) + (t.look === "neo" ? a * 2 : a), u = 0, d = c, f = -h, m = 0, y = [
    { x: u + po, y: f },
    { x: d, y: f },
    { x: d, y: m },
    { x: u, y: m },
    { x: u, y: f + po },
    { x: u + po, y: f }
  ];
  let C;
  const { cssStyles: x } = t;
  if (t.look === "handDrawn") {
    const b = yt.svg(n), T = gt(t, {}), _ = zt(y), B = b.path(_, T);
    C = n.insert(() => B, ":first-child").attr("transform", `translate(${-c / 2}, ${h / 2})`), x && C.attr("style", x);
  } else
    C = hr(n, c, h, y);
  return i && C.attr("style", i), xt(t, C), t.intersect = function(b) {
    return ut.polygon(t, y, b);
  }, n;
}
p(Hp, "card");
function jp(e, t) {
  const { nodeStyles: r } = bt(t);
  t.label = "";
  const i = e.insert("g").attr("class", St(t)).attr("id", t.domId ?? t.id), { cssStyles: s } = t, o = Math.max(28, t.width ?? 0), a = [
    { x: 0, y: o / 2 },
    { x: o / 2, y: 0 },
    { x: 0, y: -o / 2 },
    { x: -o / 2, y: 0 }
  ], n = yt.svg(i), l = gt(t, {});
  t.look !== "handDrawn" && (l.roughness = 0, l.fillStyle = "solid");
  const c = zt(a), h = n.path(c, l), u = i.insert(() => h, ":first-child");
  return s && t.look !== "handDrawn" && u.selectAll("path").attr("style", s), r && t.look !== "handDrawn" && u.selectAll("path").attr("style", r), t.width = 28, t.height = 28, t.intersect = function(d) {
    return ut.polygon(t, a, d);
  }, i;
}
p(jp, "choice");
async function Yl(e, t, r) {
  const { labelStyles: i, nodeStyles: s } = bt(t);
  t.labelStyle = i;
  const { shapeSvg: o, bbox: a, halfPadding: n } = await Tt(e, t, St(t)), l = 16, c = r?.padding ?? n, h = t.look === "neo" ? a.width / 2 + l * 2 : a.width / 2 + c;
  let u;
  const { cssStyles: d } = t;
  if (t.look === "handDrawn") {
    const f = yt.svg(o), m = gt(t, {}), y = f.circle(0, 0, h * 2, m);
    u = o.insert(() => y, ":first-child"), u.attr("class", "basic label-container").attr("style", le(d));
  } else
    u = o.insert("circle", ":first-child").attr("class", "basic label-container").attr("style", s).attr("r", h).attr("cx", 0).attr("cy", 0);
  return xt(t, u), t.calcIntersect = function(f, m) {
    const y = f.width / 2;
    return ut.circle(f, y, m);
  }, t.intersect = function(f) {
    return q.info("Circle intersect", t, h, f), ut.circle(t, h, f);
  }, o;
}
p(Yl, "circle");
async function Up(e, t) {
  const r = t, i = ["node", r.cssClasses, r.class].filter(Boolean).join(" "), { shapeSvg: s, bbox: o, halfPadding: a } = await Tt(e, r, i), n = s.insert("rect", ":first-child"), l = r.padding ?? 0, c = r.positioned ? r.width ?? 0 : o.width + l, h = r.positioned ? r.height ?? 0 : o.height + l, u = r.positioned ? -c / 2 : -o.width / 2 - a, d = r.positioned ? -h / 2 : -o.height / 2 - a;
  return n.attr("class", "basic cluster composite label-container").attr("style", r.style ?? null).attr("rx", r.rx ?? null).attr("ry", r.ry ?? null).attr("x", u).attr("y", d).attr("width", c).attr("height", h), xt(r, n), r.intersect = function(f) {
    return ut.rect(r, f);
  }, s;
}
p(Up, "composite");
async function Yp(e, t, { config: { themeVariables: r } }) {
  const { labelStyles: i, nodeStyles: s } = bt(t);
  t.labelStyle = i;
  const { shapeSvg: o, bbox: a, label: n } = await Tt(e, t, St(t)), l = r?.nodeBorder ?? r?.lineColor ?? "currentColor", c = t.padding ?? 12, h = 20, u = 12, d = Math.max(a.width + c * 2, t.width ?? 0, 90), f = Math.max(a.height + c * 2 + h, t.height ?? 0), m = -f / 2, { cssStyles: y } = t, C = o.insert("g", ":first-child").attr("class", "basic label-container");
  if (t.look === "handDrawn") {
    const T = yt.svg(o).path(
      He(-d / 2, m, d, f, u),
      gt(t, {})
    );
    C.node()?.appendChild(T), y && C.attr("style", y);
  } else
    C.append("rect").attr("x", -d / 2).attr("y", m).attr("width", d).attr("height", f).attr("rx", u).attr("ry", u).attr("style", s);
  C.append("text").attr("x", -d / 2 + 12).attr("y", m + 16).attr("class", "console-glyph").attr("style", `font-family:monospace;font-weight:bold;font-size:14px;fill:${l}`).text(">_"), xt(t, C);
  const x = m + h + (f - h) / 2;
  return n.attr(
    "transform",
    `translate(${-(a.width / 2) - (a.x - (a.left ?? 0))}, ${x - a.height / 2 - (a.y - (a.top ?? 0))})`
  ), t.intersect = function(b) {
    return ut.rect(t, b);
  }, o;
}
p(Yp, "consoleWindow");
function Gp(e) {
  const t = Math.cos(Math.PI / 4), r = Math.sin(Math.PI / 4), i = e * 2, s = { x: i / 2 * t, y: i / 2 * r }, o = { x: -(i / 2) * t, y: i / 2 * r }, a = { x: -(i / 2) * t, y: -(i / 2) * r }, n = { x: i / 2 * t, y: -(i / 2) * r };
  return `M ${o.x},${o.y} L ${n.x},${n.y}
                   M ${s.x},${s.y} L ${a.x},${a.y}`;
}
p(Gp, "createLine");
function Xp(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r, t.label = "";
  const s = e.insert("g").attr("class", St(t)).attr("id", t.domId ?? t.id), o = Math.max(30, t?.width ?? 0), { cssStyles: a } = t, n = yt.svg(s), l = gt(t, {});
  t.look !== "handDrawn" && (l.roughness = 0, l.fillStyle = "solid");
  const c = n.circle(0, 0, o * 2, l), h = Gp(o), u = n.path(h, l), d = s.insert(() => c, ":first-child");
  return d.insert(() => u), d.attr("class", "outer-path"), a && t.look !== "handDrawn" && d.selectAll("path").attr("style", a), i && t.look !== "handDrawn" && d.selectAll("path").attr("style", i), xt(t, d), t.intersect = function(f) {
    return q.info("crossedCircle intersect", t, { radius: o, point: f }), ut.circle(t, o, f);
  }, s;
}
p(Xp, "crossedCircle");
function mr(e, t, r, i = 100, s = 0, o = 180) {
  const a = [], n = s * Math.PI / 180, h = (o * Math.PI / 180 - n) / (i - 1);
  for (let u = 0; u < i; u++) {
    const d = n + u * h, f = e + r * Math.cos(d), m = t + r * Math.sin(d);
    a.push({ x: -f, y: -m });
  }
  return a;
}
p(mr, "generateCirclePoints");
async function Vp(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const { shapeSvg: s, bbox: o, label: a } = await Tt(e, t, St(t)), n = t.look === "neo" ? 18 : t.padding ?? 0, l = t.look === "neo" ? 12 : t.padding ?? 0, c = o.width + n, h = o.height + l, u = Math.max(5, h * 0.1), { cssStyles: d } = t, f = [
    ...mr(c / 2, -h / 2, u, 30, -90, 0),
    { x: -c / 2 - u, y: u },
    ...mr(c / 2 + u * 2, -u, u, 20, -180, -270),
    ...mr(c / 2 + u * 2, u, u, 20, -90, -180),
    { x: -c / 2 - u, y: -h / 2 },
    ...mr(c / 2, h / 2, u, 20, 0, 90)
  ], m = [
    { x: c / 2, y: -h / 2 - u },
    { x: -c / 2, y: -h / 2 - u },
    ...mr(c / 2, -h / 2, u, 20, -90, 0),
    { x: -c / 2 - u, y: -u },
    ...mr(c / 2 + c * 0.1, -u, u, 20, -180, -270),
    ...mr(c / 2 + c * 0.1, u, u, 20, -90, -180),
    { x: -c / 2 - u, y: h / 2 },
    ...mr(c / 2, h / 2, u, 20, 0, 90),
    { x: -c / 2, y: h / 2 + u },
    { x: c / 2, y: h / 2 + u }
  ], y = yt.svg(s), C = gt(t, { fill: "none" });
  t.look !== "handDrawn" && (C.roughness = 0, C.fillStyle = "solid");
  const b = zt(f).replace("Z", ""), T = y.path(b, C), _ = zt(m), B = y.path(_, { ...C }), A = s.insert("g", ":first-child");
  return A.insert(() => B, ":first-child").attr("stroke-opacity", 0), A.insert(() => T, ":first-child"), A.attr("class", "text"), d && t.look !== "handDrawn" && A.selectAll("path").attr("style", d), i && t.look !== "handDrawn" && A.selectAll("path").attr("style", i), A.attr("transform", `translate(${u}, 0)`), a.attr(
    "transform",
    `translate(${-c / 2 + u - (o.x - (o.left ?? 0))},${-h / 2 + (t.padding ?? 0) / 2 - (o.y - (o.top ?? 0))})`
  ), xt(t, A), t.intersect = function(E) {
    return ut.polygon(t, m, E);
  }, s;
}
p(Vp, "curlyBraceLeft");
function yr(e, t, r, i = 100, s = 0, o = 180) {
  const a = [], n = s * Math.PI / 180, h = (o * Math.PI / 180 - n) / (i - 1);
  for (let u = 0; u < i; u++) {
    const d = n + u * h, f = e + r * Math.cos(d), m = t + r * Math.sin(d);
    a.push({ x: f, y: m });
  }
  return a;
}
p(yr, "generateCirclePoints");
async function Kp(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const { shapeSvg: s, bbox: o, label: a } = await Tt(e, t, St(t)), n = t.look === "neo" ? 18 : t.padding ?? 0, l = t.look === "neo" ? 12 : t.padding ?? 0, c = o.width + (t.look === "neo" ? n * 2 : n), h = o.height + (t.look === "neo" ? l * 2 : l), u = Math.max(5, h * 0.1), { cssStyles: d } = t, f = [
    ...yr(c / 2, -h / 2, u, 20, -90, 0),
    { x: c / 2 + u, y: -u },
    ...yr(c / 2 + u * 2, -u, u, 20, -180, -270),
    ...yr(c / 2 + u * 2, u, u, 20, -90, -180),
    { x: c / 2 + u, y: h / 2 },
    ...yr(c / 2, h / 2, u, 20, 0, 90)
  ], m = [
    { x: -c / 2, y: -h / 2 - u },
    { x: c / 2, y: -h / 2 - u },
    ...yr(c / 2, -h / 2, u, 20, -90, 0),
    { x: c / 2 + u, y: -u },
    ...yr(c / 2 + u * 2, -u, u, 20, -180, -270),
    ...yr(c / 2 + u * 2, u, u, 20, -90, -180),
    { x: c / 2 + u, y: h / 2 },
    ...yr(c / 2, h / 2, u, 20, 0, 90),
    { x: c / 2, y: h / 2 + u },
    { x: -c / 2, y: h / 2 + u }
  ], y = yt.svg(s), C = gt(t, { fill: "none" });
  t.look !== "handDrawn" && (C.roughness = 0, C.fillStyle = "solid");
  const b = zt(f).replace("Z", ""), T = y.path(b, C), _ = zt(m), B = y.path(_, { ...C }), A = s.insert("g", ":first-child");
  return A.insert(() => B, ":first-child").attr("stroke-opacity", 0), A.insert(() => T, ":first-child"), A.attr("class", "text"), d && t.look !== "handDrawn" && A.selectAll("path").attr("style", d), i && t.look !== "handDrawn" && A.selectAll("path").attr("style", i), A.attr("transform", `translate(${-u}, 0)`), a.attr(
    "transform",
    `translate(${-c / 2 + (t.padding ?? 0) / 2 - (o.x - (o.left ?? 0))},${-h / 2 + (t.padding ?? 0) / 2 - (o.y - (o.top ?? 0))})`
  ), xt(t, A), t.intersect = function(E) {
    return ut.polygon(t, m, E);
  }, s;
}
p(Kp, "curlyBraceRight");
function ge(e, t, r, i = 100, s = 0, o = 180) {
  const a = [], n = s * Math.PI / 180, h = (o * Math.PI / 180 - n) / (i - 1);
  for (let u = 0; u < i; u++) {
    const d = n + u * h, f = e + r * Math.cos(d), m = t + r * Math.sin(d);
    a.push({ x: -f, y: -m });
  }
  return a;
}
p(ge, "generateCirclePoints");
async function Zp(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const { shapeSvg: s, bbox: o, label: a } = await Tt(e, t, St(t)), n = t.look === "neo" ? 18 : t.padding ?? 0, l = t.look === "neo" ? 12 : t.padding ?? 0, c = o.width + (t.look === "neo" ? n * 2 : n), h = o.height + (t.look === "neo" ? l * 2 : l), u = Math.max(5, h * 0.1), { cssStyles: d } = t, f = [
    ...ge(c / 2, -h / 2, u, 30, -90, 0),
    { x: -c / 2 - u, y: u },
    ...ge(c / 2 + u * 2, -u, u, 20, -180, -270),
    ...ge(c / 2 + u * 2, u, u, 20, -90, -180),
    { x: -c / 2 - u, y: -h / 2 },
    ...ge(c / 2, h / 2, u, 20, 0, 90)
  ], m = [
    ...ge(-c / 2 + u + u / 2, -h / 2, u, 20, -90, -180),
    { x: c / 2 - u / 2, y: u },
    ...ge(-c / 2 - u / 2, -u, u, 20, 0, 90),
    ...ge(-c / 2 - u / 2, u, u, 20, -90, 0),
    { x: c / 2 - u / 2, y: -u },
    ...ge(-c / 2 + u + u / 2, h / 2, u, 30, -180, -270)
  ], y = [
    { x: c / 2, y: -h / 2 - u },
    { x: -c / 2, y: -h / 2 - u },
    ...ge(c / 2, -h / 2, u, 20, -90, 0),
    { x: -c / 2 - u, y: -u },
    ...ge(c / 2 + u * 2, -u, u, 20, -180, -270),
    ...ge(c / 2 + u * 2, u, u, 20, -90, -180),
    { x: -c / 2 - u, y: h / 2 },
    ...ge(c / 2, h / 2, u, 20, 0, 90),
    { x: -c / 2, y: h / 2 + u },
    { x: c / 2 - u - u / 2, y: h / 2 + u },
    ...ge(-c / 2 + u + u / 2, -h / 2, u, 20, -90, -180),
    { x: c / 2 - u / 2, y: u },
    ...ge(-c / 2 - u / 2, -u, u, 20, 0, 90),
    ...ge(-c / 2 - u / 2, u, u, 20, -90, 0),
    { x: c / 2 - u / 2, y: -u },
    ...ge(-c / 2 + u + u / 2, h / 2, u, 30, -180, -270)
  ], C = yt.svg(s), x = gt(t, { fill: "none" });
  t.look !== "handDrawn" && (x.roughness = 0, x.fillStyle = "solid");
  const T = zt(f).replace("Z", ""), _ = C.path(T, x), A = zt(m).replace("Z", ""), E = C.path(A, x), F = zt(y), Y = C.path(F, { ...x }), W = s.insert("g", ":first-child");
  return W.insert(() => Y, ":first-child").attr("stroke-opacity", 0), W.insert(() => _, ":first-child"), W.insert(() => E, ":first-child"), W.attr("class", "text"), d && t.look !== "handDrawn" && W.selectAll("path").attr("style", d), i && t.look !== "handDrawn" && W.selectAll("path").attr("style", i), W.attr("transform", `translate(${u - u / 4}, 0)`), a.attr(
    "transform",
    `translate(${-c / 2 + (t.padding ?? 0) / 2 - (o.x - (o.left ?? 0))},${-h / 2 + (t.padding ?? 0) / 2 - (o.y - (o.top ?? 0))})`
  ), xt(t, W), t.intersect = function(R) {
    return ut.polygon(t, y, R);
  }, s;
}
p(Zp, "curlyBraces");
async function Qp(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? 16 : s, a = t.look === "neo" ? 12 : s, n = 20, l = 5, { shapeSvg: c, bbox: h } = await Tt(e, t, St(t)), u = Math.max(n, (h.width + o * 2) * 1.25, t?.width ?? 0), d = Math.max(l, h.height + a * 2, t?.height ?? 0), f = d / 2, { cssStyles: m } = t, y = yt.svg(c), C = gt(t, {});
  t.look !== "handDrawn" && (C.roughness = 0, C.fillStyle = "solid");
  const x = u, b = d, T = x - f, _ = b / 4, B = [
    { x: T, y: 0 },
    { x: _, y: 0 },
    { x: 0, y: b / 2 },
    { x: _, y: b },
    { x: T, y: b },
    ...ir(-T, -b / 2, f, 50, 270, 90)
  ], A = zt(B), E = y.path(A, C), F = c.insert(() => E, ":first-child");
  return F.attr("class", "basic label-container outer-path"), m && t.look !== "handDrawn" && F.selectChildren("path").attr("style", m), i && t.look !== "handDrawn" && F.selectChildren("path").attr("style", i), F.attr("transform", `translate(${-u / 2}, ${-d / 2})`), xt(t, F), t.intersect = function(Y) {
    return ut.polygon(t, B, Y);
  }, c;
}
p(Qp, "curvedTrapezoid");
async function Jp(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const { shapeSvg: s, bbox: o, label: a } = await Tt(e, t, St(t)), n = t.padding ?? 20, l = Math.max(o.width + n * 2, t.width ?? 0, 100), c = Math.min(Math.max(l * 0.23, 16), 56), h = c * 0.27, u = Math.max(
    o.height + n * 2,
    t.height ? t.height - (2 * c - h) : 0
  ), d = Math.min(l * 0.177, u * 0.45), f = u + 2 * c - h, m = -f / 2, y = m + 2 * c - h, C = s.insert("g", ":first-child").attr("class", "basic label-container"), { cssStyles: x } = t;
  if (t.look === "handDrawn") {
    const F = yt.svg(s), Y = gt(t, {}), W = F.path(
      He(-l / 2, y, l, u, d),
      Y
    ), R = F.circle(0, m + c, c * 2, Y);
    C.insert(() => R, ":first-child"), C.insert(() => W, ":first-child"), x && C.attr("style", x);
  } else
    C.append("rect").attr("x", -l / 2).attr("y", y).attr("width", l).attr("height", u).attr("rx", d).attr("ry", d).attr("style", i), C.append("circle").attr("cx", 0).attr("cy", m + c).attr("r", c).attr("style", i);
  xt(t, C);
  const b = y + u / 2;
  a.attr(
    "transform",
    `translate(${-(o.width / 2) - (o.x - (o.left ?? 0))}, ${b - o.height / 2 - (o.y - (o.top ?? 0))})`
  );
  const T = m + c, _ = Math.asin(Math.min(1, (y - T) / c)) * 180 / Math.PI, E = [
    ...ir(
      0,
      -T,
      c,
      24,
      180 + _,
      -_
    ),
    ...ir(-(-l / 2 + d), -(y + d), d, 12, 90, 0),
    ...ir(
      -(-l / 2 + d),
      -(f / 2 - d),
      d,
      12,
      360,
      270
    ),
    ...ir(
      -(l / 2 - d),
      -(f / 2 - d),
      d,
      12,
      270,
      180
    ),
    ...ir(
      -(l / 2 - d),
      -(y + d),
      d,
      12,
      180,
      90
    )
  ];
  return t.intersect = function(F) {
    return ut.polygon(t, E, F);
  }, s;
}
p(Jp, "person");
var KT = /* @__PURE__ */ p((e, t, r, i, s, o) => [
  `M${e},${t + o}`,
  `a${s},${o} 0,0,0 ${r},0`,
  `a${s},${o} 0,0,0 ${-r},0`,
  `l0,${i}`,
  `a${s},${o} 0,0,0 ${r},0`,
  `l0,${-i}`
].join(" "), "createCylinderPathD"), ZT = /* @__PURE__ */ p((e, t, r, i, s, o) => [
  `M${e},${t + o}`,
  `M${e + r},${t + o}`,
  `a${s},${o} 0,0,0 ${-r},0`,
  `l0,${i}`,
  `a${s},${o} 0,0,0 ${r},0`,
  `l0,${-i}`
].join(" "), "createOuterCylinderPathD"), QT = /* @__PURE__ */ p((e, t, r, i, s, o) => [`M${e - r / 2},${-i / 2}`, `a${s},${o} 0,0,0 ${r},0`].join(" "), "createInnerCylinderPathD"), iu = 8, su = 8;
async function tg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? 24 : s, a = t.look === "neo" ? 24 : s, n = t.width ?? 0;
  if (t.width && (t.width = t.width - a, t.width < su && (t.width = su)), t.height) {
    const b = n / 2 / (2.5 + n / 50);
    t.height = t.height - o - b * 3, t.height < iu && (t.height = iu);
  }
  const { shapeSvg: l, bbox: c, label: h } = await Tt(e, t, St(t)), u = Math.max(t.width ?? 0, c.width) + a, d = u / 2, f = d / (2.5 + u / 50), m = Math.max(t.height ?? 0, c.height) + o + f;
  let y;
  const { cssStyles: C } = t;
  if (t.look === "handDrawn") {
    const x = yt.svg(l), b = ZT(0, 0, u, m, d, f), T = QT(0, f, u, m, d, f), _ = gt(t, {}), B = x.path(b, _), A = x.path(T, gt(t, { fill: "none" }));
    y = l.insert(() => A, ":first-child"), y = l.insert(() => B, ":first-child"), y.attr("class", "basic label-container"), C && y.attr("style", C);
  } else {
    const x = KT(0, 0, u, m, d, f);
    y = l.insert("path", ":first-child").attr("d", x).attr("class", "basic label-container outer-path").attr("style", le(C)).attr("style", i);
  }
  return y.attr("label-offset-y", f), y.attr("transform", `translate(${-u / 2}, ${-(m / 2 + f)})`), xt(t, y), h.attr(
    "transform",
    `translate(${-(c.width / 2) - (c.x - (c.left ?? 0))}, ${-(c.height / 2) + (t.padding ?? 0) / 1.5 - (c.y - (c.top ?? 0))})`
  ), t.intersect = function(x) {
    const b = ut.rect(t, x), T = b.x - (t.x ?? 0);
    if (d != 0 && (Math.abs(T) < (t.width ?? 0) / 2 || Math.abs(T) == (t.width ?? 0) / 2 && Math.abs(b.y - (t.y ?? 0)) > (t.height ?? 0) / 2 - f)) {
      let _ = f * f * (1 - T * T / (d * d));
      _ > 0 && (_ = Math.sqrt(_)), _ = f - _, x.y - (t.y ?? 0) > 0 && (_ = -_), b.y += _;
    }
    return b;
  }, l;
}
p(tg, "cylinder");
async function is(e, t, r) {
  const { labelStyles: i, nodeStyles: s } = bt(t);
  t.labelStyle = i;
  const { shapeSvg: o, bbox: a } = await Tt(e, t, St(t)), n = Math.max(a.width + r.labelPaddingX * 2, t?.width || 0), l = Math.max(a.height + r.labelPaddingY * 2, t?.height || 0), c = -n / 2, h = -l / 2;
  let u, { rx: d, ry: f } = t;
  const { cssStyles: m } = t;
  if (r?.rx && r.ry && (d = r.rx, f = r.ry), t.look === "handDrawn") {
    const y = yt.svg(o), C = gt(t, {}), x = d || f ? y.path(He(c, h, n, l, d || 0), C) : y.rectangle(c, h, n, l, C);
    u = o.insert(() => x, ":first-child"), u.attr("class", "basic label-container").attr("style", le(m));
  } else
    u = o.insert("rect", ":first-child"), u.attr("class", "basic label-container").attr("style", s).attr("rx", le(d)).attr("ry", le(f)).attr("x", c).attr("y", h).attr("width", n).attr("height", l);
  return xt(
    t,
    u,
    t.look === "handDrawn" ? void 0 : { width: n, height: l }
  ), t.calcIntersect = function(y, C) {
    return ut.rect(y, C);
  }, t.intersect = function(y) {
    return ut.rect(t, y);
  }, o;
}
p(is, "drawRect");
async function eg(e, t) {
  const { cssClasses: r, labelPaddingX: i, labelPaddingY: s, padding: o, width: a, height: n } = t, l = {
    rx: 0,
    ry: 0,
    labelPaddingX: i ?? (o ?? 0) * 2,
    labelPaddingY: s ?? o ?? 0
  }, c = await is(e, t, l);
  if (t.look === "handDrawn") {
    const f = yt.svg(c), m = gt(t, {}), y = c.select(".basic.label-container > path:nth-child(2)"), C = y.node();
    if (!C)
      return c;
    let x = null;
    if (C instanceof SVGGraphicsElement)
      x = C.getBBox();
    else
      return c;
    return c.insert(
      () => f.line(x.x, x.y, x.x + x.width, x.y, m),
      ".basic.label-container g.label"
    ), c.insert(
      () => f.line(
        x.x,
        x.y + x.height,
        x.x + x.width,
        x.y + x.height,
        m
      ),
      ".basic.label-container g.label"
    ), y.remove(), c;
  }
  const h = c.select(".basic.label-container"), u = (Number(h.attr("width")) || a) ?? 0, d = (Number(h.attr("height")) || n) ?? 0;
  return u > 0 && d > 0 && h.attr("stroke-dasharray", `${u} ${d}`), c;
}
p(eg, "datastore");
async function rg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.look === "neo" ? 16 : t.padding ?? 0, o = t.look === "neo" ? 16 : t.padding ?? 0, { shapeSvg: a, bbox: n, label: l } = await Tt(e, t, St(t)), c = n.width + s, h = n.height + o, u = h * 0.2, d = -c / 2, f = -h / 2 - u / 2, { cssStyles: m } = t, y = yt.svg(a), C = gt(t, {});
  t.look !== "handDrawn" && (C.roughness = 0, C.fillStyle = "solid");
  const x = [
    { x: d, y: f + u },
    { x: -d, y: f + u },
    { x: -d, y: -f },
    { x: d, y: -f },
    { x: d, y: f },
    { x: -d, y: f },
    { x: -d, y: f + u }
  ], b = y.polygon(
    x.map((_) => [_.x, _.y]),
    C
  ), T = a.insert(() => b, ":first-child");
  return T.attr("class", "basic label-container outer-path"), m && t.look !== "handDrawn" && T.selectAll("path").attr("style", m), i && t.look !== "handDrawn" && T.selectAll("path").attr("style", i), l.attr(
    "transform",
    `translate(${d + (t.padding ?? 0) / 2 - (n.x - (n.left ?? 0))}, ${f + u + (t.padding ?? 0) / 2 - (n.y - (n.top ?? 0))})`
  ), xt(t, T), t.intersect = function(_) {
    return ut.rect(t, _);
  }, a;
}
p(rg, "dividedRectangle");
async function ig(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t), s = t.look === "neo" ? 12 : 5;
  t.labelStyle = r;
  const o = t.padding ?? 0, a = t.look === "neo" ? 16 : o, { shapeSvg: n, bbox: l } = await Tt(e, t, St(t)), c = (t?.width ? t?.width / 2 : l.width / 2) + (a ?? 0), h = c - s;
  let u;
  const { cssStyles: d } = t;
  if (t.look === "handDrawn") {
    const f = yt.svg(n), m = gt(t, { roughness: 0.2, strokeWidth: 2.5 }), y = gt(t, { roughness: 0.2, strokeWidth: 1.5 }), C = f.circle(0, 0, c * 2, m), x = f.circle(0, 0, h * 2, y);
    u = n.insert("g", ":first-child"), u.attr("class", le(t.cssClasses)).attr("style", le(d)), u.node()?.appendChild(C), u.node()?.appendChild(x);
  } else {
    u = n.insert("g", ":first-child");
    const f = u.insert("circle", ":first-child"), m = u.insert("circle");
    u.attr("class", "basic label-container").attr("style", i), f.attr("class", "outer-circle").attr("style", i).attr("r", c).attr("cx", 0).attr("cy", 0), m.attr("class", "inner-circle").attr("style", i).attr("r", h).attr("cx", 0).attr("cy", 0);
  }
  return xt(t, u), t.intersect = function(f) {
    return q.info("DoubleCircle intersect", t, c, f), ut.circle(t, c, f);
  }, n;
}
p(ig, "doublecircle");
function sg(e, t, { config: { themeVariables: r } }) {
  const { labelStyles: i, nodeStyles: s } = bt(t);
  t.label = "", t.labelStyle = i;
  const o = e.insert("g").attr("class", St(t)).attr("id", t.domId ?? t.id), a = 7, { cssStyles: n } = t, l = yt.svg(o), { nodeBorder: c } = r, h = gt(t, { fillStyle: "solid" });
  t.look !== "handDrawn" && (h.roughness = 0);
  const u = l.circle(0, 0, a * 2, h), d = o.insert(() => u, ":first-child");
  return d.selectAll("path").attr("style", `fill: ${c} !important;`), n && n.length > 0 && t.look !== "handDrawn" && d.selectAll("path").attr("style", n), s && t.look !== "handDrawn" && d.selectAll("path").attr("style", s), xt(t, d), t.intersect = function(f) {
    return q.info("filledCircle intersect", t, { radius: a, point: f }), ut.circle(t, a, f);
  }, o;
}
p(sg, "filledCircle");
var ou = 10, au = 10;
async function og(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? s * 2 : s;
  (t.width || t.height) && (t.height = t?.height ?? 0, t.height < ou && (t.height = ou), t.width = (t?.width ?? 0) - o - o / 2, t.width < au && (t.width = au));
  const { shapeSvg: a, bbox: n, label: l } = await Tt(e, t, St(t)), c = (t?.width ? t?.width : n.width) + (o ?? 0), h = t?.height ? t?.height : c + n.height, u = h, d = [
    { x: 0, y: -h },
    { x: u, y: -h },
    { x: u / 2, y: 0 }
  ], { cssStyles: f } = t, m = yt.svg(a), y = gt(t, {});
  t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
  const C = zt(d), x = m.path(C, y), b = a.insert(() => x, ":first-child").attr("transform", `translate(${-h / 2}, ${h / 2})`).attr("class", "outer-path");
  return f && t.look !== "handDrawn" && b.selectChildren("path").attr("style", f), i && t.look !== "handDrawn" && b.selectChildren("path").attr("style", i), t.width = c, t.height = h, xt(t, b), l.attr(
    "transform",
    `translate(${-n.width / 2 - (n.x - (n.left ?? 0))}, ${-h / 2 + (t.padding ?? 0) / 2 + (n.y - (n.top ?? 0))})`
  ), t.intersect = function(T) {
    return q.info("Triangle intersect", t, d, T), ut.polygon(t, d, T);
  }, a;
}
p(og, "flippedTriangle");
async function ag(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const { shapeSvg: s, bbox: o, label: a } = await Tt(e, t, St(t)), n = t.padding ?? 12, l = Math.max(o.width + n * 2, t.width ?? 0, 90), c = o.height + n * 2, h = Math.max(Math.min(c * 0.16, 14), 8), u = Math.max(c + h, t.height ?? 0), d = u - h, f = Math.max(l * 0.38, 28), m = -u / 2, y = [
    { x: -l / 2, y: m },
    { x: -l / 2 + f, y: m },
    { x: -l / 2 + f, y: m + h },
    { x: l / 2, y: m + h },
    { x: l / 2, y: u / 2 },
    { x: -l / 2, y: u / 2 }
  ], C = [
    `M${y[0].x},${y[0].y}`,
    ...y.slice(1).map((_) => `L${_.x},${_.y}`),
    "Z"
  ].join(" "), { cssStyles: x } = t;
  let b;
  if (t.look === "handDrawn") {
    const B = yt.svg(s).path(C, gt(t, {}));
    b = s.insert(() => B, ":first-child").attr("class", "basic label-container"), x && b.attr("style", x);
  } else
    b = s.insert("path", ":first-child").attr("d", C).attr("class", "basic label-container").attr("style", i);
  t.look === "handDrawn" ? xt(t, b) : xt(t, b, { width: l, height: u });
  const T = m + h + d / 2;
  return a.attr(
    "transform",
    `translate(${-(o.width / 2) - (o.x - (o.left ?? 0))}, ${T - o.height / 2 - (o.y - (o.top ?? 0))})`
  ), t.intersect = function(_) {
    return ut.polygon(t, y, _);
  }, s;
}
p(ag, "folder");
function ng(e, t, { dir: r, config: { state: i, themeVariables: s } }) {
  const { nodeStyles: o } = bt(t);
  t.label = "";
  const a = e.insert("g").attr("class", St(t)).attr("id", t.domId ?? t.id), { cssStyles: n } = t;
  let l = Math.max(70, t?.width ?? 0), c = Math.max(10, t?.height ?? 0);
  r === "LR" && (l = Math.max(10, t?.width ?? 0), c = Math.max(70, t?.height ?? 0));
  const h = -1 * l / 2, u = -1 * c / 2, d = yt.svg(a), f = gt(t, {
    stroke: s.lineColor,
    fill: s.lineColor
  });
  t.look !== "handDrawn" && (f.roughness = 0, f.fillStyle = "solid");
  const m = d.rectangle(h, u, l, c, f), y = a.insert(() => m, ":first-child");
  n && t.look !== "handDrawn" && y.selectAll("path").attr("style", n), o && t.look !== "handDrawn" && y.selectAll("path").attr("style", o), xt(t, y);
  const C = i?.padding ?? 0;
  return t.width && t.height && (t.width += C / 2 || 0, t.height += C / 2 || 0), t.intersect = function(x) {
    return ut.rect(t, x);
  }, a;
}
p(ng, "forkJoin");
async function lg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = 15, o = 10, a = t.look === "neo" ? 16 : t.padding ?? 0, n = t.look === "neo" ? 12 : t.padding ?? 0;
  (t.width || t.height) && (t.height = (t?.height ?? 0) - n * 2, t.height < o && (t.height = o), t.width = (t?.width ?? 0) - a * 2, t.width < s && (t.width = s));
  const { shapeSvg: l, bbox: c } = await Tt(e, t, St(t)), h = (t?.width ? t?.width : Math.max(s, c.width)) + a * 2, u = (t?.height ? t?.height : Math.max(o, c.height)) + n * 2, d = u / 2, { cssStyles: f } = t, m = yt.svg(l), y = gt(t, {});
  t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
  const C = [
    { x: -h / 2, y: -u / 2 },
    { x: h / 2 - d, y: -u / 2 },
    ...ir(-h / 2 + d, 0, d, 50, 90, 270),
    { x: h / 2 - d, y: u / 2 },
    { x: -h / 2, y: u / 2 }
  ], x = zt(C), b = m.path(x, y), T = l.insert(() => b, ":first-child");
  return T.attr("class", "basic label-container outer-path"), f && t.look !== "handDrawn" && T.selectChildren("path").attr("style", f), i && t.look !== "handDrawn" && T.selectChildren("path").attr("style", i), xt(t, T), t.intersect = function(_) {
    return q.info("Pill intersect", t, { radius: d, point: _ }), ut.polygon(t, C, _);
  }, l;
}
p(lg, "halfRoundedRectangle");
var JT = /* @__PURE__ */ p((e, t, r, i, s) => [
  `M${e + s},${t}`,
  `L${e + r - s},${t}`,
  `L${e + r},${t - i / 2}`,
  `L${e + r - s},${t - i}`,
  `L${e + s},${t - i}`,
  `L${e},${t - i / 2}`,
  "Z"
].join(" "), "createHexagonPathD");
async function hg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t), s = t.look === "neo" ? 3.5 : 4;
  t.labelStyle = r;
  const o = t.padding ?? 0, a = 70, n = 32, l = t.look === "neo" ? a : o, c = t.look === "neo" ? n : o;
  if (t.width || t.height) {
    const T = (t.height ?? 0) / s;
    t.width = (t?.width ?? 0) - 2 * T - c, t.height = (t.height ?? 0) - l;
  }
  const { shapeSvg: h, bbox: u } = await Tt(e, t, St(t)), d = (t?.height ? t?.height : u.height) + l, f = d / s, m = (t?.width ? t?.width : u.width) + 2 * f + c, y = [
    { x: f, y: 0 },
    { x: m - f, y: 0 },
    { x: m, y: -d / 2 },
    { x: m - f, y: -d },
    { x: f, y: -d },
    { x: 0, y: -d / 2 }
  ];
  let C;
  const { cssStyles: x } = t;
  if (t.look === "handDrawn") {
    const b = yt.svg(h), T = gt(t, {}), _ = JT(0, 0, m, d, f), B = b.path(_, T);
    C = h.insert(() => B, ":first-child").attr("transform", `translate(${-m / 2}, ${d / 2})`), x && C.attr("style", x);
  } else
    C = hr(h, m, d, y);
  return i && C.attr("style", i), t.width = m, t.height = d, xt(t, C), t.intersect = function(b) {
    return ut.polygon(t, y, b);
  }, h;
}
p(hg, "hexagon");
async function cg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.label = "", t.labelStyle = r;
  const { shapeSvg: s } = await Tt(e, t, St(t)), o = Math.max(30, t?.width ?? 0), a = Math.max(30, t?.height ?? 0), { cssStyles: n } = t, l = yt.svg(s), c = gt(t, {});
  t.look !== "handDrawn" && (c.roughness = 0, c.fillStyle = "solid");
  const h = [
    { x: 0, y: 0 },
    { x: o, y: 0 },
    { x: 0, y: a },
    { x: o, y: a }
  ], u = zt(h), d = l.path(u, c), f = s.insert(() => d, ":first-child");
  return f.attr("class", "basic label-container outer-path"), n && t.look !== "handDrawn" && f.selectChildren("path").attr("style", n), i && t.look !== "handDrawn" && f.selectChildren("path").attr("style", i), f.attr("transform", `translate(${-o / 2}, ${-a / 2})`), xt(t, f), t.intersect = function(m) {
    return q.info("Pill intersect", t, { points: h }), ut.polygon(t, h, m);
  }, s;
}
p(cg, "hourglass");
async function ug(e, t, { config: { themeVariables: r, flowchart: i } }) {
  const { labelStyles: s } = bt(t);
  t.labelStyle = s;
  const o = t.assetHeight ?? 48, a = t.assetWidth ?? 48, n = Math.max(o, a), l = i?.wrappingWidth;
  t.width = Math.max(n, l ?? 0);
  const { shapeSvg: c, bbox: h, label: u } = await Tt(e, t, "icon-shape default"), d = t.pos === "t", f = n, m = n, { nodeBorder: y } = r, { stylesMap: C } = rs(t), x = -m / 2, b = -f / 2, T = t.label ? 8 : 0, _ = yt.svg(c), B = gt(t, { stroke: "none", fill: "none" });
  t.look !== "handDrawn" && (B.roughness = 0, B.fillStyle = "solid");
  const A = _.rectangle(x, b, m, f, B), E = Math.max(m, h.width), F = f + h.height + T, Y = _.rectangle(-E / 2, -F / 2, E, F, {
    ...B,
    fill: "transparent",
    stroke: "none"
  }), W = c.insert(() => A, ":first-child"), R = c.insert(() => Y);
  if (t.icon) {
    const Q = c.append("g");
    Q.html(
      `<g>${await Gs(t.icon, {
        height: n,
        width: n,
        fallbackPrefix: ""
      })}</g>`
    );
    const D = Q.node().getBBox(), L = D.width, O = D.height, v = D.x, z = D.y;
    Q.attr(
      "transform",
      `translate(${-L / 2 - v},${d ? h.height / 2 + T / 2 - O / 2 - z : -h.height / 2 - T / 2 - O / 2 - z})`
    ), Q.attr("style", `color: ${C.get("stroke") ?? y};`);
  }
  return u.attr(
    "transform",
    `translate(${-h.width / 2 - (h.x - (h.left ?? 0))},${d ? -F / 2 : F / 2 - h.height})`
  ), W.attr(
    "transform",
    `translate(0,${d ? h.height / 2 + T / 2 : -h.height / 2 - T / 2})`
  ), xt(t, R), t.intersect = function(Q) {
    if (q.info("iconSquare intersect", t, Q), !t.label)
      return ut.rect(t, Q);
    const D = t.x ?? 0, L = t.y ?? 0, O = t.height ?? 0;
    let v = [];
    return d ? v = [
      { x: D - h.width / 2, y: L - O / 2 },
      { x: D + h.width / 2, y: L - O / 2 },
      { x: D + h.width / 2, y: L - O / 2 + h.height + T },
      { x: D + m / 2, y: L - O / 2 + h.height + T },
      { x: D + m / 2, y: L + O / 2 },
      { x: D - m / 2, y: L + O / 2 },
      { x: D - m / 2, y: L - O / 2 + h.height + T },
      { x: D - h.width / 2, y: L - O / 2 + h.height + T }
    ] : v = [
      { x: D - m / 2, y: L - O / 2 },
      { x: D + m / 2, y: L - O / 2 },
      { x: D + m / 2, y: L - O / 2 + f },
      { x: D + h.width / 2, y: L - O / 2 + f },
      { x: D + h.width / 2 / 2, y: L + O / 2 },
      { x: D - h.width / 2, y: L + O / 2 },
      { x: D - h.width / 2, y: L - O / 2 + f },
      { x: D - m / 2, y: L - O / 2 + f }
    ], ut.polygon(t, v, Q);
  }, c;
}
p(ug, "icon");
async function dg(e, t, { config: { themeVariables: r, flowchart: i } }) {
  const { labelStyles: s } = bt(t);
  t.labelStyle = s;
  const o = t.assetHeight ?? 48, a = t.assetWidth ?? 48, n = Math.max(o, a), l = i?.wrappingWidth;
  t.width = Math.max(n, l ?? 0);
  const { shapeSvg: c, bbox: h, label: u } = await Tt(e, t, "icon-shape default"), d = 20, f = t.label ? 8 : 0, m = t.pos === "t", { nodeBorder: y, mainBkg: C } = r, { stylesMap: x } = rs(t), b = yt.svg(c), T = gt(t, {});
  t.look !== "handDrawn" && (T.roughness = 0, T.fillStyle = "solid");
  const _ = x.get("fill");
  T.stroke = _ ?? C;
  const B = c.append("g");
  t.icon && B.html(
    `<g>${await Gs(t.icon, {
      height: n,
      width: n,
      fallbackPrefix: ""
    })}</g>`
  );
  const A = B.node().getBBox(), E = A.width, F = A.height, Y = A.x, W = A.y, R = Math.max(E, F) * Math.SQRT2 + d * 2, Q = b.circle(0, 0, R, T), D = Math.max(R, h.width), L = R + h.height + f, O = b.rectangle(-D / 2, -L / 2, D, L, {
    ...T,
    fill: "transparent",
    stroke: "none"
  }), v = c.insert(() => Q, ":first-child"), z = c.insert(() => O);
  return B.attr(
    "transform",
    `translate(${-E / 2 - Y},${m ? h.height / 2 + f / 2 - F / 2 - W : -h.height / 2 - f / 2 - F / 2 - W})`
  ), B.attr("style", `color: ${x.get("stroke") ?? y};`), u.attr(
    "transform",
    `translate(${-h.width / 2 - (h.x - (h.left ?? 0))},${m ? -L / 2 : L / 2 - h.height})`
  ), v.attr(
    "transform",
    `translate(0,${m ? h.height / 2 + f / 2 : -h.height / 2 - f / 2})`
  ), xt(t, z), t.intersect = function(P) {
    return q.info("iconSquare intersect", t, P), ut.rect(t, P);
  }, c;
}
p(dg, "iconCircle");
async function fg(e, t, { config: { themeVariables: r, flowchart: i } }) {
  const { labelStyles: s } = bt(t);
  t.labelStyle = s;
  const o = t.assetHeight ?? 48, a = t.assetWidth ?? 48, n = Math.max(o, a), l = i?.wrappingWidth;
  t.width = Math.max(n, l ?? 0);
  const { shapeSvg: c, bbox: h, halfPadding: u, label: d } = await Tt(
    e,
    t,
    "icon-shape default"
  ), f = t.pos === "t", m = n + u * 2, y = n + u * 2, { nodeBorder: C, mainBkg: x } = r, { stylesMap: b } = rs(t), T = -y / 2, _ = -m / 2, B = t.label ? 8 : 0, A = yt.svg(c), E = gt(t, {});
  t.look !== "handDrawn" && (E.roughness = 0, E.fillStyle = "solid");
  const F = b.get("fill");
  E.stroke = F ?? x;
  const Y = A.path(He(T, _, y, m, 5), E), W = Math.max(y, h.width), R = m + h.height + B, Q = A.rectangle(-W / 2, -R / 2, W, R, {
    ...E,
    fill: "transparent",
    stroke: "none"
  }), D = c.insert(() => Y, ":first-child").attr("class", "icon-shape2"), L = c.insert(() => Q);
  if (t.icon) {
    const O = c.append("g");
    O.html(
      `<g>${await Gs(t.icon, {
        height: n,
        width: n,
        fallbackPrefix: ""
      })}</g>`
    );
    const v = O.node().getBBox(), z = v.width, P = v.height, it = v.x, J = v.y;
    O.attr(
      "transform",
      `translate(${-z / 2 - it},${f ? h.height / 2 + B / 2 - P / 2 - J : -h.height / 2 - B / 2 - P / 2 - J})`
    ), O.attr("style", `color: ${b.get("stroke") ?? C};`);
  }
  return d.attr(
    "transform",
    `translate(${-h.width / 2 - (h.x - (h.left ?? 0))},${f ? -R / 2 : R / 2 - h.height})`
  ), D.attr(
    "transform",
    `translate(0,${f ? h.height / 2 + B / 2 : -h.height / 2 - B / 2})`
  ), xt(t, L), t.intersect = function(O) {
    if (q.info("iconSquare intersect", t, O), !t.label)
      return ut.rect(t, O);
    const v = t.x ?? 0, z = t.y ?? 0, P = t.height ?? 0;
    let it = [];
    return f ? it = [
      { x: v - h.width / 2, y: z - P / 2 },
      { x: v + h.width / 2, y: z - P / 2 },
      { x: v + h.width / 2, y: z - P / 2 + h.height + B },
      { x: v + y / 2, y: z - P / 2 + h.height + B },
      { x: v + y / 2, y: z + P / 2 },
      { x: v - y / 2, y: z + P / 2 },
      { x: v - y / 2, y: z - P / 2 + h.height + B },
      { x: v - h.width / 2, y: z - P / 2 + h.height + B }
    ] : it = [
      { x: v - y / 2, y: z - P / 2 },
      { x: v + y / 2, y: z - P / 2 },
      { x: v + y / 2, y: z - P / 2 + m },
      { x: v + h.width / 2, y: z - P / 2 + m },
      { x: v + h.width / 2 / 2, y: z + P / 2 },
      { x: v - h.width / 2, y: z + P / 2 },
      { x: v - h.width / 2, y: z - P / 2 + m },
      { x: v - y / 2, y: z - P / 2 + m }
    ], ut.polygon(t, it, O);
  }, c;
}
p(fg, "iconRounded");
async function pg(e, t, { config: { themeVariables: r, flowchart: i } }) {
  const { labelStyles: s } = bt(t);
  t.labelStyle = s;
  const o = t.assetHeight ?? 48, a = t.assetWidth ?? 48, n = Math.max(o, a), l = i?.wrappingWidth;
  t.width = Math.max(n, l ?? 0);
  const { shapeSvg: c, bbox: h, halfPadding: u, label: d } = await Tt(
    e,
    t,
    "icon-shape default"
  ), f = t.pos === "t", m = n + u * 2, y = n + u * 2, { nodeBorder: C, mainBkg: x } = r, { stylesMap: b } = rs(t), T = -y / 2, _ = -m / 2, B = t.label ? 8 : 0, A = yt.svg(c), E = gt(t, {});
  t.look !== "handDrawn" && (E.roughness = 0, E.fillStyle = "solid");
  const F = b.get("fill");
  E.stroke = F ?? x;
  const Y = A.path(He(T, _, y, m, 0.1), E), W = Math.max(y, h.width), R = m + h.height + B, Q = A.rectangle(-W / 2, -R / 2, W, R, {
    ...E,
    fill: "transparent",
    stroke: "none"
  }), D = c.insert(() => Y, ":first-child"), L = c.insert(() => Q);
  if (t.icon) {
    const O = c.append("g");
    O.html(
      `<g>${await Gs(t.icon, {
        height: n,
        width: n,
        fallbackPrefix: ""
      })}</g>`
    );
    const v = O.node().getBBox(), z = v.width, P = v.height, it = v.x, J = v.y;
    O.attr(
      "transform",
      `translate(${-z / 2 - it},${f ? h.height / 2 + B / 2 - P / 2 - J : -h.height / 2 - B / 2 - P / 2 - J})`
    ), O.attr("style", `color: ${b.get("stroke") ?? C};`);
  }
  return d.attr(
    "transform",
    `translate(${-h.width / 2 - (h.x - (h.left ?? 0))},${f ? -R / 2 : R / 2 - h.height})`
  ), D.attr(
    "transform",
    `translate(0,${f ? h.height / 2 + B / 2 : -h.height / 2 - B / 2})`
  ), xt(t, L), t.intersect = function(O) {
    if (q.info("iconSquare intersect", t, O), !t.label)
      return ut.rect(t, O);
    const v = t.x ?? 0, z = t.y ?? 0, P = t.height ?? 0;
    let it = [];
    return f ? it = [
      { x: v - h.width / 2, y: z - P / 2 },
      { x: v + h.width / 2, y: z - P / 2 },
      { x: v + h.width / 2, y: z - P / 2 + h.height + B },
      { x: v + y / 2, y: z - P / 2 + h.height + B },
      { x: v + y / 2, y: z + P / 2 },
      { x: v - y / 2, y: z + P / 2 },
      { x: v - y / 2, y: z - P / 2 + h.height + B },
      { x: v - h.width / 2, y: z - P / 2 + h.height + B }
    ] : it = [
      { x: v - y / 2, y: z - P / 2 },
      { x: v + y / 2, y: z - P / 2 },
      { x: v + y / 2, y: z - P / 2 + m },
      { x: v + h.width / 2, y: z - P / 2 + m },
      { x: v + h.width / 2 / 2, y: z + P / 2 },
      { x: v - h.width / 2, y: z + P / 2 },
      { x: v - h.width / 2, y: z - P / 2 + m },
      { x: v - y / 2, y: z - P / 2 + m }
    ], ut.polygon(t, it, O);
  }, c;
}
p(pg, "iconSquare");
async function gg(e, t, { config: { flowchart: r } }) {
  const i = new Image();
  i.src = t?.img ?? "", await i.decode();
  const s = Number(i.naturalWidth.toString().replace("px", "")), o = Number(i.naturalHeight.toString().replace("px", ""));
  t.imageAspectRatio = s / o;
  const { labelStyles: a } = bt(t);
  t.labelStyle = a;
  const n = r?.wrappingWidth;
  t.defaultWidth = r?.wrappingWidth;
  const l = Math.max(
    t.label ? n ?? 0 : 0,
    t?.assetWidth ?? s
  ), c = t.constraint === "on" && t?.assetHeight ? t.assetHeight * t.imageAspectRatio : l, h = t.constraint === "on" ? c / t.imageAspectRatio : t?.assetHeight ?? o;
  t.width = Math.max(c, n ?? 0);
  const { shapeSvg: u, bbox: d, label: f } = await Tt(e, t, "image-shape default"), m = t.pos === "t", y = -c / 2, C = -h / 2, x = t.label ? 8 : 0, b = yt.svg(u), T = gt(t, {});
  t.look !== "handDrawn" && (T.roughness = 0, T.fillStyle = "solid");
  const _ = b.rectangle(y, C, c, h, T), B = Math.max(c, d.width), A = h + d.height + x, E = b.rectangle(-B / 2, -A / 2, B, A, {
    ...T,
    fill: "none",
    stroke: "none"
  }), F = u.insert(() => _, ":first-child"), Y = u.insert(() => E);
  if (t.img) {
    const W = u.append("image");
    W.attr("href", t.img), W.attr("width", c), W.attr("height", h), W.attr("preserveAspectRatio", "none"), W.attr(
      "transform",
      `translate(${-c / 2},${m ? A / 2 - h : -A / 2})`
    );
  }
  return f.attr(
    "transform",
    `translate(${-d.width / 2 - (d.x - (d.left ?? 0))},${m ? -h / 2 - d.height / 2 - x / 2 : h / 2 - d.height / 2 + x / 2})`
  ), F.attr(
    "transform",
    `translate(0,${m ? d.height / 2 + x / 2 : -d.height / 2 - x / 2})`
  ), xt(t, Y), t.intersect = function(W) {
    if (q.info("iconSquare intersect", t, W), !t.label)
      return ut.rect(t, W);
    const R = t.x ?? 0, Q = t.y ?? 0, D = t.height ?? 0;
    let L = [];
    return m ? L = [
      { x: R - d.width / 2, y: Q - D / 2 },
      { x: R + d.width / 2, y: Q - D / 2 },
      { x: R + d.width / 2, y: Q - D / 2 + d.height + x },
      { x: R + c / 2, y: Q - D / 2 + d.height + x },
      { x: R + c / 2, y: Q + D / 2 },
      { x: R - c / 2, y: Q + D / 2 },
      { x: R - c / 2, y: Q - D / 2 + d.height + x },
      { x: R - d.width / 2, y: Q - D / 2 + d.height + x }
    ] : L = [
      { x: R - c / 2, y: Q - D / 2 },
      { x: R + c / 2, y: Q - D / 2 },
      { x: R + c / 2, y: Q - D / 2 + h },
      { x: R + d.width / 2, y: Q - D / 2 + h },
      { x: R + d.width / 2 / 2, y: Q + D / 2 },
      { x: R - d.width / 2, y: Q + D / 2 },
      { x: R - d.width / 2, y: Q - D / 2 + h },
      { x: R - c / 2, y: Q - D / 2 + h }
    ], ut.polygon(t, L, W);
  }, u;
}
p(gg, "imageSquare");
async function mg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = s, a = t.look === "neo" ? s * 2 : s, { shapeSvg: n, bbox: l } = await Tt(e, t, St(t)), c = Math.max(l.height + o * 2, t.height ?? 0), h = Math.max(l.width + a * 2, (t.width ?? 0) - c), u = [
    { x: 0, y: 0 },
    { x: h, y: 0 },
    { x: h + 3 * c / 6, y: -c },
    { x: -3 * c / 6, y: -c }
  ];
  let d;
  const { cssStyles: f } = t;
  if (t.look === "handDrawn") {
    const m = yt.svg(n), y = gt(t, {}), C = zt(u), x = m.path(C, y);
    d = n.insert(() => x, ":first-child").attr("transform", `translate(${-h / 2}, ${c / 2})`), f && d.attr("style", f);
  } else
    d = hr(n, h, c, u);
  return i && d.attr("style", i), t.width = h, t.height = c, xt(t, d), t.intersect = function(m) {
    return ut.polygon(t, u, m);
  }, n;
}
p(mg, "inv_trapezoid");
async function yg(e, t) {
  const { shapeSvg: r, bbox: i, label: s } = await Tt(e, t, "label"), o = r.insert("rect", ":first-child");
  return o.attr("width", 0.1).attr("height", 0.1), r.attr("class", "label edgeLabel"), s.attr(
    "transform",
    `translate(${-(i.width / 2) - (i.x - (i.left ?? 0))}, ${-(i.height / 2) - (i.y - (i.top ?? 0))})`
  ), xt(t, o), t.intersect = function(l) {
    return ut.rect(t, l);
  }, r;
}
p(yg, "labelRect");
async function Cg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = s, a = t.look === "neo" ? s * 2 : s, { shapeSvg: n, bbox: l } = await Tt(e, t, St(t)), c = Math.max(l.height + o, t.height ?? 0), h = Math.max(l.width + a, (t.width ?? 0) - c), u = [
    { x: 0, y: 0 },
    { x: h + 3 * c / 6, y: 0 },
    { x: h, y: -c },
    { x: -(3 * c) / 6, y: -c }
  ];
  let d;
  const { cssStyles: f } = t;
  if (t.look === "handDrawn") {
    const m = yt.svg(n), y = gt(t, {}), C = zt(u), x = m.path(C, y);
    d = n.insert(() => x, ":first-child").attr("transform", `translate(${-h / 2}, ${c / 2})`), f && d.attr("style", f);
  } else
    d = hr(n, h, c, u);
  return i && d.attr("style", i), t.width = h, t.height = c, xt(t, d), t.intersect = function(m) {
    return ut.polygon(t, u, m);
  }, n;
}
p(Cg, "lean_left");
async function xg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = s, a = t.look === "neo" ? s * 2 : s, { shapeSvg: n, bbox: l } = await Tt(e, t, St(t)), c = Math.max(l.height + o, t.height ?? 0), h = Math.max(l.width + a, (t.width ?? 0) - c), u = [
    { x: -3 * c / 6, y: 0 },
    { x: h, y: 0 },
    { x: h + 3 * c / 6, y: -c },
    { x: 0, y: -c }
  ];
  let d;
  const { cssStyles: f } = t;
  if (t.look === "handDrawn") {
    const m = yt.svg(n), y = gt(t, {}), C = zt(u), x = m.path(C, y);
    d = n.insert(() => x, ":first-child").attr("transform", `translate(${-h / 2}, ${c / 2})`), f && d.attr("style", f);
  } else
    d = hr(n, h, c, u);
  return i && d.attr("style", i), t.width = h, t.height = c, xt(t, d), t.intersect = function(m) {
    return ut.polygon(t, u, m);
  }, n;
}
p(xg, "lean_right");
function bg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.label = "", t.labelStyle = r;
  const s = e.insert("g").attr("class", St(t)).attr("id", t.domId ?? t.id), { cssStyles: o } = t, a = Math.max(35, t?.width ?? 0), n = Math.max(35, t?.height ?? 0), l = 7, c = [
    { x: a, y: 0 },
    { x: 0, y: n + l / 2 },
    { x: a - 2 * l, y: n + l / 2 },
    { x: 0, y: 2 * n },
    { x: a, y: n - l / 2 },
    { x: 2 * l, y: n - l / 2 }
  ], h = yt.svg(s), u = gt(t, {});
  t.look !== "handDrawn" && (u.roughness = 0, u.fillStyle = "solid");
  const d = zt(c), f = h.path(d, u), m = s.insert(() => f, ":first-child");
  return m.attr("class", "outer-path"), o && t.look !== "handDrawn" && m.selectAll("path").attr("style", o), i && t.look !== "handDrawn" && m.selectAll("path").attr("style", i), m.attr("transform", `translate(-${a / 2},${-n})`), xt(t, m), t.intersect = function(y) {
    return q.info("lightningBolt intersect", t, y), ut.polygon(t, c, y);
  }, s;
}
p(bg, "lightningBolt");
var tS = /* @__PURE__ */ p((e, t, r, i, s, o, a) => [
  `M${e},${t + o}`,
  `a${s},${o} 0,0,0 ${r},0`,
  `a${s},${o} 0,0,0 ${-r},0`,
  `l0,${i}`,
  `a${s},${o} 0,0,0 ${r},0`,
  `l0,${-i}`,
  `M${e},${t + o + a}`,
  `a${s},${o} 0,0,0 ${r},0`
].join(" "), "createCylinderPathD"), eS = /* @__PURE__ */ p((e, t, r, i, s, o, a) => [
  `M${e},${t + o}`,
  `M${e + r},${t + o}`,
  `a${s},${o} 0,0,0 ${-r},0`,
  `l0,${i}`,
  `a${s},${o} 0,0,0 ${r},0`,
  `l0,${-i}`,
  `M${e},${t + o + a}`,
  `a${s},${o} 0,0,0 ${r},0`
].join(" "), "createOuterCylinderPathD"), rS = /* @__PURE__ */ p((e, t, r, i, s, o) => [`M${e - r / 2},${-i / 2}`, `a${s},${o} 0,0,0 ${r},0`].join(" "), "createInnerCylinderPathD"), nu = 10, lu = 10;
async function kg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? 16 : s, a = t.look === "neo" ? 24 : s;
  if (t.width || t.height) {
    const x = t.width ?? 0;
    t.width = (t.width ?? 0) - o, t.width < lu && (t.width = lu);
    const T = x / 2 / (2.5 + x / 50);
    t.height = (t.height ?? 0) - a - T * 3, t.height < nu && (t.height = nu);
  }
  const { shapeSvg: n, bbox: l, label: c } = await Tt(e, t, St(t)), h = (t?.width ? t?.width : l.width) + o * 2, u = h / 2, d = u / (2.5 + h / 50), f = (t?.height ? t?.height : l.height) + d + a * 2, m = f * 0.1;
  let y;
  const { cssStyles: C } = t;
  if (t.look === "handDrawn") {
    const x = yt.svg(n), b = eS(0, 0, h, f, u, d, m), T = rS(0, d, h, f, u, d), _ = gt(t, {}), B = x.path(b, _), A = x.path(T, _);
    n.insert(() => A, ":first-child").attr("class", "line"), y = n.insert(() => B, ":first-child"), y.attr("class", "basic label-container"), C && y.attr("style", C);
  } else {
    const x = tS(0, 0, h, f, u, d, m);
    y = n.insert("path", ":first-child").attr("d", x).attr("class", "basic label-container outer-path").attr("style", le(C)).attr("style", i);
  }
  return y.attr("label-offset-y", d), y.attr("transform", `translate(${-h / 2}, ${-(f / 2 + d)})`), xt(t, y), c.attr(
    "transform",
    `translate(${-(l.width / 2) - (l.x - (l.left ?? 0))}, ${-(l.height / 2) + d - (l.y - (l.top ?? 0))})`
  ), t.intersect = function(x) {
    const b = ut.rect(t, x), T = b.x - (t.x ?? 0);
    if (u != 0 && (Math.abs(T) < (t.width ?? 0) / 2 || Math.abs(T) == (t.width ?? 0) / 2 && Math.abs(b.y - (t.y ?? 0)) > (t.height ?? 0) / 2 - d)) {
      let _ = d * d * (1 - T * T / (u * u));
      _ > 0 && (_ = Math.sqrt(_)), _ = d - _, x.y - (t.y ?? 0) > 0 && (_ = -_), b.y += _;
    }
    return b;
  }, n;
}
p(kg, "linedCylinder");
async function Tg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? 16 : s, a = t.look === "neo" ? 12 : s;
  if (t.width || t.height) {
    const _ = t.width;
    t.width = (_ ?? 0) * 10 / 11 - o * 2, t.width < 10 && (t.width = 10), t.height = (t?.height ?? 0) - a * 2, t.height < 10 && (t.height = 10);
  }
  const { shapeSvg: n, bbox: l, label: c } = await Tt(e, t, St(t)), h = (t?.width ? t?.width : l.width) + (o ?? 0) * 2, u = (t?.height ? t?.height : l.height) + (a ?? 0) * 2, d = t.look === "neo" ? u / 4 : u / 8, f = u + d, { cssStyles: m } = t, y = yt.svg(n), C = gt(t, {});
  t.look !== "handDrawn" && (C.roughness = 0, C.fillStyle = "solid");
  const x = [
    { x: -h / 2 - h / 2 * 0.1, y: -f / 2 },
    { x: -h / 2 - h / 2 * 0.1, y: f / 2 },
    ...Nr(
      -h / 2 - h / 2 * 0.1,
      f / 2,
      h / 2 + h / 2 * 0.1,
      f / 2,
      d,
      0.8
    ),
    { x: h / 2 + h / 2 * 0.1, y: -f / 2 },
    { x: -h / 2 - h / 2 * 0.1, y: -f / 2 },
    { x: -h / 2, y: -f / 2 },
    { x: -h / 2, y: f / 2 * 1.1 },
    { x: -h / 2, y: -f / 2 }
  ], b = y.polygon(
    x.map((_) => [_.x, _.y]),
    C
  ), T = n.insert(() => b, ":first-child");
  return T.attr("class", "basic label-container outer-path"), m && t.look !== "handDrawn" && T.selectAll("path").attr("style", m), i && t.look !== "handDrawn" && T.selectAll("path").attr("style", i), T.attr("transform", `translate(0,${-d / 2})`), c.attr(
    "transform",
    `translate(${-h / 2 + (t.padding ?? 0) + h / 2 * 0.1 / 2 - (l.x - (l.left ?? 0))},${-u / 2 + (t.padding ?? 0) - d / 2 - (l.y - (l.top ?? 0))})`
  ), xt(t, T), t.intersect = function(_) {
    return ut.polygon(t, x, _);
  }, n;
}
p(Tg, "linedWaveEdgedRect");
async function Sg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? 16 : s, a = t.look === "neo" ? 12 : s, n = t.look === "neo" ? 10 : 5;
  (t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - o * 2 - 2 * n, 10), t.height = Math.max((t?.height ?? 0) - a * 2 - 2 * n, 10));
  const { shapeSvg: l, bbox: c, label: h } = await Tt(e, t, St(t)), u = (t?.width ? t?.width : c.width) + o * 2 + 2 * n, d = (t?.height ? t?.height : c.height) + a * 2 + 2 * n, f = u - 2 * n, m = d - 2 * n, y = -f / 2, C = -m / 2, { cssStyles: x } = t, b = yt.svg(l), T = gt(t, {}), _ = [
    { x: y - n, y: C + n },
    { x: y - n, y: C + m + n },
    { x: y + f - n, y: C + m + n },
    { x: y + f - n, y: C + m },
    { x: y + f, y: C + m },
    { x: y + f, y: C + m - n },
    { x: y + f + n, y: C + m - n },
    { x: y + f + n, y: C - n },
    { x: y + n, y: C - n },
    { x: y + n, y: C },
    { x: y, y: C },
    { x: y, y: C + n }
  ], B = [
    { x: y, y: C + n },
    { x: y + f - n, y: C + n },
    { x: y + f - n, y: C + m },
    { x: y + f, y: C + m },
    { x: y + f, y: C },
    { x: y, y: C }
  ];
  t.look !== "handDrawn" && (T.roughness = 0, T.fillStyle = "solid");
  const A = zt(_);
  let E = b.path(A, T);
  const F = zt(B);
  let Y = b.path(F, T);
  t.look !== "handDrawn" && (E = Xn(E), Y = Xn(Y));
  const W = l.insert("g", ":first-child");
  return W.insert(() => E), W.insert(() => Y), W.attr("class", "basic label-container outer-path"), x && t.look !== "handDrawn" && W.selectAll("path").attr("style", x), i && t.look !== "handDrawn" && W.selectAll("path").attr("style", i), h.attr(
    "transform",
    `translate(${-(c.width / 2) - n - (c.x - (c.left ?? 0))}, ${-(c.height / 2) + n - (c.y - (c.top ?? 0))})`
  ), xt(t, W), t.intersect = function(R) {
    return ut.polygon(t, _, R);
  }, l;
}
p(Sg, "multiRect");
async function wg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const { shapeSvg: s, bbox: o, label: a } = await Tt(e, t, St(t)), n = t.padding ?? 0, l = t.look === "neo" ? 16 : n, c = t.look === "neo" ? 12 : n;
  let h = !0;
  (t.width || t.height) && (h = !1, t.width = (t?.width ?? 0) - l * 2, t.height = (t?.height ?? 0) - c * 3);
  const u = Math.max(o.width, t?.width ?? 0) + l * 2, d = Math.max(o.height, t?.height ?? 0) + c * 3, f = t.look === "neo" ? d / 4 : d / 8, m = d + (h ? f / 2 : -f / 2), y = -u / 2, C = -m / 2, x = 10, { cssStyles: b } = t, T = Nr(
    y - x,
    C + m + x,
    y + u - x,
    C + m + x,
    f,
    0.8
  ), _ = T?.[T.length - 1], B = [
    { x: y - x, y: C + x },
    { x: y - x, y: C + m + x },
    ...T,
    { x: y + u - x, y: _.y - x },
    { x: y + u, y: _.y - x },
    { x: y + u, y: _.y - 2 * x },
    { x: y + u + x, y: _.y - 2 * x },
    { x: y + u + x, y: C - x },
    { x: y + x, y: C - x },
    { x: y + x, y: C },
    { x: y, y: C },
    { x: y, y: C + x }
  ], A = [
    { x: y, y: C + x },
    { x: y + u - x, y: C + x },
    { x: y + u - x, y: _.y - x },
    { x: y + u, y: _.y - x },
    { x: y + u, y: C },
    { x: y, y: C }
  ], E = yt.svg(s), F = gt(t, {});
  t.look !== "handDrawn" && (F.roughness = 0, F.fillStyle = "solid");
  const Y = zt(B), W = E.path(Y, F), R = zt(A), Q = E.path(R, F), D = s.insert(() => W, ":first-child");
  return D.insert(() => Q), D.attr("class", "basic label-container outer-path"), b && t.look !== "handDrawn" && D.selectAll("path").attr("style", b), i && t.look !== "handDrawn" && D.selectAll("path").attr("style", i), D.attr("transform", `translate(0,${-f / 2})`), a.attr(
    "transform",
    `translate(${-(o.width / 2) - x - (o.x - (o.left ?? 0))}, ${-(o.height / 2) + x - f / 2 - (o.y - (o.top ?? 0))})`
  ), xt(t, D), t.intersect = function(L) {
    return ut.polygon(t, B, L);
  }, s;
}
p(wg, "multiWaveEdgedRectangle");
async function _g(e, t, { config: { themeVariables: r } }) {
  const { labelStyles: i, nodeStyles: s } = bt(t);
  t.labelStyle = i, t.useHtmlLabels || Se(Qt()) || (t.centerLabel = !0);
  const { shapeSvg: a, bbox: n, label: l } = await Tt(e, t, St(t)), c = Math.max(n.width + (t.padding ?? 0) * 2, t?.width ?? 0), h = Math.max(n.height + (t.padding ?? 0) * 2, t?.height ?? 0), u = -c / 2, d = -h / 2, { cssStyles: f } = t, m = yt.svg(a), y = gt(t, {
    fill: r.noteBkgColor,
    stroke: r.noteBorderColor
  });
  t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
  const C = m.rectangle(u, d, c, h, y), x = a.insert(() => C, ":first-child");
  return x.attr("class", "basic label-container outer-path"), l.attr("class", "label noteLabel"), f && t.look !== "handDrawn" && x.selectAll("path").attr("style", f), s && t.look !== "handDrawn" && x.selectAll("path").attr("style", s), l.attr(
    "transform",
    `translate(${-n.width / 2 - (n.x - (n.left ?? 0))}, ${-(n.height / 2) - (n.y - (n.top ?? 0))})`
  ), xt(t, x), t.intersect = function(b) {
    return ut.rect(t, b);
  }, a;
}
p(_g, "note");
var iS = /* @__PURE__ */ p((e, t, r) => [
  `M${e + r / 2},${t}`,
  `L${e + r},${t - r / 2}`,
  `L${e + r / 2},${t - r}`,
  `L${e},${t - r / 2}`,
  "Z"
].join(" "), "createDecisionBoxPathD");
async function Bg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const { shapeSvg: s, bbox: o } = await Tt(e, t, St(t)), a = o.width + (t.padding ?? 0), n = o.height + (t.padding ?? 0), l = a + n, c = 0.5, h = [
    { x: l / 2, y: 0 },
    { x: l, y: -l / 2 },
    { x: l / 2, y: -l },
    { x: 0, y: -l / 2 }
  ];
  let u;
  const { cssStyles: d } = t;
  if (t.look === "handDrawn") {
    const f = yt.svg(s), m = gt(t, {}), y = iS(0, 0, l), C = f.path(y, m);
    u = s.insert(() => C, ":first-child").attr("transform", `translate(${-l / 2 + c}, ${l / 2})`), d && u.attr("style", d);
  } else
    u = hr(s, l, l, h), u.attr("transform", `translate(${-l / 2 + c}, ${l / 2})`);
  return i && u.attr("style", i), xt(t, u), t.calcIntersect = function(f, m) {
    const y = f.width, C = [
      { x: y / 2, y: 0 },
      { x: y, y: -y / 2 },
      { x: y / 2, y: -y },
      { x: 0, y: -y / 2 }
    ], x = ut.polygon(f, C, m);
    return { x: x.x - 0.5, y: x.y - 0.5 };
  }, t.intersect = function(f) {
    return this.calcIntersect(t, f);
  }, s;
}
p(Bg, "question");
async function vg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? 21 : s ?? 0, a = t.look === "neo" ? 12 : s ?? 0, { shapeSvg: n, bbox: l, label: c } = await Tt(e, t, St(t)), h = l.width + (t.look === "neo" ? o * 2 : o), u = Math.max(
    l.height + (t.look === "neo" ? a * 2 : a),
    t.height ?? 0
  ), d = u / 4, m = -Math.max(h, (t.width ?? 0) - d) / 2, y = -u / 2, C = y / 2, x = [
    { x: m + C, y },
    { x: m, y: 0 },
    { x: m + C, y: -y },
    { x: -m, y: -y },
    { x: -m, y }
  ], { cssStyles: b } = t, T = yt.svg(n), _ = gt(t, {});
  t.look !== "handDrawn" && (_.roughness = 0, _.fillStyle = "solid");
  const B = zt(x), A = T.path(B, _), E = n.insert(() => A, ":first-child");
  return E.attr("class", "basic label-container outer-path"), b && t.look !== "handDrawn" && E.selectAll("path").attr("style", b), i && t.look !== "handDrawn" && E.selectAll("path").attr("style", i), E.attr("transform", `translate(${-C / 2},0)`), c.attr(
    "transform",
    `translate(${-C / 2 - l.width / 2 - (l.x - (l.left ?? 0))}, ${-(l.height / 2) - (l.y - (l.top ?? 0))})`
  ), xt(t, E), t.intersect = function(F) {
    return ut.polygon(t, x, F);
  }, n;
}
p(vg, "rect_left_inv_arrow");
async function Lg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  let s;
  t.cssClasses ? s = "node " + t.cssClasses : s = "node default";
  const o = e.insert("g").attr("class", s).attr("id", t.domId || t.id), a = o.insert("g"), n = o.insert("g").attr("class", "label").attr("style", i), l = t.description, c = t.label, h = await $r(n, c, t.labelStyle, !0, !0);
  let u = { width: 0, height: 0 };
  if (Se(Rt())) {
    const F = h.children[0], Y = Ot(h);
    u = F.getBoundingClientRect(), Y.attr("width", u.width), Y.attr("height", u.height);
  }
  q.info("Text 2", l);
  const d = l || [], f = h.getBBox(), m = await $r(
    n,
    Array.isArray(d) ? d.join("<br/>") : d,
    t.labelStyle,
    !0,
    !0
  ), y = m.children[0], C = Ot(m);
  u = y.getBoundingClientRect(), C.attr("width", u.width), C.attr("height", u.height);
  const x = (t.padding || 0) / 2;
  Ot(m).attr(
    "transform",
    "translate( " + (u.width > f.width ? 0 : (f.width - u.width) / 2) + ", " + (f.height + x + 5) + ")"
  ), Ot(h).attr(
    "transform",
    "translate( " + (u.width < f.width ? 0 : -(f.width - u.width) / 2) + ", 0)"
  ), u = n.node().getBBox(), n.attr(
    "transform",
    "translate(" + -u.width / 2 + ", " + (-u.height / 2 - x + 3) + ")"
  );
  const b = u.width + (t.padding || 0), T = u.height + (t.padding || 0), _ = -u.width / 2 - x, B = -u.height / 2 - x;
  let A, E;
  if (t.look === "handDrawn") {
    const F = yt.svg(o), Y = gt(t, {}), W = F.path(
      He(_, B, b, T, t.rx || 0),
      Y
    ), R = F.line(
      -u.width / 2 - x,
      -u.height / 2 - x + f.height + x,
      u.width / 2 + x,
      -u.height / 2 - x + f.height + x,
      Y
    );
    E = o.insert(() => (q.debug("Rough node insert CXC", W), R), ":first-child"), A = o.insert(() => (q.debug("Rough node insert CXC", W), W), ":first-child");
  } else
    A = a.insert("rect", ":first-child"), E = a.insert("line"), A.attr("class", "outer title-state").attr("style", i).attr("x", -u.width / 2 - x).attr("y", -u.height / 2 - x).attr("width", u.width + (t.padding || 0)).attr("height", u.height + (t.padding || 0)), E.attr("class", "divider").attr("x1", -u.width / 2 - x).attr("x2", u.width / 2 + x).attr("y1", -u.height / 2 - x + f.height + x).attr("y2", -u.height / 2 - x + f.height + x);
  return xt(t, A), t.intersect = function(F) {
    return ut.rect(t, F);
  }, o;
}
p(Lg, "rectWithTitle");
async function Fg(e, t, { config: { themeVariables: r } }) {
  const i = r?.radius ?? 5, s = {
    rx: i,
    ry: i,
    labelPaddingX: (t?.padding ?? 0) * 1,
    labelPaddingY: (t?.padding ?? 0) * 1
  };
  return is(e, t, s);
}
p(Fg, "roundedRect");
var Gr = 8;
async function Ag(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.look === "neo" ? 16 : t.padding ?? 0, o = t.look === "neo" ? 12 : t.padding ?? 0, { shapeSvg: a, bbox: n, label: l } = await Tt(e, t, St(t)), c = (t?.width ?? n.width) + s * 2 + (t.look === "neo" ? Gr : Gr * 2), h = (t?.height ?? n.height) + o * 2, u = c - Gr, d = h, f = Gr - c / 2, m = -h / 2, { cssStyles: y } = t, C = yt.svg(a), x = gt(t, {});
  t.look !== "handDrawn" && (x.roughness = 0, x.fillStyle = "solid");
  const b = [
    { x: f, y: m },
    { x: f + u, y: m },
    { x: f + u, y: m + d },
    { x: f - Gr, y: m + d },
    { x: f - Gr, y: m },
    { x: f, y: m },
    { x: f, y: m + d }
  ], T = C.polygon(
    b.map((B) => [B.x, B.y]),
    x
  ), _ = a.insert(() => T, ":first-child");
  return _.attr("class", "basic label-container outer-path").attr("style", le(y)), i && t.look !== "handDrawn" && _.selectAll("path").attr("style", i), y && t.look !== "handDrawn" && _.selectAll("path").attr("style", i), l.attr(
    "transform",
    `translate(${Gr / 2 - n.width / 2 - (n.x - (n.left ?? 0))}, ${-(n.height / 2) - (n.y - (n.top ?? 0))})`
  ), xt(t, _), t.intersect = function(B) {
    return ut.rect(t, B);
  }, a;
}
p(Ag, "shadedProcess");
async function Eg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? 16 : s, a = t.look === "neo" ? 12 : s;
  (t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - o * 2, 10), t.height = Math.max((t?.height ?? 0) / 1.5 - a * 2, 10));
  const { shapeSvg: n, bbox: l, label: c } = await Tt(e, t, St(t)), h = (t?.width ? t?.width : l.width) + o * 2, u = ((t?.height ? t?.height : l.height) + a * 2) * 1.5, d = h, f = u / 1.5, m = -d / 2, y = -f / 2, { cssStyles: C } = t, x = yt.svg(n), b = gt(t, {});
  t.look !== "handDrawn" && (b.roughness = 0, b.fillStyle = "solid");
  const T = [
    { x: m, y },
    { x: m, y: y + f },
    { x: m + d, y: y + f },
    { x: m + d, y: y - f / 2 }
  ], _ = zt(T), B = x.path(_, b), A = n.insert(() => B, ":first-child");
  return A.attr("class", "basic label-container  outer-path"), C && t.look !== "handDrawn" && A.selectChildren("path").attr("style", C), i && t.look !== "handDrawn" && A.selectChildren("path").attr("style", i), A.attr("transform", `translate(0, ${f / 4})`), c.attr(
    "transform",
    `translate(${-d / 2 + (t.padding ?? 0) - (l.x - (l.left ?? 0))}, ${-f / 4 + (t.padding ?? 0) - (l.y - (l.top ?? 0))})`
  ), xt(t, A), t.intersect = function(E) {
    return ut.polygon(t, T, E);
  }, n;
}
p(Eg, "slopedRect");
async function Mg(e, t) {
  const r = t.padding ?? 0, i = t.look === "neo" ? 16 : r * 2, s = t.look === "neo" ? 12 : r, o = {
    rx: 0,
    ry: 0,
    labelPaddingX: t.labelPaddingX ?? i,
    labelPaddingY: s
  };
  return is(e, t, o);
}
p(Mg, "squareRect");
async function $g(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? 20 : s, a = t.look === "neo" ? 12 : s, { shapeSvg: n, bbox: l } = await Tt(e, t, St(t)), c = l.height + (t.look === "neo" ? a * 2 : a), h = l.width + c / 4 + (t.look === "neo" ? o * 2 : o), u = c / 2, { cssStyles: d } = t, f = yt.svg(n), m = gt(t, {});
  t.look !== "handDrawn" && (m.roughness = 0, m.fillStyle = "solid");
  const y = [
    { x: -h / 2 + u, y: -c / 2 },
    { x: h / 2 - u, y: -c / 2 },
    ...ir(-h / 2 + u, 0, u, 50, 90, 270),
    { x: h / 2 - u, y: c / 2 },
    ...ir(h / 2 - u, 0, u, 50, 270, 450)
  ], C = zt(y), x = f.path(C, m), b = n.insert(() => x, ":first-child");
  return b.attr("class", "basic label-container outer-path"), d && t.look !== "handDrawn" && b.selectChildren("path").attr("style", d), i && t.look !== "handDrawn" && b.selectChildren("path").attr("style", i), xt(t, b), t.intersect = function(T) {
    return ut.polygon(t, y, T);
  }, n;
}
p($g, "stadium");
async function Og(e, t) {
  const r = {
    rx: t.look === "neo" ? 3 : 5,
    ry: t.look === "neo" ? 3 : 5
  };
  return is(e, t, r);
}
p(Og, "state");
function Dg(e, t, { config: { themeVariables: r } }) {
  const { labelStyles: i, nodeStyles: s } = bt(t);
  t.labelStyle = i;
  const { cssStyles: o } = t, { lineColor: a, stateBorder: n, nodeBorder: l, nodeShadow: c } = r;
  (t.width || t.height) && ((t.width ?? 0) < 14 && (t.width = 14), (t.height ?? 0) < 14 && (t.height = 14)), t.width || (t.width = 14), t.height || (t.height = 14);
  const h = e.insert("g").attr("class", "node default").attr("id", t.domId ?? t.id), u = yt.svg(h), d = gt(t, {});
  t.look !== "handDrawn" && (d.roughness = 0, d.fillStyle = "solid");
  const f = u.circle(0, 0, t.width, {
    ...d,
    stroke: a,
    strokeWidth: 2
  }), m = n ?? l, y = (t.width ?? 0) * 5 / 14, C = u.circle(0, 0, y, {
    ...d,
    fill: m,
    stroke: m,
    strokeWidth: 2,
    fillStyle: "solid"
  }), x = h.insert(() => f, ":first-child");
  if (x.insert(() => C), t.look !== "handDrawn" && x.attr("class", "outer-path"), o && x.selectAll("path").attr("style", o), s && x.selectAll("path").attr("style", s), t.width < 25 && c && t.look !== "handDrawn") {
    const b = e.node()?.ownerSVGElement?.id ?? "", T = b ? `${b}-drop-shadow-small` : "drop-shadow-small";
    x.attr("style", `filter:url(#${T})`);
  }
  return xt(t, x), t.intersect = function(b) {
    return ut.circle(t, (t.width ?? 0) / 2, b);
  }, h;
}
p(Dg, "stateEnd");
function Pg(e, t, { config: { themeVariables: r } }) {
  const { lineColor: i, nodeShadow: s } = r;
  (t.width || t.height) && ((t.width ?? 0) < 14 && (t.width = 14), (t.height ?? 0) < 14 && (t.height = 14)), t.width || (t.width = 14), t.height || (t.height = 14);
  const o = e.insert("g").attr("class", "node default").attr("id", t.domId || t.id);
  let a;
  if (t.look === "handDrawn") {
    const l = yt.svg(o).circle(0, 0, t.width, rk(i));
    a = o.insert(() => l), a.attr("class", "state-start").attr("r", (t.width ?? 7) / 2).attr("width", t.width ?? 14).attr("height", t.height ?? 14);
  } else
    a = o.insert("circle", ":first-child"), a.attr("class", "state-start").attr("r", (t.width ?? 7) / 2).attr("width", t.width ?? 14).attr("height", t.height ?? 14);
  if (t.width < 25 && s && t.look !== "handDrawn") {
    const n = e.node()?.ownerSVGElement?.id ?? "", l = n ? `${n}-drop-shadow-small` : "drop-shadow-small";
    a.attr("style", `filter:url(#${l})`);
  }
  return xt(t, a), t.intersect = function(n) {
    return ut.circle(t, (t.width ?? 7) / 2, n);
  }, o;
}
p(Pg, "stateStart");
var _i = 8;
async function Ig(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t?.padding ?? 8, o = t.look === "neo" ? 28 : s, a = t.look === "neo" ? 12 : s, { shapeSvg: n, bbox: l } = await Tt(e, t, St(t)), c = Math.max(l.width + 2 * _i + o, t.width ?? 0), h = Math.max(l.height + a, t.height ?? 0), u = c - 2 * _i, d = h, f = -c / 2, m = -h / 2, y = [
    { x: 0, y: 0 },
    { x: u, y: 0 },
    { x: u, y: -d },
    { x: 0, y: -d },
    { x: 0, y: 0 },
    { x: -8, y: 0 },
    { x: u + 8, y: 0 },
    { x: u + 8, y: -d },
    { x: -8, y: -d },
    { x: -8, y: 0 }
  ];
  if (t.look === "handDrawn") {
    const C = yt.svg(n), x = gt(t, {}), b = C.rectangle(f, m, u + 16, d, x), T = C.line(f + _i, m, f + _i, m + d, x), _ = C.line(f + _i + u, m, f + _i + u, m + d, x);
    n.insert(() => T, ":first-child"), n.insert(() => _, ":first-child");
    const B = n.insert(() => b, ":first-child"), { cssStyles: A } = t;
    B.attr("class", "basic label-container").attr("style", le(A)), xt(t, B);
  } else {
    const C = hr(n, u, d, y);
    i && C.attr("style", i), xt(t, C);
  }
  return t.intersect = function(C) {
    return ut.polygon(t, y, C);
  }, n;
}
p(Ig, "subroutine");
var Va = 0.2;
async function Rg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? 16 : s, a = t.look === "neo" ? 12 : s;
  (t.width || t.height) && (t.height = Math.max((t?.height ?? 0) - a * 2, 10), t.width = Math.max(
    (t?.width ?? 0) - o * 2 - Va * (t.height + a * 2),
    10
  ));
  const { shapeSvg: n, bbox: l } = await Tt(e, t, St(t)), c = (t?.height ? t?.height : l.height) + a * 2, h = Va * c, u = Va * c, f = (t?.width ? t?.width : l.width) + o * 2 + h - h, m = c, y = -f / 2, C = -m / 2, { cssStyles: x } = t, b = yt.svg(n), T = gt(t, {}), _ = [
    { x: y - h / 2, y: C },
    { x: y + f + h / 2, y: C },
    { x: y + f + h / 2, y: C + m },
    { x: y - h / 2, y: C + m }
  ], B = [
    { x: y + f - h / 2, y: C + m },
    { x: y + f + h / 2, y: C + m },
    { x: y + f + h / 2, y: C + m - u }
  ];
  t.look !== "handDrawn" && (T.roughness = 0, T.fillStyle = "solid");
  const A = zt(_), E = b.path(A, T), F = zt(B), Y = b.path(F, { ...T, fillStyle: "solid" }), W = n.insert(() => Y, ":first-child");
  return W.insert(() => E, ":first-child"), W.attr("class", "basic label-container outer-path"), x && t.look !== "handDrawn" && W.selectAll("path").attr("style", x), i && t.look !== "handDrawn" && W.selectAll("path").attr("style", i), xt(t, W), t.intersect = function(R) {
    return ut.polygon(t, _, R);
  }, n;
}
p(Rg, "taggedRect");
async function Ng(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const { shapeSvg: s, bbox: o, label: a } = await Tt(e, t, St(t)), n = Math.max(o.width + (t.padding ?? 0) * 2, t?.width ?? 0), l = Math.max(o.height + (t.padding ?? 0) * 2, t?.height ?? 0), c = l / 8, h = 0.2 * n, u = 0.2 * l, d = l + c, { cssStyles: f } = t, m = yt.svg(s), y = gt(t, {});
  t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
  const C = [
    { x: -n / 2 - n / 2 * 0.1, y: d / 2 },
    ...Nr(
      -n / 2 - n / 2 * 0.1,
      d / 2,
      n / 2 + n / 2 * 0.1,
      d / 2,
      c,
      0.8
    ),
    { x: n / 2 + n / 2 * 0.1, y: -d / 2 },
    { x: -n / 2 - n / 2 * 0.1, y: -d / 2 }
  ], x = -n / 2 + n / 2 * 0.1, b = -d / 2 - u * 0.4, T = [
    { x: x + n - h, y: (b + l) * 1.3 },
    { x: x + n, y: b + l - u },
    { x: x + n, y: (b + l) * 0.9 },
    ...Nr(
      x + n,
      (b + l) * 1.25,
      x + n - h,
      (b + l) * 1.3,
      -l * 0.02,
      0.5
    )
  ], _ = zt(C), B = m.path(_, y), A = zt(T), E = m.path(A, {
    ...y,
    fillStyle: "solid"
  }), F = s.insert(() => E, ":first-child");
  return F.insert(() => B, ":first-child"), F.attr("class", "basic label-container outer-path"), f && t.look !== "handDrawn" && F.selectAll("path").attr("style", f), i && t.look !== "handDrawn" && F.selectAll("path").attr("style", i), F.attr("transform", `translate(0,${-c / 2})`), a.attr(
    "transform",
    `translate(${-n / 2 + (t.padding ?? 0) - (o.x - (o.left ?? 0))},${-l / 2 + (t.padding ?? 0) - c / 2 - (o.y - (o.top ?? 0))})`
  ), xt(t, F), t.intersect = function(Y) {
    return ut.polygon(t, C, Y);
  }, s;
}
p(Ng, "taggedWaveEdgedRectangle");
async function qg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const { shapeSvg: s, bbox: o } = await Tt(e, t, St(t)), a = Math.max(o.width + (t.padding ?? 0), t?.width || 0), n = Math.max(o.height + (t.padding ?? 0), t?.height || 0), l = -a / 2, c = -n / 2, h = s.insert("rect", ":first-child");
  return h.attr("class", "text").attr("style", i).attr("rx", 0).attr("ry", 0).attr("x", l).attr("y", c).attr("width", a).attr("height", n), xt(t, h), t.intersect = function(u) {
    return ut.rect(t, u);
  }, s;
}
p(qg, "text");
var sS = /* @__PURE__ */ p((e, t, r, i, s, o) => `M${e},${t}
    a${s},${o} 0,0,1 0,${-i}
    l${r},0
    a${s},${o} 0,0,1 0,${i}
    M${r},${-i}
    a${s},${o} 0,0,0 0,${i}
    l${-r},0`, "createCylinderPathD"), oS = /* @__PURE__ */ p((e, t, r, i, s, o) => [
  `M${e},${t}`,
  `M${e + r},${t}`,
  `a${s},${o} 0,0,0 0,${-i}`,
  `l${-r},0`,
  `a${s},${o} 0,0,0 0,${i}`,
  `l${r},0`
].join(" "), "createOuterCylinderPathD"), aS = /* @__PURE__ */ p((e, t, r, i, s, o) => [`M${e + r / 2},${-i / 2}`, `a${s},${o} 0,0,0 0,${i}`].join(" "), "createInnerCylinderPathD"), hu = 5, cu = 10;
async function zg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? 12 : s / 2, a = t.height ?? 0;
  if (t.height && (t.height = t.height - o, t.height < hu && (t.height = hu)), t.width) {
    const x = a / 2 / (2.5 + a / 50);
    t.width = t.width - o - x * 3, t.width < cu && (t.width = cu);
  }
  const { shapeSvg: n, bbox: l, label: c } = await Tt(e, t, St(t)), h = Math.max(t.height ?? 0, l.height) + o, u = h / 2, d = u / (2.5 + h / 50), f = Math.max(t.width ?? 0, l.width) + d + o, { cssStyles: m } = t;
  let y;
  if (t.look === "handDrawn") {
    const C = yt.svg(n), x = oS(0, 0, f, h, d, u), b = aS(0, 0, f, h, d, u), T = C.path(x, gt(t, {})), _ = C.path(b, gt(t, { fill: "none" }));
    y = n.insert(() => _, ":first-child"), y = n.insert(() => T, ":first-child"), y.attr("class", "basic label-container"), m && y.attr("style", m);
  } else {
    const C = sS(0, 0, f, h, d, u);
    y = n.insert("path", ":first-child").attr("d", C).attr("class", "basic label-container").attr("style", le(m)).attr("style", i), y.attr("class", "basic label-container outer-path"), m && y.selectAll("path").attr("style", m), i && y.selectAll("path").attr("style", i);
  }
  return y.attr("label-offset-x", d), y.attr("transform", `translate(${-f / 2}, ${h / 2} )`), c.attr(
    "transform",
    `translate(${-(l.width / 2) - d - (l.x - (l.left ?? 0))}, ${-(l.height / 2) - (l.y - (l.top ?? 0))})`
  ), xt(t, y), t.intersect = function(C) {
    const x = ut.rect(t, C), b = x.y - (t.y ?? 0);
    if (u != 0 && (Math.abs(b) < (t.height ?? 0) / 2 || Math.abs(b) == (t.height ?? 0) / 2 && Math.abs(x.x - (t.x ?? 0)) > (t.width ?? 0) / 2 - d)) {
      let T = d * d * (1 - b * b / (u * u));
      T != 0 && (T = Math.sqrt(Math.abs(T))), T = d - T, C.x - (t.x ?? 0) > 0 && (T = -T), x.x += T;
    }
    return x;
  }, n;
}
p(zg, "tiltedCylinder");
async function Wg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = (t.look === "neo", s), a = t.look === "neo" ? s * 2 : s, { shapeSvg: n, bbox: l } = await Tt(e, t, St(t)), c = Math.max(l.height + o, t.height ?? 0), h = Math.max(l.width + a, (t.width ?? 0) - c), u = [
    { x: -3 * c / 6, y: 0 },
    { x: h + 3 * c / 6, y: 0 },
    { x: h, y: -c },
    { x: 0, y: -c }
  ];
  let d;
  const { cssStyles: f } = t;
  if (t.look === "handDrawn") {
    const m = yt.svg(n), y = gt(t, {}), C = zt(u), x = m.path(C, y);
    d = n.insert(() => x, ":first-child").attr("transform", `translate(${-h / 2}, ${c / 2})`), f && d.attr("style", f);
  } else
    d = hr(n, h, c, u);
  return i && d.attr("style", i), t.width = h, t.height = c, xt(t, d), t.intersect = function(m) {
    return ut.polygon(t, u, m);
  }, n;
}
p(Wg, "trapezoid");
async function Hg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? 16 : s, a = t.look === "neo" ? 12 : s, n = 15, l = 5;
  (t.width || t.height) && (t.height = (t.height ?? 0) - a * 2, t.height < l && (t.height = l), t.width = (t.width ?? 0) - o * 2, t.width < n && (t.width = n));
  const { shapeSvg: c, bbox: h } = await Tt(e, t, St(t)), u = (t?.width ? t?.width : h.width) + o * 2, d = (t?.height ? t?.height : h.height) + a * 2, { cssStyles: f } = t, m = yt.svg(c), y = gt(t, {});
  t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
  const C = [
    { x: -u / 2 * 0.8, y: -d / 2 },
    { x: u / 2 * 0.8, y: -d / 2 },
    { x: u / 2, y: -d / 2 * 0.6 },
    { x: u / 2, y: d / 2 },
    { x: -u / 2, y: d / 2 },
    { x: -u / 2, y: -d / 2 * 0.6 }
  ], x = zt(C), b = m.path(x, y), T = c.insert(() => b, ":first-child");
  return T.attr("class", "basic label-container outer-path"), f && t.look !== "handDrawn" && T.selectChildren("path").attr("style", f), i && t.look !== "handDrawn" && T.selectChildren("path").attr("style", i), xt(t, T), t.intersect = function(_) {
    return ut.polygon(t, C, _);
  }, c;
}
p(Hg, "trapezoidalPentagon");
var uu = 10, du = 10;
async function jg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? s * 2 : s;
  (t.width || t.height) && (t.width = ((t?.width ?? 0) - o) / 2, t.width < du && (t.width = du), t.height = t?.height ?? 0, t.height < uu && (t.height = uu));
  const { shapeSvg: a, bbox: n, label: l } = await Tt(e, t, St(t)), c = lr(Rt().flowchart?.htmlLabels), h = (t?.width ? t?.width : n.width) + o, u = t?.height ? t?.height : h + n.height, d = u, f = [
    { x: 0, y: 0 },
    { x: d, y: 0 },
    { x: d / 2, y: -u }
  ], { cssStyles: m } = t, y = yt.svg(a), C = gt(t, {});
  t.look !== "handDrawn" && (C.roughness = 0, C.fillStyle = "solid");
  const x = zt(f), b = y.path(x, C), T = a.insert(() => b, ":first-child").attr("transform", `translate(${-u / 2}, ${u / 2})`).attr("class", "outer-path");
  return m && t.look !== "handDrawn" && T.selectChildren("path").attr("style", m), i && t.look !== "handDrawn" && T.selectChildren("path").attr("style", i), t.width = h, t.height = u, xt(t, T), l.attr(
    "transform",
    `translate(${-n.width / 2 - (n.x - (n.left ?? 0))}, ${u / 2 - (n.height + (t.padding ?? 0) / (c ? 2 : 1) - (n.y - (n.top ?? 0)))})`
  ), t.intersect = function(_) {
    return q.info("Triangle intersect", t, f, _), ut.polygon(t, f, _);
  }, a;
}
p(jg, "triangle");
async function Ug(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? 16 : s, a = t.look === "neo" ? 12 : s;
  let n = !0;
  (t.width || t.height) && (n = !1, t.width = (t?.width ?? 0) - o * 2, t.width < 10 && (t.width = 10), t.height = (t?.height ?? 0) - a * 2, t.height < 10 && (t.height = 10));
  const { shapeSvg: l, bbox: c, label: h } = await Tt(e, t, St(t)), u = (t?.width ? t?.width : c.width) + (o ?? 0) * 2, d = (t?.height ? t?.height : c.height) + (a ?? 0) * 2, f = t.look === "neo" ? d / 4 : d / 8, m = d + (n ? f : -f), { cssStyles: y } = t, x = 14 - u, b = x > 0 ? x / 2 : 0, T = yt.svg(l), _ = gt(t, {});
  t.look !== "handDrawn" && (_.roughness = 0, _.fillStyle = "solid");
  const B = [
    { x: -u / 2 - b, y: m / 2 },
    ...Nr(
      -u / 2 - b,
      m / 2,
      u / 2 + b,
      m / 2,
      f,
      0.8
    ),
    { x: u / 2 + b, y: -m / 2 },
    { x: -u / 2 - b, y: -m / 2 }
  ], A = zt(B), E = T.path(A, _), F = l.insert(() => E, ":first-child");
  return F.attr("class", "basic label-container outer-path"), y && t.look !== "handDrawn" && F.selectAll("path").attr("style", y), i && t.look !== "handDrawn" && F.selectAll("path").attr("style", i), F.attr("transform", `translate(0,${-f / 2})`), h.attr(
    "transform",
    `translate(${-u / 2 + (t.padding ?? 0) - (c.x - (c.left ?? 0))},${-d / 2 + (t.padding ?? 0) - f - (c.y - (c.top ?? 0))})`
  ), xt(t, F), t.intersect = function(Y) {
    return ut.polygon(t, B, Y);
  }, l;
}
p(Ug, "waveEdgedRectangle");
async function Yg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.padding ?? 0, o = t.look === "neo" ? 16 : s, a = t.look === "neo" ? 20 : s;
  if (t.width || t.height) {
    t.width = t?.width ?? 0, t.width < 20 && (t.width = 20), t.height = t?.height ?? 0, t.height < 10 && (t.height = 10);
    const _ = Math.min(t.height * 0.2, t.height / 4);
    t.height = Math.ceil(t.height - a - _ * (20 / 9)), t.width = t.width - o * 2;
  }
  const { shapeSvg: n, bbox: l } = await Tt(e, t, St(t)), c = (t?.width ? t?.width : l.width) + o * 2, h = (t?.height ? t?.height : l.height) + a, u = h / 8, d = h + u * 2, { cssStyles: f } = t, m = yt.svg(n), y = gt(t, {});
  t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
  const C = [
    { x: -c / 2, y: d / 2 },
    ...Nr(-c / 2, d / 2, c / 2, d / 2, u, 1),
    { x: c / 2, y: -d / 2 },
    ...Nr(c / 2, -d / 2, -c / 2, -d / 2, u, -1)
  ], x = zt(C), b = m.path(x, y), T = n.insert(() => b, ":first-child");
  return T.attr("class", "basic label-container"), f && t.look !== "handDrawn" && T.selectAll("path").attr("style", f), i && t.look !== "handDrawn" && T.selectAll("path").attr("style", i), xt(t, T), t.intersect = function(_) {
    return ut.polygon(t, C, _);
  }, n;
}
p(Yg, "waveRectangle");
var Jt = 10;
async function Gg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t.look === "neo" ? 16 : t.padding ?? 0, o = t.look === "neo" ? 12 : t.padding ?? 0;
  (t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - s * 2 - Jt, 10), t.height = Math.max((t?.height ?? 0) - o * 2 - Jt, 10));
  const { shapeSvg: a, bbox: n, label: l } = await Tt(e, t, St(t)), c = (t?.width ? t?.width : n.width) + s * 2 + Jt, h = (t?.height ? t?.height : n.height) + o * 2 + Jt, u = c - Jt, d = h - Jt, f = -u / 2, m = -d / 2, { cssStyles: y } = t, C = yt.svg(a), x = gt(t, {}), b = [
    { x: f - Jt, y: m - Jt },
    { x: f - Jt, y: m + d },
    { x: f + u, y: m + d },
    { x: f + u, y: m - Jt }
  ], T = `M${f - Jt},${m - Jt} L${f + u},${m - Jt} L${f + u},${m + d} L${f - Jt},${m + d} L${f - Jt},${m - Jt}
                M${f - Jt},${m} L${f + u},${m}
                M${f},${m - Jt} L${f},${m + d}`;
  t.look !== "handDrawn" && (x.roughness = 0, x.fillStyle = "solid");
  const _ = C.path(T, x), B = a.insert(() => _, ":first-child");
  return B.attr("transform", `translate(${Jt / 2}, ${Jt / 2})`), B.attr("class", "basic label-container outer-path"), y && t.look !== "handDrawn" && B.selectAll("path").attr("style", y), i && t.look !== "handDrawn" && B.selectAll("path").attr("style", i), l.attr(
    "transform",
    `translate(${-(n.width / 2) + Jt / 2 - (n.x - (n.left ?? 0))}, ${-(n.height / 2) + Jt / 2 - (n.y - (n.top ?? 0))})`
  ), xt(t, B), t.intersect = function(A) {
    return ut.polygon(t, b, A);
  }, a;
}
p(Gg, "windowPane");
var fu = /* @__PURE__ */ new Set(["redux-color", "redux-dark-color"]), nS = /* @__PURE__ */ new Set(["redux", "redux-dark", "redux-color", "redux-dark-color"]);
async function Gl(e, t) {
  const r = t;
  r.alias && (t.label = r.alias);
  const { theme: i, themeVariables: s } = Qt(), { rowEven: o, rowOdd: a, nodeBorder: n, borderColorArray: l } = s;
  if (t.look === "handDrawn") {
    const { themeVariables: ot } = Qt(), { background: lt } = ot, wt = {
      ...t,
      id: t.id + "-background",
      domId: (t.domId || t.id) + "-background",
      look: "default",
      cssStyles: ["stroke: none", `fill: ${lt}`]
    };
    await Gl(e, wt);
  }
  const c = Qt();
  t.useHtmlLabels = c.htmlLabels;
  let h = c.er?.diagramPadding ?? 10, u = c.er?.entityPadding ?? 6;
  const { cssStyles: d } = t, { labelStyles: f, nodeStyles: m } = bt(t);
  if (r.attributes.length === 0 && t.label) {
    const ot = {
      rx: 0,
      ry: 0,
      labelPaddingX: h,
      labelPaddingY: h * 1.5
    };
    br(t.label, c) + ot.labelPaddingX * 2 < c.er.minEntityWidth && (t.width = c.er.minEntityWidth);
    const lt = await is(e, t, ot);
    if (i != null && fu.has(i)) {
      const wt = r.colorIndex ?? 0;
      lt.attr("data-color-id", `color-${wt % l.length}`);
    }
    if (!lr(c.htmlLabels)) {
      const wt = lt.select("text"), mt = wt.node()?.getBBox();
      wt.attr("transform", `translate(${-mt.width / 2}, 0)`);
    }
    return lt;
  }
  c.htmlLabels || (h *= 1.25, u *= 1.25);
  let y = St(t);
  y || (y = "node default");
  const C = e.insert("g").attr("class", y).attr("id", t.domId || t.id), x = await vi(C, t.label ?? "", c, 0, 0, ["name"], f);
  x.height += u;
  let b = 0;
  const T = [], _ = [];
  let B = 0, A = 0, E = 0, F = 0, Y = !0, W = !0;
  for (const ot of r.attributes) {
    const lt = await vi(
      C,
      ot.type,
      c,
      0,
      b,
      ["attribute-type"],
      f
    );
    B = Math.max(B, lt.width + h);
    const wt = await vi(
      C,
      ot.name,
      c,
      0,
      b,
      ["attribute-name"],
      f
    );
    A = Math.max(A, wt.width + h);
    const mt = await vi(
      C,
      ot.keys.join(),
      c,
      0,
      b,
      ["attribute-keys"],
      f
    );
    E = Math.max(E, mt.width + h);
    const $t = await vi(
      C,
      ot.comment,
      c,
      0,
      b,
      ["attribute-comment"],
      f
    );
    F = Math.max(F, $t.width + h);
    const _t = Math.max(lt.height, wt.height, mt.height, $t.height) + u;
    _.push({ yOffset: b, rowHeight: _t }), b += _t;
  }
  let R = 4;
  E <= h && (Y = !1, E = 0, R--), F <= h && (W = !1, F = 0, R--);
  const Q = C.node().getBBox();
  if (x.width + h * 2 - (B + A + E + F) > 0) {
    const ot = x.width + h * 2 - (B + A + E + F);
    B += ot / R, A += ot / R, E > 0 && (E += ot / R), F > 0 && (F += ot / R);
  }
  const D = B + A + E + F, L = yt.svg(C), O = gt(t, {});
  t.look !== "handDrawn" && (O.roughness = 0, O.fillStyle = "solid");
  let v = 0;
  _.length > 0 && (v = _.reduce((ot, lt) => ot + (lt?.rowHeight ?? 0), 0));
  const z = Math.max(Q.width + h * 2, t?.width || 0, D), P = Math.max((v ?? 0) + x.height, t?.height || 0), it = -z / 2, J = -P / 2;
  if (C.selectAll("g:not(:first-child)").each((ot, lt, wt) => {
    const mt = Ot(wt[lt]), $t = mt.attr("transform");
    let _t = 0, ee = 0;
    if ($t) {
      const Le = RegExp(/translate\(([^,]+),([^)]+)\)/).exec($t);
      Le && (_t = parseFloat(Le[1]), ee = parseFloat(Le[2]), mt.attr("class").includes("attribute-name") ? _t += B : mt.attr("class").includes("attribute-keys") ? _t += B + A : mt.attr("class").includes("attribute-comment") && (_t += B + A + E));
    }
    mt.attr(
      "transform",
      `translate(${it + h / 2 + _t}, ${ee + J + x.height + u / 2})`
    );
  }), C.select(".name").attr("transform", "translate(" + -x.width / 2 + ", " + (J + u / 2) + ")"), i != null && fu.has(i)) {
    const ot = r.colorIndex ?? 0;
    C.attr("data-color-id", `color-${ot % l.length}`);
  }
  const Ct = L.rectangle(it, J, z, P, O), Bt = C.insert(() => Ct, ":first-child").attr("class", "outer-path").attr("style", d.join(""));
  T.push(0);
  for (const [ot, lt] of _.entries()) {
    const mt = (ot + 1) % 2 === 0 && lt.yOffset !== 0, $t = L.rectangle(it, x.height + J + lt?.yOffset, z, lt?.rowHeight, {
      ...O,
      fill: mt ? o : a,
      stroke: n
    });
    C.insert(() => $t, "g.label").attr("style", d.join("")).attr("class", `row-rect-${mt ? "even" : "odd"}`);
  }
  const pt = 1e-4;
  let at = Li(it, x.height + J, z + it, x.height + J, pt), rt = L.polygon(
    at.map((ot) => [ot.x, ot.y]),
    O
  );
  if (C.insert(() => rt).attr("class", "divider"), at = Li(B + it, x.height + J, B + it, P + J, pt), rt = L.polygon(
    at.map((ot) => [ot.x, ot.y]),
    O
  ), C.insert(() => rt).attr("class", "divider"), Y) {
    const ot = B + A + it;
    at = Li(ot, x.height + J, ot, P + J, pt), rt = L.polygon(
      at.map((lt) => [lt.x, lt.y]),
      O
    ), C.insert(() => rt).attr("class", "divider");
  }
  if (W) {
    const ot = B + A + E + it;
    at = Li(ot, x.height + J, ot, P + J, pt), rt = L.polygon(
      at.map((lt) => [lt.x, lt.y]),
      O
    ), C.insert(() => rt).attr("class", "divider");
  }
  for (const ot of T) {
    const lt = x.height + J + ot;
    at = Li(it, lt, z + it, lt, pt), rt = L.polygon(
      at.map((wt) => [wt.x, wt.y]),
      O
    ), C.insert(() => rt).attr("class", "divider");
  }
  if (xt(t, Bt), m && t.look !== "handDrawn")
    if (i != null && nS.has(i))
      C.selectAll("path").attr("style", m);
    else {
      const lt = m.split(";")?.filter((wt) => wt.includes("stroke"))?.map((wt) => `${wt}`).join("; ");
      C.selectAll("path").attr("style", lt ?? ""), C.selectAll(".row-rect-even path").attr("style", m);
    }
  return t.intersect = function(ot) {
    return ut.rect(t, ot);
  }, C;
}
p(Gl, "erBox");
async function vi(e, t, r, i = 0, s = 0, o = [], a = "") {
  const n = e.insert("g").attr("class", `label ${o.join(" ")}`).attr("transform", `translate(${i}, ${s})`).attr("style", a);
  t !== dc(t) && (t = dc(t), t = t.replaceAll("<", "&lt;").replaceAll(">", "&gt;"));
  const l = n.node().appendChild(
    await Ve(
      n,
      t,
      {
        width: br(t, r) + 100,
        style: a,
        useHtmlLabels: r.htmlLabels
      },
      r
    )
  );
  if (t.includes("&lt;") || t.includes("&gt;")) {
    let h = l.children[0];
    for (h.textContent = h.textContent.replaceAll("&lt;", "<").replaceAll("&gt;", ">"); h.childNodes[0]; )
      h = h.childNodes[0], h.textContent = h.textContent.replaceAll("&lt;", "<").replaceAll("&gt;", ">");
  }
  let c = l.getBBox();
  if (lr(r.htmlLabels)) {
    const h = l.children[0];
    h.style.textAlign = "start";
    const u = Ot(l);
    c = h.getBoundingClientRect(), u.attr("width", c.width), u.attr("height", c.height);
  }
  return c;
}
p(vi, "addText");
function Li(e, t, r, i, s) {
  return e === r ? [
    { x: e - s / 2, y: t },
    { x: e + s / 2, y: t },
    { x: r + s / 2, y: i },
    { x: r - s / 2, y: i }
  ] : [
    { x: e, y: t - s / 2 },
    { x: e, y: t + s / 2 },
    { x: r, y: i + s / 2 },
    { x: r, y: i - s / 2 }
  ];
}
p(Li, "lineToPolygon");
async function Xg(e, t, r, i, s = r.class.padding ?? 12) {
  const o = i ? 0 : 3, a = e.insert("g").attr("class", St(t)).attr("id", t.domId || t.id);
  let n = null, l = null, c = null, h = null, u = 0, d = 0, f = 0;
  if (n = a.insert("g").attr("class", "annotation-group text"), t.annotations.length > 0) {
    const b = t.annotations[0];
    await Ss(n, { text: `«${b}»` }, 0), u = n.node().getBBox().height;
  }
  l = a.insert("g").attr("class", "label-group text"), await Ss(l, t, 0, ["font-weight: bolder"]);
  const m = l.node().getBBox();
  d = m.height, c = a.insert("g").attr("class", "members-group text");
  let y = 0;
  for (const b of t.members) {
    const T = await Ss(c, b, y, [b.parseClassifier()]);
    y += T + o;
  }
  f = c.node().getBBox().height, f <= 0 && (f = s / 2), h = a.insert("g").attr("class", "methods-group text");
  let C = 0;
  for (const b of t.methods) {
    const T = await Ss(h, b, C, [b.parseClassifier()]);
    C += T + o;
  }
  let x = a.node().getBBox();
  if (n !== null) {
    const b = n.node().getBBox();
    n.attr("transform", `translate(${-b.width / 2})`);
  }
  return l.attr("transform", `translate(${-m.width / 2}, ${u})`), x = a.node().getBBox(), c.attr(
    "transform",
    `translate(0, ${u + d + s * 2})`
  ), x = a.node().getBBox(), h.attr(
    "transform",
    `translate(0, ${u + d + (f ? f + s * 4 : s * 2)})`
  ), x = a.node().getBBox(), { shapeSvg: a, bbox: x };
}
p(Xg, "textHelper");
async function Ss(e, t, r, i = []) {
  const s = e.insert("g").attr("class", "label").attr("style", i.join("; ")), o = Qt();
  let a = "useHtmlLabels" in t ? t.useHtmlLabels : lr(o.htmlLabels) ?? !0, n = "";
  "text" in t ? n = t.text : n = t.label, !a && n.startsWith("\\") && (n = n.substring(1)), Ps(n) && (a = !0);
  const l = await Ve(
    s,
    yl(Ir(n)),
    {
      width: br(n, o) + 50,
      // Add room for error when splitting text into multiple lines
      classes: "markdown-node-label",
      useHtmlLabels: a
    },
    o
  );
  let c, h = 1;
  if (a) {
    const u = l.children[0], d = Ot(l);
    h = u.innerHTML.split("<br>").length, u.innerHTML.includes("</math>") && (h += u.innerHTML.split("<mrow>").length - 1), await Hl(u), c = u.getBoundingClientRect(), d.attr("width", c.width), d.attr("height", c.height);
  } else {
    i.includes("font-weight: bolder") && Ot(l).selectAll("tspan").attr("font-weight", ""), h = l.children.length;
    const u = l.children[0];
    (l.textContent === "" || l.textContent.includes("&gt")) && (u.textContent = n[0] + n.substring(1).replaceAll("&gt;", ">").replaceAll("&lt;", "<").trim(), n[1] === " " && (u.textContent = u.textContent[0] + " " + u.textContent.substring(1))), u.textContent === "undefined" && (u.textContent = ""), c = l.getBBox();
  }
  return s.attr("transform", "translate(0," + (-c.height / (2 * h) + r) + ")"), c.height;
}
p(Ss, "addText");
async function Vg(e, t) {
  const r = Rt(), { themeVariables: i } = r, { useGradient: s } = i, o = r.class.padding ?? 12, a = o, n = t.useHtmlLabels ?? lr(r.htmlLabels) ?? !0, l = t;
  l.annotations = l.annotations ?? [], l.members = l.members ?? [], l.methods = l.methods ?? [];
  const { shapeSvg: c, bbox: h } = await Xg(e, t, r, n, a), { labelStyles: u, nodeStyles: d } = bt(t);
  t.labelStyle = u, t.cssStyles = l.styles || "";
  const f = l.styles?.join(";") || d || "";
  t.cssStyles || (t.cssStyles = f.replaceAll("!important", "").split(";"));
  const m = l.members.length === 0 && l.methods.length === 0 && !r.class?.hideEmptyMembersBox, y = yt.svg(c), C = gt(t, {});
  t.look !== "handDrawn" && (C.roughness = 0, C.fillStyle = "solid");
  const x = Math.max(t.width ?? 0, h.width);
  let b = Math.max(t.height ?? 0, h.height);
  const T = (t.height ?? 0) > h.height;
  l.members.length === 0 && l.methods.length === 0 ? b += a : l.members.length > 0 && l.methods.length === 0 && (b += a * 2);
  const _ = -x / 2, B = -b / 2;
  let A = m ? o * 2 : l.members.length === 0 && l.methods.length === 0 ? -o : 0;
  T && (A = o * 2);
  const E = y.rectangle(
    _ - o,
    B - o - (m ? o : l.members.length === 0 && l.methods.length === 0 ? -o / 2 : 0),
    x + 2 * o,
    b + 2 * o + A,
    C
  ), F = c.insert(() => E, ":first-child");
  F.attr("class", "basic label-container outer-path");
  const Y = F.node().getBBox(), W = c.select(".annotation-group").node().getBBox().height - (m ? o / 2 : 0) || 0, R = c.select(".label-group").node().getBBox().height - (m ? o / 2 : 0) || 0, Q = c.select(".members-group").node().getBBox().height - (m ? o / 2 : 0) || 0, D = (W + R + B + o - (B - o - (m ? o : l.members.length === 0 && l.methods.length === 0 ? -o / 2 : 0))) / 2;
  if (c.selectAll(".text").each((L, O, v) => {
    const z = Ot(v[O]), P = z.attr("transform");
    let it = 0;
    if (P) {
      const pt = RegExp(/translate\(([^,]+),([^)]+)\)/).exec(P);
      pt && (it = parseFloat(pt[2]));
    }
    let J = it + B + o - (m ? o : l.members.length === 0 && l.methods.length === 0 ? -o / 2 : 0);
    if (z.attr("class").includes("methods-group")) {
      const Bt = Math.max(Q, a / 2);
      T ? J = Math.max(
        D,
        W + R + Bt + B + a * 2 + o
      ) + a * 2 : J = W + R + Bt + B + a * 4 + o;
    }
    l.members.length === 0 && l.methods.length === 0 && r.class?.hideEmptyMembersBox && (l.annotations.length > 0 ? J = it - a : J = it), n || (J -= 4);
    let Ct = _;
    (z.attr("class").includes("label-group") || z.attr("class").includes("annotation-group")) && (Ct = -z.node()?.getBBox().width / 2 || 0, c.selectAll("text").each(function(Bt, pt, at) {
      window.getComputedStyle(at[pt]).textAnchor === "middle" && (Ct = 0);
    })), z.attr("transform", `translate(${Ct}, ${J})`);
  }), l.members.length > 0 || l.methods.length > 0 || m) {
    const L = W + R + B + o, O = y.line(
      Y.x,
      L,
      Y.x + Y.width,
      L + 1e-3,
      C
    );
    c.insert(() => O).attr("class", `divider${t.look === "neo" && !s ? " neo-line" : ""}`).attr("style", f);
  }
  if (m || l.members.length > 0 || l.methods.length > 0) {
    const L = W + R + Q + B + a * 2 + o, O = y.line(
      Y.x,
      T ? Math.max(D, L) : L,
      Y.x + Y.width,
      (T ? Math.max(D, L) : L) + 1e-3,
      C
    );
    c.insert(() => O).attr("class", `divider${t.look === "neo" && !s ? " neo-line" : ""}`).attr("style", f);
  }
  if (l.look !== "handDrawn" && c.selectAll("path").attr("style", f), F.select(":nth-child(2)").attr("style", f), c.selectAll(".divider").select("path").attr("style", f), t.labelStyle ? c.selectAll("span").attr("style", t.labelStyle) : c.selectAll("span").attr("style", f), !n) {
    const L = RegExp(/color\s*:\s*([^;]*)/), O = L.exec(f);
    if (O) {
      const v = O[0].replace("color", "fill");
      c.selectAll("tspan").attr("style", v);
    } else if (u) {
      const v = L.exec(u);
      if (v) {
        const z = v[0].replace("color", "fill");
        c.selectAll("tspan").attr("style", z);
      }
    }
  }
  return xt(t, F), t.intersect = function(L) {
    return ut.rect(t, L);
  }, c;
}
p(Vg, "classBox");
async function Kg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const s = t, o = t, a = 20, n = 20, l = "verifyMethod" in t, c = St(t), h = Rt(), { themeVariables: u } = h, { borderColorArray: d, requirementEdgeLabelBackground: f } = u, m = h.layout === "elk" ? "start" : "center", y = e.insert("g").attr("class", c).attr("id", t.domId ?? t.id);
  let C;
  l ? C = await Je(
    y,
    `&lt;&lt;${s.type}&gt;&gt;`,
    0,
    t.labelStyle
  ) : C = await Je(y, "&lt;&lt;Element&gt;&gt;", 0, t.labelStyle);
  let x = C;
  const b = await Je(
    y,
    s.name,
    x,
    t.labelStyle + "; font-weight: bold;"
  );
  if (x += b + n, l) {
    const R = await Je(
      y,
      `${s.requirementId ? `ID: ${s.requirementId}` : ""}`,
      x,
      t.labelStyle,
      m
    );
    x += R;
    const Q = await Je(
      y,
      `${s.text ? `Text: ${s.text}` : ""}`,
      x,
      t.labelStyle,
      m
    );
    x += Q;
    const D = await Je(
      y,
      `${s.risk ? `Risk: ${s.risk}` : ""}`,
      x,
      t.labelStyle,
      m
    );
    x += D, await Je(
      y,
      `${s.verifyMethod ? `Verification: ${s.verifyMethod}` : ""}`,
      x,
      t.labelStyle,
      m
    );
  } else {
    const R = await Je(
      y,
      `${o.type ? `Type: ${o.type}` : ""}`,
      x,
      t.labelStyle,
      m
    );
    x += R, await Je(
      y,
      `${o.docRef ? `Doc Ref: ${o.docRef}` : ""}`,
      x,
      t.labelStyle,
      m
    );
  }
  const T = (y.node()?.getBBox().width ?? 200) + a, _ = (y.node()?.getBBox().height ?? 200) + a, B = -T / 2, A = -_ / 2, E = yt.svg(y), F = gt(t, {});
  t.look !== "handDrawn" && (F.roughness = 0, F.fillStyle = "solid");
  const Y = E.rectangle(B, A, T, _, F), W = y.insert(() => Y, ":first-child");
  if (W.attr("class", "basic label-container outer-path").attr("style", i), d?.length) {
    const R = t.colorIndex ?? 0;
    y.attr("data-color-id", `color-${R % d.length}`);
  }
  if (y.selectAll(".label").each((R, Q, D) => {
    const L = Ot(D[Q]), O = L.attr("transform");
    let v = 0, z = 0;
    if (O) {
      const Ct = RegExp(/translate\(([^,]+),([^)]+)\)/).exec(O);
      Ct && (v = parseFloat(Ct[1]), z = parseFloat(Ct[2]));
    }
    const P = z - _ / 2;
    let it = B + a / 2;
    (Q === 0 || Q === 1) && (it = v), L.attr("transform", `translate(${it}, ${P + a})`);
  }), x > C + b + n) {
    const R = A + C + b + n;
    let Q;
    if (t.look === "neo") {
      const O = [
        [B, R],
        [B + T, R],
        [B + T, R + 1e-3],
        [B, R + 1e-3]
      ];
      Q = E.polygon(O, F);
    } else
      Q = E.line(B, R, B + T, R, F);
    y.insert(() => Q).attr("class", "divider");
  }
  return xt(t, W), t.intersect = function(R) {
    return ut.rect(t, R);
  }, i && t.look !== "handDrawn" && (f || d?.length) && y.selectAll("path").attr("style", i), y;
}
p(Kg, "requirementBox");
async function Je(e, t, r, i = "", s = "center") {
  if (t === "")
    return 0;
  const o = e.insert("g").attr("class", "label").attr("style", i), a = Rt(), n = a.htmlLabels ?? !0, l = await Ve(
    o,
    yl(Ir(t)),
    {
      width: br(t, a) + 50,
      // Add room for error when splitting text into multiple lines
      classes: "markdown-node-label",
      useHtmlLabels: n,
      style: i
    },
    a
  );
  let c;
  if (n) {
    const h = l.children[0], u = Ot(l);
    s === "start" && Ot(h).style("text-align", "left"), c = h.getBoundingClientRect(), u.attr("width", c.width), u.attr("height", c.height);
  } else {
    const h = l.children[0];
    for (const u of h.children)
      i && u.setAttribute("style", i);
    if (s === "start") {
      h.setAttribute("text-anchor", "start");
      for (const u of h.children)
        u.setAttribute("text-anchor", "start");
    }
    c = l.getBBox(), c.height += 6;
  }
  return o.attr("transform", `translate(${-c.width / 2},${-c.height / 2 + r})`), c.height;
}
p(Je, "addText");
var lS = /* @__PURE__ */ p((e) => {
  switch (e) {
    case "Very High":
      return "red";
    case "High":
      return "orange";
    case "Medium":
      return null;
    // no stroke
    case "Low":
      return "blue";
    case "Very Low":
      return "lightblue";
  }
}, "colorFromPriority");
async function Zg(e, t, { config: r }) {
  const { labelStyles: i, nodeStyles: s } = bt(t);
  t.labelStyle = i || "";
  const o = 10, a = t.width;
  t.width = (t.width ?? 200) - 10;
  const {
    shapeSvg: n,
    bbox: l,
    label: c
  } = await Tt(e, t, St(t)), h = t.padding || 10;
  let u = "", d;
  "ticket" in t && t.ticket && r?.kanban?.ticketBaseUrl && (u = r?.kanban?.ticketBaseUrl.replace("#TICKET#", t.ticket), d = n.insert("svg:a", ":first-child").attr("class", "kanban-ticket-link").attr("xlink:href", u).attr("target", "_blank"));
  const f = {
    useHtmlLabels: t.useHtmlLabels,
    labelStyle: t.labelStyle || "",
    width: t.width,
    img: t.img,
    padding: t.padding || 8,
    centerLabel: !1
  };
  let m, y;
  d ? { label: m, bbox: y } = await Ga(
    d,
    "ticket" in t && t.ticket || "",
    f
  ) : { label: m, bbox: y } = await Ga(
    n,
    "ticket" in t && t.ticket || "",
    f
  );
  const { label: C, bbox: x } = await Ga(
    n,
    "assigned" in t && t.assigned || "",
    f
  );
  t.width = a;
  const b = 10, T = t?.width || 0, _ = Math.max(y.height, x.height) / 2, B = Math.max(l.height + b * 2, t?.height || 0) + _, A = -T / 2, E = -B / 2;
  c.attr(
    "transform",
    "translate(" + (h - T / 2) + ", " + (-_ - l.height / 2) + ")"
  ), m.attr(
    "transform",
    "translate(" + (h - T / 2) + ", " + (-_ + l.height / 2) + ")"
  ), C.attr(
    "transform",
    "translate(" + (h + T / 2 - x.width - 2 * o) + ", " + (-_ + l.height / 2) + ")"
  );
  let F;
  const { rx: Y, ry: W } = t, { cssStyles: R } = t;
  if (t.look === "handDrawn") {
    const Q = yt.svg(n), D = gt(t, {}), L = Y || W ? Q.path(He(A, E, T, B, Y || 0), D) : Q.rectangle(A, E, T, B, D);
    F = n.insert(() => L, ":first-child"), F.attr("class", "basic label-container").attr("style", R || null);
  } else {
    F = n.insert("rect", ":first-child"), F.attr("class", "basic label-container __APA__").attr("style", s).attr("rx", Y ?? 5).attr("ry", W ?? 5).attr("x", A).attr("y", E).attr("width", T).attr("height", B);
    const Q = "priority" in t && t.priority;
    if (Q) {
      const D = n.append("line"), L = A + 2, O = E + Math.floor((Y ?? 0) / 2), v = E + B - Math.floor((Y ?? 0) / 2);
      D.attr("x1", L).attr("y1", O).attr("x2", L).attr("y2", v).attr("stroke-width", "4").attr("stroke", lS(Q));
    }
  }
  return xt(t, F), t.height = B, t.intersect = function(Q) {
    return ut.rect(t, Q);
  }, n;
}
p(Zg, "kanbanItem");
async function Qg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const { shapeSvg: s, bbox: o, halfPadding: a, label: n } = await Tt(
    e,
    t,
    St(t)
  ), l = o.width + 10 * a, c = o.height + 8 * a, h = 0.15 * l, { cssStyles: u } = t, d = o.width + 20, f = o.height + 20, m = Math.max(l, d), y = Math.max(c, f);
  n.attr("transform", `translate(${-o.width / 2}, ${-o.height / 2})`);
  let C;
  const x = `M0 0 
    a${h},${h} 1 0,0 ${m * 0.25},${-1 * y * 0.1}
    a${h},${h} 1 0,0 ${m * 0.25},0
    a${h},${h} 1 0,0 ${m * 0.25},0
    a${h},${h} 1 0,0 ${m * 0.25},${y * 0.1}

    a${h},${h} 1 0,0 ${m * 0.15},${y * 0.33}
    a${h * 0.8},${h * 0.8} 1 0,0 0,${y * 0.34}
    a${h},${h} 1 0,0 ${-1 * m * 0.15},${y * 0.33}

    a${h},${h} 1 0,0 ${-1 * m * 0.25},${y * 0.15}
    a${h},${h} 1 0,0 ${-1 * m * 0.25},0
    a${h},${h} 1 0,0 ${-1 * m * 0.25},0
    a${h},${h} 1 0,0 ${-1 * m * 0.25},${-1 * y * 0.15}

    a${h},${h} 1 0,0 ${-1 * m * 0.1},${-1 * y * 0.33}
    a${h * 0.8},${h * 0.8} 1 0,0 0,${-1 * y * 0.34}
    a${h},${h} 1 0,0 ${m * 0.1},${-1 * y * 0.33}
  H0 V0 Z`;
  if (t.look === "handDrawn") {
    const b = yt.svg(s), T = gt(t, {}), _ = b.path(x, T);
    C = s.insert(() => _, ":first-child"), C.attr("class", "basic label-container").attr("style", le(u));
  } else
    C = s.insert("path", ":first-child").attr("class", "basic label-container").attr("style", i).attr("d", x);
  return C.attr("transform", `translate(${-m / 2}, ${-y / 2})`), xt(t, C), t.calcIntersect = function(b, T) {
    return ut.rect(b, T);
  }, t.intersect = function(b) {
    return q.info("Bang intersect", t, b), ut.rect(t, b);
  }, s;
}
p(Qg, "bang");
async function Jg(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const { shapeSvg: s, bbox: o, halfPadding: a, label: n } = await Tt(
    e,
    t,
    St(t)
  ), l = o.width + 2 * a, c = o.height + 2 * a, h = 0.15 * l, u = 0.25 * l, d = 0.35 * l, f = 0.2 * l, { cssStyles: m } = t;
  let y;
  const C = `M0 0 
    a${h},${h} 0 0,1 ${l * 0.25},${-1 * l * 0.1}
    a${d},${d} 1 0,1 ${l * 0.4},${-1 * l * 0.1}
    a${u},${u} 1 0,1 ${l * 0.35},${l * 0.2}

    a${h},${h} 1 0,1 ${l * 0.15},${c * 0.35}
    a${f},${f} 1 0,1 ${-1 * l * 0.15},${c * 0.65}

    a${u},${h} 1 0,1 ${-1 * l * 0.25},${l * 0.15}
    a${d},${d} 1 0,1 ${-1 * l * 0.5},0
    a${h},${h} 1 0,1 ${-1 * l * 0.25},${-1 * l * 0.15}

    a${h},${h} 1 0,1 ${-1 * l * 0.1},${-1 * c * 0.35}
    a${f},${f} 1 0,1 ${l * 0.1},${-1 * c * 0.65}
  H0 V0 Z`;
  if (t.look === "handDrawn") {
    const x = yt.svg(s), b = gt(t, {}), T = x.path(C, b);
    y = s.insert(() => T, ":first-child"), y.attr("class", "basic label-container").attr("style", le(m));
  } else
    y = s.insert("path", ":first-child").attr("class", "basic label-container").attr("style", i).attr("d", C);
  return n.attr("transform", `translate(${-o.width / 2}, ${-o.height / 2})`), y.attr("transform", `translate(${-l / 2}, ${-c / 2})`), xt(t, y), t.calcIntersect = function(x, b) {
    return ut.rect(x, b);
  }, t.intersect = function(x) {
    return q.info("Cloud intersect", t, x), ut.rect(t, x);
  }, s;
}
p(Jg, "cloud");
async function tm(e, t) {
  const { labelStyles: r, nodeStyles: i } = bt(t);
  t.labelStyle = r;
  const { shapeSvg: s, bbox: o, halfPadding: a, label: n } = await Tt(
    e,
    t,
    St(t)
  ), l = o.width + 8 * a, c = o.height + 2 * a, h = 5, u = t.look === "neo" ? `
    M${-l / 2} ${c / 2 - h}
    v${-c + 2 * h}
    q0,-${h} ${h},-${h}
    h${l - 2 * h}
    q${h},0 ${h},${h}
    v${c - h}
    H${-l / 2}
    Z
  ` : `
    M${-l / 2} ${c / 2 - h}
    v${-c + 2 * h}
    q0,-${h} ${h},-${h}
    h${l - 2 * h}
    q${h},0 ${h},${h}
    v${c - 2 * h}
    q0,${h} ${-h},${h}
    h${-(l - 2 * h)}
    q${-h},0 ${-h},${-h}
    Z
  `;
  if (!t.domId)
    throw new Error(
      `defaultMindmapNode: node "${t.id}" is missing a domId — was render.ts domId prefixing skipped?`
    );
  const d = s.append("path").attr("id", t.domId).attr("class", "node-bkg node-" + t.type).attr("style", i).attr("d", u);
  return s.append("line").attr("class", "node-line-").attr("x1", -l / 2).attr("y1", c / 2).attr("x2", l / 2).attr("y2", c / 2), n.attr("transform", `translate(${-o.width / 2}, ${-o.height / 2})`), s.append(() => n.node()), xt(t, d), t.calcIntersect = function(f, m) {
    return ut.rect(f, m);
  }, t.intersect = function(f) {
    return ut.rect(t, f);
  }, s;
}
p(tm, "defaultMindmapNode");
async function em(e, t) {
  const r = {
    padding: t.padding ?? 0
  };
  return Yl(e, t, r);
}
p(em, "mindmapCircle");
var hS = [
  {
    semanticName: "Process",
    name: "Rectangle",
    shortName: "rect",
    description: "Standard process shape",
    aliases: ["proc", "process", "rectangle"],
    internalAliases: ["squareRect"],
    handler: Mg
  },
  {
    semanticName: "Event",
    name: "Rounded Rectangle",
    shortName: "rounded",
    description: "Represents an event",
    aliases: ["event"],
    internalAliases: ["roundedRect"],
    handler: Fg
  },
  {
    semanticName: "Terminal Point",
    name: "Stadium",
    shortName: "stadium",
    description: "Terminal point",
    aliases: ["terminal", "pill"],
    handler: $g
  },
  {
    semanticName: "Subprocess",
    name: "Framed Rectangle",
    shortName: "fr-rect",
    description: "Subprocess",
    aliases: ["subprocess", "subproc", "framed-rectangle", "subroutine"],
    handler: Ig
  },
  {
    semanticName: "Database",
    name: "Cylinder",
    shortName: "cyl",
    description: "Database storage",
    aliases: ["db", "database", "cylinder"],
    handler: tg
  },
  {
    semanticName: "Data Store",
    name: "Data Store",
    shortName: "datastore",
    description: "Data flow diagram data store",
    aliases: ["data-store"],
    handler: eg
  },
  {
    semanticName: "Folder",
    name: "Folder",
    shortName: "folder",
    description: "Folder or directory",
    aliases: ["directory"],
    handler: ag
  },
  {
    semanticName: "Bucket",
    name: "Bucket",
    shortName: "bucket",
    description: "Object storage bucket",
    handler: Np
  },
  {
    semanticName: "Console",
    name: "Console (terminal window)",
    shortName: "console",
    description: "Terminal or console window",
    handler: Yp
  },
  {
    semanticName: "Browser",
    name: "Browser",
    shortName: "browser",
    description: "Browser window",
    handler: Wp
  },
  {
    semanticName: "Person",
    name: "Person",
    shortName: "person",
    description: "Person (circular head above a rounded body)",
    handler: Jp
  },
  {
    semanticName: "Start",
    name: "Circle",
    shortName: "circle",
    description: "Starting point",
    aliases: ["circ"],
    handler: Yl
  },
  {
    semanticName: "Bang",
    name: "Bang",
    shortName: "bang",
    description: "Bang",
    aliases: ["bang"],
    handler: Qg
  },
  {
    semanticName: "Cloud",
    name: "Cloud",
    shortName: "cloud",
    description: "cloud",
    aliases: ["cloud"],
    handler: Jg
  },
  {
    semanticName: "Decision",
    name: "Diamond",
    shortName: "diam",
    description: "Decision-making step",
    aliases: ["decision", "diamond", "question"],
    handler: Bg
  },
  {
    semanticName: "Prepare Conditional",
    name: "Hexagon",
    shortName: "hex",
    description: "Preparation or condition step",
    aliases: ["hexagon", "prepare"],
    handler: hg
  },
  {
    semanticName: "Data Input/Output",
    name: "Lean Right",
    shortName: "lean-r",
    description: "Represents input or output",
    aliases: ["lean-right", "in-out"],
    internalAliases: ["lean_right"],
    handler: xg
  },
  {
    semanticName: "Data Input/Output",
    name: "Lean Left",
    shortName: "lean-l",
    description: "Represents output or input",
    aliases: ["lean-left", "out-in"],
    internalAliases: ["lean_left"],
    handler: Cg
  },
  {
    semanticName: "Priority Action",
    name: "Trapezoid Base Bottom",
    shortName: "trap-b",
    description: "Priority action",
    aliases: ["priority", "trapezoid-bottom", "trapezoid"],
    handler: Wg
  },
  {
    semanticName: "Manual Operation",
    name: "Trapezoid Base Top",
    shortName: "trap-t",
    description: "Represents a manual task",
    aliases: ["manual", "trapezoid-top", "inv-trapezoid"],
    internalAliases: ["inv_trapezoid"],
    handler: mg
  },
  {
    semanticName: "Stop",
    name: "Double Circle",
    shortName: "dbl-circ",
    description: "Represents a stop point",
    aliases: ["double-circle"],
    internalAliases: ["doublecircle"],
    handler: ig
  },
  {
    semanticName: "Text Block",
    name: "Text Block",
    shortName: "text",
    description: "Text block",
    handler: qg
  },
  {
    semanticName: "Card",
    name: "Notched Rectangle",
    shortName: "notch-rect",
    description: "Represents a card",
    aliases: ["card", "notched-rectangle"],
    handler: Hp
  },
  {
    semanticName: "Lined/Shaded Process",
    name: "Lined Rectangle",
    shortName: "lin-rect",
    description: "Lined process shape",
    aliases: ["lined-rectangle", "lined-process", "lin-proc", "shaded-process"],
    handler: Ag
  },
  {
    semanticName: "Start",
    name: "Small Circle",
    shortName: "sm-circ",
    description: "Small starting point",
    aliases: ["start", "small-circle"],
    internalAliases: ["stateStart"],
    handler: Pg
  },
  {
    semanticName: "Stop",
    name: "Framed Circle",
    shortName: "fr-circ",
    description: "Stop point",
    aliases: ["stop", "framed-circle"],
    internalAliases: ["stateEnd"],
    handler: Dg
  },
  {
    semanticName: "Fork/Join",
    name: "Filled Rectangle",
    shortName: "fork",
    description: "Fork or join in process flow",
    aliases: ["join"],
    internalAliases: ["forkJoin"],
    handler: ng
  },
  {
    semanticName: "Collate",
    name: "Hourglass",
    shortName: "hourglass",
    description: "Represents a collate operation",
    aliases: ["hourglass", "collate"],
    handler: cg
  },
  {
    semanticName: "Comment",
    name: "Curly Brace",
    shortName: "brace",
    description: "Adds a comment",
    aliases: ["comment", "brace-l"],
    handler: Vp
  },
  {
    semanticName: "Comment Right",
    name: "Curly Brace",
    shortName: "brace-r",
    description: "Adds a comment",
    handler: Kp
  },
  {
    semanticName: "Comment with braces on both sides",
    name: "Curly Braces",
    shortName: "braces",
    description: "Adds a comment",
    handler: Zp
  },
  {
    semanticName: "Com Link",
    name: "Lightning Bolt",
    shortName: "bolt",
    description: "Communication link",
    aliases: ["com-link", "lightning-bolt"],
    handler: bg
  },
  {
    semanticName: "Document",
    name: "Document",
    shortName: "doc",
    description: "Represents a document",
    aliases: ["doc", "document"],
    handler: Ug
  },
  {
    semanticName: "Delay",
    name: "Half-Rounded Rectangle",
    shortName: "delay",
    description: "Represents a delay",
    aliases: ["half-rounded-rectangle"],
    handler: lg
  },
  {
    semanticName: "Direct Access Storage",
    name: "Horizontal Cylinder",
    shortName: "h-cyl",
    description: "Direct access storage",
    aliases: ["das", "horizontal-cylinder"],
    handler: zg
  },
  {
    semanticName: "Disk Storage",
    name: "Lined Cylinder",
    shortName: "lin-cyl",
    description: "Disk storage",
    aliases: ["disk", "lined-cylinder"],
    handler: kg
  },
  {
    semanticName: "Display",
    name: "Curved Trapezoid",
    shortName: "curv-trap",
    description: "Represents a display",
    aliases: ["curved-trapezoid", "display"],
    handler: Qp
  },
  {
    semanticName: "Divided Process",
    name: "Divided Rectangle",
    shortName: "div-rect",
    description: "Divided process shape",
    aliases: ["div-proc", "divided-rectangle", "divided-process"],
    handler: rg
  },
  {
    semanticName: "Extract",
    name: "Triangle",
    shortName: "tri",
    description: "Extraction process",
    aliases: ["extract", "triangle"],
    handler: jg
  },
  {
    semanticName: "Internal Storage",
    name: "Window Pane",
    shortName: "win-pane",
    description: "Internal storage",
    aliases: ["internal-storage", "window-pane"],
    handler: Gg
  },
  {
    semanticName: "Junction",
    name: "Filled Circle",
    shortName: "f-circ",
    description: "Junction point",
    aliases: ["junction", "filled-circle"],
    handler: sg
  },
  {
    semanticName: "Loop Limit",
    name: "Trapezoidal Pentagon",
    shortName: "notch-pent",
    description: "Loop limit step",
    aliases: ["loop-limit", "notched-pentagon"],
    handler: Hg
  },
  {
    semanticName: "Manual File",
    name: "Flipped Triangle",
    shortName: "flip-tri",
    description: "Manual file operation",
    aliases: ["manual-file", "flipped-triangle"],
    handler: og
  },
  {
    semanticName: "Manual Input",
    name: "Sloped Rectangle",
    shortName: "sl-rect",
    description: "Manual input step",
    aliases: ["manual-input", "sloped-rectangle"],
    handler: Eg
  },
  {
    semanticName: "Multi-Document",
    name: "Stacked Document",
    shortName: "docs",
    description: "Multiple documents",
    aliases: ["documents", "st-doc", "stacked-document"],
    handler: wg
  },
  {
    semanticName: "Multi-Process",
    name: "Stacked Rectangle",
    shortName: "st-rect",
    description: "Multiple processes",
    aliases: ["procs", "processes", "stacked-rectangle"],
    handler: Sg
  },
  {
    semanticName: "Stored Data",
    name: "Bow Tie Rectangle",
    shortName: "bow-rect",
    description: "Stored data",
    aliases: ["stored-data", "bow-tie-rectangle"],
    handler: Rp
  },
  {
    semanticName: "Summary",
    name: "Crossed Circle",
    shortName: "cross-circ",
    description: "Summary",
    aliases: ["summary", "crossed-circle"],
    handler: Xp
  },
  {
    semanticName: "Tagged Document",
    name: "Tagged Document",
    shortName: "tag-doc",
    description: "Tagged document",
    aliases: ["tag-doc", "tagged-document"],
    handler: Ng
  },
  {
    semanticName: "Tagged Process",
    name: "Tagged Rectangle",
    shortName: "tag-rect",
    description: "Tagged process",
    aliases: ["tagged-rectangle", "tag-proc", "tagged-process"],
    handler: Rg
  },
  {
    semanticName: "Paper Tape",
    name: "Flag",
    shortName: "flag",
    description: "Paper tape",
    aliases: ["paper-tape"],
    handler: Yg
  },
  {
    semanticName: "Odd",
    name: "Odd",
    shortName: "odd",
    description: "Odd shape",
    internalAliases: ["rect_left_inv_arrow"],
    handler: vg
  },
  {
    semanticName: "Lined Document",
    name: "Lined Document",
    shortName: "lin-doc",
    description: "Lined document",
    aliases: ["lined-document"],
    handler: Tg
  }
], cS = /* @__PURE__ */ p(() => {
  const t = [
    ...Object.entries({
      // States
      state: Og,
      choice: jp,
      note: _g,
      // Rectangles
      composite: Up,
      rectWithTitle: Lg,
      labelRect: yg,
      block_arrow: zp,
      // Collapsed subgraph (flowchart `@{ view: collapsed }`)
      collapsedGroup: qp,
      // Icons
      iconSquare: pg,
      iconCircle: dg,
      icon: ug,
      iconRounded: fg,
      imageSquare: gg,
      anchor: Pp,
      // Kanban diagram
      kanbanItem: Zg,
      //Mindmap diagram
      mindmapCircle: em,
      defaultMindmapNode: tm,
      // class diagram
      classBox: Vg,
      // er diagram
      erBox: Gl,
      // Requirement diagram
      requirementBox: Kg
    }),
    ...hS.flatMap((r) => [
      r.shortName,
      ..."aliases" in r ? r.aliases : [],
      ..."internalAliases" in r ? r.internalAliases : []
    ].map((s) => [s, r.handler]))
  ];
  return Object.fromEntries(t);
}, "generateShapeMap"), rm = cS();
function uS(e) {
  return e in rm;
}
p(uS, "isValidShape");
var ca = /* @__PURE__ */ p(({
  flowchart: e
}) => {
  const t = e?.subGraphTitleMargin?.top ?? 0, r = e?.subGraphTitleMargin?.bottom ?? 0, i = t + r;
  return {
    subGraphTitleTopMargin: t,
    subGraphTitleBottomMargin: r,
    subGraphTitleTotalMargin: i
  };
}, "getSubGraphTitleMargins"), ua = /* @__PURE__ */ new Map();
async function Xl(e, t, r) {
  let i, s;
  t.shape === "rect" && (t.rx && t.ry ? t.shape = "roundedRect" : t.shape = "squareRect");
  const o = t.shape ? rm[t.shape] : void 0;
  if (!o)
    throw new Error(`No such shape: ${t.shape}. Please check your syntax.`);
  if (t.link) {
    let a;
    r.config.securityLevel === "sandbox" ? a = "_top" : t.linkTarget && (a = t.linkTarget || "_blank"), i = e.insert("svg:a").attr("xlink:href", t.link).attr("target", a ?? null), s = await o(i, t, r);
  } else
    s = await o(e, t, r), i = s;
  return i.attr("data-look", le(t.look)), t.tooltip && s.attr("title", t.tooltip), ua.set(t.id, i), t.haveCallback && i.attr("class", i.attr("class") + " clickable"), i;
}
p(Xl, "insertNode");
var JE = /* @__PURE__ */ p((e, t) => {
  ua.set(t.id, e);
}, "setNodeElem"), dS = /* @__PURE__ */ p(() => {
  ua.clear();
}, "clear"), pu = /* @__PURE__ */ p((e) => {
  const t = ua.get(e.id);
  q.trace(
    "Transforming node",
    e.diff,
    e,
    "translate(" + (e.x - e.width / 2 - 5) + ", " + e.width / 2 + ")"
  );
  const r = 8, i = e.diff || 0;
  return e.clusterNode ? t.attr(
    "transform",
    "translate(" + (e.x + i - e.width / 2) + ", " + (e.y - e.height / 2 - r) + ")"
  ) : t.attr("transform", "translate(" + e.x + ", " + e.y + ")"), i;
}, "positionNode"), fS = /* @__PURE__ */ p(async (e, t) => {
  const r = Rt(), { themeVariables: i, handDrawnSeed: s } = r, { clusterBkg: o, clusterBorder: a } = i, n = a, { labelStyles: l, nodeStyles: c, borderStyles: h, backgroundStyles: u } = bt(t), d = e.insert("g").attr("class", "cluster swimlane " + (t.cssClasses || "")).attr("id", t.id).attr("data-id", t.id).attr("data-et", "cluster").attr("data-look", t.look), f = lr(r.flowchart.htmlLabels), m = t.direction === "LR", y = d.insert("g").attr("class", "cluster-label swimlane-label"), C = await Ve(y, t.label, {
    style: t.labelStyle,
    useHtmlLabels: f,
    isNode: !0,
    width: t.width
  });
  let x = C.getBBox();
  if (f) {
    const D = C.children[0], L = Ot(C);
    x = D.getBoundingClientRect(), L.attr("width", x.width), L.attr("height", x.height);
  }
  const b = t.padding ?? 0, T = t.width <= x.width + b ? x.width + b : t.width;
  t.width <= x.width + b ? t.diff = (T - t.width) / 2 - b : t.diff = -b;
  const _ = t.height, B = t.y - _ / 2, A = t.y + _ / 2, E = t.x - T / 2, F = t.swimlaneContentTop !== void 0 ? t.swimlaneContentTop : B + _ / 3, Y = m ? 4 : 0, W = x.height + 2 * Y;
  let R, Q;
  if (m) {
    const D = Math.max(W, x.height + 2 * Y), L = E + D, O = Math.max(0, T - D);
    if (t.look === "handDrawn") {
      const P = yt.svg(d), it = gt(t, {
        roughness: 0.7,
        fill: o,
        stroke: n,
        fillWeight: 3,
        seed: s
      }), J = gt(t, {
        roughness: 0.7,
        fill: "none",
        stroke: n,
        seed: s
      }), Ct = P.rectangle(E, B, D, _, it);
      R = d.insert(() => Ct, ":first-child");
      const Bt = P.rectangle(L, B, O, _, J);
      Q = d.insert(() => Bt, ":first-child"), R.select("path:nth-child(2)").attr("style", h.join(";")), R.select("path").attr("style", u.join(";").replace("fill", "stroke"));
    } else
      R = d.insert("rect", ":first-child"), Q = d.insert("rect", ":first-child"), R.attr("class", "swimlane-title").attr("style", c).attr("x", E).attr("y", B).attr("width", D).attr("height", _).attr("fill", o).attr("stroke", n), Q.attr("class", "swimlane-body").attr("style", c).attr("x", L).attr("y", B).attr("width", O).attr("height", _).attr("fill", "none").attr("stroke", n);
    const v = E + D / 2, z = t.y;
    y.attr(
      "transform",
      `translate(${v}, ${z}) rotate(-90) translate(${-x.width / 2}, ${-x.height / 2})`
    );
  } else {
    const D = Math.max(0, F - B), L = Math.min(W, D), O = B + L, v = Math.max(0, A - O), z = t.x - T / 2;
    if (t.look === "handDrawn") {
      const J = yt.svg(d), Ct = gt(t, {
        roughness: 0.7,
        fill: o,
        stroke: n,
        fillWeight: 3,
        seed: s
      }), Bt = gt(t, {
        roughness: 0.7,
        fill: "none",
        stroke: n,
        seed: s
      }), pt = J.rectangle(z, B, T, L, Ct);
      R = d.insert(() => pt, ":first-child");
      const at = J.rectangle(z, O, T, v, Bt);
      Q = d.insert(() => at, ":first-child"), R.select("path:nth-child(2)").attr("style", h.join(";")), R.select("path").attr("style", u.join(";").replace("fill", "stroke"));
    } else
      R = d.insert("rect", ":first-child"), Q = d.insert("rect", ":first-child"), R.attr("class", "swimlane-title").attr("style", c).attr("x", z).attr("y", B).attr("width", T).attr("height", L).attr("fill", o).attr("stroke", n), Q.attr("class", "swimlane-body").attr("style", c).attr("x", z).attr("y", O).attr("width", T).attr("height", v).attr("fill", "none").attr("stroke", n);
    const P = t.x - x.width / 2, it = B + (L - x.height) / 2;
    y.attr("transform", `translate(${P}, ${it})`);
  }
  if (q.trace("Swimlane data ", t, JSON.stringify(t)), l) {
    const D = y.select("span");
    D && D.attr("style", l);
  }
  return t.offsetX = 0, t.width = T, t.height = _, t.offsetY = x.height - b / 2, t.intersect = function(D) {
    return di(t, D);
  }, { cluster: d, labelBBox: x };
}, "swimlane"), im = /* @__PURE__ */ p(async (e, t) => {
  q.info("Creating subgraph rect for ", t.id, t);
  const r = Rt(), { themeVariables: i, handDrawnSeed: s } = r, { clusterBkg: o, clusterBorder: a } = i, { labelStyles: n, nodeStyles: l, borderStyles: c, backgroundStyles: h } = bt(t), u = e.insert("g").attr("class", "cluster " + t.cssClasses).attr("id", t.domId).attr("data-look", t.look), d = Se(r), f = u.insert("g").attr("class", "cluster-label ");
  let m;
  t.labelType === "markdown" ? m = await Ve(f, t.label, {
    style: t.labelStyle,
    useHtmlLabels: d,
    isNode: !0,
    width: t.width
  }) : m = await $r(f, t.label, t.labelStyle || "", !1, !0);
  let y = m.getBBox();
  if (Se(r)) {
    const E = m.children[0], F = Ot(m);
    y = E.getBoundingClientRect(), F.attr("width", y.width), F.attr("height", y.height);
  }
  const C = t.width <= y.width + t.padding ? y.width + t.padding : t.width;
  t.width <= y.width + t.padding ? t.diff = (C - t.width) / 2 - t.padding : t.diff = -t.padding;
  const x = t.height, b = t.x - C / 2, T = t.y - x / 2;
  q.trace("Data ", t, JSON.stringify(t));
  let _;
  if (t.look === "handDrawn") {
    const E = yt.svg(u), F = gt(t, {
      roughness: 0.7,
      fill: o,
      // fill: 'red',
      stroke: a,
      fillWeight: 3,
      seed: s
    }), Y = E.path(He(b, T, C, x, 0), F);
    _ = u.insert(() => (q.debug("Rough node insert CXC", Y), Y), ":first-child"), _.select("path:nth-child(2)").attr("style", c.join(";")), _.select("path").attr("style", h.join(";").replace("fill", "stroke"));
  } else
    _ = u.insert("rect", ":first-child"), _.attr("style", l).attr("rx", t.rx).attr("ry", t.ry).attr("x", b).attr("y", T).attr("width", C).attr("height", x);
  const { subGraphTitleTopMargin: B } = ca(r);
  if (f.attr(
    "transform",
    // This puts the label on top of the box instead of inside it
    `translate(${t.x - y.width / 2}, ${t.y - t.height / 2 + B})`
  ), n) {
    const E = f.select("span");
    E && E.attr("style", n);
  }
  const A = _.node().getBBox();
  return t.offsetX = 0, t.width = A.width, t.height = A.height, t.offsetY = y.height - t.padding / 2, t.intersect = function(E) {
    return di(t, E);
  }, { cluster: u, labelBBox: y };
}, "rect"), pS = /* @__PURE__ */ p((e, t) => {
  const r = e.insert("g").attr("class", "note-cluster").attr("id", t.domId), i = r.insert("rect", ":first-child"), s = 0 * t.padding, o = s / 2;
  i.attr("rx", t.rx).attr("ry", t.ry).attr("x", t.x - t.width / 2 - o).attr("y", t.y - t.height / 2 - o).attr("width", t.width + s).attr("height", t.height + s).attr("fill", "none");
  const a = i.node().getBBox();
  return t.width = a.width, t.height = a.height, t.intersect = function(n) {
    return di(t, n);
  }, { cluster: r, labelBBox: { width: 0, height: 0 } };
}, "noteGroup"), gS = /* @__PURE__ */ p(async (e, t) => {
  const r = Rt(), { themeVariables: i, handDrawnSeed: s } = r, { altBackground: o, compositeBackground: a, compositeTitleBackground: n, nodeBorder: l } = i, c = e.insert("g").attr("class", t.cssClasses).attr("id", t.domId).attr("data-id", t.id).attr("data-look", t.look), h = c.insert("g", ":first-child"), u = c.insert("g").attr("class", "cluster-label");
  let d = c.append("rect");
  const f = await $r(u, t.label, t.labelStyle, void 0, !0);
  let m = f.getBBox();
  if (Se(r)) {
    const Y = f.children[0], W = Ot(f);
    m = Y.getBoundingClientRect(), W.attr("width", m.width), W.attr("height", m.height);
  }
  const y = 0 * t.padding, C = y / 2, x = (t.width <= m.width + t.padding ? m.width + t.padding : t.width) + y;
  t.width <= m.width + t.padding ? t.diff = (x - t.width) / 2 - t.padding : t.diff = -t.padding;
  const b = t.height + y, T = t.height + y - m.height - 6, _ = t.x - x / 2, B = t.y - b / 2;
  t.width = x;
  const A = t.y - t.height / 2 - C + m.height + 2;
  let E;
  if (t.look === "handDrawn") {
    const Y = t.cssClasses.includes("statediagram-cluster-alt"), W = yt.svg(c), R = t.rx || t.ry ? W.path(He(_, B, x, b, 10), {
      roughness: 0.7,
      fill: n,
      fillStyle: "solid",
      stroke: l,
      seed: s
    }) : W.rectangle(_, B, x, b, { seed: s });
    E = c.insert(() => R, ":first-child");
    const Q = W.rectangle(_, A, x, T, {
      fill: Y ? o : a,
      fillStyle: Y ? "hachure" : "solid",
      stroke: l,
      seed: s
    });
    E = c.insert(() => R, ":first-child"), d = c.insert(() => Q);
  } else
    E = h.insert("rect", ":first-child"), E.attr("class", "outer").attr("x", _).attr("y", B).attr("width", x).attr("height", b).attr("data-look", t.look), d.attr("class", "inner").attr("x", _).attr("y", A).attr("width", x).attr("height", T);
  u.attr(
    "transform",
    `translate(${t.x - m.width / 2}, ${B + 1 - (Se(r) ? 0 : 3)})`
  );
  const F = E.node().getBBox();
  return t.height = F.height, t.offsetX = 0, t.offsetY = m.height - t.padding / 2, t.labelBBox = m, t.intersect = function(Y) {
    return di(t, Y);
  }, { cluster: c, labelBBox: m };
}, "roundedWithTitle"), mS = /* @__PURE__ */ p(async (e, t) => {
  q.info("Creating subgraph rect for ", t.id, t);
  const r = Rt(), { themeVariables: i, handDrawnSeed: s } = r, { clusterBkg: o, clusterBorder: a } = i, { labelStyles: n, nodeStyles: l, borderStyles: c, backgroundStyles: h } = bt(t), u = e.insert("g").attr("class", "cluster " + t.cssClasses).attr("id", t.domId).attr("data-look", t.look), d = Se(r), f = u.insert("g").attr("class", "cluster-label "), m = await Ve(f, t.label, {
    style: t.labelStyle,
    useHtmlLabels: d,
    isNode: !0,
    width: t.width
  });
  let y = m.getBBox();
  if (Se(r)) {
    const E = m.children[0], F = Ot(m);
    y = E.getBoundingClientRect(), F.attr("width", y.width), F.attr("height", y.height);
  }
  const C = t.width <= y.width + t.padding ? y.width + t.padding : t.width;
  t.width <= y.width + t.padding ? t.diff = (C - t.width) / 2 - t.padding : t.diff = -t.padding;
  const x = t.height, b = t.x - C / 2, T = t.y - x / 2;
  q.trace("Data ", t, JSON.stringify(t));
  let _;
  if (t.look === "handDrawn") {
    const E = yt.svg(u), F = gt(t, {
      roughness: 0.7,
      fill: o,
      // fill: 'red',
      stroke: a,
      fillWeight: 4,
      seed: s
    }), Y = E.path(He(b, T, C, x, t.rx), F);
    _ = u.insert(() => (q.debug("Rough node insert CXC", Y), Y), ":first-child"), _.select("path:nth-child(2)").attr("style", c.join(";")), _.select("path").attr("style", h.join(";").replace("fill", "stroke"));
  } else
    _ = u.insert("rect", ":first-child"), _.attr("style", l).attr("rx", t.rx).attr("ry", t.ry).attr("x", b).attr("y", T).attr("width", C).attr("height", x);
  const { subGraphTitleTopMargin: B } = ca(r);
  if (f.attr(
    "transform",
    // This puts the label on top of the box instead of inside it
    `translate(${t.x - y.width / 2}, ${t.y - t.height / 2 + B})`
  ), n) {
    const E = f.select("span");
    E && E.attr("style", n);
  }
  const A = _.node().getBBox();
  return t.offsetX = 0, t.width = A.width, t.height = A.height, t.offsetY = y.height - t.padding / 2, t.intersect = function(E) {
    return di(t, E);
  }, { cluster: u, labelBBox: y };
}, "kanbanSection"), yS = /* @__PURE__ */ p((e, t) => {
  const r = Rt(), { themeVariables: i, handDrawnSeed: s } = r, { nodeBorder: o } = i, a = e.insert("g").attr("class", t.cssClasses).attr("id", t.domId).attr("data-look", t.look), n = a.insert("g", ":first-child"), l = 0 * t.padding, c = t.width + l;
  t.diff = -t.padding;
  const h = t.height + l, u = t.x - c / 2, d = t.y - h / 2;
  t.width = c;
  let f;
  if (t.look === "handDrawn") {
    const C = yt.svg(a).rectangle(u, d, c, h, {
      fill: "lightgrey",
      roughness: 0.5,
      strokeLineDash: [5],
      stroke: o,
      seed: s
    });
    f = a.insert(() => C, ":first-child");
  } else {
    f = n.insert("rect", ":first-child");
    let y = "outer";
    t.look, y = "divider", f.attr("class", y).attr("x", u).attr("y", d).attr("width", c).attr("height", h).attr("data-look", t.look);
  }
  const m = f.node().getBBox();
  return t.height = m.height, t.offsetX = 0, t.offsetY = 0, t.intersect = function(y) {
    return di(t, y);
  }, { cluster: a, labelBBox: {} };
}, "divider"), CS = im, xS = {
  rect: im,
  squareRect: CS,
  roundedWithTitle: gS,
  noteGroup: pS,
  divider: yS,
  kanbanSection: mS,
  swimlane: fS
}, sm = /* @__PURE__ */ new Map(), om = /* @__PURE__ */ p(async (e, t) => {
  const r = t.shape || "rect", i = await xS[r](e, t);
  return sm.set(t.id, i), i;
}, "insertCluster"), bS = /* @__PURE__ */ p(() => {
  sm = /* @__PURE__ */ new Map();
}, "clear"), ms = /* @__PURE__ */ p((e, t) => {
  if (t)
    return "translate(" + -e.width / 2 + ", " + -e.height / 2 + ")";
  const r = e.x ?? 0, i = e.y ?? 0;
  return "translate(" + -(r + e.width / 2) + ", " + -(i + e.height / 2) + ")";
}, "computeLabelTransform"), ke = {
  aggregation: 17.25,
  extension: 17.25,
  composition: 17.25,
  dependency: 6,
  lollipop: 13.5,
  arrow_point: 4,
  arrow_barb: 0,
  arrow_barb_neo: 5.5
  //arrow_cross: 24,
}, gu = {
  arrow_point: 4,
  arrow_cross: 12.5,
  arrow_circle: 12.5
};
function ws(e, t) {
  if (e === void 0 || t === void 0)
    return { angle: 0, deltaX: 0, deltaY: 0 };
  e = Zt(e), t = Zt(t);
  const [r, i] = [e.x, e.y], [s, o] = [t.x, t.y], a = s - r, n = o - i;
  return { angle: Math.atan(n / a), deltaX: a, deltaY: n };
}
p(ws, "calculateDeltaAndAngle");
var Zt = /* @__PURE__ */ p((e) => Array.isArray(e) ? { x: e[0], y: e[1] } : e, "pointTransformer"), kS = /* @__PURE__ */ p((e) => ({
  x: /* @__PURE__ */ p(function(t, r, i) {
    let s = 0;
    const o = Zt(i[0]).x < Zt(i[i.length - 1]).x ? "left" : "right";
    if (r === 0 && Object.hasOwn(ke, e.arrowTypeStart)) {
      const { angle: f, deltaX: m } = ws(i[0], i[1]);
      s = ke[e.arrowTypeStart] * Math.cos(f) * (m >= 0 ? 1 : -1);
    } else if (r === i.length - 1 && Object.hasOwn(ke, e.arrowTypeEnd)) {
      const { angle: f, deltaX: m } = ws(
        i[i.length - 1],
        i[i.length - 2]
      );
      s = ke[e.arrowTypeEnd] * Math.cos(f) * (m >= 0 ? 1 : -1);
    }
    const a = Math.abs(
      Zt(t).x - Zt(i[i.length - 1]).x
    ), n = Math.abs(
      Zt(t).y - Zt(i[i.length - 1]).y
    ), l = Math.abs(Zt(t).x - Zt(i[0]).x), c = Math.abs(Zt(t).y - Zt(i[0]).y), h = ke[e.arrowTypeStart], u = ke[e.arrowTypeEnd], d = 1;
    if (a < u && a > 0 && n < u) {
      let f = u + d - a;
      f *= o === "right" ? -1 : 1, s -= f;
    }
    if (l < h && l > 0 && c < h) {
      let f = h + d - l;
      f *= o === "right" ? -1 : 1, s += f;
    }
    return Zt(t).x + s;
  }, "x"),
  y: /* @__PURE__ */ p(function(t, r, i) {
    let s = 0;
    const o = Zt(i[0]).y < Zt(i[i.length - 1]).y ? "down" : "up";
    if (r === 0 && Object.hasOwn(ke, e.arrowTypeStart)) {
      const { angle: f, deltaY: m } = ws(i[0], i[1]);
      s = ke[e.arrowTypeStart] * Math.abs(Math.sin(f)) * (m >= 0 ? 1 : -1);
    } else if (r === i.length - 1 && Object.hasOwn(ke, e.arrowTypeEnd)) {
      const { angle: f, deltaY: m } = ws(
        i[i.length - 1],
        i[i.length - 2]
      );
      s = ke[e.arrowTypeEnd] * Math.abs(Math.sin(f)) * (m >= 0 ? 1 : -1);
    }
    const a = Math.abs(
      Zt(t).y - Zt(i[i.length - 1]).y
    ), n = Math.abs(
      Zt(t).x - Zt(i[i.length - 1]).x
    ), l = Math.abs(Zt(t).y - Zt(i[0]).y), c = Math.abs(Zt(t).x - Zt(i[0]).x), h = ke[e.arrowTypeStart], u = ke[e.arrowTypeEnd], d = 1;
    if (a < u && a > 0 && n < u) {
      let f = u + d - a;
      f *= o === "up" ? -1 : 1, s -= f;
    }
    if (l < h && l > 0 && c < h) {
      let f = h + d - l;
      f *= o === "up" ? -1 : 1, s += f;
    }
    return Zt(t).y + s;
  }, "y")
}), "getLineFunctionsWithOffset"), TS = /* @__PURE__ */ p((e, t, r, i, s, o = !1, a) => {
  t.arrowTypeStart && mu(
    e,
    "start",
    t.arrowTypeStart,
    r,
    i,
    s,
    o,
    a
  ), t.arrowTypeEnd && mu(e, "end", t.arrowTypeEnd, r, i, s, o, a);
}, "addEdgeMarkers"), SS = {
  arrow_cross: { type: "cross", fill: !1 },
  arrow_point: { type: "point", fill: !0 },
  arrow_barb: { type: "barb", fill: !0 },
  arrow_barb_neo: { type: "barb", fill: !0 },
  arrow_circle: { type: "circle", fill: !1 },
  aggregation: { type: "aggregation", fill: !1 },
  extension: { type: "extension", fill: !1 },
  composition: { type: "composition", fill: !0 },
  dependency: { type: "dependency", fill: !0 },
  lollipop: { type: "lollipop", fill: !1 },
  only_one: { type: "onlyOne", fill: !1 },
  zero_or_one: { type: "zeroOrOne", fill: !1 },
  one_or_more: { type: "oneOrMore", fill: !1 },
  zero_or_more: { type: "zeroOrMore", fill: !1 },
  requirement_arrow: { type: "requirement_arrow", fill: !1 },
  requirement_contains: { type: "requirement_contains", fill: !1 }
}, wS = [
  "cross",
  "point",
  "circle",
  "lollipop",
  "aggregation",
  "extension",
  "composition",
  "dependency",
  "barb"
], mu = /* @__PURE__ */ p((e, t, r, i, s, o, a = !1, n) => {
  if (!r || r === "none")
    return;
  const l = SS[r], c = l && wS.includes(l.type);
  if (!l) {
    q.warn(`Unknown arrow type: ${r}`);
    return;
  }
  const h = l.type, f = `${s}_${o}-${h}${t === "start" ? "Start" : "End"}${a && c ? "-margin" : ""}`;
  if (n && n.trim() !== "") {
    const m = n.replace(/[^\dA-Za-z]/g, "_"), y = `${f}_${m}`;
    if (!document.getElementById(y)) {
      const C = document.getElementById(f);
      if (C) {
        const x = C.cloneNode(!0);
        x.id = y, x.querySelectorAll("path, circle, line").forEach((T) => {
          T.setAttribute("stroke", n), l.fill && T.setAttribute("fill", n);
        }), C.parentNode?.appendChild(x);
      }
    }
    e.attr(`marker-${t}`, `url(${i}#${y})`);
  } else
    e.attr(`marker-${t}`, `url(${i}#${f})`);
}, "addEdgeMarker"), _S = /* @__PURE__ */ p((e) => typeof e == "string" ? e : Rt()?.flowchart?.curve, "resolveEdgeCurveType"), Ji = /* @__PURE__ */ new Map(), se = /* @__PURE__ */ new Map(), BS = /* @__PURE__ */ p(() => {
  Ji.clear(), se.clear();
}, "clear"), am = /* @__PURE__ */ p((e) => !!(e.label || e.startLabelLeft || e.startLabelRight || e.endLabelLeft || e.endLabelRight), "hasEdgeLabel"), ys = /* @__PURE__ */ p((e) => e ? typeof e == "string" ? e : e.reduce((t, r) => t + ";" + r, "") : "", "getLabelStyles"), Vl = /* @__PURE__ */ p(async (e, t) => {
  const r = Rt();
  let i = Se(r);
  const { labelStyles: s } = bt(t);
  t.labelStyle = s;
  const o = e.insert("g").attr("class", "edgeLabel"), a = o.insert("g").attr("class", "label").attr("data-id", t.id), n = t.labelType === "markdown", c = await Ve(
    e,
    t.label,
    {
      style: ys(t.labelStyle),
      useHtmlLabels: i,
      addSvgBackground: !0,
      isNode: !1,
      markdown: n,
      // Plain text edge labels should auto-wrap, markdown edge labels respect markdownAutoWrap config
      width: n ? void 0 : void 0
    },
    r
  );
  a.node().appendChild(c), q.info("abc82", t, t.labelType);
  let h, u;
  if (i) {
    const f = c.children[0], m = Ot(c);
    h = await ni.measure(() => f.getBoundingClientRect()), u = h, m.attr("width", h.width), m.attr("height", h.height);
  } else {
    const f = Ot(c).select("text").node();
    await ni.measure(() => {
      h = c.getBBox(), f && typeof f.getBBox == "function" ? u = f.getBBox() : u = h;
    });
  }
  a.attr("transform", ms(u, i)), Ji.set(t.id, o), t.width = h.width, t.height = h.height;
  let d;
  if (t.startLabelLeft) {
    const f = e.insert("g").attr("class", "edgeTerminals"), m = f.insert("g").attr("class", "inner"), y = await $r(
      m,
      t.startLabelLeft,
      ys(t.labelStyle) || "",
      !1,
      !1
    );
    d = y;
    let C = y.getBBox();
    if (i) {
      const x = y.children[0], b = Ot(y);
      C = x.getBoundingClientRect(), b.attr("width", C.width), b.attr("height", C.height);
    }
    m.attr("transform", ms(C, i)), se.get(t.id) || se.set(t.id, {}), se.get(t.id).startLeft = f, _s(d, t.startLabelLeft);
  }
  if (t.startLabelRight) {
    const f = e.insert("g").attr("class", "edgeTerminals"), m = f.insert("g").attr("class", "inner"), y = await $r(
      m,
      t.startLabelRight,
      ys(t.labelStyle) || "",
      !1,
      !1
    );
    d = y;
    let C = y.getBBox();
    if (i) {
      const x = y.children[0], b = Ot(y);
      C = x.getBoundingClientRect(), b.attr("width", C.width), b.attr("height", C.height);
    }
    m.attr("transform", ms(C, i)), se.get(t.id) || se.set(t.id, {}), se.get(t.id).startRight = f, _s(d, t.startLabelRight);
  }
  if (t.endLabelLeft) {
    const f = e.insert("g").attr("class", "edgeTerminals"), m = f.insert("g").attr("class", "inner"), y = await $r(
      f,
      t.endLabelLeft,
      ys(t.labelStyle) || "",
      !1,
      !1
    );
    d = y;
    let C = y.getBBox();
    if (i) {
      const x = y.children[0], b = Ot(y);
      C = x.getBoundingClientRect(), b.attr("width", C.width), b.attr("height", C.height);
    }
    m.attr("transform", ms(C, i)), se.get(t.id) || se.set(t.id, {}), se.get(t.id).endLeft = f, _s(d, t.endLabelLeft);
  }
  if (t.endLabelRight) {
    const f = e.insert("g").attr("class", "edgeTerminals"), m = f.insert("g").attr("class", "inner"), y = await $r(
      f,
      t.endLabelRight,
      ys(t.labelStyle) || "",
      !1,
      !1
    );
    d = y;
    let C = y.getBBox();
    if (i) {
      const x = y.children[0], b = Ot(y);
      C = x.getBoundingClientRect(), b.attr("width", C.width), b.attr("height", C.height);
    }
    m.attr("transform", ms(C, i)), se.get(t.id) || se.set(t.id, {}), se.get(t.id).endRight = f, _s(d, t.endLabelRight);
  }
  return c;
}, "insertEdgeLabel");
function _s(e, t) {
  Se(Rt()) && e && (e.style.width = t.length * 9 + "px", e.style.height = "12px");
}
p(_s, "setTerminalWidth");
var vS = /* @__PURE__ */ p((e, t) => {
  q.debug("Moving label abc88 ", e.id, e.label, Ji.get(e.id), t);
  let r = t.updatedPath ? t.updatedPath : t.originalPath;
  const i = Rt(), { subGraphTitleTotalMargin: s } = ca(i);
  if (e.label) {
    const o = Ji.get(e.id);
    let a = e.x, n = e.y;
    if (r) {
      const l = Te.calcLabelPosition(r);
      q.debug(
        "Moving label " + e.label + " from (",
        a,
        ",",
        n,
        ") to (",
        l.x,
        ",",
        l.y,
        ") abc88"
      ), t.updatedPath && (a = l.x, n = l.y);
    }
    o.attr("transform", `translate(${a}, ${n + s / 2})`);
  }
  if (e.startLabelLeft) {
    const o = se.get(e.id).startLeft;
    let a = e.x, n = e.y;
    if (r) {
      const l = Te.calcTerminalLabelPosition(e.arrowTypeStart ? 10 : 0, "start_left", r);
      a = l.x, n = l.y;
    }
    o.attr("transform", `translate(${a}, ${n})`);
  }
  if (e.startLabelRight) {
    const o = se.get(e.id).startRight;
    let a = e.x, n = e.y;
    if (r) {
      const l = Te.calcTerminalLabelPosition(
        e.arrowTypeStart ? 10 : 0,
        "start_right",
        r
      );
      a = l.x, n = l.y;
    }
    o.attr("transform", `translate(${a}, ${n})`);
  }
  if (e.endLabelLeft) {
    const o = se.get(e.id).endLeft;
    let a = e.x, n = e.y;
    if (r) {
      const l = Te.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_left", r);
      a = l.x, n = l.y;
    }
    o.attr("transform", `translate(${a}, ${n})`);
  }
  if (e.endLabelRight) {
    const o = se.get(e.id).endRight;
    let a = e.x, n = e.y;
    if (r) {
      const l = Te.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_right", r);
      a = l.x, n = l.y;
    }
    o.attr("transform", `translate(${a}, ${n})`);
  }
}, "positionEdgeLabel"), LS = /* @__PURE__ */ p((e, t) => {
  if (!e?.isLabelEdge || !e?.id?.endsWith("-to-label") || !Array.isArray(t) || t.length !== 2)
    return t;
  const [r, i] = t, s = Math.abs(i.x - r.x), o = Math.abs(i.y - r.y);
  return s < 1e-3 || o < 1e-3 ? t : o >= s ? [r, { x: r.x, y: i.y }, i] : [r, { x: i.x, y: r.y }, i];
}, "orthogonalizeToLabelClippedPoints"), FS = /* @__PURE__ */ p((e, t) => {
  const r = e.x, i = e.y, s = Math.abs(t.x - r), o = Math.abs(t.y - i), a = e.width / 2, n = e.height / 2;
  return s >= a || o >= n;
}, "outsideNode"), AS = /* @__PURE__ */ p((e, t, r) => {
  q.debug(`intersection calc abc89:
  outsidePoint: ${JSON.stringify(t)}
  insidePoint : ${JSON.stringify(r)}
  node        : x:${e.x} y:${e.y} w:${e.width} h:${e.height}`);
  const i = e.x, s = e.y, o = Math.abs(i - r.x), a = e.width / 2;
  let n = r.x < t.x ? a - o : a + o;
  const l = e.height / 2, c = Math.abs(t.y - r.y), h = Math.abs(t.x - r.x);
  if (Math.abs(s - t.y) * a > Math.abs(i - t.x) * l) {
    let u = r.y < t.y ? t.y - l - s : s - l - t.y;
    n = h * u / c;
    const d = {
      x: r.x < t.x ? r.x + n : r.x - h + n,
      y: r.y < t.y ? r.y + c - u : r.y - c + u
    };
    return n === 0 && (d.x = t.x, d.y = t.y), h === 0 && (d.x = t.x), c === 0 && (d.y = t.y), q.debug(`abc89 top/bottom calc, Q ${c}, q ${u}, R ${h}, r ${n}`, d), d;
  } else {
    r.x < t.x ? n = t.x - a - i : n = i - a - t.x;
    let u = c * n / h, d = r.x < t.x ? r.x + h - n : r.x - h + n, f = r.y < t.y ? r.y + u : r.y - u;
    return q.debug(`sides calc abc89, Q ${c}, q ${u}, R ${h}, r ${n}`, { _x: d, _y: f }), n === 0 && (d = t.x, f = t.y), h === 0 && (d = t.x), c === 0 && (f = t.y), { x: d, y: f };
  }
}, "intersection"), yu = /* @__PURE__ */ p((e, t) => {
  q.warn("abc88 cutPathAtIntersect", e, t);
  let r = [], i = e[0], s = !1;
  return e.forEach((o) => {
    if (q.info("abc88 checking point", o, t), !FS(t, o) && !s) {
      const a = AS(t, i, o);
      q.debug("abc88 inside", o, i, a), q.debug("abc88 intersection", a, t);
      let n = !1;
      r.forEach((l) => {
        n = n || l.x === a.x && l.y === a.y;
      }), r.some((l) => l.x === a.x && l.y === a.y) ? q.warn("abc88 no intersect", a, r) : r.push(a), s = !0;
    } else
      q.warn("abc88 outside", o, i), i = o, s || r.push(o);
  }), q.debug("returning points", r), r;
}, "cutPathAtIntersect");
function nm(e) {
  const t = [], r = [];
  for (let i = 1; i < e.length - 1; i++) {
    const s = e[i - 1], o = e[i], a = e[i + 1];
    (s.x === o.x && o.y === a.y && Math.abs(o.x - a.x) > 5 && Math.abs(o.y - s.y) > 5 || s.y === o.y && o.x === a.x && Math.abs(o.x - s.x) > 5 && Math.abs(o.y - a.y) > 5) && (t.push(o), r.push(i));
  }
  return { cornerPoints: t, cornerPointPositions: r };
}
p(nm, "extractCornerPoints");
var Cu = /* @__PURE__ */ p(function(e, t, r) {
  const i = t.x - e.x, s = t.y - e.y, o = Math.sqrt(i * i + s * s), a = r / o;
  return { x: t.x - a * i, y: t.y - a * s };
}, "findAdjacentPoint"), ES = /* @__PURE__ */ p(function(e) {
  const { cornerPointPositions: t } = nm(e), r = [];
  for (let i = 0; i < e.length; i++)
    if (t.includes(i)) {
      const s = e[i - 1], o = e[i + 1], a = e[i], n = Cu(s, a, 5), l = Cu(o, a, 5), c = l.x - n.x, h = l.y - n.y;
      r.push(n);
      const u = Math.sqrt(2) * 2;
      let d = { x: a.x, y: a.y };
      if (Math.abs(o.x - s.x) > 10 && Math.abs(o.y - s.y) >= 10) {
        q.debug(
          "Corner point fixing",
          Math.abs(o.x - s.x),
          Math.abs(o.y - s.y)
        );
        const f = 5;
        a.x === n.x ? d = {
          x: c < 0 ? n.x - f + u : n.x + f - u,
          y: h < 0 ? n.y - u : n.y + u
        } : d = {
          x: c < 0 ? n.x - u : n.x + u,
          y: h < 0 ? n.y - f + u : n.y + f - u
        };
      } else
        q.debug(
          "Corner point skipping fixing",
          Math.abs(o.x - s.x),
          Math.abs(o.y - s.y)
        );
      r.push(d, l);
    } else
      r.push(e[i]);
  return r;
}, "fixCorners"), MS = /* @__PURE__ */ p((e, t, r) => {
  const i = e - t - r, s = 2, o = 2, a = s + o, n = Math.floor(i / a), l = Number.isFinite(n) ? Math.max(0, n) : 0, c = Array(l).fill(`${s} ${o}`).join(" ");
  return `0 ${t} ${c} ${r}`;
}, "generateDashArray"), lm = /* @__PURE__ */ p(function(e, t, r, i, s, o, a, n = !1) {
  if (!a)
    throw new Error(
      `insertEdge: missing diagramId for edge "${t.id}" — edge IDs require a diagram prefix for uniqueness`
    );
  const { handDrawnSeed: l, layout: c } = Rt();
  let h = t.points, u = !1;
  const d = s;
  var f = o;
  const m = [];
  for (const P in t.cssCompiledStyles)
    $f(P) || m.push(t.cssCompiledStyles[P]);
  if (c === "swimlane") {
    if (f.intersect && d.intersect && Array.isArray(h) && h.length >= 2)
      if (h.length === 2)
        h = [d.intersect(h[0]), f.intersect(h[1])];
      else {
        const P = h.slice(1, -1), it = P[0], J = P[P.length - 1], Ct = 0.5, Bt = Math.abs(h[h.length - 1].x - J.x) < Ct && Math.abs(h[h.length - 1].y - J.y) < Ct, pt = d.intersect(it), at = Bt ? J : f.intersect(J), rt = Math.abs(at.x - J.x) < Ct && Math.abs(at.y - J.y) < Ct, lt = Math.abs(pt.x - it.x) < Ct && Math.abs(pt.y - it.y) < Ct ? [] : [pt], wt = rt ? [] : [at];
        h = [...lt, ...P, ...wt];
      }
    h = LS(t, h);
  } else f.intersect && d.intersect && !n && (h = h.slice(1, t.points.length - 1), h.unshift(d.intersect(h[0])), h.push(f.intersect(h[h.length - 1])));
  const y = btoa(JSON.stringify(h));
  t.toCluster && (q.info("to cluster abc88", r.get(t.toCluster)), h = yu(t.points, r.get(t.toCluster).node), u = !0), t.fromCluster && (q.debug(
    "from cluster abc88",
    r.get(t.fromCluster),
    JSON.stringify(h, null, 2)
  ), h = yu(h.reverse(), r.get(t.fromCluster).node).reverse(), u = !0);
  let C = h.filter((P) => !Number.isNaN(P.y));
  const x = _S(t.curve);
  x !== "rounded" && (C = ES(C));
  let b = Es;
  switch (x) {
    case "linear":
      b = Es;
      break;
    case "basis":
      b = Dn;
      break;
    case "cardinal":
      b = Cf;
      break;
    case "bumpX":
      b = ff;
      break;
    case "bumpY":
      b = pf;
      break;
    case "catmullRom":
      b = bf;
      break;
    case "monotoneX":
      b = Bf;
      break;
    case "monotoneY":
      b = vf;
      break;
    case "natural":
      b = Ff;
      break;
    case "step":
      b = Af;
      break;
    case "stepAfter":
      b = Mf;
      break;
    case "stepBefore":
      b = Ef;
      break;
    case "rounded":
      b = Es;
      break;
    default:
      b = Dn;
  }
  const { x: T, y: _ } = kS(t), B = j1().x(T).y(_).curve(b);
  let A;
  switch (t.thickness) {
    case "normal":
      A = "edge-thickness-normal";
      break;
    case "thick":
      A = "edge-thickness-thick";
      break;
    case "invisible":
      A = "edge-thickness-invisible";
      break;
    default:
      A = "edge-thickness-normal";
  }
  switch (t.pattern) {
    case "solid":
      A += " edge-pattern-solid";
      break;
    case "dotted":
      A += " edge-pattern-dotted";
      break;
    case "dashed":
      A += " edge-pattern-dashed";
      break;
    default:
      A += " edge-pattern-solid";
  }
  let E, F = x === "rounded" ? hm(cm(C, t), 5) : B(C);
  const Y = Array.isArray(t.style) ? t.style : [t.style];
  let W = Y.find((P) => P?.startsWith("stroke:")), R = "";
  t.animate && (R = "edge-animation-fast"), t.animation && (R = "edge-animation-" + t.animation);
  let Q = !1;
  if (t.look === "handDrawn") {
    const P = yt.svg(e);
    Object.assign([], C);
    const it = P.path(F, {
      roughness: 0.3,
      seed: l
    });
    A += " transition", E = Ot(it).select("path").attr("id", `${a}-${t.id}`).attr(
      "class",
      " " + A + (t.classes ? " " + t.classes : "") + (R ? " " + R : "")
    ).attr("style", Y ? Y.reduce((Ct, Bt) => Ct + ";" + Bt, "") : "");
    let J = E.attr("d");
    E.attr("d", J), e.node().appendChild(E.node());
  } else {
    const P = m.join(";"), it = Y ? Y.reduce((rt, ot) => rt + ot + ";", "") : "", J = (P ? P + ";" + it + ";" : it) + ";" + (Y ? Y.reduce((rt, ot) => rt + ";" + ot, "") : "");
    E = e.append("path").attr("d", F).attr("id", `${a}-${t.id}`).attr(
      "class",
      " " + A + (t.classes ? " " + t.classes : "") + (R ? " " + R : "")
    ).attr("style", J), W = J.match(/stroke:([^;]+)/)?.[1], Q = t.animate === !0 || !!t.animation || P.includes("animation");
    const Ct = E.node(), Bt = typeof Ct.getTotalLength == "function" ? Ct.getTotalLength() : 0, pt = gu[t.arrowTypeStart] || 0, at = gu[t.arrowTypeEnd] || 0;
    if (t.look === "neo" && !Q) {
      const ot = `stroke-dasharray: ${t.pattern === "dotted" || t.pattern === "dashed" ? MS(Bt, pt, at) : `0 ${pt} ${Bt - pt - at} ${at}`}; stroke-dashoffset: 0;`;
      E.attr("style", ot + E.attr("style"));
    }
  }
  E.attr("data-edge", !0), E.attr("data-et", "edge"), E.attr("data-id", t.id), E.attr("data-points", y), E.attr("data-look", le(t.look)), t.showPoints && C.forEach((P) => {
    e.append("circle").style("stroke", "red").style("fill", "red").attr("r", 1).attr("cx", P.x).attr("cy", P.y);
  });
  let D = "";
  (Rt().flowchart.arrowMarkerAbsolute || Rt().state.arrowMarkerAbsolute) && (D = window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.search, D = D.replace(/\(/g, "\\(").replace(/\)/g, "\\)")), q.info("arrowTypeStart", t.arrowTypeStart), q.info("arrowTypeEnd", t.arrowTypeEnd);
  const L = !Q && t?.look === "neo";
  TS(E, t, D, a, i, L, W);
  const O = Math.floor(h.length / 2), v = h[O];
  Te.isLabelCoordinateInPath(v, E.attr("d")) || (u = !0);
  let z = {};
  return u && (z.updatedPath = h), z.originalPath = t.points, z;
}, "insertEdge");
function hm(e, t) {
  if (e.length < 2)
    return "";
  let r = "";
  const i = e.length, s = 1e-5;
  for (let o = 0; o < i; o++) {
    const a = e[o], n = e[o - 1], l = e[o + 1];
    if (o === 0)
      r += `M${a.x},${a.y}`;
    else if (o === i - 1)
      r += `L${a.x},${a.y}`;
    else {
      const c = a.x - n.x, h = a.y - n.y, u = l.x - a.x, d = l.y - a.y, f = Math.hypot(c, h), m = Math.hypot(u, d);
      if (f < s || m < s) {
        r += `L${a.x},${a.y}`;
        continue;
      }
      const y = c / f, C = h / f, x = u / m, b = d / m, T = y * x + C * b, _ = Math.max(-1, Math.min(1, T)), B = Math.acos(_);
      if (B < s || Math.abs(Math.PI - B) < s) {
        r += `L${a.x},${a.y}`;
        continue;
      }
      const A = Math.min(t / Math.sin(B / 2), f / 2, m / 2), E = a.x - y * A, F = a.y - C * A, Y = a.x + x * A, W = a.y + b * A;
      r += `L${E},${F}`, r += `Q${a.x},${a.y} ${Y},${W}`;
    }
  }
  return r;
}
p(hm, "generateRoundedPath");
function Zn(e, t) {
  if (!e || !t)
    return { angle: 0, deltaX: 0, deltaY: 0 };
  const r = t.x - e.x, i = t.y - e.y;
  return { angle: Math.atan2(i, r), deltaX: r, deltaY: i };
}
p(Zn, "calculateDeltaAndAngle");
function cm(e, t) {
  const r = e.map((s) => ({ ...s }));
  if (e.length >= 2 && ke[t.arrowTypeStart]) {
    const s = ke[t.arrowTypeStart], o = e[0], a = e[1], { angle: n } = Zn(o, a), l = s * Math.cos(n), c = s * Math.sin(n);
    r[0].x = o.x + l, r[0].y = o.y + c;
  }
  const i = e.length;
  if (i >= 2 && ke[t.arrowTypeEnd]) {
    const s = ke[t.arrowTypeEnd], o = e[i - 1], a = e[i - 2], { angle: n } = Zn(a, o), l = s * Math.cos(n), c = s * Math.sin(n);
    r[i - 1].x = o.x - l, r[i - 1].y = o.y - c;
  }
  return r;
}
p(cm, "applyMarkerOffsetsToPoints");
var $S = /* @__PURE__ */ p((e, t, r, i) => {
  t.forEach((s) => {
    rw[s](e, r, i);
  });
}, "insertMarkers"), OS = /* @__PURE__ */ p((e, t, r) => {
  q.trace("Making markers for ", r), e.append("defs").append("marker").attr("id", r + "_" + t + "-extensionStart").attr("class", "marker extension " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 1,7 L18,13 V 1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-extensionEnd").attr("class", "marker extension " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 1,1 V 13 L18,7 Z"), e.append("marker").attr("id", r + "_" + t + "-extensionStart-margin").attr("class", "marker extension " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").attr("viewBox", "0 0 20 14").append("polygon").attr("points", "10,7 18,13 18,1").style("stroke-width", 2).style("stroke-dasharray", "0"), e.append("defs").append("marker").attr("id", r + "_" + t + "-extensionEnd-margin").attr("class", "marker extension " + t).attr("refX", 9).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").attr("viewBox", "0 0 20 14").append("polygon").attr("points", "10,1 10,13 18,7").style("stroke-width", 2).style("stroke-dasharray", "0");
}, "extension"), DS = /* @__PURE__ */ p((e, t, r) => {
  e.append("defs").append("marker").attr("id", r + "_" + t + "-compositionStart").attr("class", "marker composition " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-compositionEnd").attr("class", "marker composition " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-compositionStart-margin").attr("class", "marker composition " + t).attr("refX", 15).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("viewBox", "0 0 15 15").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-compositionEnd-margin").attr("class", "marker composition " + t).attr("refX", 3.5).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("d", "M 18,7 L9,13 L1,7 L9,1 Z");
}, "composition"), PS = /* @__PURE__ */ p((e, t, r) => {
  e.append("defs").append("marker").attr("id", r + "_" + t + "-aggregationStart").attr("class", "marker aggregation " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-aggregationEnd").attr("class", "marker aggregation " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-aggregationStart-margin").attr("class", "marker aggregation " + t).attr("refX", 15).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 2).attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-aggregationEnd-margin").attr("class", "marker aggregation " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 2).attr("d", "M 18,7 L9,13 L1,7 L9,1 Z");
}, "aggregation"), IS = /* @__PURE__ */ p((e, t, r) => {
  e.append("defs").append("marker").attr("id", r + "_" + t + "-dependencyStart").attr("class", "marker dependency " + t).attr("refX", 6).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 5,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-dependencyEnd").attr("class", "marker dependency " + t).attr("refX", 13).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L14,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-dependencyStart-margin").attr("class", "marker dependency " + t).attr("refX", 4).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("d", "M 5,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-dependencyEnd-margin").attr("class", "marker dependency " + t).attr("refX", 16).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("d", "M 18,7 L9,13 L14,7 L9,1 Z");
}, "dependency"), RS = /* @__PURE__ */ p((e, t, r) => {
  e.append("defs").append("marker").attr("id", r + "_" + t + "-lollipopStart").attr("class", "marker lollipop " + t).attr("refX", 13).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6), e.append("defs").append("marker").attr("id", r + "_" + t + "-lollipopEnd").attr("class", "marker lollipop " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6), e.append("defs").append("marker").attr("id", r + "_" + t + "-lollipopStart-margin").attr("class", "marker lollipop " + t).attr("refX", 13).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6).attr("stroke-width", 2), e.append("defs").append("marker").attr("id", r + "_" + t + "-lollipopEnd-margin").attr("class", "marker lollipop " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6).attr("stroke-width", 2);
}, "lollipop"), NS = /* @__PURE__ */ p((e, t, r) => {
  e.append("marker").attr("id", r + "_" + t + "-pointEnd").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", 5).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 8).attr("markerHeight", 8).attr("orient", "auto").append("path").attr("d", "M 0 0 L 10 5 L 0 10 z").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-pointStart").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", 4.5).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 8).attr("markerHeight", 8).attr("orient", "auto").append("path").attr("d", "M 0 5 L 10 10 L 10 0 z").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-pointEnd-margin").attr("class", "marker " + t).attr("viewBox", "0 0 11.5 14").attr("refX", 11.5).attr("refY", 7).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 10.5).attr("markerHeight", 14).attr("orient", "auto").append("path").attr("d", "M 0 0 L 11.5 7 L 0 14 z").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-pointStart-margin").attr("class", "marker " + t).attr("viewBox", "0 0 11.5 14").attr("refX", 1).attr("refY", 7).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11.5).attr("markerHeight", 14).attr("orient", "auto").append("polygon").attr("points", "0,7 11.5,14 11.5,0").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0");
}, "point"), qS = /* @__PURE__ */ p((e, t, r) => {
  e.append("marker").attr("id", r + "_" + t + "-circleEnd").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", 11).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-circleStart").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", -1).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-circleEnd-margin").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refY", 5).attr("refX", 12.25).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 14).attr("markerHeight", 14).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-circleStart-margin").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", -2).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 14).attr("markerHeight", 14).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0");
}, "circle"), zS = /* @__PURE__ */ p((e, t, r) => {
  e.append("marker").attr("id", r + "_" + t + "-crossEnd").attr("class", "marker cross " + t).attr("viewBox", "0 0 11 11").attr("refX", 12).attr("refY", 5.2).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("path").attr("d", "M 1,1 l 9,9 M 10,1 l -9,9").attr("class", "arrowMarkerPath").style("stroke-width", 2).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-crossStart").attr("class", "marker cross " + t).attr("viewBox", "0 0 11 11").attr("refX", -1).attr("refY", 5.2).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("path").attr("d", "M 1,1 l 9,9 M 10,1 l -9,9").attr("class", "arrowMarkerPath").style("stroke-width", 2).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", r + "_" + t + "-crossEnd-margin").attr("class", "marker cross " + t).attr("viewBox", "0 0 15 15").attr("refX", 17.7).attr("refY", 7.5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 1,1 L 14,14 M 1,14 L 14,1").attr("class", "arrowMarkerPath").style("stroke-width", 2.5), e.append("marker").attr("id", r + "_" + t + "-crossStart-margin").attr("class", "marker cross " + t).attr("viewBox", "0 0 15 15").attr("refX", -3.5).attr("refY", 7.5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 1,1 L 14,14 M 1,14 L 14,1").attr("class", "arrowMarkerPath").style("stroke-width", 2.5).style("stroke-dasharray", "1,0");
}, "cross"), WS = /* @__PURE__ */ p((e, t, r) => {
  e.append("defs").append("marker").attr("id", r + "_" + t + "-barbEnd").attr("refX", 19).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 14).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto").append("path").attr("d", "M 19,7 L9,13 L14,7 L9,1 Z");
}, "barb"), HS = /* @__PURE__ */ p((e, t, r) => {
  const i = Qt(), { themeVariables: s } = i, { transitionColor: o } = s;
  e.append("defs").append("marker").attr("id", r + "_" + t + "-barbEnd").attr("refX", 19).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 14).attr("markerUnits", "strokeWidth").attr("orient", "auto").append("path").attr("d", "M 19,7 L11,14 L13,7 L11,0 Z"), e.append("defs").append("marker").attr("id", r + "_" + t + "-barbEnd-margin").attr("refX", 17).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 14).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto").append("path").attr("d", "M 19,7 L11,14 L13,7 L11,0 Z").attr("fill", `${o}`);
}, "barbNeo"), jS = /* @__PURE__ */ p((e, t, r) => {
  e.append("defs").append("marker").attr("id", r + "_" + t + "-onlyOneStart").attr("class", "marker onlyOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").append("path").attr("d", "M9,0 L9,18 M15,0 L15,18"), e.append("defs").append("marker").attr("id", r + "_" + t + "-onlyOneEnd").attr("class", "marker onlyOne " + t).attr("refX", 18).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").append("path").attr("d", "M3,0 L3,18 M9,0 L9,18");
}, "only_one"), US = /* @__PURE__ */ p((e, t, r) => {
  const i = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrOneStart").attr("class", "marker zeroOrOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("orient", "auto");
  i.append("circle").attr("fill", "white").attr("cx", 21).attr("cy", 9).attr("r", 6), i.append("path").attr("d", "M9,0 L9,18");
  const s = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrOneEnd").attr("class", "marker zeroOrOne " + t).attr("refX", 30).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("orient", "auto");
  s.append("circle").attr("fill", "white").attr("cx", 9).attr("cy", 9).attr("r", 6), s.append("path").attr("d", "M21,0 L21,18");
}, "zero_or_one"), YS = /* @__PURE__ */ p((e, t, r) => {
  e.append("defs").append("marker").attr("id", r + "_" + t + "-oneOrMoreStart").attr("class", "marker oneOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("orient", "auto").append("path").attr("d", "M0,18 Q 18,0 36,18 Q 18,36 0,18 M42,9 L42,27"), e.append("defs").append("marker").attr("id", r + "_" + t + "-oneOrMoreEnd").attr("class", "marker oneOrMore " + t).attr("refX", 27).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("orient", "auto").append("path").attr("d", "M3,9 L3,27 M9,18 Q27,0 45,18 Q27,36 9,18");
}, "one_or_more"), GS = /* @__PURE__ */ p((e, t, r) => {
  const i = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrMoreStart").attr("class", "marker zeroOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("orient", "auto");
  i.append("circle").attr("fill", "white").attr("cx", 48).attr("cy", 18).attr("r", 6), i.append("path").attr("d", "M0,18 Q18,0 36,18 Q18,36 0,18");
  const s = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrMoreEnd").attr("class", "marker zeroOrMore " + t).attr("refX", 39).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("orient", "auto");
  s.append("circle").attr("fill", "white").attr("cx", 9).attr("cy", 18).attr("r", 6), s.append("path").attr("d", "M21,18 Q39,0 57,18 Q39,36 21,18");
}, "zero_or_more"), XS = /* @__PURE__ */ p((e, t, r) => {
  const i = Qt(), { themeVariables: s } = i, { strokeWidth: o } = s;
  e.append("defs").append("marker").attr("id", r + "_" + t + "-onlyOneStart").attr("class", "marker onlyOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M9,0 L9,18 M15,0 L15,18").attr("stroke-width", `${o}`), e.append("defs").append("marker").attr("id", r + "_" + t + "-onlyOneEnd").attr("class", "marker onlyOne " + t).attr("refX", 18).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M3,0 L3,18 M9,0 L9,18").attr("stroke-width", `${o}`);
}, "only_one_neo"), VS = /* @__PURE__ */ p((e, t, r) => {
  const i = Qt(), { themeVariables: s } = i, { strokeWidth: o, mainBkg: a } = s, n = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrOneStart").attr("class", "marker zeroOrOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse");
  n.append("circle").attr("fill", a ?? "white").attr("cx", 21).attr("cy", 9).attr("stroke-width", `${o}`).attr("r", 6), n.append("path").attr("d", "M9,0 L9,18").attr("stroke-width", `${o}`);
  const l = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrOneEnd").attr("class", "marker zeroOrOne " + t).attr("refX", 30).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto");
  l.append("circle").attr("fill", a ?? "white").attr("cx", 9).attr("cy", 9).attr("stroke-width", `${o}`).attr("r", 6), l.append("path").attr("d", "M21,0 L21,18").attr("stroke-width", `${o}`);
}, "zero_or_one_neo"), KS = /* @__PURE__ */ p((e, t, r) => {
  const i = Qt(), { themeVariables: s } = i, { strokeWidth: o } = s;
  e.append("defs").append("marker").attr("id", r + "_" + t + "-oneOrMoreStart").attr("class", "marker oneOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M0,18 Q 18,0 36,18 Q 18,36 0,18 M42,9 L42,27").attr("stroke-width", `${o}`), e.append("defs").append("marker").attr("id", r + "_" + t + "-oneOrMoreEnd").attr("class", "marker oneOrMore " + t).attr("refX", 27).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto").append("path").attr("d", "M3,9 L3,27 M9,18 Q27,0 45,18 Q27,36 9,18").attr("stroke-width", `${o}`);
}, "one_or_more_neo"), ZS = /* @__PURE__ */ p((e, t, r) => {
  const i = Qt(), { themeVariables: s } = i, { strokeWidth: o, mainBkg: a } = s, n = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrMoreStart").attr("class", "marker zeroOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto");
  n.append("circle").attr("fill", a ?? "white").attr("cx", 45.5).attr("cy", 18).attr("r", 6).attr("stroke-width", `${o}`), n.append("path").attr("d", "M0,18 Q18,0 36,18 Q18,36 0,18").attr("stroke-width", `${o}`);
  const l = e.append("defs").append("marker").attr("id", r + "_" + t + "-zeroOrMoreEnd").attr("class", "marker zeroOrMore " + t).attr("refX", 39).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse");
  l.append("circle").attr("fill", a ?? "white").attr("cx", 11).attr("cy", 18).attr("r", 6).attr("stroke-width", `${o}`), l.append("path").attr("d", "M21,18 Q39,0 57,18 Q39,36 21,18").attr("stroke-width", `${o}`);
}, "zero_or_more_neo"), QS = /* @__PURE__ */ p((e, t, r) => {
  e.append("defs").append("marker").attr("id", r + "_" + t + "-requirement_arrowEnd").attr("refX", 20).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").append("path").attr(
    "d",
    `M0,0
      L20,10
      M20,10
      L0,20`
  );
}, "requirement_arrow"), JS = /* @__PURE__ */ p((e, t, r) => {
  const i = Qt(), { themeVariables: s } = i, { strokeWidth: o } = s;
  e.append("defs").append("marker").attr("id", r + "_" + t + "-requirement_arrowEnd").attr("refX", 20).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").attr("stroke-width", `${o}`).attr("viewBox", "0 0 25 20").append("path").attr(
    "d",
    `M0,0
      L20,10
      M20,10
      L0,20`
  ).attr("stroke-linejoin", "miter");
}, "requirement_arrow_neo"), tw = /* @__PURE__ */ p((e, t, r) => {
  const i = e.append("defs").append("marker").attr("id", r + "_" + t + "-requirement_containsStart").attr("refX", 0).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").append("g");
  i.append("circle").attr("cx", 10).attr("cy", 10).attr("r", 9).attr("fill", "none"), i.append("line").attr("x1", 1).attr("x2", 19).attr("y1", 10).attr("y2", 10), i.append("line").attr("y1", 1).attr("y2", 19).attr("x1", 10).attr("x2", 10);
}, "requirement_contains"), ew = /* @__PURE__ */ p((e, t, r) => {
  const i = Qt(), { themeVariables: s } = i, { strokeWidth: o } = s, a = e.append("defs").append("marker").attr("id", r + "_" + t + "-requirement_containsStart").attr("refX", 0).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("g");
  a.append("circle").attr("cx", 10).attr("cy", 10).attr("r", 9).attr("fill", "none"), a.append("line").attr("x1", 1).attr("x2", 19).attr("y1", 10).attr("y2", 10), a.append("line").attr("y1", 1).attr("y2", 19).attr("x1", 10).attr("x2", 10), a.selectAll("*").attr("stroke-width", `${o}`);
}, "requirement_contains_neo"), rw = {
  extension: OS,
  composition: DS,
  aggregation: PS,
  dependency: IS,
  lollipop: RS,
  point: NS,
  circle: qS,
  cross: zS,
  barb: WS,
  barbNeo: HS,
  only_one: jS,
  zero_or_one: US,
  one_or_more: YS,
  zero_or_more: GS,
  only_one_neo: XS,
  zero_or_one_neo: VS,
  one_or_more_neo: KS,
  zero_or_more_neo: ZS,
  requirement_arrow: QS,
  requirement_contains: tw,
  requirement_arrow_neo: JS,
  requirement_contains_neo: ew
}, um = $S, dm = typeof global == "object" && global && global.Object === Object && global, iw = typeof self == "object" && self && self.Object === Object && self, Tr = dm || iw || Function("return this")(), or = Tr.Symbol, fm = Object.prototype, sw = fm.hasOwnProperty, ow = fm.toString, Cs = or ? or.toStringTag : void 0;
function aw(e) {
  var t = sw.call(e, Cs), r = e[Cs];
  try {
    e[Cs] = void 0;
    var i = !0;
  } catch {
  }
  var s = ow.call(e);
  return i && (t ? e[Cs] = r : delete e[Cs]), s;
}
var nw = Object.prototype, lw = nw.toString;
function hw(e) {
  return lw.call(e);
}
var cw = "[object Null]", uw = "[object Undefined]", xu = or ? or.toStringTag : void 0;
function ss(e) {
  return e == null ? e === void 0 ? uw : cw : xu && xu in Object(e) ? aw(e) : hw(e);
}
function li(e) {
  return e != null && typeof e == "object";
}
var dw = "[object Symbol]";
function Kl(e) {
  return typeof e == "symbol" || li(e) && ss(e) == dw;
}
function pm(e, t) {
  for (var r = -1, i = e == null ? 0 : e.length, s = Array(i); ++r < i; )
    s[r] = t(e[r], r, e);
  return s;
}
var Ee = Array.isArray, bu = or ? or.prototype : void 0, ku = bu ? bu.toString : void 0;
function gm(e) {
  if (typeof e == "string")
    return e;
  if (Ee(e))
    return pm(e, gm) + "";
  if (Kl(e))
    return ku ? ku.call(e) : "";
  var t = e + "";
  return t == "0" && 1 / e == -1 / 0 ? "-0" : t;
}
function Zl(e) {
  var t = typeof e;
  return e != null && (t == "object" || t == "function");
}
function da(e) {
  return e;
}
var fw = "[object AsyncFunction]", pw = "[object Function]", gw = "[object GeneratorFunction]", mw = "[object Proxy]";
function Zo(e) {
  if (!Zl(e))
    return !1;
  var t = ss(e);
  return t == pw || t == gw || t == fw || t == mw;
}
var Ka = Tr["__core-js_shared__"], Tu = (function() {
  var e = /[^.]+$/.exec(Ka && Ka.keys && Ka.keys.IE_PROTO || "");
  return e ? "Symbol(src)_1." + e : "";
})();
function yw(e) {
  return !!Tu && Tu in e;
}
var Cw = Function.prototype, xw = Cw.toString;
function fi(e) {
  if (e != null) {
    try {
      return xw.call(e);
    } catch {
    }
    try {
      return e + "";
    } catch {
    }
  }
  return "";
}
var bw = /[\\^$.*+?()[\]{}|]/g, kw = /^\[object .+?Constructor\]$/, Tw = Function.prototype, Sw = Object.prototype, ww = Tw.toString, _w = Sw.hasOwnProperty, Bw = RegExp(
  "^" + ww.call(_w).replace(bw, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
);
function vw(e) {
  if (!Zl(e) || yw(e))
    return !1;
  var t = Zo(e) ? Bw : kw;
  return t.test(fi(e));
}
function Lw(e, t) {
  return e?.[t];
}
function pi(e, t) {
  var r = Lw(e, t);
  return vw(r) ? r : void 0;
}
var Qn = pi(Tr, "WeakMap");
function Fw(e, t, r) {
  switch (r.length) {
    case 0:
      return e.call(t);
    case 1:
      return e.call(t, r[0]);
    case 2:
      return e.call(t, r[0], r[1]);
    case 3:
      return e.call(t, r[0], r[1], r[2]);
  }
  return e.apply(t, r);
}
function Aw() {
}
var Ew = 800, Mw = 16, $w = Date.now;
function Ow(e) {
  var t = 0, r = 0;
  return function() {
    var i = $w(), s = Mw - (i - r);
    if (r = i, s > 0) {
      if (++t >= Ew)
        return arguments[0];
    } else
      t = 0;
    return e.apply(void 0, arguments);
  };
}
function Bs(e) {
  return function() {
    return e;
  };
}
var Su = (function() {
  try {
    var e = pi(Object, "defineProperty");
    return e({}, "", {}), e;
  } catch {
  }
})(), Dw = Su ? function(e, t) {
  return Su(e, "toString", {
    configurable: !0,
    enumerable: !1,
    value: Bs(t),
    writable: !0
  });
} : da, Pw = Ow(Dw);
function Iw(e, t) {
  for (var r = -1, i = e == null ? 0 : e.length; ++r < i && t(e[r], r, e) !== !1; )
    ;
  return e;
}
function Rw(e, t, r, i) {
  for (var s = e.length, o = r + -1; ++o < s; )
    if (t(e[o], o, e))
      return o;
  return -1;
}
function Nw(e) {
  return e !== e;
}
function qw(e, t, r) {
  for (var i = r - 1, s = e.length; ++i < s; )
    if (e[i] === t)
      return i;
  return -1;
}
function zw(e, t, r) {
  return t === t ? qw(e, t, r) : Rw(e, Nw, r);
}
function Ww(e, t) {
  var r = e == null ? 0 : e.length;
  return !!r && zw(e, t, 0) > -1;
}
var Hw = 9007199254740991, jw = /^(?:0|[1-9]\d*)$/;
function mm(e, t) {
  var r = typeof e;
  return t = t ?? Hw, !!t && (r == "number" || r != "symbol" && jw.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
function ym(e, t) {
  return e === t || e !== e && t !== t;
}
var wu = Math.max;
function Uw(e, t, r) {
  return t = wu(t === void 0 ? e.length - 1 : t, 0), function() {
    for (var i = arguments, s = -1, o = wu(i.length - t, 0), a = Array(o); ++s < o; )
      a[s] = i[t + s];
    s = -1;
    for (var n = Array(t + 1); ++s < t; )
      n[s] = i[s];
    return n[t] = r(a), Fw(e, this, n);
  };
}
function Yw(e, t) {
  return Pw(Uw(e, t, da), e + "");
}
var Gw = 9007199254740991;
function Ql(e) {
  return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Gw;
}
function fa(e) {
  return e != null && Ql(e.length) && !Zo(e);
}
var Xw = Object.prototype;
function Cm(e) {
  var t = e && e.constructor, r = typeof t == "function" && t.prototype || Xw;
  return e === r;
}
function Vw(e, t) {
  for (var r = -1, i = Array(e); ++r < e; )
    i[r] = t(r);
  return i;
}
var Kw = "[object Arguments]";
function _u(e) {
  return li(e) && ss(e) == Kw;
}
var xm = Object.prototype, Zw = xm.hasOwnProperty, Qw = xm.propertyIsEnumerable, pa = _u(/* @__PURE__ */ (function() {
  return arguments;
})()) ? _u : function(e) {
  return li(e) && Zw.call(e, "callee") && !Qw.call(e, "callee");
};
function Jw() {
  return !1;
}
var bm = typeof exports == "object" && exports && !exports.nodeType && exports, Bu = bm && typeof module == "object" && module && !module.nodeType && module, t_ = Bu && Bu.exports === bm, vu = t_ ? Tr.Buffer : void 0, e_ = vu ? vu.isBuffer : void 0, Qo = e_ || Jw, r_ = "[object Arguments]", i_ = "[object Array]", s_ = "[object Boolean]", o_ = "[object Date]", a_ = "[object Error]", n_ = "[object Function]", l_ = "[object Map]", h_ = "[object Number]", c_ = "[object Object]", u_ = "[object RegExp]", d_ = "[object Set]", f_ = "[object String]", p_ = "[object WeakMap]", g_ = "[object ArrayBuffer]", m_ = "[object DataView]", y_ = "[object Float32Array]", C_ = "[object Float64Array]", x_ = "[object Int8Array]", b_ = "[object Int16Array]", k_ = "[object Int32Array]", T_ = "[object Uint8Array]", S_ = "[object Uint8ClampedArray]", w_ = "[object Uint16Array]", __ = "[object Uint32Array]", Kt = {};
Kt[y_] = Kt[C_] = Kt[x_] = Kt[b_] = Kt[k_] = Kt[T_] = Kt[S_] = Kt[w_] = Kt[__] = !0;
Kt[r_] = Kt[i_] = Kt[g_] = Kt[s_] = Kt[m_] = Kt[o_] = Kt[a_] = Kt[n_] = Kt[l_] = Kt[h_] = Kt[c_] = Kt[u_] = Kt[d_] = Kt[f_] = Kt[p_] = !1;
function B_(e) {
  return li(e) && Ql(e.length) && !!Kt[ss(e)];
}
function v_(e) {
  return function(t) {
    return e(t);
  };
}
var km = typeof exports == "object" && exports && !exports.nodeType && exports, Os = km && typeof module == "object" && module && !module.nodeType && module, L_ = Os && Os.exports === km, Za = L_ && dm.process, Lu = (function() {
  try {
    var e = Os && Os.require && Os.require("util").types;
    return e || Za && Za.binding && Za.binding("util");
  } catch {
  }
})(), Fu = Lu && Lu.isTypedArray, Jl = Fu ? v_(Fu) : B_, F_ = Object.prototype, A_ = F_.hasOwnProperty;
function E_(e, t) {
  var r = Ee(e), i = !r && pa(e), s = !r && !i && Qo(e), o = !r && !i && !s && Jl(e), a = r || i || s || o, n = a ? Vw(e.length, String) : [], l = n.length;
  for (var c in e)
    (t || A_.call(e, c)) && !(a && // Safari 9 has enumerable `arguments.length` in strict mode.
    (c == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
    s && (c == "offset" || c == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
    o && (c == "buffer" || c == "byteLength" || c == "byteOffset") || // Skip index properties.
    mm(c, l))) && n.push(c);
  return n;
}
function M_(e, t) {
  return function(r) {
    return e(t(r));
  };
}
var $_ = M_(Object.keys, Object), O_ = Object.prototype, D_ = O_.hasOwnProperty;
function Tm(e) {
  if (!Cm(e))
    return $_(e);
  var t = [];
  for (var r in Object(e))
    D_.call(e, r) && r != "constructor" && t.push(r);
  return t;
}
function rr(e) {
  return fa(e) ? E_(e) : Tm(e);
}
var P_ = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, I_ = /^\w*$/;
function th(e, t) {
  if (Ee(e))
    return !1;
  var r = typeof e;
  return r == "number" || r == "symbol" || r == "boolean" || e == null || Kl(e) ? !0 : I_.test(e) || !P_.test(e) || t != null && e in Object(t);
}
var Rs = pi(Object, "create");
function R_() {
  this.__data__ = Rs ? Rs(null) : {}, this.size = 0;
}
function N_(e) {
  var t = this.has(e) && delete this.__data__[e];
  return this.size -= t ? 1 : 0, t;
}
var q_ = "__lodash_hash_undefined__", z_ = Object.prototype, W_ = z_.hasOwnProperty;
function H_(e) {
  var t = this.__data__;
  if (Rs) {
    var r = t[e];
    return r === q_ ? void 0 : r;
  }
  return W_.call(t, e) ? t[e] : void 0;
}
var j_ = Object.prototype, U_ = j_.hasOwnProperty;
function Y_(e) {
  var t = this.__data__;
  return Rs ? t[e] !== void 0 : U_.call(t, e);
}
var G_ = "__lodash_hash_undefined__";
function X_(e, t) {
  var r = this.__data__;
  return this.size += this.has(e) ? 0 : 1, r[e] = Rs && t === void 0 ? G_ : t, this;
}
function hi(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.clear(); ++t < r; ) {
    var i = e[t];
    this.set(i[0], i[1]);
  }
}
hi.prototype.clear = R_;
hi.prototype.delete = N_;
hi.prototype.get = H_;
hi.prototype.has = Y_;
hi.prototype.set = X_;
function V_() {
  this.__data__ = [], this.size = 0;
}
function ga(e, t) {
  for (var r = e.length; r--; )
    if (ym(e[r][0], t))
      return r;
  return -1;
}
var K_ = Array.prototype, Z_ = K_.splice;
function Q_(e) {
  var t = this.__data__, r = ga(t, e);
  if (r < 0)
    return !1;
  var i = t.length - 1;
  return r == i ? t.pop() : Z_.call(t, r, 1), --this.size, !0;
}
function J_(e) {
  var t = this.__data__, r = ga(t, e);
  return r < 0 ? void 0 : t[r][1];
}
function tB(e) {
  return ga(this.__data__, e) > -1;
}
function eB(e, t) {
  var r = this.__data__, i = ga(r, e);
  return i < 0 ? (++this.size, r.push([e, t])) : r[i][1] = t, this;
}
function Sr(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.clear(); ++t < r; ) {
    var i = e[t];
    this.set(i[0], i[1]);
  }
}
Sr.prototype.clear = V_;
Sr.prototype.delete = Q_;
Sr.prototype.get = J_;
Sr.prototype.has = tB;
Sr.prototype.set = eB;
var Ns = pi(Tr, "Map");
function rB() {
  this.size = 0, this.__data__ = {
    hash: new hi(),
    map: new (Ns || Sr)(),
    string: new hi()
  };
}
function iB(e) {
  var t = typeof e;
  return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
function ma(e, t) {
  var r = e.__data__;
  return iB(t) ? r[typeof t == "string" ? "string" : "hash"] : r.map;
}
function sB(e) {
  var t = ma(this, e).delete(e);
  return this.size -= t ? 1 : 0, t;
}
function oB(e) {
  return ma(this, e).get(e);
}
function aB(e) {
  return ma(this, e).has(e);
}
function nB(e, t) {
  var r = ma(this, e), i = r.size;
  return r.set(e, t), this.size += r.size == i ? 0 : 1, this;
}
function wr(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.clear(); ++t < r; ) {
    var i = e[t];
    this.set(i[0], i[1]);
  }
}
wr.prototype.clear = rB;
wr.prototype.delete = sB;
wr.prototype.get = oB;
wr.prototype.has = aB;
wr.prototype.set = nB;
var lB = "Expected a function";
function eh(e, t) {
  if (typeof e != "function" || t != null && typeof t != "function")
    throw new TypeError(lB);
  var r = function() {
    var i = arguments, s = t ? t.apply(this, i) : i[0], o = r.cache;
    if (o.has(s))
      return o.get(s);
    var a = e.apply(this, i);
    return r.cache = o.set(s, a) || o, a;
  };
  return r.cache = new (eh.Cache || wr)(), r;
}
eh.Cache = wr;
var hB = 500;
function cB(e) {
  var t = eh(e, function(i) {
    return r.size === hB && r.clear(), i;
  }), r = t.cache;
  return t;
}
var uB = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, dB = /\\(\\)?/g, fB = cB(function(e) {
  var t = [];
  return e.charCodeAt(0) === 46 && t.push(""), e.replace(uB, function(r, i, s, o) {
    t.push(s ? o.replace(dB, "$1") : i || r);
  }), t;
});
function pB(e) {
  return e == null ? "" : gm(e);
}
function Sm(e, t) {
  return Ee(e) ? e : th(e, t) ? [e] : fB(pB(e));
}
function ya(e) {
  if (typeof e == "string" || Kl(e))
    return e;
  var t = e + "";
  return t == "0" && 1 / e == -1 / 0 ? "-0" : t;
}
function wm(e, t) {
  t = Sm(t, e);
  for (var r = 0, i = t.length; e != null && r < i; )
    e = e[ya(t[r++])];
  return r && r == i ? e : void 0;
}
function gB(e, t, r) {
  var i = e == null ? void 0 : wm(e, t);
  return i === void 0 ? r : i;
}
function _m(e, t) {
  for (var r = -1, i = t.length, s = e.length; ++r < i; )
    e[s + r] = t[r];
  return e;
}
var Au = or ? or.isConcatSpreadable : void 0;
function mB(e) {
  return Ee(e) || pa(e) || !!(Au && e && e[Au]);
}
function yB(e, t, r, i, s) {
  var o = -1, a = e.length;
  for (r || (r = mB), s || (s = []); ++o < a; ) {
    var n = e[o];
    r(n) ? _m(s, n) : i || (s[s.length] = n);
  }
  return s;
}
function CB(e, t, r, i) {
  var s = -1, o = e == null ? 0 : e.length;
  for (i && o && (r = e[++s]); ++s < o; )
    r = t(r, e[s], s, e);
  return r;
}
function xB() {
  this.__data__ = new Sr(), this.size = 0;
}
function bB(e) {
  var t = this.__data__, r = t.delete(e);
  return this.size = t.size, r;
}
function kB(e) {
  return this.__data__.get(e);
}
function TB(e) {
  return this.__data__.has(e);
}
var SB = 200;
function wB(e, t) {
  var r = this.__data__;
  if (r instanceof Sr) {
    var i = r.__data__;
    if (!Ns || i.length < SB - 1)
      return i.push([e, t]), this.size = ++r.size, this;
    r = this.__data__ = new wr(i);
  }
  return r.set(e, t), this.size = r.size, this;
}
function xr(e) {
  var t = this.__data__ = new Sr(e);
  this.size = t.size;
}
xr.prototype.clear = xB;
xr.prototype.delete = bB;
xr.prototype.get = kB;
xr.prototype.has = TB;
xr.prototype.set = wB;
function Bm(e, t) {
  for (var r = -1, i = e == null ? 0 : e.length, s = 0, o = []; ++r < i; ) {
    var a = e[r];
    t(a, r, e) && (o[s++] = a);
  }
  return o;
}
function _B() {
  return [];
}
var BB = Object.prototype, vB = BB.propertyIsEnumerable, Eu = Object.getOwnPropertySymbols, LB = Eu ? function(e) {
  return e == null ? [] : (e = Object(e), Bm(Eu(e), function(t) {
    return vB.call(e, t);
  }));
} : _B;
function FB(e, t, r) {
  var i = t(e);
  return Ee(e) ? i : _m(i, r(e));
}
function Mu(e) {
  return FB(e, rr, LB);
}
var Jn = pi(Tr, "DataView"), tl = pi(Tr, "Promise"), Oi = pi(Tr, "Set"), $u = "[object Map]", AB = "[object Object]", Ou = "[object Promise]", Du = "[object Set]", Pu = "[object WeakMap]", Iu = "[object DataView]", EB = fi(Jn), MB = fi(Ns), $B = fi(tl), OB = fi(Oi), DB = fi(Qn), Qr = ss;
(Jn && Qr(new Jn(new ArrayBuffer(1))) != Iu || Ns && Qr(new Ns()) != $u || tl && Qr(tl.resolve()) != Ou || Oi && Qr(new Oi()) != Du || Qn && Qr(new Qn()) != Pu) && (Qr = function(e) {
  var t = ss(e), r = t == AB ? e.constructor : void 0, i = r ? fi(r) : "";
  if (i)
    switch (i) {
      case EB:
        return Iu;
      case MB:
        return $u;
      case $B:
        return Ou;
      case OB:
        return Du;
      case DB:
        return Pu;
    }
  return t;
});
const el = Qr;
var Ru = Tr.Uint8Array, PB = "__lodash_hash_undefined__";
function IB(e) {
  return this.__data__.set(e, PB), this;
}
function RB(e) {
  return this.__data__.has(e);
}
function qs(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.__data__ = new wr(); ++t < r; )
    this.add(e[t]);
}
qs.prototype.add = qs.prototype.push = IB;
qs.prototype.has = RB;
function NB(e, t) {
  for (var r = -1, i = e == null ? 0 : e.length; ++r < i; )
    if (t(e[r], r, e))
      return !0;
  return !1;
}
function vm(e, t) {
  return e.has(t);
}
var qB = 1, zB = 2;
function Lm(e, t, r, i, s, o) {
  var a = r & qB, n = e.length, l = t.length;
  if (n != l && !(a && l > n))
    return !1;
  var c = o.get(e), h = o.get(t);
  if (c && h)
    return c == t && h == e;
  var u = -1, d = !0, f = r & zB ? new qs() : void 0;
  for (o.set(e, t), o.set(t, e); ++u < n; ) {
    var m = e[u], y = t[u];
    if (i)
      var C = a ? i(y, m, u, t, e, o) : i(m, y, u, e, t, o);
    if (C !== void 0) {
      if (C)
        continue;
      d = !1;
      break;
    }
    if (f) {
      if (!NB(t, function(x, b) {
        if (!vm(f, b) && (m === x || s(m, x, r, i, o)))
          return f.push(b);
      })) {
        d = !1;
        break;
      }
    } else if (!(m === y || s(m, y, r, i, o))) {
      d = !1;
      break;
    }
  }
  return o.delete(e), o.delete(t), d;
}
function WB(e) {
  var t = -1, r = Array(e.size);
  return e.forEach(function(i, s) {
    r[++t] = [s, i];
  }), r;
}
function rh(e) {
  var t = -1, r = Array(e.size);
  return e.forEach(function(i) {
    r[++t] = i;
  }), r;
}
var HB = 1, jB = 2, UB = "[object Boolean]", YB = "[object Date]", GB = "[object Error]", XB = "[object Map]", VB = "[object Number]", KB = "[object RegExp]", ZB = "[object Set]", QB = "[object String]", JB = "[object Symbol]", tv = "[object ArrayBuffer]", ev = "[object DataView]", Nu = or ? or.prototype : void 0, Qa = Nu ? Nu.valueOf : void 0;
function rv(e, t, r, i, s, o, a) {
  switch (r) {
    case ev:
      if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset)
        return !1;
      e = e.buffer, t = t.buffer;
    case tv:
      return !(e.byteLength != t.byteLength || !o(new Ru(e), new Ru(t)));
    case UB:
    case YB:
    case VB:
      return ym(+e, +t);
    case GB:
      return e.name == t.name && e.message == t.message;
    case KB:
    case QB:
      return e == t + "";
    case XB:
      var n = WB;
    case ZB:
      var l = i & HB;
      if (n || (n = rh), e.size != t.size && !l)
        return !1;
      var c = a.get(e);
      if (c)
        return c == t;
      i |= jB, a.set(e, t);
      var h = Lm(n(e), n(t), i, s, o, a);
      return a.delete(e), h;
    case JB:
      if (Qa)
        return Qa.call(e) == Qa.call(t);
  }
  return !1;
}
var iv = 1, sv = Object.prototype, ov = sv.hasOwnProperty;
function av(e, t, r, i, s, o) {
  var a = r & iv, n = Mu(e), l = n.length, c = Mu(t), h = c.length;
  if (l != h && !a)
    return !1;
  for (var u = l; u--; ) {
    var d = n[u];
    if (!(a ? d in t : ov.call(t, d)))
      return !1;
  }
  var f = o.get(e), m = o.get(t);
  if (f && m)
    return f == t && m == e;
  var y = !0;
  o.set(e, t), o.set(t, e);
  for (var C = a; ++u < l; ) {
    d = n[u];
    var x = e[d], b = t[d];
    if (i)
      var T = a ? i(b, x, d, t, e, o) : i(x, b, d, e, t, o);
    if (!(T === void 0 ? x === b || s(x, b, r, i, o) : T)) {
      y = !1;
      break;
    }
    C || (C = d == "constructor");
  }
  if (y && !C) {
    var _ = e.constructor, B = t.constructor;
    _ != B && "constructor" in e && "constructor" in t && !(typeof _ == "function" && _ instanceof _ && typeof B == "function" && B instanceof B) && (y = !1);
  }
  return o.delete(e), o.delete(t), y;
}
var nv = 1, qu = "[object Arguments]", zu = "[object Array]", go = "[object Object]", lv = Object.prototype, Wu = lv.hasOwnProperty;
function hv(e, t, r, i, s, o) {
  var a = Ee(e), n = Ee(t), l = a ? zu : el(e), c = n ? zu : el(t);
  l = l == qu ? go : l, c = c == qu ? go : c;
  var h = l == go, u = c == go, d = l == c;
  if (d && Qo(e)) {
    if (!Qo(t))
      return !1;
    a = !0, h = !1;
  }
  if (d && !h)
    return o || (o = new xr()), a || Jl(e) ? Lm(e, t, r, i, s, o) : rv(e, t, l, r, i, s, o);
  if (!(r & nv)) {
    var f = h && Wu.call(e, "__wrapped__"), m = u && Wu.call(t, "__wrapped__");
    if (f || m) {
      var y = f ? e.value() : e, C = m ? t.value() : t;
      return o || (o = new xr()), s(y, C, r, i, o);
    }
  }
  return d ? (o || (o = new xr()), av(e, t, r, i, s, o)) : !1;
}
function ih(e, t, r, i, s) {
  return e === t ? !0 : e == null || t == null || !li(e) && !li(t) ? e !== e && t !== t : hv(e, t, r, i, ih, s);
}
var cv = 1, uv = 2;
function dv(e, t, r, i) {
  var s = r.length, o = s;
  if (e == null)
    return !o;
  for (e = Object(e); s--; ) {
    var a = r[s];
    if (a[2] ? a[1] !== e[a[0]] : !(a[0] in e))
      return !1;
  }
  for (; ++s < o; ) {
    a = r[s];
    var n = a[0], l = e[n], c = a[1];
    if (a[2]) {
      if (l === void 0 && !(n in e))
        return !1;
    } else {
      var h = new xr(), u;
      if (!(u === void 0 ? ih(c, l, cv | uv, i, h) : u))
        return !1;
    }
  }
  return !0;
}
function Fm(e) {
  return e === e && !Zl(e);
}
function fv(e) {
  for (var t = rr(e), r = t.length; r--; ) {
    var i = t[r], s = e[i];
    t[r] = [i, s, Fm(s)];
  }
  return t;
}
function Am(e, t) {
  return function(r) {
    return r == null ? !1 : r[e] === t && (t !== void 0 || e in Object(r));
  };
}
function pv(e) {
  var t = fv(e);
  return t.length == 1 && t[0][2] ? Am(t[0][0], t[0][1]) : function(r) {
    return r === e || dv(r, e, t);
  };
}
function gv(e, t) {
  return e != null && t in Object(e);
}
function mv(e, t, r) {
  t = Sm(t, e);
  for (var i = -1, s = t.length, o = !1; ++i < s; ) {
    var a = ya(t[i]);
    if (!(o = e != null && r(e, a)))
      break;
    e = e[a];
  }
  return o || ++i != s ? o : (s = e == null ? 0 : e.length, !!s && Ql(s) && mm(a, s) && (Ee(e) || pa(e)));
}
function yv(e, t) {
  return e != null && mv(e, t, gv);
}
var Cv = 1, xv = 2;
function bv(e, t) {
  return th(e) && Fm(t) ? Am(ya(e), t) : function(r) {
    var i = gB(r, e);
    return i === void 0 && i === t ? yv(r, e) : ih(t, i, Cv | xv);
  };
}
function kv(e) {
  return function(t) {
    return t?.[e];
  };
}
function Tv(e) {
  return function(t) {
    return wm(t, e);
  };
}
function Sv(e) {
  return th(e) ? kv(ya(e)) : Tv(e);
}
function Em(e) {
  return typeof e == "function" ? e : e == null ? da : typeof e == "object" ? Ee(e) ? bv(e[0], e[1]) : pv(e) : Sv(e);
}
function wv(e) {
  return function(t, r, i) {
    for (var s = -1, o = Object(t), a = i(t), n = a.length; n--; ) {
      var l = a[++s];
      if (r(o[l], l, o) === !1)
        break;
    }
    return t;
  };
}
var _v = wv();
function Bv(e, t) {
  return e && _v(e, t, rr);
}
function vv(e, t) {
  return function(r, i) {
    if (r == null)
      return r;
    if (!fa(r))
      return e(r, i);
    for (var s = r.length, o = -1, a = Object(r); ++o < s && i(a[o], o, a) !== !1; )
      ;
    return r;
  };
}
var sh = vv(Bv);
function Lv(e) {
  return li(e) && fa(e);
}
function Fv(e) {
  return typeof e == "function" ? e : da;
}
function Xr(e, t) {
  var r = Ee(e) ? Iw : sh;
  return r(e, Fv(t));
}
function Av(e, t) {
  var r = [];
  return sh(e, function(i, s, o) {
    t(i, s, o) && r.push(i);
  }), r;
}
function mo(e, t) {
  var r = Ee(e) ? Bm : Av;
  return r(e, Em(t));
}
function Ev(e, t) {
  return pm(t, function(r) {
    return e[r];
  });
}
function Ja(e) {
  return e == null ? [] : Ev(e, rr(e));
}
var Mv = "[object Map]", $v = "[object Set]", Ov = Object.prototype, Dv = Ov.hasOwnProperty;
function Hu(e) {
  if (e == null)
    return !0;
  if (fa(e) && (Ee(e) || typeof e == "string" || typeof e.splice == "function" || Qo(e) || Jl(e) || pa(e)))
    return !e.length;
  var t = el(e);
  if (t == Mv || t == $v)
    return !e.size;
  if (Cm(e))
    return !Tm(e).length;
  for (var r in e)
    if (Dv.call(e, r))
      return !1;
  return !0;
}
function Fi(e) {
  return e === void 0;
}
function Pv(e, t, r, i, s) {
  return s(e, function(o, a, n) {
    r = i ? (i = !1, o) : t(r, o, a, n);
  }), r;
}
function Iv(e, t, r) {
  var i = Ee(e) ? CB : Pv, s = arguments.length < 3;
  return i(e, Em(t), r, s, sh);
}
var Rv = 1 / 0, Nv = Oi && 1 / rh(new Oi([, -0]))[1] == Rv ? function(e) {
  return new Oi(e);
} : Aw, qv = 200;
function zv(e, t, r) {
  var i = -1, s = Ww, o = e.length, a = !0, n = [], l = n;
  if (o >= qv) {
    var c = Nv(e);
    if (c)
      return rh(c);
    a = !1, s = vm, l = new qs();
  } else
    l = n;
  t:
    for (; ++i < o; ) {
      var h = e[i], u = h;
      if (h = h !== 0 ? h : 0, a && u === u) {
        for (var d = l.length; d--; )
          if (l[d] === u)
            continue t;
        n.push(h);
      } else s(l, u, r) || (l !== n && l.push(u), n.push(h));
    }
  return n;
}
var Wv = Yw(function(e) {
  return zv(yB(e, 1, Lv, !0));
}), Hv = "\0", Vr = "\0", ju = "";
class Ca {
  /**
   * @param {GraphOptions} [opts] - Graph options.
   */
  constructor(t = {}) {
    this._isDirected = Object.prototype.hasOwnProperty.call(t, "directed") ? t.directed : !0, this._isMultigraph = Object.prototype.hasOwnProperty.call(t, "multigraph") ? t.multigraph : !1, this._isCompound = Object.prototype.hasOwnProperty.call(t, "compound") ? t.compound : !1, this._label = void 0, this._defaultNodeLabelFn = Bs(void 0), this._defaultEdgeLabelFn = Bs(void 0), this._nodes = {}, this._isCompound && (this._parent = {}, this._children = {}, this._children[Vr] = {}), this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {};
  }
  /* === Graph functions ========= */
  /**
   *
   * @returns {boolean} `true` if the graph is [directed](https://en.wikipedia.org/wiki/Directed_graph).
   * A directed graph treats the order of nodes in an edge as significant whereas an
   * [undirected](https://en.wikipedia.org/wiki/Graph_(mathematics)#Undirected_graph)
   * graph does not.
   * This example demonstrates the difference:
   *
   * @example
   *
   * ```js
   * var directed = new Graph({ directed: true });
   * directed.setEdge("a", "b", "my-label");
   * directed.edge("a", "b"); // returns "my-label"
   * directed.edge("b", "a"); // returns undefined
   *
   * var undirected = new Graph({ directed: false });
   * undirected.setEdge("a", "b", "my-label");
   * undirected.edge("a", "b"); // returns "my-label"
   * undirected.edge("b", "a"); // returns "my-label"
   * ```
   */
  isDirected() {
    return this._isDirected;
  }
  /**
   * @returns {boolean} `true` if the graph is a multigraph.
   */
  isMultigraph() {
    return this._isMultigraph;
  }
  /**
   * @returns {boolean} `true` if the graph is compound.
   */
  isCompound() {
    return this._isCompound;
  }
  /**
   * Sets the label for the graph to `label`.
   *
   * @param {GraphLabel} label - Label for the graph.
   * @returns {this}
   */
  setGraph(t) {
    return this._label = t, this;
  }
  /**
   * @returns {GraphLabel | undefined} the currently assigned label for the graph.
   * If no label has been assigned, returns `undefined`.
   *
   * @example
   *
   * ```js
   * var g = new Graph();
   * g.graph(); // returns undefined
   * g.setGraph("graph-label");
   *  g.graph(); // returns "graph-label"
   * ```
   */
  graph() {
    return this._label;
  }
  /* === Node functions ========== */
  /**
   * Sets a new default value that is assigned to nodes that are created without
   * a label.
   *
   * @param {typeof this._defaultNodeLabelFn | NodeLabel} newDefault - If a function,
   * it is called with the id of the node being created.
   * Otherwise, it is assigned as the label directly.
   * @returns {this}
   */
  setDefaultNodeLabel(t) {
    return Zo(t) || (t = Bs(t)), this._defaultNodeLabelFn = t, this;
  }
  /**
   * @returns {number} the number of nodes in the graph.
   */
  nodeCount() {
    return this._nodeCount;
  }
  /**
   * @returns {NodeID[]} the ids of the nodes in the graph.
   *
   * @remarks
   * Use {@link node()} to get the label for each node.
   * Takes `O(|V|)` time.
   */
  nodes() {
    return rr(this._nodes);
  }
  /**
   * @returns {NodeID[]} those nodes in the graph that have no in-edges.
   * @remarks Takes `O(|V|)` time.
   */
  sources() {
    var t = this;
    return mo(this.nodes(), function(r) {
      return Hu(t._in[r]);
    });
  }
  /**
   * @returns {NodeID[]} those nodes in the graph that have no out-edges.
   * @remarks Takes `O(|V|)` time.
   */
  sinks() {
    var t = this;
    return mo(this.nodes(), function(r) {
      return Hu(t._out[r]);
    });
  }
  /**
   * Invokes setNode method for each node in `vs` list.
   *
   * @param {Collection<NodeID | number>} vs - List of node IDs to create/set.
   * @param {NodeLabel} [value] - If set, update all nodes with this value.
   * @returns {this}
   * @remarks Complexity: O(|names|).
   */
  setNodes(t, r) {
    var i = arguments, s = this;
    return Xr(t, function(o) {
      i.length > 1 ? s.setNode(o, r) : s.setNode(o);
    }), this;
  }
  /**
   * Creates or updates the value for the node `v` in the graph.
   *
   * @param {NodeID | number} v - ID of the node to create/set.
   * @param {NodeLabel} [value] - If supplied, it is set as the value for the node.
   * If not supplied and the node was created by this call then
   * {@link setDefaultNodeLabel} will be used to set the node's value.
   * @returns {this} the graph, allowing this to be chained with other functions.
   * @remarks Takes `O(1)` time.
   */
  setNode(t, r) {
    return Object.prototype.hasOwnProperty.call(this._nodes, t) ? (arguments.length > 1 && (this._nodes[t] = r), this) : (this._nodes[t] = arguments.length > 1 ? r : this._defaultNodeLabelFn(t), this._isCompound && (this._parent[t] = Vr, this._children[t] = {}, this._children[Vr][t] = !0), this._in[t] = {}, this._preds[t] = {}, this._out[t] = {}, this._sucs[t] = {}, ++this._nodeCount, this);
  }
  /**
   * Gets the label of node with specified name.
   *
   * @param {NodeID | number} v - Node ID.
   * @returns {NodeLabel | undefined} the label assigned to the node with the id `v`
   * if it is in the graph.
   * Otherwise returns `undefined`.
   * @remarks Takes `O(1)` time.
   */
  node(t) {
    return this._nodes[t];
  }
  /**
   * Detects whether graph has a node with specified name or not.
   *
   * @param {NodeID | number} v - Node ID.
   * @returns {boolean} Returns `true` the graph has a node with the id.
   * @remarks Takes `O(1)` time.
   */
  hasNode(t) {
    return Object.prototype.hasOwnProperty.call(this._nodes, t);
  }
  /**
   * Remove the node with the id `v` in the graph or do nothing if the node is
   * not in the graph.
   *
   * If the node was removed this function also removes any incident edges.
   *
   * @param {NodeID | number} v - Node ID to remove.
   * @returns {this} the graph, allowing this to be chained with other functions.
   * @remarks Takes `O(|E|)` time.
   */
  removeNode(t) {
    if (Object.prototype.hasOwnProperty.call(this._nodes, t)) {
      var r = (i) => this.removeEdge(this._edgeObjs[i]);
      delete this._nodes[t], this._isCompound && (this._removeFromParentsChildList(t), delete this._parent[t], Xr(this.children(t), (i) => {
        this.setParent(i);
      }), delete this._children[t]), Xr(rr(this._in[t]), r), delete this._in[t], delete this._preds[t], Xr(rr(this._out[t]), r), delete this._out[t], delete this._sucs[t], --this._nodeCount;
    }
    return this;
  }
  /**
   * Sets the parent for `v` to `parent` if it is defined or removes the parent
   * for `v` if `parent` is undefined.
   *
   * @param {NodeID | number} v - Node ID to set the parent for.
   * @param {NodeID | number} [parent] - Parent node ID. If not defined, removes the parent.
   * @returns {this} the graph, allowing this to be chained with other functions.
   * @throws if the graph is not compound.
   * @throws if setting the parent would create a cycle.
   * @remarks Takes `O(1)` time.
   */
  setParent(t, r) {
    if (!this._isCompound)
      throw new Error("Cannot set parent in a non-compound graph");
    if (Fi(r))
      r = Vr;
    else {
      r += "";
      for (var i = r; !Fi(i); i = this.parent(i))
        if (i === t)
          throw new Error("Setting " + r + " as parent of " + t + " would create a cycle");
      this.setNode(r);
    }
    return this.setNode(t), this._removeFromParentsChildList(t), this._parent[t] = r, this._children[r][t] = !0, this;
  }
  /**
   * @private
   * @param {NodeID | number} v - Node ID.
   */
  _removeFromParentsChildList(t) {
    delete this._children[this._parent[t]][t];
  }
  /**
   * Get parent node for node `v`.
   *
   * @param {NodeID | number} v - Node ID.
   * @returns {NodeID | undefined} the node that is a parent of node `v`
   * or `undefined` if node `v` does not have a parent or is not a member of
   * the graph.
   * Always returns `undefined` for graphs that are not compound.
   * @remarks Takes `O(1)` time.
   */
  parent(t) {
    if (this._isCompound) {
      var r = this._parent[t];
      if (r !== Vr)
        return r;
    }
  }
  /**
   * Gets list of direct children of node v.
   *
   * @param {NodeID | number} [v] - Node ID. If not specified, gets nodes
   * with no parent (top-level nodes).
   * @returns {NodeID[] | undefined} all nodes that are children of node `v` or
   * `undefined` if node `v` is not in the graph.
   * Always returns `[]` for graphs that are not compound.
   * @remarks Takes `O(|V|)` time.
   */
  children(t) {
    if (Fi(t) && (t = Vr), this._isCompound) {
      var r = this._children[t];
      if (r)
        return rr(r);
    } else {
      if (t === Vr)
        return this.nodes();
      if (this.hasNode(t))
        return [];
    }
  }
  /**
   * @param {NodeID | number} v - Node ID.
   * @returns {NodeID[] | undefined} all nodes that are predecessors of the
   * specified node or `undefined` if node `v` is not in the graph.
   * @remarks
   * Behavior is undefined for undirected graphs - use {@link neighbors} instead.
   * Takes `O(|V|)` time.
   */
  predecessors(t) {
    var r = this._preds[t];
    if (r)
      return rr(r);
  }
  /**
   * @param {NodeID | number} v - Node ID.
   * @returns {NodeID[] | undefined} all nodes that are successors of the
   * specified node or `undefined` if node `v` is not in the graph.
   * @remarks
   * Behavior is undefined for undirected graphs - use {@link neighbors} instead.
   * Takes `O(|V|)` time.
   */
  successors(t) {
    var r = this._sucs[t];
    if (r)
      return rr(r);
  }
  /**
   * @param {NodeID | number} v - Node ID.
   * @returns {NodeID[] | undefined} all nodes that are predecessors or
   * successors of the specified node
   * or `undefined` if node `v` is not in the graph.
   * @remarks Takes `O(|V|)` time.
   */
  neighbors(t) {
    var r = this.predecessors(t);
    if (r)
      return Wv(r, this.successors(t));
  }
  /**
   * @param {NodeID | number} v - Node ID.
   * @returns {boolean} True if the node is a leaf (has no successors), false otherwise.
   */
  isLeaf(t) {
    var r;
    return this.isDirected() ? r = this.successors(t) : r = this.neighbors(t), r.length === 0;
  }
  /**
     * Creates new graph with nodes filtered via `filter`.
     * Edges incident to rejected node
     * are also removed.
     * 
     * In case of compound graph, if parent is rejected by `filter`,
     * than all its children are rejected too.
  
     * @param {(v: NodeID) => boolean} filter - Function that returns `true` for nodes to keep.
     * @returns {Graph<GraphLabel, NodeLabel, EdgeLabel>} A new graph containing only the nodes for which `filter` returns `true`.
     * @remarks Average-case complexity: O(|E|+|V|).
     */
  filterNodes(t) {
    var r = new this.constructor({
      directed: this._isDirected,
      multigraph: this._isMultigraph,
      compound: this._isCompound
    });
    r.setGraph(this.graph());
    var i = this;
    Xr(this._nodes, function(a, n) {
      t(n) && r.setNode(n, a);
    }), Xr(this._edgeObjs, function(a) {
      r.hasNode(a.v) && r.hasNode(a.w) && r.setEdge(a, i.edge(a));
    });
    var s = {};
    function o(a) {
      var n = i.parent(a);
      return n === void 0 || r.hasNode(n) ? (s[a] = n, n) : n in s ? s[n] : o(n);
    }
    return this._isCompound && Xr(r.nodes(), function(a) {
      r.setParent(a, o(a));
    }), r;
  }
  /* === Edge functions ========== */
  /**
   * Sets a new default value that is assigned to edges that are created without
   * a label.
   *
   * @param {typeof this._defaultEdgeLabelFn | EdgeLabel} newDefault - If a function,
   * it is called with the parameters `(v, w, name)`.
   * Otherwise, it is assigned as the label directly.
   * @returns {this}
   */
  setDefaultEdgeLabel(t) {
    return Zo(t) || (t = Bs(t)), this._defaultEdgeLabelFn = t, this;
  }
  /**
   * @returns {number} the number of edges in the graph.
   * @remarks Complexity: O(1).
   */
  edgeCount() {
    return this._edgeCount;
  }
  /**
   * Gets edges of the graph.
   *
   * @returns {EdgeObj[]} the {@link EdgeObj} for each edge in the graph.
   *
   * @remarks
   * In case of compound graph subgraphs are not considered.
   * Use {@link edge()} to get the label for each edge.
   * Takes `O(|E|)` time.
   */
  edges() {
    return Ja(this._edgeObjs);
  }
  /**
   * Establish an edges path over the nodes in nodes list.
   *
   * If some edge is already exists, it will update its label, otherwise it will
   * create an edge between pair of nodes with label provided or default label
   * if no label provided.
   *
   * @param {Collection<NodeID>} vs - List of node IDs to create edges between.
   * @param {EdgeLabel} [value] - If set, update all edges with this value.
   * @returns {this}
   * @remarks Complexity: O(|nodes|).
   */
  setPath(t, r) {
    var i = this, s = arguments;
    return Iv(t, function(o, a) {
      return s.length > 1 ? i.setEdge(o, a, r) : i.setEdge(o, a), a;
    }), this;
  }
  /**
   * Creates or updates the label for the edge (`v`, `w`) with the optionally
   * supplied `name`.
   *
   * @overload
   * @param {EdgeObj} arg0 - Edge object.
   * @param {EdgeLabel} [value] - If supplied, it is set as the label for the edge.
   * If not supplied and the edge was created by this call then
   * {@link setDefaultEdgeLabel} will be used to assign the edge's label.
   * @returns {this} the graph, allowing this to be chained with other functions.
   * @remarks Takes `O(1)` time.
   */
  /**
   * Creates or updates the label for the edge (`v`, `w`) with the optionally
   * supplied `name`.
   *
   * @overload
   * @param {NodeID | number} v - Source node ID. Number values will be coerced to strings.
   * @param {NodeID | number} w - Target node ID. Number values will be coerced to strings.
   * @param {EdgeLabel} [value] - If supplied, it is set as the label for the edge.
   * If not supplied and the edge was created by this call then
   * {@link setDefaultEdgeLabel} will be used to assign the edge's label.
   * @param {string | number} [name] - Edge name. Only useful with multigraphs.
   * @returns {this} the graph, allowing this to be chained with other functions.
   * @remarks Takes `O(1)` time.
   */
  setEdge() {
    var t, r, i, s, o = !1, a = arguments[0];
    typeof a == "object" && a !== null && "v" in a ? (t = a.v, r = a.w, i = a.name, arguments.length === 2 && (s = arguments[1], o = !0)) : (t = a, r = arguments[1], i = arguments[3], arguments.length > 2 && (s = arguments[2], o = !0)), t = "" + t, r = "" + r, Fi(i) || (i = "" + i);
    var n = vs(this._isDirected, t, r, i);
    if (Object.prototype.hasOwnProperty.call(this._edgeLabels, n))
      return o && (this._edgeLabels[n] = s), this;
    if (!Fi(i) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(t), this.setNode(r), this._edgeLabels[n] = o ? s : this._defaultEdgeLabelFn(t, r, i);
    var l = jv(this._isDirected, t, r, i);
    return t = l.v, r = l.w, Object.freeze(l), this._edgeObjs[n] = l, Uu(this._preds[r], t), Uu(this._sucs[t], r), this._in[r][n] = l, this._out[t][n] = l, this._edgeCount++, this;
  }
  /**
   * Gets the label for the specified edge.
   *
   * @overload
   * @param {EdgeObj} v - Edge object.
   * @returns {EdgeLabel | undefined} the label for the edge (`v`, `w`) if the
   * graph has an edge between `v` and `w` with the optional `name`.
   * Returned `undefined` if there is no such edge in the graph.
   * @remarks
   * `v` and `w` can be interchanged for undirected graphs.
   * Takes `O(1)` time.
   */
  /**
   * Gets the label for the specified edge.
   *
   * @overload
   * @param {NodeID | number} v - Source node ID.
   * @param {NodeID | number} w - Target node ID.
   * @param {string | number} [name] - Edge name. Only useful with multigraphs.
   * @returns {EdgeLabel | undefined} the label for the edge (`v`, `w`) if the
   * graph has an edge between `v` and `w` with the optional `name`.
   * Returned `undefined` if there is no such edge in the graph.
   * @remarks
   * `v` and `w` can be interchanged for undirected graphs.
   * Takes `O(1)` time.
   */
  edge(t, r, i) {
    var s = arguments.length === 1 ? tn(this._isDirected, arguments[0]) : vs(this._isDirected, t, r, i);
    return this._edgeLabels[s];
  }
  /**
   * Detects whether the graph contains specified edge or not.
   *
   * @overload
   * @param {EdgeObj} v - Edge object.
   * @returns {boolean} `true` if the graph has an edge between `v` and `w`
   * with the optional `name`.
   * @remarks
   * `v` and `w` can be interchanged for undirected graphs.
   * No subgraphs are considered.
   * Takes `O(1)` time.
   */
  /**
   * Detects whether the graph contains specified edge or not.
   *
   * @overload
   * @param {NodeID | number} v - Source node ID.
   * @param {NodeID | number} w - Target node ID.
   * @param {string | number} [name] - Edge name. Only useful with multigraphs.
   * @returns {boolean} `true` if the graph has an edge between `v` and `w`
   * with the optional `name`.
   * @remarks
   * `v` and `w` can be interchanged for undirected graphs.
   * No subgraphs are considered.
   * Takes `O(1)` time.
   */
  hasEdge(t, r, i) {
    var s = arguments.length === 1 ? tn(this._isDirected, arguments[0]) : vs(this._isDirected, t, r, i);
    return Object.prototype.hasOwnProperty.call(this._edgeLabels, s);
  }
  /**
   * Removes the edge (`v`, `w`) if the graph has an edge between `v` and `w`
   * with the optional `name`. If not this function does nothing.
   *
   * @overload
   * @param {EdgeObj} v - Edge object.
   * @returns {this}
   * @remarks
   * `v` and `w` can be interchanged for undirected graphs.
   * No subgraphs are considered.
   * Takes `O(1)` time.
   */
  /**
   * Removes the edge (`v`, `w`) if the graph has an edge between `v` and `w`
   * with the optional `name`. If not this function does nothing.
   *
   * @overload
   * @param {NodeID | number} v - Source node ID.
   * @param {NodeID | number} w - Target node ID.
   * @param {string | number} [name] - Edge name. Only useful with multigraphs.
   * @returns {this}
   * @remarks
   * `v` and `w` can be interchanged for undirected graphs.
   * Takes `O(1)` time.
   */
  removeEdge(t, r, i) {
    var s = arguments.length === 1 ? tn(this._isDirected, arguments[0]) : vs(this._isDirected, t, r, i), o = this._edgeObjs[s];
    return o && (t = o.v, r = o.w, delete this._edgeLabels[s], delete this._edgeObjs[s], Yu(this._preds[r], t), Yu(this._sucs[t], r), delete this._in[r][s], delete this._out[t][s], this._edgeCount--), this;
  }
  /**
   * @param {NodeID | number} v - Target node ID.
   * @param {NodeID | number} [u] - Optionally filters edges down to just those
   * coming from node `u`.
   * @returns {EdgeObj[] | undefined} all edges that point to the node `v`.
   * Returns `undefined` if node `v` is not in the graph.
   * @remarks
   * Behavior is undefined for undirected graphs - use {@link nodeEdges} instead.
   * Takes `O(|E|)` time.
   */
  inEdges(t, r) {
    var i = this._in[t];
    if (i) {
      var s = Ja(i);
      return r ? mo(s, function(o) {
        return o.v === r;
      }) : s;
    }
  }
  /**
   * @param {NodeID | number} v - Target node ID.
   * @param {NodeID | number} [w] - Optionally filters edges down to just those
   * that point to `w`.
   * @returns {EdgeObj[] | undefined} all edges that point to the node `v`.
   * Returns `undefined` if node `v` is not in the graph.
   * @remarks
   * Behavior is undefined for undirected graphs - use {@link nodeEdges} instead.
   * Takes `O(|E|)` time.
   */
  outEdges(t, r) {
    var i = this._out[t];
    if (i) {
      var s = Ja(i);
      return r ? mo(s, function(o) {
        return o.w === r;
      }) : s;
    }
  }
  /**
   * @param {NodeID | number} v - Target Node ID.
   * @param {NodeID | number} [w] - If set, filters those edges down to just
   * those between nodes `v` and `w` regardless of direction
   * @returns {EdgeObj[] | undefined} all edges to or from node `v` regardless
   * of direction. Returns `undefined` if node `v` is not in the graph.
   * @remarks Takes `O(|E|)` time.
   */
  nodeEdges(t, r) {
    var i = this.inEdges(t, r);
    if (i)
      return i.concat(this.outEdges(t, r));
  }
}
Ca.prototype._nodeCount = 0;
Ca.prototype._edgeCount = 0;
function Uu(e, t) {
  e[t] ? e[t]++ : e[t] = 1;
}
function Yu(e, t) {
  --e[t] || delete e[t];
}
function vs(e, t, r, i) {
  var s = "" + t, o = "" + r;
  if (!e && s > o) {
    var a = s;
    s = o, o = a;
  }
  return s + ju + o + ju + (Fi(i) ? Hv : i);
}
function jv(e, t, r, i) {
  var s = "" + t, o = "" + r;
  if (!e && s > o) {
    var a = s;
    s = o, o = a;
  }
  var n = { v: s, w: o };
  return i && (n.name = i), n;
}
function tn(e, t) {
  return vs(e, t.v, t.w, t.name);
}
function Mm(e, { edgePathsClass: t = "edges edgePaths" } = {}) {
  const r = e.insert("g").attr("class", "root"), i = r.insert("g").attr("class", "clusters"), s = r.insert("g").attr("class", t), o = r.insert("g").attr("class", "edgeLabels"), a = r.insert("g").attr("class", "nodes");
  return { clusters: i, edgePaths: s, edgeLabels: o, nodes: a, rootGroups: r };
}
p(Mm, "createLayoutElementGroups");
async function $m(e, t) {
  if (t.label) {
    const { shapeSvg: r, bbox: i } = await Tt(e, t);
    t.labelBBox = { width: i.width, height: i.height }, r.remove();
  } else
    t.labelBBox = { width: 0, height: 0 };
}
p($m, "measureGroupLabel");
async function Om(e, t, r) {
  const i = await Xl(e, t, r), s = i.node()?.getBBox() ?? { width: 0, height: 0 };
  return t.width = s.width, t.height = s.height, i;
}
p(Om, "insertMeasuredNode");
async function Dm(e, t) {
  const r = new Ca({
    multigraph: !0,
    compound: !0
  }), i = [...t.edges], s = Rt(), o = Mm(e), { edgeLabels: a, nodes: n } = o, l = /* @__PURE__ */ new Map(), c = e.node() != null;
  await Promise.all(
    t.nodes.map(async (h) => {
      if (h.isGroup)
        c && await $m(n, h), r.setNode(h.id, { ...h });
      else {
        if (c) {
          const u = await Om(n, h, {
            config: s,
            dir: h.dir
          });
          l.set(h.id, u);
        }
        r.setNode(h.id, { ...h });
      }
    })
  );
  for (const h of i)
    c && am(h) && await Vl(a, h), r.setEdge(h.start, h.end, { ...h }, h.id), t.edges.some((d) => d.id === h.id) || t.edges.push(h);
  if (globalThis.mermaidCaptureSizes) {
    const { captureNodeSizes: h } = await import("./sizeCapture-INFHLROL-Cy9A7dqT.js");
    h(e, t);
  }
  return {
    graph: r,
    groups: o,
    nodeElements: l
  };
}
p(Dm, "createGraphWithElements");
var qt = /* @__PURE__ */ new Map(), ri = /* @__PURE__ */ new Map(), Pm = /* @__PURE__ */ new Map(), Uv = /* @__PURE__ */ p(() => {
  ri.clear(), Pm.clear(), qt.clear();
}, "clear"), zs = /* @__PURE__ */ p((e, t) => {
  const r = ri.get(t) || [];
  return q.trace("In isDescendant", t, " ", e, " = ", r.includes(e)), r.includes(e);
}, "isDescendant"), Yv = /* @__PURE__ */ p((e, t) => {
  const r = ri.get(t) || [];
  return q.info("Descendants of ", t, " is ", r), q.info("Edge is ", e), e.v === t || e.w === t ? !1 : r ? r.includes(e.v) || zs(e.v, t) || zs(e.w, t) || r.includes(e.w) : (q.debug("Tilt, ", t, ",not in descendants"), !1);
}, "edgeInCluster"), Im = /* @__PURE__ */ p((e, t, r, i) => {
  q.debug(
    "Copying children of ",
    e,
    "root",
    i,
    "data",
    t.node(e),
    i
  );
  const s = t.children(e) || [];
  e !== i && s.push(e), q.debug("Copying (nodes) clusterId", e, "nodes", s), s.forEach((o) => {
    if (t.children(o).length > 0)
      Im(o, t, r, i);
    else {
      const a = t.node(o);
      q.info("cp ", o, " to ", i, " with parent ", e), r.setNode(o, a), i !== t.parent(o) && (q.debug("Setting parent", o, t.parent(o)), r.setParent(o, t.parent(o))), e !== i && o !== e ? (q.debug("Setting parent", o, e), r.setParent(o, e)) : (q.info("In copy ", e, "root", i, "data", t.node(e), i), q.debug(
        "Not Setting parent for node=",
        o,
        "cluster!==rootId",
        e !== i,
        "node!==clusterId",
        o !== e
      ));
      const n = t.edges(o);
      q.debug("Copying Edges", n), n.forEach((l) => {
        q.info("Edge", l);
        const c = t.edge(l.v, l.w, l.name);
        q.info("Edge data", c, i);
        try {
          Yv(l, i) ? (q.info("Copying as ", l.v, l.w, c, l.name), r.setEdge(l.v, l.w, c, l.name), q.info("newGraph edges ", r.edges(), r.edge(r.edges()[0]))) : q.info(
            "Skipping copy of edge ",
            l.v,
            "-->",
            l.w,
            " rootId: ",
            i,
            " clusterId:",
            e
          );
        } catch (h) {
          q.error(h);
        }
      });
    }
    q.debug("Removing node", o), t.removeNode(o);
  });
}, "copy"), Rm = /* @__PURE__ */ p((e, t) => {
  const r = t.children(e);
  let i = [...r];
  for (const s of r)
    Pm.set(s, e), i = [...i, ...Rm(s, t)];
  return i;
}, "extractDescendants"), Gv = /* @__PURE__ */ p((e, t, r) => {
  const i = e.edges().filter((l) => l.v === t || l.w === t), s = e.edges().filter((l) => l.v === r || l.w === r), o = i.map((l) => ({ v: l.v === t ? r : l.v, w: l.w === t ? t : l.w })), a = s.map((l) => ({ v: l.v, w: l.w }));
  return o.filter((l) => a.some((c) => l.v === c.v && l.w === c.w));
}, "findCommonEdges"), Jo = /* @__PURE__ */ p((e, t, r) => {
  const i = t.children(e);
  if (q.trace("Searching children of id ", e, i), i.length < 1)
    return e;
  let s;
  for (const o of i) {
    const a = Jo(o, t, r), n = Gv(t, r, a);
    if (a)
      if (n.length > 0)
        s = a;
      else
        return a;
  }
  return s;
}, "findNonClusterChild"), Gu = /* @__PURE__ */ p((e) => !qt.has(e) || !qt.get(e).externalConnections ? e : qt.has(e) ? qt.get(e).id : e, "getAnchorId"), tM = /* @__PURE__ */ p((e, t) => {
  if (!e || t > 10) {
    q.debug("Opting out, no graph ");
    return;
  } else
    q.debug("Opting in, graph ");
  e.nodes().forEach(function(r) {
    e.children(r).length > 0 && (q.debug(
      "Cluster identified",
      r,
      " Replacement id in edges: ",
      Jo(r, e, r)
    ), ri.set(r, Rm(r, e)), qt.set(r, { id: Jo(r, e, r), clusterData: e.node(r) }));
  }), e.nodes().forEach(function(r) {
    const i = e.children(r), s = e.edges();
    i.length > 0 ? (q.debug("Cluster identified", r, ri), s.forEach((o) => {
      const a = zs(o.v, r), n = zs(o.w, r);
      a ^ n && (q.debug("Edge: ", o, " leaves cluster ", r), q.debug("Descendants of XXX ", r, ": ", ri.get(r)), qt.get(r).externalConnections = !0);
    })) : q.debug("Not a cluster ", r, ri);
  });
  for (let r of qt.keys()) {
    const i = qt.get(r).id, s = e.parent(i);
    s !== r && qt.has(s) && !qt.get(s).externalConnections && (qt.get(r).id = s);
    const o = e.edges().some((a) => a.v === r);
    if (i && qt.get(r)?.externalConnections && o && zm(e, i, r)) {
      const a = Xv(e, r, e.parent(i));
      a && (qt.get(r).id = a);
    }
  }
  e.edges().forEach(function(r) {
    const i = e.edge(r);
    q.debug("Edge " + r.v + " -> " + r.w + ": " + JSON.stringify(r)), q.debug("Edge " + r.v + " -> " + r.w + ": " + JSON.stringify(e.edge(r)));
    let s = r.v, o = r.w;
    if (q.debug(
      "Fix XXX",
      qt,
      "ids:",
      r.v,
      r.w,
      "Translating: ",
      qt.get(r.v),
      " --- ",
      qt.get(r.w)
    ), qt.get(r.v) || qt.get(r.w)) {
      if (q.debug("Fixing and trying - removing XXX", r.v, r.w, r.name), s = Gu(r.v), o = Gu(r.w), e.removeEdge(r.v, r.w, r.name), s !== r.v) {
        const a = e.parent(s);
        qt.get(a).externalConnections = !0, i.fromCluster = r.v;
      }
      if (o !== r.w) {
        const a = e.parent(o);
        qt.get(a).externalConnections = !0, i.toCluster = r.w;
      }
      q.debug("Fix Replacing with XXX", s, o, r.name), e.setEdge(s, o, i, r.name);
    }
  }), Nm(e, 0), q.trace(qt);
}, "adjustClustersAndEdges"), Nm = /* @__PURE__ */ p((e, t) => {
  if (t > 10) {
    q.error("Bailing out");
    return;
  }
  let r = e.nodes(), i = !1;
  for (const s of r) {
    const o = e.children(s);
    i = i || o.length > 0;
  }
  if (!i) {
    q.debug("Done, no node has children", e.nodes());
    return;
  }
  q.debug("Nodes = ", r, t);
  for (const s of r)
    if (q.debug(
      "Extracting node",
      s,
      qt,
      qt.has(s) && !qt.get(s).externalConnections,
      !e.parent(s),
      e.node(s),
      e.children("D"),
      " Depth ",
      t
    ), !qt.has(s))
      q.debug("Not a cluster", s, t);
    else if (!qt.get(s).externalConnections && e.children(s) && e.children(s).length > 0) {
      q.debug(
        "Cluster without external connections, without a parent and with children",
        s,
        t
      );
      let a = e.graph().rankdir === "TB" ? "LR" : "TB";
      qt.get(s)?.clusterData?.dir && (a = qt.get(s).clusterData.dir, q.debug("Fixing dir", qt.get(s).clusterData.dir, a));
      const n = new Ca({
        multigraph: !0,
        compound: !0
      }).setGraph({
        rankdir: a,
        nodesep: 50,
        ranksep: 50,
        marginx: 8,
        marginy: 8
      }).setDefaultEdgeLabel(function() {
        return {};
      });
      Im(s, e, n, s), e.setNode(s, {
        clusterNode: !0,
        id: s,
        clusterData: qt.get(s).clusterData,
        label: qt.get(s).label,
        graph: n
      });
    } else
      q.debug(
        "Cluster ** ",
        s,
        " **not meeting the criteria !externalConnections:",
        !qt.get(s).externalConnections,
        " no parent: ",
        !e.parent(s),
        " children ",
        e.children(s) && e.children(s).length > 0,
        e.children("D"),
        t
      ), q.debug(qt);
  r = e.nodes(), q.debug("New list of nodes", r);
  for (const s of r) {
    const o = e.node(s);
    q.debug(" Now next level", s, o), o?.clusterNode && Nm(o.graph, t + 1);
  }
}, "extractor"), qm = /* @__PURE__ */ p((e, t) => {
  if (t.length === 0)
    return [];
  let r = Object.assign([], t);
  return t.forEach((i) => {
    const s = e.children(i), o = qm(e, s);
    r = [...r, ...o];
  }), r;
}, "sorter"), eM = /* @__PURE__ */ p((e) => qm(e, e.children()), "sortNodesByHierarchy"), zm = /* @__PURE__ */ p((e, t, r) => {
  let i = e.parent(t);
  for (; i && i !== r; ) {
    const s = qt.get(i);
    if (s && !s.externalConnections)
      return !0;
    i = e.parent(i);
  }
  return !1;
}, "isNodeInExtractableCluster"), Xv = /* @__PURE__ */ p((e, t, r) => {
  const i = e.children(t) ?? [];
  for (const s of i) {
    if (s === r || zs(s, r))
      continue;
    const o = Jo(s, e, t);
    if (o && !zm(e, o, t))
      return o;
  }
  return null;
}, "findSafeAnchorNode");
function Wm({
  prepareLayout: e,
  measureLayout: t,
  runLayoutCore: r,
  paintLayout: i,
  afterPaint: s,
  paintOptions: o
}) {
  const a = t ?? ah;
  return /* @__PURE__ */ p(async function(l, c, h, u) {
    const d = c.select("g");
    (h?.insertMarkers ?? um)(
      d,
      l.markers,
      l.type,
      l.diagramId
    ), oh();
    const f = {
      element: d,
      // root SVG <g>
      helpers: h,
      // Mermaid helper functions
      options: u
      // { algorithm: "elk.layered" }
    };
    f.preparedLayout = await e?.(l, f);
    const m = await a(l, f), y = await r(l, f), C = {
      ...f,
      measure: m
    };
    i ? await i(l, C, y) : await nh(
      l,
      C,
      o
    ), await s?.(l, C, y);
  }, "render");
}
p(Wm, "createCommonLayoutRenderer");
function oh() {
  dS(), BS(), bS(), Uv();
}
p(oh, "clearLayoutRenderState");
async function ah(e, { element: t }) {
  return await Dm(t, e);
}
p(ah, "defaultMeasureLayout");
async function nh(e, t, r = {}) {
  const { measure: i } = t, { groups: s } = i;
  for (const a of r.getNodes?.(e, t) ?? e.nodes)
    r.skipNode?.(a, t) || await Hm(s, a, t, r);
  const o = Um(e.nodes);
  for (const a of e.edges)
    Ym(a, r) || await Gm(s, a, o, e, r, t);
}
p(nh, "paintLayoutData");
async function Hm(e, t, r, i) {
  t.clusterNode ? pu(t) : jm(t, r, i) ? await om(e.clusters, t) : pu(t);
}
p(Hm, "paintLayoutNode");
function jm(e, t, r) {
  return e.isGroup === !0 && (r.isCluster?.(e, t) ?? !0);
}
p(jm, "shouldPaintAsCluster");
function Um(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    r?.id && t.set(r.id, r);
  return t;
}
p(Um, "buildNodeLookup");
function Ym(e, t) {
  return e.isLayoutOnly || !!t.skipEdge?.(e);
}
p(Ym, "shouldSkipPaintEdge");
async function Gm(e, t, r, i, s, o) {
  const a = lm(
    e.edgePaths,
    { ...t },
    s.clusterDb ?? /* @__PURE__ */ new Map(),
    i.type,
    rl(t.start, t, r, o, s),
    rl(t.end, t, r, o, s),
    i.diagramId,
    Xm(t, s)
  );
  am(t) && (Ji.has(t.id) || await Vl(e.edgeLabels, t), Vm(t, a));
}
p(Gm, "paintLayoutEdge");
function rl(e, t, r, i, s) {
  return s.getEdgeNode?.(e, t, i) ?? (e ? r.get(e) ?? {} : {});
}
p(rl, "getRenderedNode");
function Xm(e, t) {
  return typeof t.skipIntersect == "function" ? t.skipIntersect(e) : t.skipIntersect ?? !1;
}
p(Xm, "shouldSkipIntersect");
function Vm(e, t) {
  const r = t?.updatedPath ?? t?.originalPath, i = Qt(), { subGraphTitleTotalMargin: s } = ca({
    flowchart: i.flowchart ?? {}
  });
  if (e.label) {
    const o = Ji.get(e.id);
    let a = e.x, n = e.y;
    if (r) {
      const l = Te.calcLabelPosition(r);
      q.debug(
        "Moving label " + e.label + " from (",
        a,
        ",",
        n,
        ") to (",
        l.x,
        ",",
        l.y,
        ") abc88"
      ), t?.updatedPath && (a = l.x, n = l.y);
    }
    o.attr("transform", `translate(${a}, ${n + s / 2})`);
  }
  if (e?.startLabelLeft) {
    const o = se.get(e.id).startLeft;
    let a = e?.x, n = e?.y;
    if (r) {
      const l = Te.calcTerminalLabelPosition(e.arrowTypeStart ? 10 : 0, "start_left", r);
      a = l.x, n = l.y;
    }
    o.attr("transform", `translate(${a}, ${n})`);
  }
  if (e.startLabelRight) {
    const o = se.get(e.id).startRight;
    let a = e.x, n = e.y;
    if (r) {
      const l = Te.calcTerminalLabelPosition(
        e.arrowTypeStart ? 10 : 0,
        "start_right",
        r
      );
      a = l.x, n = l.y;
    }
    o.attr("transform", `translate(${a}, ${n})`);
  }
  if (e.endLabelLeft) {
    const o = se.get(e.id).endLeft;
    let a = e.x, n = e.y;
    if (r) {
      const l = Te.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_left", r);
      a = l.x, n = l.y;
    }
    o.attr("transform", `translate(${a}, ${n})`);
  }
  if (e.endLabelRight) {
    const o = se.get(e.id).endRight;
    let a = e.x, n = e.y;
    if (r) {
      const l = Te.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_right", r);
      a = l.x, n = l.y;
    }
    o.attr("transform", `translate(${a}, ${n})`);
  }
}
p(Vm, "positionRenderedEdgeLabel");
function Km(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
p(Km, "getDefaultExportFromCjs");
var Ce = {}, yo = {}, Er = {}, Xu;
function os() {
  if (Xu) return Er;
  Xu = 1;
  function e(a) {
    return typeof a > "u" || a === null;
  }
  p(e, "isNothing");
  function t(a) {
    return typeof a == "object" && a !== null;
  }
  p(t, "isObject");
  function r(a) {
    return Array.isArray(a) ? a : e(a) ? [] : [a];
  }
  p(r, "toArray");
  function i(a, n) {
    if (n) {
      const l = Object.keys(n);
      for (let c = 0, h = l.length; c < h; c += 1) {
        const u = l[c];
        a[u] = n[u];
      }
    }
    return a;
  }
  p(i, "extend");
  function s(a, n) {
    let l = "";
    for (let c = 0; c < n; c += 1)
      l += a;
    return l;
  }
  p(s, "repeat");
  function o(a) {
    return a === 0 && Number.NEGATIVE_INFINITY === 1 / a;
  }
  return p(o, "isNegativeZero"), Er.isNothing = e, Er.isObject = t, Er.toArray = r, Er.repeat = s, Er.isNegativeZero = o, Er.extend = i, Er;
}
p(os, "requireCommon");
var en, Vu;
function as() {
  if (Vu) return en;
  Vu = 1;
  function e(r, i) {
    let s = "";
    const o = r.reason || "(unknown reason)";
    return r.mark ? (r.mark.name && (s += 'in "' + r.mark.name + '" '), s += "(" + (r.mark.line + 1) + ":" + (r.mark.column + 1) + ")", !i && r.mark.snippet && (s += `

` + r.mark.snippet), o + " " + s) : o;
  }
  p(e, "formatError");
  function t(r, i) {
    Error.call(this), this.name = "YAMLException", this.reason = r, this.mark = i, this.message = e(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack || "";
  }
  return p(t, "YAMLException2"), t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t.prototype.toString = /* @__PURE__ */ p(function(i) {
    return this.name + ": " + e(this, i);
  }, "toString"), en = t, en;
}
p(as, "requireException");
var rn, Ku;
function Zm() {
  if (Ku) return rn;
  Ku = 1;
  const e = os();
  function t(s, o, a, n, l) {
    let c = "", h = "";
    const u = Math.floor(l / 2) - 1;
    return n - o > u && (c = " ... ", o = n - u + c.length), a - n > u && (h = " ...", a = n + u - h.length), {
      str: c + s.slice(o, a).replace(/\t/g, "→") + h,
      pos: n - o + c.length
      // relative position
    };
  }
  p(t, "getLine");
  function r(s, o) {
    return e.repeat(" ", o - s.length) + s;
  }
  p(r, "padStart");
  function i(s, o) {
    if (o = Object.create(o || null), !s.buffer) return null;
    o.maxLength || (o.maxLength = 79), typeof o.indent != "number" && (o.indent = 1), typeof o.linesBefore != "number" && (o.linesBefore = 3), typeof o.linesAfter != "number" && (o.linesAfter = 2);
    const a = /\r?\n|\r|\0/g, n = [0], l = [];
    let c, h = -1;
    for (; c = a.exec(s.buffer); )
      l.push(c.index), n.push(c.index + c[0].length), s.position <= c.index && h < 0 && (h = n.length - 2);
    h < 0 && (h = n.length - 1);
    let u = "";
    const d = Math.min(s.line + o.linesAfter, l.length).toString().length, f = o.maxLength - (o.indent + d + 3);
    for (let y = 1; y <= o.linesBefore && !(h - y < 0); y++) {
      const C = t(
        s.buffer,
        n[h - y],
        l[h - y],
        s.position - (n[h] - n[h - y]),
        f
      );
      u = e.repeat(" ", o.indent) + r((s.line - y + 1).toString(), d) + " | " + C.str + `
` + u;
    }
    const m = t(s.buffer, n[h], l[h], s.position, f);
    u += e.repeat(" ", o.indent) + r((s.line + 1).toString(), d) + " | " + m.str + `
`, u += e.repeat("-", o.indent + d + 3 + m.pos) + `^
`;
    for (let y = 1; y <= o.linesAfter && !(h + y >= l.length); y++) {
      const C = t(
        s.buffer,
        n[h + y],
        l[h + y],
        s.position - (n[h] - n[h + y]),
        f
      );
      u += e.repeat(" ", o.indent) + r((s.line + y + 1).toString(), d) + " | " + C.str + `
`;
    }
    return u.replace(/\n$/, "");
  }
  return p(i, "makeSnippet"), rn = i, rn;
}
p(Zm, "requireSnippet");
var sn, Zu;
function we() {
  if (Zu) return sn;
  Zu = 1;
  const e = as(), t = [
    "kind",
    "multi",
    "resolve",
    "construct",
    "instanceOf",
    "predicate",
    "represent",
    "representName",
    "defaultStyle",
    "styleAliases"
  ], r = [
    "scalar",
    "sequence",
    "mapping"
  ];
  function i(o) {
    const a = {};
    return o !== null && Object.keys(o).forEach(function(n) {
      o[n].forEach(function(l) {
        a[String(l)] = n;
      });
    }), a;
  }
  p(i, "compileStyleAliases");
  function s(o, a) {
    if (a = a || {}, Object.keys(a).forEach(function(n) {
      if (t.indexOf(n) === -1)
        throw new e('Unknown option "' + n + '" is met in definition of "' + o + '" YAML type.');
    }), this.options = a, this.tag = o, this.kind = a.kind || null, this.resolve = a.resolve || function() {
      return !0;
    }, this.construct = a.construct || function(n) {
      return n;
    }, this.instanceOf = a.instanceOf || null, this.predicate = a.predicate || null, this.represent = a.represent || null, this.representName = a.representName || null, this.defaultStyle = a.defaultStyle || null, this.multi = a.multi || !1, this.styleAliases = i(a.styleAliases || null), r.indexOf(this.kind) === -1)
      throw new e('Unknown kind "' + this.kind + '" is specified for "' + o + '" YAML type.');
  }
  return p(s, "Type2"), sn = s, sn;
}
p(we, "requireType");
var on, Qu;
function lh() {
  if (Qu) return on;
  Qu = 1;
  const e = as(), t = we();
  function r(o, a) {
    const n = [];
    return o[a].forEach(function(l) {
      let c = n.length;
      n.forEach(function(h, u) {
        h.tag === l.tag && h.kind === l.kind && h.multi === l.multi && (c = u);
      }), n[c] = l;
    }), n;
  }
  p(r, "compileList");
  function i() {
    const o = {
      scalar: {},
      sequence: {},
      mapping: {},
      fallback: {},
      multi: {
        scalar: [],
        sequence: [],
        mapping: [],
        fallback: []
      }
    };
    function a(n) {
      n.multi ? (o.multi[n.kind].push(n), o.multi.fallback.push(n)) : o[n.kind][n.tag] = o.fallback[n.tag] = n;
    }
    p(a, "collectType");
    for (let n = 0, l = arguments.length; n < l; n += 1)
      arguments[n].forEach(a);
    return o;
  }
  p(i, "compileMap");
  function s(o) {
    return this.extend(o);
  }
  return p(s, "Schema2"), s.prototype.extend = /* @__PURE__ */ p(function(a) {
    let n = [], l = [];
    if (a instanceof t)
      l.push(a);
    else if (Array.isArray(a))
      l = l.concat(a);
    else if (a && (Array.isArray(a.implicit) || Array.isArray(a.explicit)))
      a.implicit && (n = n.concat(a.implicit)), a.explicit && (l = l.concat(a.explicit));
    else
      throw new e("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
    n.forEach(function(h) {
      if (!(h instanceof t))
        throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
      if (h.loadKind && h.loadKind !== "scalar")
        throw new e("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
      if (h.multi)
        throw new e("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
    }), l.forEach(function(h) {
      if (!(h instanceof t))
        throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
    });
    const c = Object.create(s.prototype);
    return c.implicit = (this.implicit || []).concat(n), c.explicit = (this.explicit || []).concat(l), c.compiledImplicit = r(c, "implicit"), c.compiledExplicit = r(c, "explicit"), c.compiledTypeMap = i(c.compiledImplicit, c.compiledExplicit), c;
  }, "extend"), on = s, on;
}
p(lh, "requireSchema");
var an, Ju;
function hh() {
  if (Ju) return an;
  Ju = 1;
  const e = we();
  return an = new e("tag:yaml.org,2002:str", {
    kind: "scalar",
    construct: /* @__PURE__ */ p(function(t) {
      return t !== null ? t : "";
    }, "construct")
  }), an;
}
p(hh, "requireStr");
var nn, td;
function ch() {
  if (td) return nn;
  td = 1;
  const e = we();
  return nn = new e("tag:yaml.org,2002:seq", {
    kind: "sequence",
    construct: /* @__PURE__ */ p(function(t) {
      return t !== null ? t : [];
    }, "construct")
  }), nn;
}
p(ch, "requireSeq");
var ln, ed;
function uh() {
  if (ed) return ln;
  ed = 1;
  const e = we();
  return ln = new e("tag:yaml.org,2002:map", {
    kind: "mapping",
    construct: /* @__PURE__ */ p(function(t) {
      return t !== null ? t : {};
    }, "construct")
  }), ln;
}
p(uh, "requireMap");
var hn, rd;
function dh() {
  if (rd) return hn;
  rd = 1;
  const e = lh();
  return hn = new e({
    explicit: [
      hh(),
      ch(),
      uh()
    ]
  }), hn;
}
p(dh, "requireFailsafe");
var cn, id;
function fh() {
  if (id) return cn;
  id = 1;
  const e = we();
  function t(s) {
    if (s === null) return !0;
    const o = s.length;
    return o === 1 && s === "~" || o === 4 && (s === "null" || s === "Null" || s === "NULL");
  }
  p(t, "resolveYamlNull");
  function r() {
    return null;
  }
  p(r, "constructYamlNull");
  function i(s) {
    return s === null;
  }
  return p(i, "isNull"), cn = new e("tag:yaml.org,2002:null", {
    kind: "scalar",
    resolve: t,
    construct: r,
    predicate: i,
    represent: {
      canonical: /* @__PURE__ */ p(function() {
        return "~";
      }, "canonical"),
      lowercase: /* @__PURE__ */ p(function() {
        return "null";
      }, "lowercase"),
      uppercase: /* @__PURE__ */ p(function() {
        return "NULL";
      }, "uppercase"),
      camelcase: /* @__PURE__ */ p(function() {
        return "Null";
      }, "camelcase"),
      empty: /* @__PURE__ */ p(function() {
        return "";
      }, "empty")
    },
    defaultStyle: "lowercase"
  }), cn;
}
p(fh, "require_null");
var un, sd;
function ph() {
  if (sd) return un;
  sd = 1;
  const e = we();
  function t(s) {
    if (s === null) return !1;
    const o = s.length;
    return o === 4 && (s === "true" || s === "True" || s === "TRUE") || o === 5 && (s === "false" || s === "False" || s === "FALSE");
  }
  p(t, "resolveYamlBoolean");
  function r(s) {
    return s === "true" || s === "True" || s === "TRUE";
  }
  p(r, "constructYamlBoolean");
  function i(s) {
    return Object.prototype.toString.call(s) === "[object Boolean]";
  }
  return p(i, "isBoolean"), un = new e("tag:yaml.org,2002:bool", {
    kind: "scalar",
    resolve: t,
    construct: r,
    predicate: i,
    represent: {
      lowercase: /* @__PURE__ */ p(function(s) {
        return s ? "true" : "false";
      }, "lowercase"),
      uppercase: /* @__PURE__ */ p(function(s) {
        return s ? "TRUE" : "FALSE";
      }, "uppercase"),
      camelcase: /* @__PURE__ */ p(function(s) {
        return s ? "True" : "False";
      }, "camelcase")
    },
    defaultStyle: "lowercase"
  }), un;
}
p(ph, "requireBool");
var dn, od;
function gh() {
  if (od) return dn;
  od = 1;
  const e = os(), t = we();
  function r(c) {
    return c >= 48 && c <= 57 || c >= 65 && c <= 70 || c >= 97 && c <= 102;
  }
  p(r, "isHexCode");
  function i(c) {
    return c >= 48 && c <= 55;
  }
  p(i, "isOctCode");
  function s(c) {
    return c >= 48 && c <= 57;
  }
  p(s, "isDecCode");
  function o(c) {
    if (c === null) return !1;
    const h = c.length;
    let u = 0, d = !1;
    if (!h) return !1;
    let f = c[u];
    if ((f === "-" || f === "+") && (f = c[++u]), f === "0") {
      if (u + 1 === h) return !0;
      if (f = c[++u], f === "b") {
        for (u++; u < h; u++) {
          if (f = c[u], f !== "0" && f !== "1") return !1;
          d = !0;
        }
        return d && isFinite(a(c));
      }
      if (f === "x") {
        for (u++; u < h; u++) {
          if (!r(c.charCodeAt(u))) return !1;
          d = !0;
        }
        return d && isFinite(a(c));
      }
      if (f === "o") {
        for (u++; u < h; u++) {
          if (!i(c.charCodeAt(u))) return !1;
          d = !0;
        }
        return d && isFinite(a(c));
      }
    }
    for (; u < h; u++) {
      if (!s(c.charCodeAt(u)))
        return !1;
      d = !0;
    }
    return d ? isFinite(a(c)) : !1;
  }
  p(o, "resolveYamlInteger");
  function a(c) {
    let h = c, u = 1, d = h[0];
    if ((d === "-" || d === "+") && (d === "-" && (u = -1), h = h.slice(1), d = h[0]), h === "0") return 0;
    if (d === "0") {
      if (h[1] === "b") return u * parseInt(h.slice(2), 2);
      if (h[1] === "x") return u * parseInt(h.slice(2), 16);
      if (h[1] === "o") return u * parseInt(h.slice(2), 8);
    }
    return u * parseInt(h, 10);
  }
  p(a, "parseYamlInteger");
  function n(c) {
    return a(c);
  }
  p(n, "constructYamlInteger");
  function l(c) {
    return Object.prototype.toString.call(c) === "[object Number]" && c % 1 === 0 && !e.isNegativeZero(c);
  }
  return p(l, "isInteger"), dn = new t("tag:yaml.org,2002:int", {
    kind: "scalar",
    resolve: o,
    construct: n,
    predicate: l,
    represent: {
      binary: /* @__PURE__ */ p(function(c) {
        return c >= 0 ? "0b" + c.toString(2) : "-0b" + c.toString(2).slice(1);
      }, "binary"),
      octal: /* @__PURE__ */ p(function(c) {
        return c >= 0 ? "0o" + c.toString(8) : "-0o" + c.toString(8).slice(1);
      }, "octal"),
      decimal: /* @__PURE__ */ p(function(c) {
        return c.toString(10);
      }, "decimal"),
      hexadecimal: /* @__PURE__ */ p(function(c) {
        return c >= 0 ? "0x" + c.toString(16).toUpperCase() : "-0x" + c.toString(16).toUpperCase().slice(1);
      }, "hexadecimal")
    },
    defaultStyle: "decimal",
    styleAliases: {
      binary: [2, "bin"],
      octal: [8, "oct"],
      decimal: [10, "dec"],
      hexadecimal: [16, "hex"]
    }
  }), dn;
}
p(gh, "requireInt");
var fn, ad;
function mh() {
  if (ad) return fn;
  ad = 1;
  const e = os(), t = we(), r = new RegExp(
    // 2.5e4, 2.5 and integers
    "^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
  ), i = new RegExp(
    "^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
  );
  function s(c) {
    return c === null || !r.test(c) ? !1 : isFinite(parseFloat(c, 10)) ? !0 : i.test(c);
  }
  p(s, "resolveYamlFloat");
  function o(c) {
    let h = c.toLowerCase();
    const u = h[0] === "-" ? -1 : 1;
    return "+-".indexOf(h[0]) >= 0 && (h = h.slice(1)), h === ".inf" ? u === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : h === ".nan" ? NaN : u * parseFloat(h, 10);
  }
  p(o, "constructYamlFloat");
  const a = /^[-+]?[0-9]+e/;
  function n(c, h) {
    if (isNaN(c))
      switch (h) {
        case "lowercase":
          return ".nan";
        case "uppercase":
          return ".NAN";
        case "camelcase":
          return ".NaN";
      }
    else if (Number.POSITIVE_INFINITY === c)
      switch (h) {
        case "lowercase":
          return ".inf";
        case "uppercase":
          return ".INF";
        case "camelcase":
          return ".Inf";
      }
    else if (Number.NEGATIVE_INFINITY === c)
      switch (h) {
        case "lowercase":
          return "-.inf";
        case "uppercase":
          return "-.INF";
        case "camelcase":
          return "-.Inf";
      }
    else if (e.isNegativeZero(c))
      return "-0.0";
    const u = c.toString(10);
    return a.test(u) ? u.replace("e", ".e") : u;
  }
  p(n, "representYamlFloat");
  function l(c) {
    return Object.prototype.toString.call(c) === "[object Number]" && (c % 1 !== 0 || e.isNegativeZero(c));
  }
  return p(l, "isFloat"), fn = new t("tag:yaml.org,2002:float", {
    kind: "scalar",
    resolve: s,
    construct: o,
    predicate: l,
    represent: n,
    defaultStyle: "lowercase"
  }), fn;
}
p(mh, "requireFloat");
var pn, nd;
function yh() {
  return nd || (nd = 1, pn = dh().extend({
    implicit: [
      fh(),
      ph(),
      gh(),
      mh()
    ]
  })), pn;
}
p(yh, "requireJson");
var gn, ld;
function Ch() {
  return ld || (ld = 1, gn = yh()), gn;
}
p(Ch, "requireCore");
var mn, hd;
function xh() {
  if (hd) return mn;
  hd = 1;
  const e = we(), t = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"
  ), r = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$"
  );
  function i(a) {
    return a === null ? !1 : t.exec(a) !== null || r.exec(a) !== null;
  }
  p(i, "resolveYamlTimestamp");
  function s(a) {
    let n = 0, l = null, c = t.exec(a);
    if (c === null && (c = r.exec(a)), c === null) throw new Error("Date resolve error");
    const h = +c[1], u = +c[2] - 1, d = +c[3];
    if (!c[4])
      return new Date(Date.UTC(h, u, d));
    const f = +c[4], m = +c[5], y = +c[6];
    if (c[7]) {
      for (n = c[7].slice(0, 3); n.length < 3; )
        n += "0";
      n = +n;
    }
    if (c[9]) {
      const x = +c[10], b = +(c[11] || 0);
      l = (x * 60 + b) * 6e4, c[9] === "-" && (l = -l);
    }
    const C = new Date(Date.UTC(h, u, d, f, m, y, n));
    return l && C.setTime(C.getTime() - l), C;
  }
  p(s, "constructYamlTimestamp");
  function o(a) {
    return a.toISOString();
  }
  return p(o, "representYamlTimestamp"), mn = new e("tag:yaml.org,2002:timestamp", {
    kind: "scalar",
    resolve: i,
    construct: s,
    instanceOf: Date,
    represent: o
  }), mn;
}
p(xh, "requireTimestamp");
var yn, cd;
function bh() {
  if (cd) return yn;
  cd = 1;
  const e = we();
  function t(r) {
    return r === "<<" || r === null;
  }
  return p(t, "resolveYamlMerge"), yn = new e("tag:yaml.org,2002:merge", {
    kind: "scalar",
    resolve: t
  }), yn;
}
p(bh, "requireMerge");
var Cn, ud;
function kh() {
  if (ud) return Cn;
  ud = 1;
  const e = we(), t = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;
  function r(a) {
    if (a === null) return !1;
    let n = 0;
    const l = a.length, c = t;
    for (let h = 0; h < l; h++) {
      const u = c.indexOf(a.charAt(h));
      if (!(u > 64)) {
        if (u < 0) return !1;
        n += 6;
      }
    }
    return n % 8 === 0;
  }
  p(r, "resolveYamlBinary");
  function i(a) {
    const n = a.replace(/[\r\n=]/g, ""), l = n.length, c = t;
    let h = 0;
    const u = [];
    for (let f = 0; f < l; f++)
      f % 4 === 0 && f && (u.push(h >> 16 & 255), u.push(h >> 8 & 255), u.push(h & 255)), h = h << 6 | c.indexOf(n.charAt(f));
    const d = l % 4 * 6;
    return d === 0 ? (u.push(h >> 16 & 255), u.push(h >> 8 & 255), u.push(h & 255)) : d === 18 ? (u.push(h >> 10 & 255), u.push(h >> 2 & 255)) : d === 12 && u.push(h >> 4 & 255), new Uint8Array(u);
  }
  p(i, "constructYamlBinary");
  function s(a) {
    let n = "", l = 0;
    const c = a.length, h = t;
    for (let d = 0; d < c; d++)
      d % 3 === 0 && d && (n += h[l >> 18 & 63], n += h[l >> 12 & 63], n += h[l >> 6 & 63], n += h[l & 63]), l = (l << 8) + a[d];
    const u = c % 3;
    return u === 0 ? (n += h[l >> 18 & 63], n += h[l >> 12 & 63], n += h[l >> 6 & 63], n += h[l & 63]) : u === 2 ? (n += h[l >> 10 & 63], n += h[l >> 4 & 63], n += h[l << 2 & 63], n += h[64]) : u === 1 && (n += h[l >> 2 & 63], n += h[l << 4 & 63], n += h[64], n += h[64]), n;
  }
  p(s, "representYamlBinary");
  function o(a) {
    return Object.prototype.toString.call(a) === "[object Uint8Array]";
  }
  return p(o, "isBinary"), Cn = new e("tag:yaml.org,2002:binary", {
    kind: "scalar",
    resolve: r,
    construct: i,
    predicate: o,
    represent: s
  }), Cn;
}
p(kh, "requireBinary");
var xn, dd;
function Th() {
  if (dd) return xn;
  dd = 1;
  const e = we(), t = Object.prototype.hasOwnProperty, r = Object.prototype.toString;
  function i(o) {
    if (o === null) return !0;
    const a = [], n = o;
    for (let l = 0, c = n.length; l < c; l += 1) {
      const h = n[l];
      let u = !1;
      if (r.call(h) !== "[object Object]") return !1;
      let d;
      for (d in h)
        if (t.call(h, d))
          if (!u) u = !0;
          else return !1;
      if (!u) return !1;
      if (a.indexOf(d) === -1) a.push(d);
      else return !1;
    }
    return !0;
  }
  p(i, "resolveYamlOmap");
  function s(o) {
    return o !== null ? o : [];
  }
  return p(s, "constructYamlOmap"), xn = new e("tag:yaml.org,2002:omap", {
    kind: "sequence",
    resolve: i,
    construct: s
  }), xn;
}
p(Th, "requireOmap");
var bn, fd;
function Sh() {
  if (fd) return bn;
  fd = 1;
  const e = we(), t = Object.prototype.toString;
  function r(s) {
    if (s === null) return !0;
    const o = s, a = new Array(o.length);
    for (let n = 0, l = o.length; n < l; n += 1) {
      const c = o[n];
      if (t.call(c) !== "[object Object]") return !1;
      const h = Object.keys(c);
      if (h.length !== 1) return !1;
      a[n] = [h[0], c[h[0]]];
    }
    return !0;
  }
  p(r, "resolveYamlPairs");
  function i(s) {
    if (s === null) return [];
    const o = s, a = new Array(o.length);
    for (let n = 0, l = o.length; n < l; n += 1) {
      const c = o[n], h = Object.keys(c);
      a[n] = [h[0], c[h[0]]];
    }
    return a;
  }
  return p(i, "constructYamlPairs"), bn = new e("tag:yaml.org,2002:pairs", {
    kind: "sequence",
    resolve: r,
    construct: i
  }), bn;
}
p(Sh, "requirePairs");
var kn, pd;
function wh() {
  if (pd) return kn;
  pd = 1;
  const e = we(), t = Object.prototype.hasOwnProperty;
  function r(s) {
    if (s === null) return !0;
    const o = s;
    for (const a in o)
      if (t.call(o, a) && o[a] !== null)
        return !1;
    return !0;
  }
  p(r, "resolveYamlSet");
  function i(s) {
    return s !== null ? s : {};
  }
  return p(i, "constructYamlSet"), kn = new e("tag:yaml.org,2002:set", {
    kind: "mapping",
    resolve: r,
    construct: i
  }), kn;
}
p(wh, "requireSet");
var Tn, gd;
function xa() {
  return gd || (gd = 1, Tn = Ch().extend({
    implicit: [
      xh(),
      bh()
    ],
    explicit: [
      kh(),
      Th(),
      Sh(),
      wh()
    ]
  })), Tn;
}
p(xa, "require_default");
var md;
function Qm() {
  if (md) return yo;
  md = 1;
  const e = os(), t = as(), r = Zm(), i = xa(), s = Object.prototype.hasOwnProperty, o = 1, a = 2, n = 3, l = 4, c = 1, h = 2, u = 3, d = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, f = /[\x85\u2028\u2029]/, m = /[,\[\]{}]/, y = /^(?:!|!!|![0-9A-Za-z-]+!)$/, C = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
  function x(g) {
    return Object.prototype.toString.call(g);
  }
  p(x, "_class");
  function b(g) {
    return g === 10 || g === 13;
  }
  p(b, "isEol");
  function T(g) {
    return g === 9 || g === 32;
  }
  p(T, "isWhiteSpace");
  function _(g) {
    return g === 9 || g === 32 || g === 10 || g === 13;
  }
  p(_, "isWsOrEol");
  function B(g) {
    return g === 44 || g === 91 || g === 93 || g === 123 || g === 125;
  }
  p(B, "isFlowIndicator");
  function A(g) {
    if (g >= 48 && g <= 57)
      return g - 48;
    const I = g | 32;
    return I >= 97 && I <= 102 ? I - 97 + 10 : -1;
  }
  p(A, "fromHexCode");
  function E(g) {
    return g === 120 ? 2 : g === 117 ? 4 : g === 85 ? 8 : 0;
  }
  p(E, "escapedHexLen");
  function F(g) {
    return g >= 48 && g <= 57 ? g - 48 : -1;
  }
  p(F, "fromDecimalCode");
  function Y(g) {
    switch (g) {
      case 48:
        return "\0";
      case 97:
        return "\x07";
      case 98:
        return "\b";
      case 116:
        return "	";
      case 9:
        return "	";
      case 110:
        return `
`;
      case 118:
        return "\v";
      case 102:
        return "\f";
      case 114:
        return "\r";
      case 101:
        return "\x1B";
      case 32:
        return " ";
      case 34:
        return '"';
      case 47:
        return "/";
      case 92:
        return "\\";
      case 78:
        return "";
      case 95:
        return " ";
      case 76:
        return "\u2028";
      case 80:
        return "\u2029";
      default:
        return "";
    }
  }
  p(Y, "simpleEscapeSequence");
  function W(g) {
    return g <= 65535 ? String.fromCharCode(g) : String.fromCharCode(
      (g - 65536 >> 10) + 55296,
      (g - 65536 & 1023) + 56320
    );
  }
  p(W, "charFromCodepoint");
  function R(g, I, G) {
    I === "__proto__" ? Object.defineProperty(g, I, {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      value: G
    }) : g[I] = G;
  }
  p(R, "setProperty");
  const Q = new Array(256), D = new Array(256);
  for (let g = 0; g < 256; g++)
    Q[g] = Y(g) ? 1 : 0, D[g] = Y(g);
  function L(g, I) {
    this.input = g, this.filename = I.filename || null, this.schema = I.schema || i, this.onWarning = I.onWarning || null, this.legacy = I.legacy || !1, this.json = I.json || !1, this.listener = I.listener || null, this.maxDepth = typeof I.maxDepth == "number" ? I.maxDepth : 100, this.maxTotalMergeKeys = typeof I.maxTotalMergeKeys == "number" ? I.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = g.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
  }
  p(L, "State");
  function O(g, I) {
    const G = {
      name: g.filename,
      buffer: g.input.slice(0, -1),
      // omit trailing \0
      position: g.position,
      line: g.line,
      column: g.position - g.lineStart
    };
    return G.snippet = r(G), new t(I, G);
  }
  p(O, "generateError");
  function v(g, I) {
    throw O(g, I);
  }
  p(v, "throwError");
  function z(g, I) {
    g.onWarning && g.onWarning.call(null, O(g, I));
  }
  p(z, "throwWarning");
  function P(g, I, G) {
    const Z = g.anchorMapTransactions;
    if (Z.length !== 0) {
      const U = Z[Z.length - 1];
      s.call(U, I) || (U[I] = {
        existed: s.call(g.anchorMap, I),
        value: g.anchorMap[I]
      });
    }
    g.anchorMap[I] = G;
  }
  p(P, "storeAnchor");
  function it(g) {
    g.anchorMapTransactions.push(/* @__PURE__ */ Object.create(null));
  }
  p(it, "beginAnchorTransaction");
  function J(g) {
    const I = g.anchorMapTransactions.pop(), G = g.anchorMapTransactions;
    if (G.length === 0) return;
    const Z = G[G.length - 1], U = Object.keys(I);
    for (let nt = 0, S = U.length; nt < S; nt += 1) {
      const N = U[nt];
      s.call(Z, N) || (Z[N] = I[N]);
    }
  }
  p(J, "commitAnchorTransaction");
  function Ct(g) {
    const I = g.anchorMapTransactions.pop(), G = Object.keys(I);
    for (let Z = G.length - 1; Z >= 0; Z -= 1) {
      const U = I[G[Z]];
      U.existed ? g.anchorMap[G[Z]] = U.value : delete g.anchorMap[G[Z]];
    }
  }
  p(Ct, "rollbackAnchorTransaction");
  function Bt(g) {
    return {
      position: g.position,
      line: g.line,
      lineStart: g.lineStart,
      lineIndent: g.lineIndent,
      firstTabInLine: g.firstTabInLine,
      tag: g.tag,
      anchor: g.anchor,
      kind: g.kind,
      result: g.result
    };
  }
  p(Bt, "snapshotState");
  function pt(g, I) {
    g.position = I.position, g.line = I.line, g.lineStart = I.lineStart, g.lineIndent = I.lineIndent, g.firstTabInLine = I.firstTabInLine, g.tag = I.tag, g.anchor = I.anchor, g.kind = I.kind, g.result = I.result;
  }
  p(pt, "restoreState");
  const at = {
    YAML: /* @__PURE__ */ p(function(I, G, Z) {
      I.version !== null && v(I, "duplication of %YAML directive"), Z.length !== 1 && v(I, "YAML directive accepts exactly one argument");
      const U = /^([0-9]+)\.([0-9]+)$/.exec(Z[0]);
      U === null && v(I, "ill-formed argument of the YAML directive");
      const nt = parseInt(U[1], 10), S = parseInt(U[2], 10);
      nt !== 1 && v(I, "unacceptable YAML version of the document"), I.version = Z[0], I.checkLineBreaks = S < 2, S !== 1 && S !== 2 && z(I, "unsupported YAML version of the document");
    }, "handleYamlDirective"),
    TAG: /* @__PURE__ */ p(function(I, G, Z) {
      let U;
      Z.length !== 2 && v(I, "TAG directive accepts exactly two arguments");
      const nt = Z[0];
      U = Z[1], y.test(nt) || v(I, "ill-formed tag handle (first argument) of the TAG directive"), s.call(I.tagMap, nt) && v(I, 'there is a previously declared suffix for "' + nt + '" tag handle'), C.test(U) || v(I, "ill-formed tag prefix (second argument) of the TAG directive");
      try {
        U = decodeURIComponent(U);
      } catch {
        v(I, "tag prefix is malformed: " + U);
      }
      I.tagMap[nt] = U;
    }, "handleTagDirective")
  };
  function rt(g, I, G, Z) {
    if (I < G) {
      const U = g.input.slice(I, G);
      if (Z)
        for (let nt = 0, S = U.length; nt < S; nt += 1) {
          const N = U.charCodeAt(nt);
          N === 9 || N >= 32 && N <= 1114111 || v(g, "expected valid JSON character");
        }
      else d.test(U) && v(g, "the stream contains non-printable characters");
      g.result += U;
    }
  }
  p(rt, "captureSegment");
  function ot(g, I, G, Z) {
    e.isObject(G) || v(g, "cannot merge mappings; the provided source object is unacceptable");
    const U = Object.keys(G);
    for (let nt = 0, S = U.length; nt < S; nt += 1) {
      const N = U[nt];
      g.maxTotalMergeKeys !== -1 && ++g.totalMergeKeys > g.maxTotalMergeKeys && v(g, "merge keys exceeded maxTotalMergeKeys (" + g.maxTotalMergeKeys + ")"), s.call(I, N) || (R(I, N, G[N]), Z[N] = !0);
    }
  }
  p(ot, "mergeMappings");
  function lt(g, I, G, Z, U, nt, S, N, tt) {
    if (Array.isArray(U)) {
      U = Array.prototype.slice.call(U);
      for (let V = 0, K = U.length; V < K; V += 1)
        Array.isArray(U[V]) && v(g, "nested arrays are not supported inside keys"), typeof U == "object" && x(U[V]) === "[object Object]" && (U[V] = "[object Object]");
    }
    if (typeof U == "object" && x(U) === "[object Object]" && (U = "[object Object]"), U = String(U), I === null && (I = {}), Z === "tag:yaml.org,2002:merge")
      if (Array.isArray(nt))
        for (let V = 0, K = nt.length; V < K; V += 1)
          ot(g, I, nt[V], G);
      else
        ot(g, I, nt, G);
    else
      !g.json && !s.call(G, U) && s.call(I, U) && (g.line = S || g.line, g.lineStart = N || g.lineStart, g.position = tt || g.position, v(g, "duplicated mapping key")), R(I, U, nt), delete G[U];
    return I;
  }
  p(lt, "storeMappingPair");
  function wt(g) {
    const I = g.input.charCodeAt(g.position);
    I === 10 ? g.position++ : I === 13 ? (g.position++, g.input.charCodeAt(g.position) === 10 && g.position++) : v(g, "a line break is expected"), g.line += 1, g.lineStart = g.position, g.firstTabInLine = -1;
  }
  p(wt, "readLineBreak");
  function mt(g, I, G) {
    let Z = 0, U = g.input.charCodeAt(g.position);
    for (; U !== 0; ) {
      for (; T(U); )
        U === 9 && g.firstTabInLine === -1 && (g.firstTabInLine = g.position), U = g.input.charCodeAt(++g.position);
      if (I && U === 35)
        do
          U = g.input.charCodeAt(++g.position);
        while (U !== 10 && U !== 13 && U !== 0);
      if (b(U))
        for (wt(g), U = g.input.charCodeAt(g.position), Z++, g.lineIndent = 0; U === 32; )
          g.lineIndent++, U = g.input.charCodeAt(++g.position);
      else
        break;
    }
    return G !== -1 && Z !== 0 && g.lineIndent < G && z(g, "deficient indentation"), Z;
  }
  p(mt, "skipSeparationSpace");
  function $t(g) {
    let I = g.position, G = g.input.charCodeAt(I);
    return !!((G === 45 || G === 46) && G === g.input.charCodeAt(I + 1) && G === g.input.charCodeAt(I + 2) && (I += 3, G = g.input.charCodeAt(I), G === 0 || _(G)));
  }
  p($t, "testDocumentSeparator");
  function _t(g, I) {
    I === 1 ? g.result += " " : I > 1 && (g.result += e.repeat(`
`, I - 1));
  }
  p(_t, "writeFoldedLines");
  function ee(g, I, G) {
    let Z, U, nt, S, N, tt;
    const V = g.kind, K = g.result;
    let st = g.input.charCodeAt(g.position);
    if (_(st) || B(st) || st === 35 || st === 38 || st === 42 || st === 33 || st === 124 || st === 62 || st === 39 || st === 34 || st === 37 || st === 64 || st === 96)
      return !1;
    if (st === 63 || st === 45) {
      const et = g.input.charCodeAt(g.position + 1);
      if (_(et) || G && B(et))
        return !1;
    }
    for (g.kind = "scalar", g.result = "", Z = U = g.position, nt = !1; st !== 0; ) {
      if (st === 58) {
        const et = g.input.charCodeAt(g.position + 1);
        if (_(et) || G && B(et))
          break;
      } else if (st === 35) {
        const et = g.input.charCodeAt(g.position - 1);
        if (_(et))
          break;
      } else {
        if (g.position === g.lineStart && $t(g) || G && B(st))
          break;
        if (b(st))
          if (S = g.line, N = g.lineStart, tt = g.lineIndent, mt(g, !1, -1), g.lineIndent >= I) {
            nt = !0, st = g.input.charCodeAt(g.position);
            continue;
          } else {
            g.position = U, g.line = S, g.lineStart = N, g.lineIndent = tt;
            break;
          }
      }
      nt && (rt(g, Z, U, !1), _t(g, g.line - S), Z = U = g.position, nt = !1), T(st) || (U = g.position + 1), st = g.input.charCodeAt(++g.position);
    }
    return rt(g, Z, U, !1), g.result ? !0 : (g.kind = V, g.result = K, !1);
  }
  p(ee, "readPlainScalar");
  function ae(g, I) {
    let G, Z, U = g.input.charCodeAt(g.position);
    if (U !== 39)
      return !1;
    for (g.kind = "scalar", g.result = "", g.position++, G = Z = g.position; (U = g.input.charCodeAt(g.position)) !== 0; )
      if (U === 39)
        if (rt(g, G, g.position, !0), U = g.input.charCodeAt(++g.position), U === 39)
          G = g.position, g.position++, Z = g.position;
        else
          return !0;
      else b(U) ? (rt(g, G, Z, !0), _t(g, mt(g, !1, I)), G = Z = g.position) : g.position === g.lineStart && $t(g) ? v(g, "unexpected end of the document within a single quoted scalar") : (g.position++, T(U) || (Z = g.position));
    v(g, "unexpected end of the stream within a single quoted scalar");
  }
  p(ae, "readSingleQuotedScalar");
  function Le(g, I) {
    let G, Z, U, nt = g.input.charCodeAt(g.position);
    if (nt !== 34)
      return !1;
    for (g.kind = "scalar", g.result = "", g.position++, G = Z = g.position; (nt = g.input.charCodeAt(g.position)) !== 0; ) {
      if (nt === 34)
        return rt(g, G, g.position, !0), g.position++, !0;
      if (nt === 92) {
        if (rt(g, G, g.position, !0), nt = g.input.charCodeAt(++g.position), b(nt))
          mt(g, !1, I);
        else if (nt < 256 && Q[nt])
          g.result += D[nt], g.position++;
        else if ((U = E(nt)) > 0) {
          let S = U, N = 0;
          for (; S > 0; S--)
            nt = g.input.charCodeAt(++g.position), (U = A(nt)) >= 0 ? N = (N << 4) + U : v(g, "expected hexadecimal character");
          g.result += W(N), g.position++;
        } else
          v(g, "unknown escape sequence");
        G = Z = g.position;
      } else b(nt) ? (rt(g, G, Z, !0), _t(g, mt(g, !1, I)), G = Z = g.position) : g.position === g.lineStart && $t(g) ? v(g, "unexpected end of the document within a double quoted scalar") : (g.position++, T(nt) || (Z = g.position));
    }
    v(g, "unexpected end of the stream within a double quoted scalar");
  }
  p(Le, "readDoubleQuotedScalar");
  function qr(g, I) {
    let G = !0, Z, U, nt;
    const S = g.tag;
    let N;
    const tt = g.anchor;
    let V, K, st, et;
    const ft = /* @__PURE__ */ Object.create(null);
    let dt, kt, vt, It = g.input.charCodeAt(g.position);
    if (It === 91)
      V = 93, et = !1, N = [];
    else if (It === 123)
      V = 125, et = !0, N = {};
    else
      return !1;
    for (g.anchor !== null && P(g, g.anchor, N), It = g.input.charCodeAt(++g.position); It !== 0; ) {
      if (mt(g, !0, I), It = g.input.charCodeAt(g.position), It === V)
        return g.position++, g.tag = S, g.anchor = tt, g.kind = et ? "mapping" : "sequence", g.result = N, !0;
      if (G ? It === 44 && v(g, "expected the node content, but found ','") : v(g, "missed comma between flow collection entries"), kt = dt = vt = null, K = st = !1, It === 63) {
        const Yt = g.input.charCodeAt(g.position + 1);
        _(Yt) && (K = st = !0, g.position++, mt(g, !0, I));
      }
      Z = g.line, U = g.lineStart, nt = g.position, Nt(g, I, o, !1, !0), kt = g.tag, dt = g.result, mt(g, !0, I), It = g.input.charCodeAt(g.position), (st || g.line === Z) && It === 58 && (K = !0, It = g.input.charCodeAt(++g.position), mt(g, !0, I), Nt(g, I, o, !1, !0), vt = g.result), et ? lt(g, N, ft, kt, dt, vt, Z, U, nt) : K ? N.push(lt(g, null, ft, kt, dt, vt, Z, U, nt)) : N.push(dt), mt(g, !0, I), It = g.input.charCodeAt(g.position), It === 44 ? (G = !0, It = g.input.charCodeAt(++g.position)) : G = !1;
    }
    v(g, "unexpected end of the stream within a flow collection");
  }
  p(qr, "readFlowCollection");
  function zr(g, I) {
    let G, Z = c, U = !1, nt = !1, S = I, N = 0, tt = !1, V, K = g.input.charCodeAt(g.position);
    if (K === 124)
      G = !1;
    else if (K === 62)
      G = !0;
    else
      return !1;
    for (g.kind = "scalar", g.result = ""; K !== 0; )
      if (K = g.input.charCodeAt(++g.position), K === 43 || K === 45)
        c === Z ? Z = K === 43 ? u : h : v(g, "repeat of a chomping mode identifier");
      else if ((V = F(K)) >= 0)
        V === 0 ? v(g, "bad explicit indentation width of a block scalar; it cannot be less than one") : nt ? v(g, "repeat of an indentation width identifier") : (S = I + V - 1, nt = !0);
      else
        break;
    if (T(K)) {
      do
        K = g.input.charCodeAt(++g.position);
      while (T(K));
      if (K === 35)
        do
          K = g.input.charCodeAt(++g.position);
        while (!b(K) && K !== 0);
    }
    for (; K !== 0; ) {
      for (wt(g), g.lineIndent = 0, K = g.input.charCodeAt(g.position); (!nt || g.lineIndent < S) && K === 32; )
        g.lineIndent++, K = g.input.charCodeAt(++g.position);
      if (!nt && g.lineIndent > S && (S = g.lineIndent), b(K)) {
        N++;
        continue;
      }
      if (!nt && S === 0 && v(g, "missing indentation for block scalar"), g.lineIndent < S) {
        Z === u ? g.result += e.repeat(`
`, U ? 1 + N : N) : Z === c && U && (g.result += `
`);
        break;
      }
      G ? T(K) ? (tt = !0, g.result += e.repeat(`
`, U ? 1 + N : N)) : tt ? (tt = !1, g.result += e.repeat(`
`, N + 1)) : N === 0 ? U && (g.result += " ") : g.result += e.repeat(`
`, N) : g.result += e.repeat(`
`, U ? 1 + N : N), U = !0, nt = !0, N = 0;
      const st = g.position;
      for (; !b(K) && K !== 0; )
        K = g.input.charCodeAt(++g.position);
      rt(g, st, g.position, !1);
    }
    return !0;
  }
  p(zr, "readBlockScalar");
  function De(g, I) {
    const G = g.tag, Z = g.anchor, U = [];
    let nt = !1;
    if (g.firstTabInLine !== -1) return !1;
    g.anchor !== null && P(g, g.anchor, U);
    let S = g.input.charCodeAt(g.position);
    for (; S !== 0 && (g.firstTabInLine !== -1 && (g.position = g.firstTabInLine, v(g, "tab characters must not be used in indentation")), S === 45); ) {
      const N = g.input.charCodeAt(g.position + 1);
      if (!_(N))
        break;
      if (nt = !0, g.position++, mt(g, !0, -1) && g.lineIndent <= I) {
        U.push(null), S = g.input.charCodeAt(g.position);
        continue;
      }
      const tt = g.line;
      if (Nt(g, I, n, !1, !0), U.push(g.result), mt(g, !0, -1), S = g.input.charCodeAt(g.position), (g.line === tt || g.lineIndent > I) && S !== 0)
        v(g, "bad indentation of a sequence entry");
      else if (g.lineIndent < I)
        break;
    }
    return nt ? (g.tag = G, g.anchor = Z, g.kind = "sequence", g.result = U, !0) : !1;
  }
  p(De, "readBlockSequence");
  function _r(g, I, G) {
    let Z, U, nt, S;
    const N = g.tag, tt = g.anchor, V = {}, K = /* @__PURE__ */ Object.create(null);
    let st = null, et = null, ft = null, dt = !1, kt = !1;
    if (g.firstTabInLine !== -1) return !1;
    g.anchor !== null && P(g, g.anchor, V);
    let vt = g.input.charCodeAt(g.position);
    for (; vt !== 0; ) {
      !dt && g.firstTabInLine !== -1 && (g.position = g.firstTabInLine, v(g, "tab characters must not be used in indentation"));
      const It = g.input.charCodeAt(g.position + 1), Yt = g.line;
      if ((vt === 63 || vt === 58) && _(It))
        vt === 63 ? (dt && (lt(g, V, K, st, et, null, U, nt, S), st = et = ft = null), kt = !0, dt = !0, Z = !0) : dt ? (dt = !1, Z = !0) : v(g, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), g.position += 1, vt = It;
      else {
        if (U = g.line, nt = g.lineStart, S = g.position, !Nt(g, G, a, !1, !0))
          break;
        if (g.line === Yt) {
          for (vt = g.input.charCodeAt(g.position); T(vt); )
            vt = g.input.charCodeAt(++g.position);
          if (vt === 58)
            vt = g.input.charCodeAt(++g.position), _(vt) || v(g, "a whitespace character is expected after the key-value separator within a block mapping"), dt && (lt(g, V, K, st, et, null, U, nt, S), st = et = ft = null), kt = !0, dt = !1, Z = !1, st = g.tag, et = g.result;
          else if (kt)
            v(g, "can not read an implicit mapping pair; a colon is missed");
          else
            return g.tag = N, g.anchor = tt, !0;
        } else if (kt)
          v(g, "can not read a block mapping entry; a multiline key may not be an implicit key");
        else
          return g.tag = N, g.anchor = tt, !0;
      }
      if ((g.line === Yt || g.lineIndent > I) && (dt && (U = g.line, nt = g.lineStart, S = g.position), Nt(g, I, l, !0, Z) && (dt ? et = g.result : ft = g.result), dt || (lt(g, V, K, st, et, ft, U, nt, S), st = et = ft = null), mt(g, !0, -1), vt = g.input.charCodeAt(g.position)), (g.line === Yt || g.lineIndent > I) && vt !== 0)
        v(g, "bad indentation of a mapping entry");
      else if (g.lineIndent < I)
        break;
    }
    return dt && lt(g, V, K, st, et, null, U, nt, S), kt && (g.tag = N, g.anchor = tt, g.kind = "mapping", g.result = V), kt;
  }
  p(_r, "readBlockMapping");
  function Wr(g) {
    let I = !1, G = !1, Z, U, nt = g.input.charCodeAt(g.position);
    if (nt !== 33) return !1;
    g.tag !== null && v(g, "duplication of a tag property"), nt = g.input.charCodeAt(++g.position), nt === 60 ? (I = !0, nt = g.input.charCodeAt(++g.position)) : nt === 33 ? (G = !0, Z = "!!", nt = g.input.charCodeAt(++g.position)) : Z = "!";
    let S = g.position;
    if (I) {
      do
        nt = g.input.charCodeAt(++g.position);
      while (nt !== 0 && nt !== 62);
      g.position < g.length ? (U = g.input.slice(S, g.position), nt = g.input.charCodeAt(++g.position)) : v(g, "unexpected end of the stream within a verbatim tag");
    } else {
      for (; nt !== 0 && !_(nt); )
        nt === 33 && (G ? v(g, "tag suffix cannot contain exclamation marks") : (Z = g.input.slice(S - 1, g.position + 1), y.test(Z) || v(g, "named tag handle cannot contain such characters"), G = !0, S = g.position + 1)), nt = g.input.charCodeAt(++g.position);
      U = g.input.slice(S, g.position), m.test(U) && v(g, "tag suffix cannot contain flow indicator characters");
    }
    U && !C.test(U) && v(g, "tag name cannot contain such characters: " + U);
    try {
      U = decodeURIComponent(U);
    } catch {
      v(g, "tag name is malformed: " + U);
    }
    return I ? g.tag = U : s.call(g.tagMap, Z) ? g.tag = g.tagMap[Z] + U : Z === "!" ? g.tag = "!" + U : Z === "!!" ? g.tag = "tag:yaml.org,2002:" + U : v(g, 'undeclared tag handle "' + Z + '"'), !0;
  }
  p(Wr, "readTagProperty");
  function cr(g) {
    let I = g.input.charCodeAt(g.position);
    if (I !== 38) return !1;
    g.anchor !== null && v(g, "duplication of an anchor property"), I = g.input.charCodeAt(++g.position);
    const G = g.position;
    for (; I !== 0 && !_(I) && !B(I); )
      I = g.input.charCodeAt(++g.position);
    return g.position === G && v(g, "name of an anchor node must contain at least one character"), g.anchor = g.input.slice(G, g.position), !0;
  }
  p(cr, "readAnchorProperty");
  function Ht(g) {
    let I = g.input.charCodeAt(g.position);
    if (I !== 42) return !1;
    I = g.input.charCodeAt(++g.position);
    const G = g.position;
    for (; I !== 0 && !_(I) && !B(I); )
      I = g.input.charCodeAt(++g.position);
    g.position === G && v(g, "name of an alias node must contain at least one character");
    const Z = g.input.slice(G, g.position);
    return s.call(g.anchorMap, Z) || v(g, 'unidentified alias "' + Z + '"'), g.result = g.anchorMap[Z], mt(g, !0, -1), !0;
  }
  p(Ht, "readAlias");
  function ur(g, I, G, Z) {
    const U = Bt(g);
    return it(g), pt(g, I), g.tag = null, g.anchor = null, g.kind = null, g.result = null, _r(g, G, Z) && g.kind === "mapping" ? (J(g), !0) : (Ct(g), pt(g, U), !1);
  }
  p(ur, "tryReadBlockMappingFromProperty");
  function Nt(g, I, G, Z, U) {
    let nt, S, N = 1, tt = !1, V = !1, K = null, st, et, ft;
    g.depth >= g.maxDepth && v(g, "nesting exceeded maxDepth (" + g.maxDepth + ")"), g.depth += 1, g.listener !== null && g.listener("open", g), g.tag = null, g.anchor = null, g.kind = null, g.result = null;
    const dt = nt = S = l === G || n === G;
    if (Z && mt(g, !0, -1) && (tt = !0, g.lineIndent > I ? N = 1 : g.lineIndent === I ? N = 0 : g.lineIndent < I && (N = -1)), N === 1)
      for (; ; ) {
        const kt = g.input.charCodeAt(g.position), vt = Bt(g);
        if (tt && (kt === 33 && g.tag !== null || kt === 38 && g.anchor !== null) || !Wr(g) && !cr(g))
          break;
        K === null && (K = vt), mt(g, !0, -1) ? (tt = !0, S = dt, g.lineIndent > I ? N = 1 : g.lineIndent === I ? N = 0 : g.lineIndent < I && (N = -1)) : S = !1;
      }
    if (S && (S = tt || U), N === 1 || l === G)
      if (o === G || a === G ? et = I : et = I + 1, ft = g.position - g.lineStart, N === 1)
        if (S && (De(g, ft) || _r(g, ft, et)) || qr(g, et))
          V = !0;
        else {
          const kt = g.input.charCodeAt(g.position);
          K !== null && dt && !S && kt !== 124 && kt !== 62 && ur(
            g,
            K,
            K.position - K.lineStart,
            et
          ) || nt && zr(g, et) || ae(g, et) || Le(g, et) ? V = !0 : Ht(g) ? (V = !0, (g.tag !== null || g.anchor !== null) && v(g, "alias node should not have any properties")) : ee(g, et, o === G) && (V = !0, g.tag === null && (g.tag = "?")), g.anchor !== null && P(g, g.anchor, g.result);
        }
      else N === 0 && (V = S && De(g, ft));
    if (g.tag === null)
      g.anchor !== null && P(g, g.anchor, g.result);
    else if (g.tag === "?") {
      g.result !== null && g.kind !== "scalar" && v(g, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + g.kind + '"');
      for (let kt = 0, vt = g.implicitTypes.length; kt < vt; kt += 1)
        if (st = g.implicitTypes[kt], st.resolve(g.result)) {
          g.result = st.construct(g.result), g.tag = st.tag, g.anchor !== null && P(g, g.anchor, g.result);
          break;
        }
    } else if (g.tag !== "!") {
      if (s.call(g.typeMap[g.kind || "fallback"], g.tag))
        st = g.typeMap[g.kind || "fallback"][g.tag];
      else {
        st = null;
        const kt = g.typeMap.multi[g.kind || "fallback"];
        for (let vt = 0, It = kt.length; vt < It; vt += 1)
          if (g.tag.slice(0, kt[vt].tag.length) === kt[vt].tag) {
            st = kt[vt];
            break;
          }
      }
      st || v(g, "unknown tag !<" + g.tag + ">"), g.result !== null && st.kind !== g.kind && v(g, "unacceptable node kind for !<" + g.tag + '> tag; it should be "' + st.kind + '", not "' + g.kind + '"'), st.resolve(g.result, g.tag) ? (g.result = st.construct(g.result, g.tag), g.anchor !== null && P(g, g.anchor, g.result)) : v(g, "cannot resolve a node with !<" + g.tag + "> explicit tag");
    }
    return g.listener !== null && g.listener("close", g), g.depth -= 1, g.tag !== null || g.anchor !== null || V;
  }
  p(Nt, "composeNode");
  function dr(g) {
    const I = g.position;
    let G = !1, Z;
    for (g.version = null, g.checkLineBreaks = g.legacy, g.tagMap = /* @__PURE__ */ Object.create(null), g.anchorMap = /* @__PURE__ */ Object.create(null); (Z = g.input.charCodeAt(g.position)) !== 0 && (mt(g, !0, -1), Z = g.input.charCodeAt(g.position), !(g.lineIndent > 0 || Z !== 37)); ) {
      G = !0, Z = g.input.charCodeAt(++g.position);
      let U = g.position;
      for (; Z !== 0 && !_(Z); )
        Z = g.input.charCodeAt(++g.position);
      const nt = g.input.slice(U, g.position), S = [];
      for (nt.length < 1 && v(g, "directive name must not be less than one character in length"); Z !== 0; ) {
        for (; T(Z); )
          Z = g.input.charCodeAt(++g.position);
        if (Z === 35) {
          do
            Z = g.input.charCodeAt(++g.position);
          while (Z !== 0 && !b(Z));
          break;
        }
        if (b(Z)) break;
        for (U = g.position; Z !== 0 && !_(Z); )
          Z = g.input.charCodeAt(++g.position);
        S.push(g.input.slice(U, g.position));
      }
      Z !== 0 && wt(g), s.call(at, nt) ? at[nt](g, nt, S) : z(g, 'unknown document directive "' + nt + '"');
    }
    if (mt(g, !0, -1), g.lineIndent === 0 && g.input.charCodeAt(g.position) === 45 && g.input.charCodeAt(g.position + 1) === 45 && g.input.charCodeAt(g.position + 2) === 45 ? (g.position += 3, mt(g, !0, -1)) : G && v(g, "directives end mark is expected"), Nt(g, g.lineIndent - 1, l, !1, !0), mt(g, !0, -1), g.checkLineBreaks && f.test(g.input.slice(I, g.position)) && z(g, "non-ASCII line breaks are interpreted as content"), g.documents.push(g.result), g.position === g.lineStart && $t(g)) {
      g.input.charCodeAt(g.position) === 46 && (g.position += 3, mt(g, !0, -1));
      return;
    }
    g.position < g.length - 1 && v(g, "end of the stream or a document separator is expected");
  }
  p(dr, "readDocument");
  function fe(g, I) {
    g = String(g), I = I || {}, g.length !== 0 && (g.charCodeAt(g.length - 1) !== 10 && g.charCodeAt(g.length - 1) !== 13 && (g += `
`), g.charCodeAt(0) === 65279 && (g = g.slice(1)));
    const G = new L(g, I), Z = g.indexOf("\0");
    for (Z !== -1 && (G.position = Z, v(G, "null byte is not allowed in input")), G.input += "\0"; G.input.charCodeAt(G.position) === 32; )
      G.lineIndent += 1, G.position += 1;
    for (; G.position < G.length - 1; )
      dr(G);
    return G.documents;
  }
  p(fe, "loadDocuments");
  function Pe(g, I, G) {
    I !== null && typeof I == "object" && typeof G > "u" && (G = I, I = null);
    const Z = fe(g, G);
    if (typeof I != "function")
      return Z;
    for (let U = 0, nt = Z.length; U < nt; U += 1)
      I(Z[U]);
  }
  p(Pe, "loadAll2");
  function Br(g, I) {
    const G = fe(g, I);
    if (G.length !== 0) {
      if (G.length === 1)
        return G[0];
      throw new t("expected a single document in the stream, but found more");
    }
  }
  return p(Br, "load2"), yo.loadAll = Pe, yo.load = Br, yo;
}
p(Qm, "requireLoader");
var Sn = {}, yd;
function Jm() {
  if (yd) return Sn;
  yd = 1;
  const e = os(), t = as(), r = xa(), i = Object.prototype.toString, s = Object.prototype.hasOwnProperty, o = 65279, a = 9, n = 10, l = 13, c = 32, h = 33, u = 34, d = 35, f = 37, m = 38, y = 39, C = 42, x = 44, b = 45, T = 58, _ = 61, B = 62, A = 63, E = 64, F = 91, Y = 93, W = 96, R = 123, Q = 124, D = 125, L = {};
  L[0] = "\\0", L[7] = "\\a", L[8] = "\\b", L[9] = "\\t", L[10] = "\\n", L[11] = "\\v", L[12] = "\\f", L[13] = "\\r", L[27] = "\\e", L[34] = '\\"', L[92] = "\\\\", L[133] = "\\N", L[160] = "\\_", L[8232] = "\\L", L[8233] = "\\P";
  const O = [
    "y",
    "Y",
    "yes",
    "Yes",
    "YES",
    "on",
    "On",
    "ON",
    "n",
    "N",
    "no",
    "No",
    "NO",
    "off",
    "Off",
    "OFF"
  ], v = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
  function z(S, N) {
    if (N === null) return {};
    const tt = {}, V = Object.keys(N);
    for (let K = 0, st = V.length; K < st; K += 1) {
      let et = V[K], ft = String(N[et]);
      et.slice(0, 2) === "!!" && (et = "tag:yaml.org,2002:" + et.slice(2));
      const dt = S.compiledTypeMap.fallback[et];
      dt && s.call(dt.styleAliases, ft) && (ft = dt.styleAliases[ft]), tt[et] = ft;
    }
    return tt;
  }
  p(z, "compileStyleMap");
  function P(S) {
    let N, tt;
    const V = S.toString(16).toUpperCase();
    if (S <= 255)
      N = "x", tt = 2;
    else if (S <= 65535)
      N = "u", tt = 4;
    else if (S <= 4294967295)
      N = "U", tt = 8;
    else
      throw new t("code point within a string may not be greater than 0xFFFFFFFF");
    return "\\" + N + e.repeat("0", tt - V.length) + V;
  }
  p(P, "encodeHex");
  const it = 1, J = 2;
  function Ct(S) {
    this.schema = S.schema || r, this.indent = Math.max(1, S.indent || 2), this.noArrayIndent = S.noArrayIndent || !1, this.skipInvalid = S.skipInvalid || !1, this.flowLevel = e.isNothing(S.flowLevel) ? -1 : S.flowLevel, this.styleMap = z(this.schema, S.styles || null), this.sortKeys = S.sortKeys || !1, this.lineWidth = S.lineWidth || 80, this.noRefs = S.noRefs || !1, this.noCompatMode = S.noCompatMode || !1, this.condenseFlow = S.condenseFlow || !1, this.quotingType = S.quotingType === '"' ? J : it, this.forceQuotes = S.forceQuotes || !1, this.replacer = typeof S.replacer == "function" ? S.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
  }
  p(Ct, "State");
  function Bt(S, N) {
    const tt = e.repeat(" ", N);
    let V = 0, K = "";
    const st = S.length;
    for (; V < st; ) {
      let et;
      const ft = S.indexOf(`
`, V);
      ft === -1 ? (et = S.slice(V), V = st) : (et = S.slice(V, ft + 1), V = ft + 1), et.length && et !== `
` && (K += tt), K += et;
    }
    return K;
  }
  p(Bt, "indentString");
  function pt(S, N) {
    return `
` + e.repeat(" ", S.indent * N);
  }
  p(pt, "generateNextLine");
  function at(S, N) {
    for (let tt = 0, V = S.implicitTypes.length; tt < V; tt += 1)
      if (S.implicitTypes[tt].resolve(N))
        return !0;
    return !1;
  }
  p(at, "testImplicitResolving");
  function rt(S) {
    return S === c || S === a;
  }
  p(rt, "isWhitespace");
  function ot(S) {
    return S >= 32 && S <= 126 || S >= 161 && S <= 55295 && S !== 8232 && S !== 8233 || S >= 57344 && S <= 65533 && S !== o || S >= 65536 && S <= 1114111;
  }
  p(ot, "isPrintable");
  function lt(S) {
    return ot(S) && S !== o && // - b-char
    S !== l && S !== n;
  }
  p(lt, "isNsCharOrWhitespace");
  function wt(S, N, tt) {
    const V = lt(S), K = V && !rt(S);
    return (
      // ns-plain-safe
      (tt ? V : V && // - c-flow-indicator
      S !== x && S !== F && S !== Y && S !== R && S !== D) && // ns-plain-char
      S !== d && // false on '#'
      !(N === T && !K) || // false on ': '
      lt(N) && !rt(N) && S === d || // change to true on '[^ ]#'
      N === T && K
    );
  }
  p(wt, "isPlainSafe");
  function mt(S) {
    return ot(S) && S !== o && !rt(S) && // - s-white
    // - (c-indicator ::=
    // “-” | “?” | “:” | “,” | “[” | “]” | “{” | “}”
    S !== b && S !== A && S !== T && S !== x && S !== F && S !== Y && S !== R && S !== D && // | “#” | “&” | “*” | “!” | “|” | “=” | “>” | “'” | “"”
    S !== d && S !== m && S !== C && S !== h && S !== Q && S !== _ && S !== B && S !== y && S !== u && // | “%” | “@” | “`”)
    S !== f && S !== E && S !== W;
  }
  p(mt, "isPlainSafeFirst");
  function $t(S) {
    return !rt(S) && S !== T;
  }
  p($t, "isPlainSafeLast");
  function _t(S, N) {
    const tt = S.charCodeAt(N);
    let V;
    return tt >= 55296 && tt <= 56319 && N + 1 < S.length && (V = S.charCodeAt(N + 1), V >= 56320 && V <= 57343) ? (tt - 55296) * 1024 + V - 56320 + 65536 : tt;
  }
  p(_t, "codePointAt");
  function ee(S) {
    return /^\n* /.test(S);
  }
  p(ee, "needIndentIndicator");
  const ae = 1, Le = 2, qr = 3, zr = 4, De = 5;
  function _r(S, N, tt, V, K, st, et, ft) {
    let dt, kt = 0, vt = null, It = !1, Yt = !1;
    const gi = V !== -1;
    let fr = -1, Me = mt(_t(S, 0)) && $t(_t(S, S.length - 1));
    if (N || et)
      for (dt = 0; dt < S.length; kt >= 65536 ? dt += 2 : dt++) {
        if (kt = _t(S, dt), !ot(kt))
          return De;
        Me = Me && wt(kt, vt, ft), vt = kt;
      }
    else {
      for (dt = 0; dt < S.length; kt >= 65536 ? dt += 2 : dt++) {
        if (kt = _t(S, dt), kt === n)
          It = !0, gi && (Yt = Yt || // Foldable line = too long, and not more-indented.
          dt - fr - 1 > V && S[fr + 1] !== " ", fr = dt);
        else if (!ot(kt))
          return De;
        Me = Me && wt(kt, vt, ft), vt = kt;
      }
      Yt = Yt || gi && dt - fr - 1 > V && S[fr + 1] !== " ";
    }
    return !It && !Yt ? Me && !et && !K(S) ? ae : st === J ? De : Le : tt > 9 && ee(S) ? De : et ? st === J ? De : Le : Yt ? zr : qr;
  }
  p(_r, "chooseScalarStyle");
  function Wr(S, N, tt, V, K) {
    S.dump = (function() {
      if (N.length === 0)
        return S.quotingType === J ? '""' : "''";
      if (!S.noCompatMode && (O.indexOf(N) !== -1 || v.test(N)))
        return S.quotingType === J ? '"' + N + '"' : "'" + N + "'";
      const st = S.indent * Math.max(1, tt), et = S.lineWidth === -1 ? -1 : Math.max(Math.min(S.lineWidth, 40), S.lineWidth - st), ft = V || // No block styles in flow mode.
      S.flowLevel > -1 && tt >= S.flowLevel;
      function dt(kt) {
        return at(S, kt);
      }
      switch (p(dt, "testAmbiguity"), _r(
        N,
        ft,
        S.indent,
        et,
        dt,
        S.quotingType,
        S.forceQuotes && !V,
        K
      )) {
        case ae:
          return N;
        case Le:
          return "'" + N.replace(/'/g, "''") + "'";
        case qr:
          return "|" + cr(N, S.indent) + Ht(Bt(N, st));
        case zr:
          return ">" + cr(N, S.indent) + Ht(Bt(ur(N, et), st));
        case De:
          return '"' + dr(N) + '"';
        default:
          throw new t("impossible error: invalid scalar style");
      }
    })();
  }
  p(Wr, "writeScalar");
  function cr(S, N) {
    const tt = ee(S) ? String(N) : "", V = S[S.length - 1] === `
`, st = V && (S[S.length - 2] === `
` || S === `
`) ? "+" : V ? "" : "-";
    return tt + st + `
`;
  }
  p(cr, "blockHeader");
  function Ht(S) {
    return S[S.length - 1] === `
` ? S.slice(0, -1) : S;
  }
  p(Ht, "dropEndingNewline");
  function ur(S, N) {
    const tt = /(\n+)([^\n]*)/g;
    let V = (function() {
      let ft = S.indexOf(`
`);
      return ft = ft !== -1 ? ft : S.length, tt.lastIndex = ft, Nt(S.slice(0, ft), N);
    })(), K = S[0] === `
` || S[0] === " ", st, et;
    for (; et = tt.exec(S); ) {
      const ft = et[1], dt = et[2];
      st = dt[0] === " ", V += ft + (!K && !st && dt !== "" ? `
` : "") + Nt(dt, N), K = st;
    }
    return V;
  }
  p(ur, "foldString");
  function Nt(S, N) {
    if (S === "" || S[0] === " ") return S;
    const tt = / [^ ]/g;
    let V, K = 0, st, et = 0, ft = 0, dt = "";
    for (; V = tt.exec(S); )
      ft = V.index, ft - K > N && (st = et > K ? et : ft, dt += `
` + S.slice(K, st), K = st + 1), et = ft;
    return dt += `
`, S.length - K > N && et > K ? dt += S.slice(K, et) + `
` + S.slice(et + 1) : dt += S.slice(K), dt.slice(1);
  }
  p(Nt, "foldLine");
  function dr(S) {
    let N = "", tt = 0;
    for (let V = 0; V < S.length; tt >= 65536 ? V += 2 : V++) {
      tt = _t(S, V);
      const K = L[tt];
      !K && ot(tt) ? (N += S[V], tt >= 65536 && (N += S[V + 1])) : N += K || P(tt);
    }
    return N;
  }
  p(dr, "escapeString");
  function fe(S, N, tt) {
    let V = "";
    const K = S.tag;
    for (let st = 0, et = tt.length; st < et; st += 1) {
      let ft = tt[st];
      S.replacer && (ft = S.replacer.call(tt, String(st), ft)), (G(S, N, ft, !1, !1) || typeof ft > "u" && G(S, N, null, !1, !1)) && (V !== "" && (V += "," + (S.condenseFlow ? "" : " ")), V += S.dump);
    }
    S.tag = K, S.dump = "[" + V + "]";
  }
  p(fe, "writeFlowSequence");
  function Pe(S, N, tt, V) {
    let K = "";
    const st = S.tag;
    for (let et = 0, ft = tt.length; et < ft; et += 1) {
      let dt = tt[et];
      S.replacer && (dt = S.replacer.call(tt, String(et), dt)), (G(S, N + 1, dt, !0, !0, !1, !0) || typeof dt > "u" && G(S, N + 1, null, !0, !0, !1, !0)) && ((!V || K !== "") && (K += pt(S, N)), S.dump && n === S.dump.charCodeAt(0) ? K += "-" : K += "- ", K += S.dump);
    }
    S.tag = st, S.dump = K || "[]";
  }
  p(Pe, "writeBlockSequence");
  function Br(S, N, tt) {
    let V = "";
    const K = S.tag, st = Object.keys(tt);
    for (let et = 0, ft = st.length; et < ft; et += 1) {
      let dt = "";
      V !== "" && (dt += ", "), S.condenseFlow && (dt += '"');
      const kt = st[et];
      let vt = tt[kt];
      S.replacer && (vt = S.replacer.call(tt, kt, vt)), G(S, N, kt, !1, !1) && (S.dump.length > 1024 && (dt += "? "), dt += S.dump + (S.condenseFlow ? '"' : "") + ":" + (S.condenseFlow ? "" : " "), G(S, N, vt, !1, !1) && (dt += S.dump, V += dt));
    }
    S.tag = K, S.dump = "{" + V + "}";
  }
  p(Br, "writeFlowMapping");
  function g(S, N, tt, V) {
    let K = "";
    const st = S.tag, et = Object.keys(tt);
    if (S.sortKeys === !0)
      et.sort();
    else if (typeof S.sortKeys == "function")
      et.sort(S.sortKeys);
    else if (S.sortKeys)
      throw new t("sortKeys must be a boolean or a function");
    for (let ft = 0, dt = et.length; ft < dt; ft += 1) {
      let kt = "";
      (!V || K !== "") && (kt += pt(S, N));
      const vt = et[ft];
      let It = tt[vt];
      if (S.replacer && (It = S.replacer.call(tt, vt, It)), !G(S, N + 1, vt, !0, !0, !0))
        continue;
      const Yt = S.tag !== null && S.tag !== "?" || S.dump && S.dump.length > 1024;
      Yt && (S.dump && n === S.dump.charCodeAt(0) ? kt += "?" : kt += "? "), kt += S.dump, Yt && (kt += pt(S, N)), G(S, N + 1, It, !0, Yt) && (S.dump && n === S.dump.charCodeAt(0) ? kt += ":" : kt += ": ", kt += S.dump, K += kt);
    }
    S.tag = st, S.dump = K || "{}";
  }
  p(g, "writeBlockMapping");
  function I(S, N, tt) {
    const V = tt ? S.explicitTypes : S.implicitTypes;
    for (let K = 0, st = V.length; K < st; K += 1) {
      const et = V[K];
      if ((et.instanceOf || et.predicate) && (!et.instanceOf || typeof N == "object" && N instanceof et.instanceOf) && (!et.predicate || et.predicate(N))) {
        if (tt ? et.multi && et.representName ? S.tag = et.representName(N) : S.tag = et.tag : S.tag = "?", et.represent) {
          const ft = S.styleMap[et.tag] || et.defaultStyle;
          let dt;
          if (i.call(et.represent) === "[object Function]")
            dt = et.represent(N, ft);
          else if (s.call(et.represent, ft))
            dt = et.represent[ft](N, ft);
          else
            throw new t("!<" + et.tag + '> tag resolver accepts not "' + ft + '" style');
          S.dump = dt;
        }
        return !0;
      }
    }
    return !1;
  }
  p(I, "detectType");
  function G(S, N, tt, V, K, st, et) {
    S.tag = null, S.dump = tt, I(S, tt, !1) || I(S, tt, !0);
    const ft = i.call(S.dump), dt = V;
    V && (V = S.flowLevel < 0 || S.flowLevel > N);
    const kt = ft === "[object Object]" || ft === "[object Array]";
    let vt, It;
    if (kt && (vt = S.duplicates.indexOf(tt), It = vt !== -1), (S.tag !== null && S.tag !== "?" || It || S.indent !== 2 && N > 0) && (K = !1), It && S.usedDuplicates[vt])
      S.dump = "*ref_" + vt;
    else {
      if (kt && It && !S.usedDuplicates[vt] && (S.usedDuplicates[vt] = !0), ft === "[object Object]")
        V && Object.keys(S.dump).length !== 0 ? (g(S, N, S.dump, K), It && (S.dump = "&ref_" + vt + S.dump)) : (Br(S, N, S.dump), It && (S.dump = "&ref_" + vt + " " + S.dump));
      else if (ft === "[object Array]")
        V && S.dump.length !== 0 ? (S.noArrayIndent && !et && N > 0 ? Pe(S, N - 1, S.dump, K) : Pe(S, N, S.dump, K), It && (S.dump = "&ref_" + vt + S.dump)) : (fe(S, N, S.dump), It && (S.dump = "&ref_" + vt + " " + S.dump));
      else if (ft === "[object String]")
        S.tag !== "?" && Wr(S, S.dump, N, st, dt);
      else {
        if (ft === "[object Undefined]")
          return !1;
        if (S.skipInvalid) return !1;
        throw new t("unacceptable kind of an object to dump " + ft);
      }
      if (S.tag !== null && S.tag !== "?") {
        let Yt = encodeURI(
          S.tag[0] === "!" ? S.tag.slice(1) : S.tag
        ).replace(/!/g, "%21");
        S.tag[0] === "!" ? Yt = "!" + Yt : Yt.slice(0, 18) === "tag:yaml.org,2002:" ? Yt = "!!" + Yt.slice(18) : Yt = "!<" + Yt + ">", S.dump = Yt + " " + S.dump;
      }
    }
    return !0;
  }
  p(G, "writeNode");
  function Z(S, N) {
    const tt = [], V = [];
    U(S, tt, V);
    const K = V.length;
    for (let st = 0; st < K; st += 1)
      N.duplicates.push(tt[V[st]]);
    N.usedDuplicates = new Array(K);
  }
  p(Z, "getDuplicateReferences");
  function U(S, N, tt) {
    if (S !== null && typeof S == "object") {
      const V = N.indexOf(S);
      if (V !== -1)
        tt.indexOf(V) === -1 && tt.push(V);
      else if (N.push(S), Array.isArray(S))
        for (let K = 0, st = S.length; K < st; K += 1)
          U(S[K], N, tt);
      else {
        const K = Object.keys(S);
        for (let st = 0, et = K.length; st < et; st += 1)
          U(S[K[st]], N, tt);
      }
    }
  }
  p(U, "inspectNode");
  function nt(S, N) {
    N = N || {};
    const tt = new Ct(N);
    tt.noRefs || Z(S, tt);
    let V = S;
    return tt.replacer && (V = tt.replacer.call({ "": V }, "", V)), G(tt, 0, V, !0, !0) ? tt.dump + `
` : "";
  }
  return p(nt, "dump2"), Sn.dump = nt, Sn;
}
p(Jm, "requireDumper");
var Cd;
function ty() {
  if (Cd) return Ce;
  Cd = 1;
  const e = Qm(), t = Jm();
  function r(i, s) {
    return function() {
      throw new Error("Function yaml." + i + " is removed in js-yaml 4. Use yaml." + s + " instead, which is now safe by default.");
    };
  }
  return p(r, "renamed"), Ce.Type = we(), Ce.Schema = lh(), Ce.FAILSAFE_SCHEMA = dh(), Ce.JSON_SCHEMA = yh(), Ce.CORE_SCHEMA = Ch(), Ce.DEFAULT_SCHEMA = xa(), Ce.load = e.load, Ce.loadAll = e.loadAll, Ce.dump = t.dump, Ce.YAMLException = as(), Ce.types = {
    binary: kh(),
    float: mh(),
    map: uh(),
    null: fh(),
    pairs: Sh(),
    set: wh(),
    timestamp: xh(),
    bool: ph(),
    int: gh(),
    merge: bh(),
    omap: Th(),
    seq: ch(),
    str: hh()
  }, Ce.safeLoad = r("safeLoad", "load"), Ce.safeLoadAll = r("safeLoadAll", "loadAll"), Ce.safeDump = r("safeDump", "dump"), Ce;
}
p(ty, "requireJsYaml");
var Vv = ty(), Kv = /* @__PURE__ */ Km(Vv), {
  Type: rM,
  Schema: iM,
  FAILSAFE_SCHEMA: sM,
  JSON_SCHEMA: Zv,
  CORE_SCHEMA: oM,
  DEFAULT_SCHEMA: aM,
  load: Qv,
  loadAll: nM,
  dump: lM,
  YAMLException: hM,
  types: cM,
  safeLoad: uM,
  safeLoadAll: dM,
  safeDump: fM
} = Kv, Jv = {
  common: Ys,
  getConfig: Qt,
  insertCluster: om,
  insertEdge: lm,
  insertEdgeLabel: Vl,
  insertMarkers: um,
  insertNode: Xl,
  interpolateToCurve: _l,
  labelHelper: Tt,
  log: q,
  positionEdgeLabel: vS
}, Ws = {}, ey = /* @__PURE__ */ p((e) => {
  for (const t of e)
    Ws[t.name] = t;
}, "registerLayoutLoaders"), tL = /* @__PURE__ */ p(() => {
  ey([
    {
      name: "dagre",
      loader: /* @__PURE__ */ p(async () => await import("./dagre-GXQ25YYZ-BJBzOitj.js"), "loader")
    },
    {
      name: "swimlane",
      loader: /* @__PURE__ */ p(async () => await import("./swimlanes-42K2YHIH-DvTsuOdt.js"), "loader")
    },
    {
      name: "cose-bilkent",
      loader: /* @__PURE__ */ p(async () => await import("./cose-bilkent-JH36ORCC-BlQZ_e-o.js"), "loader")
    }
  ]);
}, "registerDefaultLayoutLoaders");
tL();
var pM = /* @__PURE__ */ p(async (e, t) => {
  if (!(e.layoutAlgorithm in Ws))
    throw new Error(`Unknown layout algorithm: ${e.layoutAlgorithm}`);
  if (e.diagramId)
    for (const h of e.nodes) {
      const u = h.domId || h.id;
      h.domId = `${e.diagramId}-${u}`;
    }
  const r = Ws[e.layoutAlgorithm], i = await r.loader(), { theme: s, themeVariables: o } = e.config, { useGradient: a, gradientStart: n, gradientStop: l } = o, c = t.attr("id");
  if (t.append("defs").append("filter").attr("id", `${c}-drop-shadow`).attr("height", "130%").attr("width", "130%").append("feDropShadow").attr("dx", "4").attr("dy", "4").attr("stdDeviation", 0).attr("flood-opacity", "0.06").attr("flood-color", `${s?.includes("dark") ? "#FFFFFF" : "#000000"}`), t.append("defs").append("filter").attr("id", `${c}-drop-shadow-small`).attr("height", "150%").attr("width", "150%").append("feDropShadow").attr("dx", "2").attr("dy", "2").attr("stdDeviation", 0).attr("flood-opacity", "0.06").attr("flood-color", `${s?.includes("dark") ? "#FFFFFF" : "#000000"}`), a) {
    const h = t.append("linearGradient").attr("id", t.attr("id") + "-gradient").attr("gradientUnits", "objectBoundingBox").attr("x1", "0%").attr("y1", "0%").attr("x2", "100%").attr("y2", "0%");
    h.append("svg:stop").attr("offset", "0%").attr("stop-color", n).attr("stop-opacity", 1), h.append("svg:stop").attr("offset", "100%").attr("stop-color", l).attr("stop-opacity", 1);
  }
  return i.render(e, t, Jv, {
    algorithm: r.algorithm
  });
}, "render"), gM = /* @__PURE__ */ p((e = "", { fallback: t = "dagre" } = {}) => {
  if (e in Ws)
    return e;
  if (t in Ws)
    return q.warn(`Layout algorithm ${e} is not registered. Using ${t} as fallback.`), t;
  throw new Error(`Both layout algorithms ${e} and ${t} are not registered.`);
}, "getRegisteredLayoutAlgorithm"), _h = "comm", ry = "rule", iy = "decl", eL = "@media", rL = "@import", iL = "@supports", sL = "@namespace", il = "@keyframes", sy = "@layer", oL = "@scope", aL = Math.abs, Ds = String.fromCharCode;
function oy(e) {
  return e.trim();
}
function sl(e, t, r) {
  return e.replace(t, r);
}
function Di(e, t) {
  return e.charCodeAt(t) | 0;
}
function ts(e, t, r) {
  return e.slice(t, r);
}
function er(e) {
  return e.length;
}
function ay(e) {
  return e.length;
}
function Co(e, t) {
  return t.push(e), e;
}
var ba = 1, es = 1, ny = 0, We = 0, ne = 0, ns = "";
function Bh(e, t, r, i, s, o, a, n) {
  return { value: e, root: t, parent: r, type: i, props: s, children: o, line: ba, column: es, length: a, return: "", siblings: n };
}
function nL() {
  return ne;
}
function lL() {
  return ne = We > 0 ? Di(ns, --We) : 0, es--, ne === 10 && (es = 1, ba--), ne;
}
function Ge() {
  return ne = We < ny ? Di(ns, We++) : 0, es++, ne === 10 && (es = 1, ba++), ne;
}
function Or() {
  return Di(ns, We);
}
function Fo() {
  return We;
}
function ka(e, t) {
  return ts(ns, e, t);
}
function Hs(e) {
  switch (e) {
    // \0 \t \n \r \s whitespace token
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    // ! + , / > @ ~ isolate token
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    // ; { } breakpoint token
    case 59:
    case 123:
    case 125:
      return 4;
    // : accompanied token
    case 58:
      return 3;
    // " ' ( [ opening delimit token
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    // ) ] closing delimit token
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function hL(e) {
  return ba = es = 1, ny = er(ns = e), We = 0, [];
}
function cL(e) {
  return ns = "", e;
}
function wn(e) {
  return oy(ka(We - 1, ol(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function uL(e) {
  for (; (ne = Or()) && ne < 33; )
    Ge();
  return Hs(e) > 2 || Hs(ne) > 3 ? "" : " ";
}
function dL(e, t) {
  for (; --t && Ge() && !(ne < 48 || ne > 102 || ne > 57 && ne < 65 || ne > 70 && ne < 97); )
    ;
  return ka(e, Fo() + (t < 6 && Or() == 32 && Ge() == 32));
}
function ol(e) {
  for (; Ge(); )
    switch (ne) {
      // ] ) " '
      case e:
        return We;
      // " '
      case 34:
      case 39:
        e !== 34 && e !== 39 && ol(ne);
        break;
      // (
      case 40:
        e === 41 && ol(e);
        break;
      // \
      case 92:
        Ge();
        break;
    }
  return We;
}
function fL(e, t) {
  for (; Ge() && e + ne !== 57; )
    if (e + ne === 84 && Or() === 47)
      break;
  return "/*" + ka(t, We - 1) + "*" + Ds(e === 47 ? e : Ge());
}
function pL(e) {
  for (; !Hs(Or()); )
    Ge();
  return ka(e, We);
}
function gL(e) {
  return cL(Ao("", null, null, null, [""], e = hL(e), 0, [0], e));
}
function Ao(e, t, r, i, s, o, a, n, l) {
  for (var c = 0, h = 0, u = a, d = 0, f = 0, m = 0, y = 1, C = 1, x = 1, b = 0, T = 0, _ = "", B = s, A = o, E = i, F = _; C; )
    switch (m = T, T = Ge()) {
      // (
      case 40:
        m != 108 && Di(F, u - 1) == 58 ? (b++, F += "(") : F += wn(T);
        break;
      // )
      case 41:
        b--, F += ")";
        break;
      // " ' [
      case 34:
      case 39:
      case 91:
        F += wn(T);
        break;
      // \t \n \r \s
      case 9:
      case 10:
      case 13:
      case 32:
        if (b > 0) {
          F += Ds(T);
          break;
        }
        F += uL(m);
        break;
      // \
      case 92:
        F += dL(Fo() - 1, 7);
        continue;
      // /
      case 47:
        switch (Or()) {
          case 42:
          case 47:
            Co(mL(fL(Ge(), Fo()), t, r, l), l), (Hs(m || 1) == 5 || Hs(Or() || 1) == 5) && er(F) && ts(F, -1, void 0) !== " " && (F += " ");
            break;
          default:
            F += "/";
        }
        break;
      // {
      case 123 * y:
        n[c++] = er(F) * x;
      // } ; \0
      case 125 * y:
      case 59:
      case 0:
        if (b > 0 && T) {
          F += Ds(T);
          break;
        }
        switch (T) {
          // \0 }
          case 0:
          case 125:
            C = 0;
          // ;
          case 59 + h:
            x == -1 && (F = sl(F, /\f/g, "")), f > 0 && (er(F) - u || y === 0) && Co(f > 32 ? bd(F + ";", i, r, u - 1, l) : bd(sl(F, " ", "") + ";", i, r, u - 2, l), l);
            break;
          // @ ;
          case 59:
            F += ";";
          // { rule/at-rule
          default:
            if (Co(E = xd(F, t, r, c, h, s, n, _, B = [], A = [], u, o), o), T === 123)
              if (h === 0)
                Ao(F, t, E, E, B, o, u, n, A);
              else {
                switch (d) {
                  // c(ontainer)
                  case 99:
                    if (Di(F, 3) === 110) break;
                  // l(ayer)
                  case 108:
                    if (Di(F, 2) === 97) break;
                  default:
                    h = 0;
                  // d(ocument) m(edia) s(upports)
                  case 100:
                  case 109:
                  case 115:
                }
                h ? Ao(e, E, E, i && Co(xd(e, E, E, 0, 0, s, n, _, s, B = [], u, A), A), s, A, u, n, i ? B : A) : Ao(F, E, E, E, [""], A, 0, n, A);
              }
        }
        c = h = f = 0, y = x = 1, _ = F = "", u = a;
        break;
      // :
      case 58:
        u = 1 + er(F), f = m;
      default:
        if (y < 1) {
          if (T == 123)
            --y;
          else if (T == 125 && y++ == 0 && lL() == 125)
            continue;
        }
        switch (F += Ds(T), T * y) {
          // &
          case 38:
            x = h > 0 ? 1 : (F += "\f", -1);
            break;
          // ,
          case 44:
            if (b > 0) break;
            n[c++] = (er(F) - 1) * x, x = 1;
            break;
          // @
          case 64:
            Or() === 45 && (F += wn(Ge())), d = Or(), h = u = er(_ = F += pL(Fo())), T++;
            break;
          // -
          case 45:
            m === 45 && er(F) == 2 && (y = 0);
        }
    }
  return o;
}
function xd(e, t, r, i, s, o, a, n, l, c, h, u) {
  for (var d = s - 1, f = s === 0 ? o : [""], m = ay(f), y = 0, C = 0, x = 0; y < i; ++y)
    for (var b = 0, T = ts(e, d + 1, d = aL(C = a[y])), _ = e; b < m; ++b)
      (_ = oy(C > 0 ? f[b] + " " + T : sl(T, /&\f/g, f[b]))) && (l[x++] = _);
  return Bh(e, t, r, s === 0 ? ry : n, l, c, h, u);
}
function mL(e, t, r, i) {
  return Bh(e, t, r, _h, Ds(nL()), ts(e, 2, -2), 0, i);
}
function bd(e, t, r, i, s) {
  return Bh(e, t, r, iy, ts(e, 0, i), ts(e, i + 1, -1), i, s);
}
function al(e, t) {
  for (var r = "", i = 0; i < e.length; i++)
    r += t(e[i], i, e, t) || "";
  return r;
}
function yL(e, t, r, i) {
  switch (e.type) {
    case sy:
      if (e.children.length) break;
    case rL:
    case sL:
    case iy:
      return e.return = e.return || e.value;
    case _h:
      return "";
    case il:
      return e.return = e.value + "{" + al(e.children, i) + "}";
    case ry:
      if (!er(e.value = e.props.join(","))) return "";
  }
  return er(r = al(e.children, i)) ? e.return = e.value + "{" + r + "}" : "";
}
function CL(e) {
  var t = ay(e);
  return function(r, i, s, o) {
    for (var a = "", n = 0; n < t; n++)
      a += e[n](r, i, s, o) || "";
    return a;
  };
}
var ly = "c4", xL = /* @__PURE__ */ p((e) => /^\s*C4Context|C4Container|C4Component|C4Dynamic|C4Deployment/.test(e), "detector"), bL = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./c4Diagram-7LVT6UL2-BFN9NNee.js");
  return { id: ly, diagram: e };
}, "loader"), kL = {
  id: ly,
  detector: xL,
  loader: bL
}, TL = kL, hy = "flowchart", SL = /* @__PURE__ */ p((e, t) => t?.flowchart?.defaultRenderer === "dagre-wrapper" || t?.flowchart?.defaultRenderer === "elk" ? !1 : /^\s*graph/.test(e), "detector"), wL = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./flowDiagram-HODETNUW-C59eHPQ1.js");
  return { id: hy, diagram: e };
}, "loader"), _L = {
  id: hy,
  detector: SL,
  loader: wL
}, BL = _L, cy = "flowchart-v2", vL = /* @__PURE__ */ p((e, t) => t?.flowchart?.defaultRenderer === "dagre-d3" ? !1 : (t?.flowchart?.defaultRenderer === "elk" && (t.layout = "elk"), /^\s*graph/.test(e) && t?.flowchart?.defaultRenderer === "dagre-wrapper" ? !0 : /^\s*flowchart/.test(e)), "detector"), LL = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./flowDiagram-HODETNUW-C59eHPQ1.js");
  return { id: cy, diagram: e };
}, "loader"), FL = {
  id: cy,
  detector: vL,
  loader: LL
}, AL = FL, uy = "swimlane", EL = /* @__PURE__ */ p((e) => /^\s*swimlane-beta\b/.test(e), "detector"), ML = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./swimlanesDiagram-VR7AAH4N-Cts3h_u-.js");
  return { id: uy, diagram: e };
}, "loader"), $L = {
  id: uy,
  detector: EL,
  loader: ML
}, OL = $L, dy = "er", DL = /* @__PURE__ */ p((e) => /^\s*erDiagram/.test(e), "detector"), PL = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./erDiagram-RLTQ6QDP-CQPskzE7.js");
  return { id: dy, diagram: e };
}, "loader"), IL = {
  id: dy,
  detector: DL,
  loader: PL
}, RL = IL, fy = "gitGraph", NL = /* @__PURE__ */ p((e) => /^\s*gitGraph/.test(e), "detector"), qL = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./gitGraphDiagram-WWUBYQGX-BVl22hIr.js");
  return { id: fy, diagram: e };
}, "loader"), zL = {
  id: fy,
  detector: NL,
  loader: qL
}, WL = zL, py = "gantt", HL = /* @__PURE__ */ p((e) => /^\s*gantt/.test(e), "detector"), jL = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./ganttDiagram-EL5Y4UJY-C1rXN4sy.js");
  return { id: py, diagram: e };
}, "loader"), UL = {
  id: py,
  detector: HL,
  loader: jL
}, YL = UL, gy = "info", GL = /* @__PURE__ */ p((e) => /^\s*info/.test(e), "detector"), XL = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./infoDiagram-27XIBGKW-CpqVk-II.js");
  return { id: gy, diagram: e };
}, "loader"), VL = {
  id: gy,
  detector: GL,
  loader: XL
}, my = "pie", KL = /* @__PURE__ */ p((e) => /^\s*pie/.test(e), "detector"), ZL = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./pieDiagram-E7YTZNPT-Dpn2pReZ.js");
  return { id: my, diagram: e };
}, "loader"), QL = {
  id: my,
  detector: KL,
  loader: ZL
}, yy = "quadrantChart", JL = /* @__PURE__ */ p((e) => /^\s*quadrantChart/.test(e), "detector"), tF = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./quadrantDiagram-AXDQQJYC-C3DAv6Ns.js");
  return { id: yy, diagram: e };
}, "loader"), eF = {
  id: yy,
  detector: JL,
  loader: tF
}, rF = eF, Cy = "xychart", iF = /* @__PURE__ */ p((e) => /^\s*xychart(-beta)?/.test(e), "detector"), sF = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./xychartDiagram-S5SC5T6Z-oY50KqFj.js");
  return { id: Cy, diagram: e };
}, "loader"), oF = {
  id: Cy,
  detector: iF,
  loader: sF
}, aF = oF, xy = "requirement", nF = /* @__PURE__ */ p((e) => /^\s*requirement(Diagram)?/.test(e), "detector"), lF = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./requirementDiagram-BXWQKSXE-Dr8BZTCd.js");
  return { id: xy, diagram: e };
}, "loader"), hF = {
  id: xy,
  detector: nF,
  loader: lF
}, cF = hF, by = "sequence", uF = /* @__PURE__ */ p((e) => /^\s*sequenceDiagram/.test(e), "detector"), dF = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./sequenceDiagram-WJ2MYXX4-CCYOkyQw.js");
  return { id: by, diagram: e };
}, "loader"), fF = {
  id: by,
  detector: uF,
  loader: dF
}, pF = fF, ky = "class", gF = /* @__PURE__ */ p((e, t) => t?.class?.defaultRenderer === "dagre-wrapper" ? !1 : /^\s*classDiagram/.test(e), "detector"), mF = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./classDiagram-ZZMXUADV-BYiiUbnW.js");
  return { id: ky, diagram: e };
}, "loader"), yF = {
  id: ky,
  detector: gF,
  loader: mF
}, CF = yF, Ty = "classDiagram", xF = /* @__PURE__ */ p((e, t) => /^\s*classDiagram/.test(e) && t?.class?.defaultRenderer === "dagre-wrapper" ? !0 : /^\s*classDiagram-v2/.test(e), "detector"), bF = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./classDiagram-v2-VYDZK3BY-D6i1fAPo.js");
  return { id: Ty, diagram: e };
}, "loader"), kF = {
  id: Ty,
  detector: xF,
  loader: bF
}, TF = kF, Sy = "state", SF = /* @__PURE__ */ p((e, t) => t?.state?.defaultRenderer === "dagre-wrapper" ? !1 : /^\s*stateDiagram/.test(e), "detector"), wF = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./stateDiagram-D77RDMKH-4EhGrL0W.js");
  return { id: Sy, diagram: e };
}, "loader"), _F = {
  id: Sy,
  detector: SF,
  loader: wF
}, BF = _F, wy = "stateDiagram", vF = /* @__PURE__ */ p((e, t) => !!(/^\s*stateDiagram-v2/.test(e) || /^\s*stateDiagram/.test(e) && t?.state?.defaultRenderer === "dagre-wrapper"), "detector"), LF = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./stateDiagram-v2-MP3YSRHH-CZnOK9Lc.js");
  return { id: wy, diagram: e };
}, "loader"), FF = {
  id: wy,
  detector: vF,
  loader: LF
}, AF = FF, _y = "journey", EF = /* @__PURE__ */ p((e) => /^\s*journey/.test(e), "detector"), MF = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./journeyDiagram-3NMN7TZE-Dm8pNulv.js");
  return { id: _y, diagram: e };
}, "loader"), $F = {
  id: _y,
  detector: EF,
  loader: MF
}, OF = $F, DF = /* @__PURE__ */ p((e, t, r) => {
  q.debug(`rendering svg for syntax error
`);
  const i = ek(t), s = i.append("g");
  i.attr("viewBox", "0 0 2412 512"), Gd(i, 100, 512, !0), s.append("path").attr("class", "error-icon").attr(
    "d",
    "m411.313,123.313c6.25-6.25 6.25-16.375 0-22.625s-16.375-6.25-22.625,0l-32,32-9.375,9.375-20.688-20.688c-12.484-12.5-32.766-12.5-45.25,0l-16,16c-1.261,1.261-2.304,2.648-3.31,4.051-21.739-8.561-45.324-13.426-70.065-13.426-105.867,0-192,86.133-192,192s86.133,192 192,192 192-86.133 192-192c0-24.741-4.864-48.327-13.426-70.065 1.402-1.007 2.79-2.049 4.051-3.31l16-16c12.5-12.492 12.5-32.758 0-45.25l-20.688-20.688 9.375-9.375 32.001-31.999zm-219.313,100.687c-52.938,0-96,43.063-96,96 0,8.836-7.164,16-16,16s-16-7.164-16-16c0-70.578 57.422-128 128-128 8.836,0 16,7.164 16,16s-7.164,16-16,16z"
  ), s.append("path").attr("class", "error-icon").attr(
    "d",
    "m459.02,148.98c-6.25-6.25-16.375-6.25-22.625,0s-6.25,16.375 0,22.625l16,16c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688 6.25-6.25 6.25-16.375 0-22.625l-16.001-16z"
  ), s.append("path").attr("class", "error-icon").attr(
    "d",
    "m340.395,75.605c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688 6.25-6.25 6.25-16.375 0-22.625l-16-16c-6.25-6.25-16.375-6.25-22.625,0s-6.25,16.375 0,22.625l15.999,16z"
  ), s.append("path").attr("class", "error-icon").attr(
    "d",
    "m400,64c8.844,0 16-7.164 16-16v-32c0-8.836-7.156-16-16-16-8.844,0-16,7.164-16,16v32c0,8.836 7.156,16 16,16z"
  ), s.append("path").attr("class", "error-icon").attr(
    "d",
    "m496,96.586h-32c-8.844,0-16,7.164-16,16 0,8.836 7.156,16 16,16h32c8.844,0 16-7.164 16-16 0-8.836-7.156-16-16-16z"
  ), s.append("path").attr("class", "error-icon").attr(
    "d",
    "m436.98,75.605c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688l32-32c6.25-6.25 6.25-16.375 0-22.625s-16.375-6.25-22.625,0l-32,32c-6.251,6.25-6.251,16.375-0.001,22.625z"
  ), s.append("text").attr("class", "error-text").attr("x", 1440).attr("y", 250).attr("font-size", "150px").style("text-anchor", "middle").text("Syntax error in text"), s.append("text").attr("class", "error-text").attr("x", 1250).attr("y", 400).attr("font-size", "100px").style("text-anchor", "middle").text(`mermaid version ${r}`);
}, "draw"), By = { draw: DF }, PF = By, IF = {
  db: {},
  renderer: By,
  parser: {
    parse: /* @__PURE__ */ p(() => {
    }, "parse")
  }
}, RF = IF, vy = "flowchart-elk", NF = /* @__PURE__ */ p((e, t = {}) => (
  // If diagram explicitly states flowchart-elk
  /^\s*flowchart-elk/.test(e) || // If a flowchart/graph diagram has their default renderer set to elk
  /^\s*(flowchart|graph)/.test(e) && t?.flowchart?.defaultRenderer === "elk" ? (t.layout = "elk", !0) : !1
), "detector"), qF = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./flowDiagram-HODETNUW-C59eHPQ1.js");
  return { id: vy, diagram: e };
}, "loader"), zF = {
  id: vy,
  detector: NF,
  loader: qF
}, WF = zF, Ly = "timeline", HF = /* @__PURE__ */ p((e) => /^\s*timeline/.test(e), "detector"), jF = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./timeline-definition-24CTP7MA-CZ4of7l_.js");
  return { id: Ly, diagram: e };
}, "loader"), UF = {
  id: Ly,
  detector: HF,
  loader: jF
}, YF = UF, Fy = "mindmap", GF = /* @__PURE__ */ p((e) => /^\s*mindmap/.test(e), "detector"), XF = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./mindmap-definition-YA3MSWOX-E94Jc47L.js");
  return { id: Fy, diagram: e };
}, "loader"), VF = {
  id: Fy,
  detector: GF,
  loader: XF
}, KF = VF, Ay = "kanban", ZF = /* @__PURE__ */ p((e) => /^\s*kanban/.test(e), "detector"), QF = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./kanban-definition-UXKFOSKX-Co9P9Lwc.js");
  return { id: Ay, diagram: e };
}, "loader"), JF = {
  id: Ay,
  detector: ZF,
  loader: QF
}, tA = JF, Ey = "sankey", eA = /* @__PURE__ */ p((e) => /^\s*sankey(-beta)?/.test(e), "detector"), rA = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./sankeyDiagram-P5KCCOFB-BbPr4Rkl.js");
  return { id: Ey, diagram: e };
}, "loader"), iA = {
  id: Ey,
  detector: eA,
  loader: rA
}, sA = iA, My = "packet", oA = /* @__PURE__ */ p((e) => /^\s*packet(-beta)?/.test(e), "detector"), aA = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./diagram-Z3DM3KII-BEvPm7M5.js");
  return { id: My, diagram: e };
}, "loader"), nA = {
  id: My,
  detector: oA,
  loader: aA
}, $y = "radar", lA = /* @__PURE__ */ p((e) => /^\s*radar-beta/.test(e), "detector"), hA = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./diagram-UQ7AKVKN-wTJyaevc.js");
  return { id: $y, diagram: e };
}, "loader"), cA = {
  id: $y,
  detector: lA,
  loader: hA
}, Oy = "block", uA = /* @__PURE__ */ p((e) => /^\s*block(-beta)?/.test(e), "detector"), dA = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./blockDiagram-I7D4REHJ-BztgYq0o.js");
  return { id: Oy, diagram: e };
}, "loader"), fA = {
  id: Oy,
  detector: uA,
  loader: dA
}, pA = fA, Dy = "treeView", gA = /* @__PURE__ */ p((e) => /^\s*treeView-beta/.test(e), "detector"), mA = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./diagram-S7CK7UJ4-DhUu7XNr.js");
  return { id: Dy, diagram: e };
}, "loader"), yA = {
  id: Dy,
  detector: gA,
  loader: mA
}, CA = yA, Py = "architecture", xA = /* @__PURE__ */ p((e) => /^\s*architecture/.test(e), "detector"), bA = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./architectureDiagram-5GKGNRK7-D4c1CwBc.js");
  return { id: Py, diagram: e };
}, "loader"), kA = {
  id: Py,
  detector: xA,
  loader: bA
}, TA = kA, Iy = "eventmodeling", SA = /* @__PURE__ */ p((e) => /^\s*eventmodeling/.test(e), "detector"), wA = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./diagram-VSXAHHWV-Bmdkyxx7.js");
  return { id: Iy, diagram: e };
}, "loader"), _A = {
  id: Iy,
  detector: SA,
  loader: wA
}, BA = _A, Ry = "ishikawa", vA = /* @__PURE__ */ p((e) => /^\s*ishikawa(-beta)?\b/i.test(e), "detector"), LA = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./ishikawaDiagram-5VMMS53U-DY2bjQYe.js");
  return { id: Ry, diagram: e };
}, "loader"), FA = {
  id: Ry,
  detector: vA,
  loader: LA
}, Ny = "venn", AA = /* @__PURE__ */ p((e) => /^\s*venn-beta/.test(e), "detector"), EA = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./vennDiagram-4TSXK5OY-Cjunqe7N.js");
  return { id: Ny, diagram: e };
}, "loader"), MA = {
  id: Ny,
  detector: AA,
  loader: EA
}, $A = MA, qy = "treemap", OA = /* @__PURE__ */ p((e) => /^\s*treemap/.test(e), "detector"), DA = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./diagram-VX7I27RA-DF1oXWQe.js");
  return { id: qy, diagram: e };
}, "loader"), PA = {
  id: qy,
  detector: OA,
  loader: DA
}, zy = "wardley", IA = /* @__PURE__ */ p((e) => /^\s*wardley-beta/i.test(e), "detector"), RA = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./wardleyDiagram-VM6X3IG4-C82sYk7v.js");
  return { id: zy, diagram: e };
}, "loader"), NA = {
  id: zy,
  detector: IA,
  loader: RA
}, qA = NA, Wy = "cynefin", zA = /* @__PURE__ */ p((e) => /^\s*cynefin-beta(?:[\s:]|$)/.test(e), "detector"), WA = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./cynefinDiagram-5FMLGOSQ-By12D5-x.js");
  return { id: Wy, diagram: e };
}, "loader"), HA = {
  id: Wy,
  detector: zA,
  loader: WA
}, Hy = "railroad", jA = /* @__PURE__ */ p((e) => /^\s*railroad-beta/i.test(e), "detector"), UA = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./railroadDiagram-O6MQD6OU-CWI7-yW-.js");
  return { id: Hy, diagram: e };
}, "loader"), YA = {
  id: Hy,
  detector: jA,
  loader: UA
}, jy = "railroadEbnf", GA = /* @__PURE__ */ p((e) => /^\s*railroad-ebnf-beta/i.test(e), "detector"), XA = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./ebnfDiagram-PWID7BFC-B-N2F1CX.js");
  return { id: jy, diagram: e };
}, "loader"), VA = {
  id: jy,
  detector: GA,
  loader: XA
}, Uy = "railroadAbnf", KA = /* @__PURE__ */ p((e) => /^\s*railroad-abnf-beta/i.test(e), "detector"), ZA = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./abnfDiagram-VCTEODGH-Bp7R4yqt.js");
  return { id: Uy, diagram: e };
}, "loader"), QA = {
  id: Uy,
  detector: KA,
  loader: ZA
}, Yy = "railroadPeg", JA = /* @__PURE__ */ p((e) => /^\s*railroad-peg-beta/i.test(e), "detector"), tE = /* @__PURE__ */ p(async () => {
  const { diagram: e } = await import("./pegDiagram-XKGWAZYB-IAq_OxMd.js");
  return { id: Yy, diagram: e };
}, "loader"), eE = {
  id: Yy,
  detector: JA,
  loader: tE
}, kd = !1, Ta = /* @__PURE__ */ p(() => {
  kd || (kd = !0, Po("error", RF, (e) => e.toLowerCase().trim() === "error"), Po(
    "---",
    // --- diagram type may appear if YAML front-matter is not parsed correctly
    {
      db: {
        clear: /* @__PURE__ */ p(() => {
        }, "clear")
      },
      styles: {},
      // should never be used
      renderer: {
        draw: /* @__PURE__ */ p(() => {
        }, "draw")
      },
      parser: {
        parse: /* @__PURE__ */ p(() => {
          throw new Error(
            "Diagrams beginning with --- are not valid. If you were trying to use a YAML front-matter, please ensure that you've correctly opened and closed the YAML front-matter with un-indented `---` blocks"
          );
        }, "parse")
      },
      init: /* @__PURE__ */ p(() => null, "init")
      // no op
    },
    (e) => e.toLowerCase().trimStart().startsWith("---")
  ), Ln(WF, KF, TA), Ln(
    TL,
    tA,
    TF,
    CF,
    RL,
    YL,
    VL,
    QL,
    cF,
    pF,
    OL,
    AL,
    BL,
    YF,
    WL,
    AF,
    BF,
    OF,
    rF,
    sA,
    nA,
    aF,
    pA,
    BA,
    CA,
    cA,
    FA,
    PA,
    YA,
    VA,
    QA,
    eE,
    $A,
    qA,
    HA
  ));
}, "addDiagrams"), rE = /* @__PURE__ */ p(async () => {
  q.debug("Loading registered diagrams");
  const t = (await Promise.allSettled(
    Object.entries(oi).map(async ([r, { detector: i, loader: s }]) => {
      if (s)
        try {
          Mn(r);
        } catch {
          try {
            const { diagram: o, id: a } = await s();
            Po(a, o, i);
          } catch (o) {
            throw q.error(`Failed to load external diagram with key ${r}. Removing from detectors.`), delete oi[r], o;
          }
        }
    })
  )).filter((r) => r.status === "rejected");
  if (t.length > 0) {
    q.error(`Failed to load ${t.length} external diagrams`);
    for (const r of t)
      q.error(r);
    throw new Error(`Failed to load ${t.length} external diagrams`);
  }
}, "loadRegisteredDiagrams"), iE = "graphics-document document";
function Gy(e, t) {
  e.attr("role", iE), t !== "" && e.attr("aria-roledescription", t);
}
p(Gy, "setA11yDiagramInfo");
function Xy(e, t, r, i) {
  if (e.insert !== void 0) {
    if (r) {
      const s = `chart-desc-${i}`;
      e.attr("aria-describedby", s), e.insert("desc", ":first-child").attr("id", s).text(r);
    }
    if (t) {
      const s = `chart-title-${i}`;
      e.attr("aria-labelledby", s), e.insert("title", ":first-child").attr("id", s).text(t);
    }
  }
}
p(Xy, "addSVGa11yTitleDescription");
var ii, nl = (ii = class {
  constructor(t, r, i, s, o) {
    this.type = t, this.text = r, this.db = i, this.parser = s, this.renderer = o;
  }
  static async fromText(t, r = {}) {
    const i = Qt(), s = dl(t, i);
    t = w2(t) + `
`;
    try {
      Mn(s);
    } catch {
      const c = y0(s);
      if (!c)
        throw new zd(`Diagram ${s} not found.`);
      const { id: h, diagram: u } = await c();
      Po(h, u);
    }
    const { db: o, parser: a, renderer: n, init: l } = Mn(s);
    return a.parser && (a.parser.yy = o), o.clear?.(), l?.(i), r.title && o.setDiagramTitle?.(r.title), await a.parse(t), new ii(s, t, o, a, n);
  }
  async render(t, r) {
    await this.renderer.draw(this.text, t, r, this);
  }
  getParser() {
    return this.parser;
  }
  getType() {
    return this.type;
  }
}, p(ii, "Diagram"), ii), Td = [], sE = /* @__PURE__ */ p(() => {
  Td.forEach((e) => {
    e();
  }), Td = [];
}, "attachFunctions"), oE = /* @__PURE__ */ p((e) => e.replace(/^\s*%%(?!{)[^\n]+\n?/gm, "").trimStart(), "cleanupComments");
function Vy(e) {
  const t = e.match(qd);
  if (!t)
    return {
      text: e,
      metadata: {}
    };
  const r = t[1], i = r ? t[2].split(`
`).map((a) => a.startsWith(r) ? a.slice(r.length) : a).join(`
`) : t[2];
  let s = Qv(i, {
    // To support config, we need JSON schema.
    // https://www.yaml.org/spec/1.2/spec.html#id2803231
    schema: Zv
  }) ?? {};
  s = typeof s == "object" && !Array.isArray(s) ? s : {};
  const o = {};
  return s.displayMode && (o.displayMode = s.displayMode.toString()), s.title && (o.title = s.title.toString()), s.config && (o.config = s.config), {
    text: e.slice(t[0].length),
    metadata: o
  };
}
p(Vy, "extractFrontMatter");
var aE = /* @__PURE__ */ p((e) => e.replace(/\r\n?/g, `
`).replace(
  /<(\w+)([^>]*)>/g,
  (t, r, i) => "<" + r + i.replace(/="([^"]*)"/g, "='$1'") + ">"
), "cleanupText"), nE = /* @__PURE__ */ p((e) => {
  const { text: t, metadata: r } = Vy(e), { displayMode: i, title: s, config: o = {} } = r;
  return i && (o.gantt || (o.gantt = {}), o.gantt.displayMode = i), { title: s, config: o, text: t };
}, "processFrontmatter"), lE = /* @__PURE__ */ p((e) => {
  const t = Te.detectInit(e) ?? {}, r = Te.detectDirective(e, "wrap");
  return Array.isArray(r) ? t.wrap = r.some(({ type: i }) => i === "wrap") : r?.type === "wrap" && (t.wrap = !0), {
    text: u2(e),
    directive: t
  };
}, "processDirectives");
function vh(e) {
  const t = aE(e), r = nE(t), i = lE(r.text), s = Al(r.config, i.directive);
  return e = oE(i.text), {
    code: e,
    title: r.title,
    config: s
  };
}
p(vh, "preprocessDiagram");
function Ky(e) {
  const t = new TextEncoder().encode(e), r = Array.from(t, (i) => String.fromCodePoint(i)).join("");
  return btoa(r);
}
p(Ky, "toBase64");
var hE = 5e4, cE = "graph TB;a[Maximum text size in diagram exceeded];style a fill:#faa", uE = "sandbox", dE = "loose", fE = "http://www.w3.org/2000/svg", pE = "http://www.w3.org/1999/xlink", gE = "http://www.w3.org/1999/xhtml", mE = "100%", yE = "100%", CE = "border:0;margin:0;", xE = "margin:0", bE = "allow-top-navigation-by-user-activation allow-popups", kE = 'The "iframe" tag is not supported by your browser.', TE = ["foreignobject"], SE = ["dominant-baseline"];
function Lh(e) {
  const t = vh(e);
  return Oo(), f0(t.config ?? {}), t;
}
p(Lh, "processAndSetConfigs");
async function Zy(e, t) {
  Ta();
  try {
    const { code: r, config: i } = Lh(e);
    return { diagramType: (await Jy(r)).type, config: i };
  } catch (r) {
    if (t?.suppressErrors)
      return !1;
    throw r;
  }
}
p(Zy, "parse");
var Sd = /* @__PURE__ */ p((e, t, r = []) => {
  const i = Dd(`{ ${r.join(" !important; ")} !important; }`);
  return `.${e} ${t} ${i}`;
}, "cssImportantStyles"), wE = /* @__PURE__ */ p((e, t = /* @__PURE__ */ new Map()) => {
  const r = new CSSStyleSheet();
  if (e.fontFamily !== void 0 && r.insertRule(
    `:root { --mermaid-font-family: ${e.fontFamily}}`,
    r.cssRules.length
  ), e.altFontFamily !== void 0 && r.insertRule(
    `:root { --mermaid-alt-font-family: ${e.altFontFamily}}`,
    r.cssRules.length
  ), t instanceof Map) {
    const n = Se(e) ? ["> *", "span"] : ["rect", "polygon", "ellipse", "circle", "path"];
    t.forEach((l) => {
      Mc(l.styles) || n.forEach((c) => {
        r.insertRule(
          Sd(l.id, c, l.styles),
          r.cssRules.length
        );
      }), Mc(l.textStyles) || r.insertRule(
        Sd(
          l.id,
          "tspan",
          (l?.textStyles || []).map((c) => c.replace("color", "fill"))
        ),
        r.cssRules.length
      );
    });
  }
  let i = "";
  if (e.themeCSS !== void 0)
    if (typeof r.replaceSync == "function") {
      const s = new CSSStyleSheet();
      s.replaceSync(e.themeCSS), i = En(s) + `
`;
    } else
      i += `${e.themeCSS}
`;
  return i + En(r);
}, "createCssStyles"), _E = /* @__PURE__ */ p((e, t) => al(
  gL(`${e}{${t}}`),
  CL([
    /* @__PURE__ */ p(function(i, s, o, a) {
      if (i.type === "rule" && Array.isArray(i.props)) {
        if (i.parent && i.parent.type === il)
          return;
        i.props = i.props.map((n) => n === e && Array.isArray(i.children) && i.children.every((c) => c.type !== "decl" ? !1 : (/* @__PURE__ */ new Set([
          "font-family",
          "font-size",
          "fill"
        ])).has(c.props)) || // If the prop already starts with the namespace followed by a space or >, then it's already namespaced.
        (n.startsWith(`${e} `) || n.startsWith(`${e}>`)) && // Column combinators are not yet widely supported, it's not yet compressed to `${namespace}||`,
        // so we need to add an extra check for that
        !n.startsWith(`${e} ||`) ? n : `${e} ${n}`);
      } else i.type.startsWith("@") && ([
        ...[
          eL,
          iL,
          sy,
          oL,
          "@container",
          "@starting-style"
        ],
        il
        // needed for Mermaid's animation feature
      ].includes(i.type) || (q.warn(`Removing unsupported at-rule ${i.type} from CSS`), i.type = _h));
    }, "addNamespace"),
    yL
  ])
), "compileCSS"), BE = /* @__PURE__ */ p((e, t, r, i) => {
  const s = wE(e, r), o = D0(
    t,
    s,
    { ...e.themeVariables, theme: e.theme, look: e.look },
    i
  );
  return _E(i, o);
}, "createUserStyles"), vE = /* @__PURE__ */ p((e = "", t, r) => {
  let i = e;
  return !r && !t && (i = i.replace(
    /marker-end="url\([\d+./:=?A-Za-z-]*?#/g,
    'marker-end="url(#'
  )), i = Ir(i), i = i.replace(/<br>/g, "<br/>"), i;
}, "cleanUpSvgCode"), LE = /* @__PURE__ */ p((e = "", t) => {
  const r = t?.viewBox?.baseVal?.height ? t.viewBox.baseVal.height + "px" : yE, i = Ky(`<body style="${xE}">${e}</body>`);
  return `<iframe style="width:${mE};height:${r};${CE}" src="data:text/html;charset=UTF-8;base64,${i}" sandbox="${bE}">
  ${kE}
</iframe>`;
}, "putIntoIFrame"), wd = /* @__PURE__ */ p((e, t, r, i, s) => {
  const o = e.append("div");
  o.attr("id", r), i && o.attr("style", i);
  const a = o.append("svg").attr("id", t).attr("width", "100%").attr("xmlns", fE);
  return s && a.attr("xmlns:xlink", s), a.append("g"), e;
}, "appendDivSvgG");
function ll(e, t) {
  return e.append("iframe").attr("id", t).attr("style", "width: 100%; height: 100%;").attr("sandbox", "");
}
p(ll, "sandboxedIframe");
var FE = /* @__PURE__ */ p((e, t, r, i) => {
  e.getElementById(t)?.remove(), e.getElementById(r)?.remove(), e.getElementById(i)?.remove();
}, "removeExistingElements"), AE = /* @__PURE__ */ p(async function(e, t, r) {
  Ta();
  const i = Lh(t);
  t = i.code;
  const s = Qt();
  q.debug(s), t.length > (s?.maxTextSize ?? hE) && (t = cE);
  const o = `#${e}`, a = "i" + e, n = "#" + a, l = "d" + e, c = "#" + l, h = /* @__PURE__ */ p(() => {
    const L = Ot(d ? n : c).node();
    L && "remove" in L && L.remove();
  }, "removeTempElements");
  let u = Ot(document.body);
  const d = s.securityLevel === uE, f = s.securityLevel === dE, m = s.fontFamily;
  if (r !== void 0) {
    if (r && (r.innerHTML = ""), d) {
      const D = ll(Ot(r), a);
      u = Ot(D.nodes()[0].contentDocument.body), u.node().style.margin = "0";
    } else
      u = Ot(r);
    wd(u, e, l, `font-family: ${m}`, pE);
  } else {
    if (FE(document, e, l, a), d) {
      const D = ll(Ot(document.body), a);
      u = Ot(D.nodes()[0].contentDocument.body), u.node().style.margin = "0";
    } else
      u = Ot("body");
    wd(u, e, l);
  }
  let y, C;
  try {
    y = await nl.fromText(t, { title: i.title });
  } catch (D) {
    if (s.suppressErrorRendering)
      throw h(), D;
    y = await nl.fromText("error"), C = D;
  }
  const x = u.select(c).node(), b = y.type, T = x.firstChild, _ = T.firstChild, B = y.renderer.getClasses?.(t, y), A = BE(s, b, B, o), E = document.createElement("style");
  E.innerHTML = A, T.insertBefore(E, _);
  try {
    await y.renderer.draw(t, e, "11.17.2", y);
  } catch (D) {
    throw s.suppressErrorRendering ? h() : PF.draw(t, e, "11.17.2"), D;
  }
  const F = u.select(`${c} svg`), Y = y.db.getAccTitle?.(), W = y.db.getAccDescription?.();
  tC(b, F, Y, W);
  const Q = (/* @__PURE__ */ p(() => {
    u.select(`[id="${e}"]`).selectAll("foreignobject > *").attr("xmlns", gE);
    let D = u.select(c).node().innerHTML;
    if (q.debug("config.arrowMarkerAbsolute", s.arrowMarkerAbsolute), D = vE(D, d, lr(s.arrowMarkerAbsolute)), d) {
      const L = u.select(c + " svg").node();
      D = LE(D, L);
    } else f || (D = Zi.sanitize(D, {
      ADD_TAGS: TE,
      ADD_ATTR: SE,
      HTML_INTEGRATION_POINTS: { foreignobject: !0 }
    }));
    return sE(), D;
  }, "serializeSvg"))();
  if (C)
    throw C;
  return h(), {
    diagramType: b,
    svg: Q,
    bindFunctions: y.db.bindFunctions
  };
}, "render");
function Qy(e = {}) {
  const t = ue({}, e);
  t?.fontFamily && !t.themeVariables?.fontFamily && (t.themeVariables || (t.themeVariables = {}), t.themeVariables.fontFamily = t.fontFamily), u0(t), t?.theme && t.theme in Cr ? t.themeVariables = Cr[t.theme].getThemeVariables(
    t.themeVariables
  ) : t && (t.themeVariables = Cr.default.getThemeVariables(t.themeVariables));
  const r = typeof t == "object" ? c0(t) : Pd();
  cl(r.logLevel), Ta();
}
p(Qy, "initialize");
var Jy = /* @__PURE__ */ p((e, t = {}) => {
  const { code: r } = vh(e);
  return nl.fromText(r, t);
}, "getDiagramFromText");
function tC(e, t, r, i) {
  Gy(t, e), Xy(t, r, i, t.attr("id"));
}
p(tC, "addA11yInfo");
var ci = Object.freeze({
  render: AE,
  parse: Zy,
  getDiagramFromText: Jy,
  initialize: Qy,
  getConfig: Qt,
  /**
   * @deprecated This function does nothing. It will be overwritten by the next
   *             call to {@link render} or {@link parse}.
   */
  setConfig: Id,
  getSiteConfig: Pd,
  updateSiteConfig: d0,
  reset: /* @__PURE__ */ p(() => {
    Oo();
  }, "reset"),
  globalReset: /* @__PURE__ */ p(() => {
    Oo(Qi);
  }, "globalReset"),
  defaultConfig: Qi
});
cl(Qt().logLevel);
Oo(Qt());
var EE = /* @__PURE__ */ p((e, t, r) => {
  q.warn(e), Fl(e) ? (r && r(e.str, e.hash), t.push({ ...e, message: e.str, error: e })) : (r && r(e), e instanceof Error && t.push({
    str: e.message,
    message: e.message,
    hash: e.name,
    error: e
  }));
}, "handleError"), eC = /* @__PURE__ */ p(async function(e = {
  querySelector: ".mermaid"
}) {
  try {
    await ME(e);
  } catch (t) {
    if (Fl(t) && q.error(t.str), kr.parseError && kr.parseError(t), !e.suppressErrors)
      throw q.error("Use the suppressErrors option to suppress these errors"), t;
  }
}, "run"), ME = /* @__PURE__ */ p(async function({ postRenderCallback: e, querySelector: t, nodes: r } = {
  querySelector: ".mermaid"
}) {
  const i = ci.getConfig();
  q.debug(`${e ? "" : "No "}Callback function found`);
  let s;
  if (r)
    s = r;
  else if (t)
    s = document.querySelectorAll(t);
  else
    throw new Error("Nodes and querySelector are both undefined");
  q.debug(`Found ${s.length} diagrams`), i?.startOnLoad !== void 0 && (q.debug("Start On Load: " + i?.startOnLoad), ci.updateSiteConfig({ startOnLoad: i?.startOnLoad }));
  const o = new Te.InitIDGenerator(i.deterministicIds, i.deterministicIDSeed);
  let a;
  const n = [];
  for (const l of Array.from(s)) {
    if (q.info("Rendering diagram: " + l.id), l.getAttribute("data-processed"))
      continue;
    l.setAttribute("data-processed", "true");
    const c = `mermaid-${o.next()}`;
    a = l.innerHTML, a = up(Te.entityDecode(a)).trim().replace(/<br\s*\/?>/gi, "<br/>");
    const h = Te.detectInit(a);
    h && q.debug("Detected early reinit: ", h);
    try {
      const { svg: u, bindFunctions: d } = await oC(c, a, l);
      l.innerHTML = u, e && await e(c), d && d(l);
    } catch (u) {
      EE(u, n, kr.parseError);
    }
  }
  if (n.length > 0)
    throw n[0];
}, "runThrowsErrors"), rC = /* @__PURE__ */ p(function(e) {
  ci.initialize(e);
}, "initialize"), $E = /* @__PURE__ */ p(async function(e, t, r) {
  q.warn("mermaid.init is deprecated. Please use run instead."), e && rC(e);
  const i = { postRenderCallback: r, querySelector: ".mermaid" };
  typeof t == "string" ? i.querySelector = t : t && (t instanceof HTMLElement ? i.nodes = [t] : i.nodes = t), await eC(i);
}, "init"), OE = /* @__PURE__ */ p(async (e, {
  lazyLoad: t = !0
} = {}) => {
  Ta(), Ln(...e), t === !1 && await rE();
}, "registerExternalDiagrams"), iC = /* @__PURE__ */ p(function() {
  if (kr.startOnLoad) {
    const { startOnLoad: e } = ci.getConfig();
    e && kr.run().catch((t) => q.error("Mermaid failed to initialize", t));
  }
}, "contentLoaded");
typeof document < "u" && window.addEventListener("load", iC, !1);
var DE = /* @__PURE__ */ p(function(e) {
  kr.parseError = e;
}, "setParseErrorHandler"), ta = [], _n = !1, sC = /* @__PURE__ */ p(async () => {
  if (!_n) {
    for (_n = !0; ta.length > 0; ) {
      const e = ta.shift();
      if (e)
        try {
          await e();
        } catch (t) {
          q.error("Error executing queue", t);
        }
    }
    _n = !1;
  }
}, "executeQueue"), PE = /* @__PURE__ */ p(async (e, t) => new Promise((r, i) => {
  const s = /* @__PURE__ */ p(() => new Promise((o, a) => {
    ci.parse(e, t).then(
      (n) => {
        o(n), r(n);
      },
      (n) => {
        q.error("Error parsing", n), kr.parseError?.(n), a(n), i(n);
      }
    );
  }), "performCall");
  ta.push(s), sC().catch(i);
}), "parse"), oC = /* @__PURE__ */ p((e, t, r) => new Promise((i, s) => {
  const o = /* @__PURE__ */ p(() => new Promise((a, n) => {
    ci.render(e, t, r).then(
      (l) => {
        a(l), i(l);
      },
      (l) => {
        q.error("Error parsing", l), kr.parseError?.(l), n(l), s(l);
      }
    );
  }), "performCall");
  ta.push(o), sC().catch(s);
}), "render"), IE = /* @__PURE__ */ p(() => Object.keys(oi).map((e) => ({
  id: e
})), "getRegisteredDiagramsMetadata"), kr = {
  startOnLoad: !0,
  mermaidAPI: ci,
  parse: PE,
  render: oC,
  init: $E,
  run: eC,
  registerExternalDiagrams: OE,
  registerLayoutLoaders: ey,
  initialize: rC,
  parseError: void 0,
  contentLoaded: iC,
  setParseErrorHandler: DE,
  detectType: dl,
  registerIconPacks: Bk,
  getRegisteredDiagramsMetadata: IE
}, RE = kr;
const mM = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  clearLayoutRenderState: oh,
  createCommonLayoutRenderer: Wm,
  default: RE,
  defaultMeasureLayout: ah,
  paintLayoutData: nh
}, Symbol.toStringTag, { value: "Module" }));
export {
  g2 as $,
  P0 as A,
  jE as B,
  Dr as C,
  PC as D,
  Qt as E,
  j0 as F,
  Al as G,
  Od as H,
  m2 as I,
  Zv as J,
  ek as K,
  sa as L,
  UE as M,
  YE as N,
  jx as O,
  CT as P,
  j1 as Q,
  Ak as R,
  Ps as S,
  WE as T,
  w0 as U,
  Yd as V,
  dc as W,
  Ca as X,
  Dn as Y,
  n2 as Z,
  p as _,
  R0 as a,
  Kl as a$,
  Us as a0,
  Xe as a1,
  H as a2,
  j as a3,
  M0 as a4,
  Xd as a5,
  om as a6,
  Xl as a7,
  pu as a8,
  Mt as a9,
  Uk as aA,
  jk as aB,
  Hk as aC,
  Dk as aD,
  Nf as aE,
  Rk as aF,
  Ok as aG,
  zk as aH,
  qf as aI,
  Ik as aJ,
  Vk as aK,
  Xk as aL,
  Gk as aM,
  Zk as aN,
  Kk as aO,
  Pk as aP,
  zf as aQ,
  Wk as aR,
  qk as aS,
  Nk as aT,
  Wf as aU,
  um as aV,
  Kf as aW,
  vd as aX,
  Ve as aY,
  _k as aZ,
  qC as a_,
  sr as aa,
  Gs as ab,
  Bk as ac,
  Ll as ad,
  yt as ae,
  eM as af,
  tM as ag,
  Wm as ah,
  qt as ai,
  Mm as aj,
  xt as ak,
  JE as al,
  Jo as am,
  Om as an,
  ca as ao,
  Vl as ap,
  lm as aq,
  vS as ar,
  ke as as,
  bt as at,
  $f as au,
  Sl as av,
  Rf as aw,
  Fc as ax,
  Ms as ay,
  Yk as az,
  I0 as b,
  Zl as b0,
  Su as b1,
  ym as b2,
  fa as b3,
  mm as b4,
  Yw as b5,
  Cm as b6,
  E_ as b7,
  yB as b8,
  Pw as b9,
  Bv as bA,
  mv as bB,
  da as bC,
  Sm as bD,
  ya as bE,
  wm as bF,
  yv as bG,
  pB as bH,
  Xr as bI,
  Bs as bJ,
  Fi as bK,
  mo as bL,
  Ja as bM,
  Iv as bN,
  mM as bO,
  Uw as ba,
  M_ as bb,
  li as bc,
  ss as bd,
  Tr as be,
  Ru as bf,
  or as bg,
  el as bh,
  v_ as bi,
  Lu as bj,
  Qo as bk,
  xr as bl,
  Iw as bm,
  Ee as bn,
  Mu as bo,
  Jl as bp,
  Lv as bq,
  pa as br,
  Zo as bs,
  _v as bt,
  Em as bu,
  rr as bv,
  Rw as bw,
  sh as bx,
  pm as by,
  Fv as bz,
  Rt as c,
  Gd as d,
  ue as e,
  br as f,
  q0 as g,
  rm as h,
  qe as i,
  Ot as j,
  Ys as k,
  q as l,
  Qf as m,
  zE as n,
  HE as o,
  gM as p,
  z0 as q,
  pM as r,
  N0 as s,
  W0 as t,
  Te as u,
  Qv as v,
  x2 as w,
  uS as x,
  GE as y,
  Zi as z
};
