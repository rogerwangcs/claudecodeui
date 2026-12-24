import { p as tt } from "./chunk-JWPE2WC7-DDMVbZS7.js";
import { g as et, s as at, a as rt, b as it, t as nt, q as ot, _ as l, l as E, c as st, G as lt, K as ct, L as dt, M as I, d as gt, A as ht, N as pt, H as ft } from "./mermaid.core-D1_vUOKi.js";
import { p as ut } from "./cynefin-OW5HDTMX-B9bwJKt_.js";
import { o as mt } from "./d3-scale-DA8IHmf0.js";
var vt = ft.pie, L = {
  sections: /* @__PURE__ */ new Map(),
  showData: !1
}, T = L.sections, R = L.showData, St = structuredClone(vt), xt = /* @__PURE__ */ l(() => structuredClone(St), "getConfig"), wt = /* @__PURE__ */ l(() => {
  T = /* @__PURE__ */ new Map(), R = L.showData, ht();
}, "clear"), $t = /* @__PURE__ */ l(({ label: t, value: a }) => {
  if (a < 0)
    throw new Error(
      `"${t}" has invalid value: ${a}. Negative values are not allowed in pie charts. All slice values must be >= 0.`
    );
  T.has(t) || (T.set(t, a), E.debug(`added new section: ${t}, with value: ${a}`));
}, "addSection"), Ct = /* @__PURE__ */ l(() => T, "getSections"), Dt = /* @__PURE__ */ l((t) => {
  R = t;
}, "setShowData"), yt = /* @__PURE__ */ l(() => R, "getShowData"), U = {
  getConfig: xt,
  clear: wt,
  setDiagramTitle: ot,
  getDiagramTitle: nt,
  setAccTitle: it,
  getAccTitle: rt,
  setAccDescription: at,
  getAccDescription: et,
  addSection: $t,
  getSections: Ct,
  setShowData: Dt,
  getShowData: yt
}, Tt = /* @__PURE__ */ l((t, a) => {
  tt(t, a), a.setShowData(t.showData), t.sections.map(a.addSection);
}, "populateDb"), bt = {
  parse: /* @__PURE__ */ l(async (t) => {
    const a = await ut("pie", t);
    E.debug(a), Tt(a, U);
  }, "parse")
}, At = /* @__PURE__ */ l((t) => `
  .pieCircle{
    stroke: ${t.pieStrokeColor};
    stroke-width : ${t.pieStrokeWidth};
    opacity : ${t.pieOpacity};
  }
  .pieCircle.highlighted{
    scale: 1.05;
    opacity: 1;
  }
  .pieCircle.highlightedOnHover:hover{
    transition-duration: 250ms;
    scale: 1.05;
    opacity: 1;
  }
  .pieOuterCircle{
    stroke: ${t.pieOuterStrokeColor};
    stroke-width: ${t.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${t.pieTitleTextSize};
    fill: ${t.pieTitleTextColor};
    font-family: ${t.fontFamily};
  }
  .slice {
    font-family: ${t.fontFamily};
    fill: ${t.pieSectionTextColor};
    font-size:${t.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${t.pieLegendTextColor};
    font-family: ${t.fontFamily};
    font-size: ${t.pieLegendTextSize};
  }
`, "getStyles"), _t = At, kt = /* @__PURE__ */ l((t) => {
  const a = [...t.values()].reduce((o, m) => o + m, 0), H = [...t.entries()].map(([o, m]) => ({ label: o, value: m })).filter((o) => o.value / a * 100 >= 1);
  return pt().value((o) => o.value).sort(null)(H);
}, "createPieArcs"), zt = /* @__PURE__ */ l((t, a, H, M) => {
  E.debug(`rendering pie chart
` + t);
  const o = M.db, m = st(), p = lt(o.getConfig(), m.pie), W = 40, i = 18, c = 4, $ = 450, S = $, b = ct(a), C = b.append("g");
  C.attr("transform", "translate(" + S / 2 + "," + $ / 2 + ")");
  const { themeVariables: n } = m;
  let [F] = dt(n.pieOuterStrokeWidth);
  F ??= 2;
  const q = p.legendPosition, G = p.textPosition, K = p.donutHole > 0 && p.donutHole <= 0.9 ? p.donutHole : 0, f = Math.min(S, $) / 2 - W, V = I().innerRadius(K * f).outerRadius(f), X = I().innerRadius(f * G).outerRadius(f * G), x = C.append("g");
  x.append("circle").attr("cx", 0).attr("cy", 0).attr("r", f + F / 2).attr("class", "pieOuterCircle");
  const D = o.getSections(), Z = kt(D), j = [
    n.pie1,
    n.pie2,
    n.pie3,
    n.pie4,
    n.pie5,
    n.pie6,
    n.pie7,
    n.pie8,
    n.pie9,
    n.pie10,
    n.pie11,
    n.pie12
  ];
  let A = 0;
  D.forEach((e) => {
    A += e;
  });
  const O = Z.filter((e) => (e.data.value / A * 100).toFixed(0) !== "0"), _ = mt(j).domain([
    ...D.keys()
  ]);
  x.selectAll("mySlices").data(O).enter().append("path").attr("d", V).attr("fill", (e) => _(e.data.label)).attr("class", (e) => {
    let r = "pieCircle";
    return p.highlightSlice === "hover" ? r += " highlightedOnHover" : p.highlightSlice === e.data.label && (r += " highlighted"), r;
  }), x.selectAll("mySlices").data(O).enter().append("text").text((e) => (e.data.value / A * 100).toFixed(0) + "%").attr("transform", (e) => "translate(" + X.centroid(e) + ")").style("text-anchor", "middle").attr("class", "slice");
  const J = C.append("text").text(o.getDiagramTitle()).attr("x", 0).attr("y", -400 / 2).attr("class", "pieTitleText"), w = [...D.entries()].map(([e, r]) => ({
    label: e,
    value: r
  })), u = C.selectAll(".legend").data(w).enter().append("g").attr("class", "legend");
  u.append("rect").attr("width", i).attr("height", i).style("fill", (e) => _(e.label)).style("stroke", (e) => _(e.label)), u.append("text").attr("x", i + c).attr("y", i - c).text((e) => o.getShowData() ? `${e.label} [${e.value}]` : e.label);
  const v = Math.max(
    ...u.selectAll("text").nodes().map((e) => e?.getBoundingClientRect().width ?? 0)
  );
  let y = $, k = S + W;
  const s = i + c, z = w.length * s;
  switch (q) {
    case "center":
      u.attr("transform", (e, r) => {
        const d = s * w.length / 2, g = -v / 2 - (i + c), h = r * s - d;
        return "translate(" + g + "," + h + ")";
      });
      break;
    case "top":
      y += z, u.attr("transform", (e, r) => {
        const d = f, g = -v / 2 - (i + c), h = r * s - d;
        return `translate(${g}, ${h})`;
      }), x.attr("transform", () => `translate(0, ${z + s})`);
      break;
    case "bottom":
      y += z, u.attr("transform", (e, r) => {
        const d = -f - s, g = -v / 2 - (i + c), h = r * s - d;
        return "translate(" + g + "," + h + ")";
      });
      break;
    case "left":
      k += i + c + v, u.attr("transform", (e, r) => {
        const d = s * w.length / 2, g = -f - (i + c), h = r * s - d;
        return "translate(" + g + "," + h + ")";
      }), x.attr("transform", () => `translate(${v + i + c}, 0)`);
      break;
    default:
      k += i + c + v, u.attr("transform", (e, r) => {
        const d = s * w.length / 2, g = 12 * i, h = r * s - d;
        return "translate(" + g + "," + h + ")";
      });
      break;
  }
  const P = J.node()?.getBoundingClientRect().width ?? 0, Q = S / 2 - P / 2, Y = S / 2 + P / 2, N = Math.min(0, Q), B = Math.max(k, Y) - N;
  b.attr("viewBox", `${N} 0 ${B} ${y}`), gt(b, y, B, p.useMaxWidth);
}, "draw"), Et = { draw: zt }, Ft = {
  parser: bt,
  db: U,
  renderer: Et,
  styles: _t
};
export {
  Ft as diagram
};
