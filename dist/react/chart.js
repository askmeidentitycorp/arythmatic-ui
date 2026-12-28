"use client";
import { jsxs, jsx } from "react/jsx-runtime";
import { useRef, useEffect } from "react";
import { p as plain, m as mountChart } from "../chunks/chartOption.js";
import { u as useTheme, a as useLabels } from "../chunks/theme2.js";
import { f as chartColors } from "../chunks/theme.js";
function Chart(props) {
  const { label, categories, series, height = 260, format = plain } = props;
  const { dark } = useTheme();
  const labels = useLabels();
  const el = useRef(null);
  const chart = useRef(void 0);
  useEffect(() => {
    chart.current = mountChart(el.current);
    return () => chart.current?.destroy();
  }, []);
  const drawn = JSON.stringify(props);
  const latest = useRef(props);
  useEffect(() => {
    latest.current = props;
  });
  useEffect(() => {
    chart.current?.update({ ...latest.current, format: (v) => (latest.current.format ?? plain)(v) }, dark);
  }, [drawn, dark]);
  return /* @__PURE__ */ jsxs("figure", { className: "ary-chart", children: [
    series.length > 1 && /* @__PURE__ */ jsx("ul", { className: "ary-dist__legend", "aria-hidden": true, children: series.map((s, i) => /* @__PURE__ */ jsxs("li", { children: [
      /* @__PURE__ */ jsx("i", { style: { background: chartColors[dark ? "dark" : "light"][i] } }),
      s.name
    ] }, s.name)) }),
    /* @__PURE__ */ jsx("div", { ref: el, role: "img", "aria-label": label, style: { height } }),
    /* @__PURE__ */ jsxs("details", { children: [
      /* @__PURE__ */ jsx("summary", { children: labels.viewAsTable }),
      /* @__PURE__ */ jsx("div", { className: "ary-chart__scroll", children: /* @__PURE__ */ jsxs("table", { children: [
        /* @__PURE__ */ jsx("caption", { className: "ary-sr", children: label }),
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("td", {}),
          series.map((s) => /* @__PURE__ */ jsx("th", { scope: "col", children: s.name }, s.name))
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { children: categories.map((c, i) => /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { scope: "row", children: c }),
          series.map((s) => /* @__PURE__ */ jsx("td", { children: s.data[i] == null ? "—" : format(s.data[i]) }, s.name))
        ] }, i)) })
      ] }) })
    ] })
  ] });
}
export {
  Chart,
  chartColors
};
