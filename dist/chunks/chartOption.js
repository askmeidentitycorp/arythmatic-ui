import { BarChart, LineChart } from "echarts/charts";
import { GridComponent, TooltipComponent } from "echarts/components";
import { init, use } from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import { h as chartInk, g as chartColors } from "./theme.js";
use([BarChart, LineChart, GridComponent, TooltipComponent, CanvasRenderer]);
const plain = (v) => new Intl.NumberFormat().format(v);
const compact = (v) => new Intl.NumberFormat(void 0, { notation: Math.abs(v) >= 1e4 ? "compact" : "standard", maximumFractionDigits: 1 }).format(v);
function chartOption(p, dark) {
  const { muted, grid, surface, text } = chartInk[dark ? "dark" : "light"];
  const colors = dark ? chartColors.dark : chartColors.light;
  const line = p.type === "line";
  const flat = !!p.horizontal && !line;
  if (p.series.length > colors.length) console.warn(`Chart "${p.label}": ${p.series.length} series, but only ${colors.length} colours that tell apart. Fold the small ones into "Other".`);
  const values = {
    type: "value",
    minInterval: p.integer ? 1 : void 0,
    splitLine: { lineStyle: { color: grid } },
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { color: muted, fontSize: 11, formatter: compact }
  };
  const names = {
    type: "category",
    data: p.categories,
    inverse: flat,
    boundaryGap: !line,
    axisTick: { show: false },
    axisLine: { lineStyle: { color: grid } },
    axisLabel: { color: muted, fontSize: 11, hideOverlap: true, ...flat && { width: 150, overflow: "truncate" } }
  };
  return {
    color: colors,
    textStyle: { fontFamily: "'Stack Sans Text', system-ui, sans-serif" },
    animationDuration: globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 0 : 400,
    grid: { left: 4, right: 16, top: 10, bottom: 4, containLabel: true },
    tooltip: {
      trigger: "axis",
      backgroundColor: surface,
      borderColor: grid,
      textStyle: { color: text, fontSize: 12 },
      axisPointer: line ? { type: "line", lineStyle: { color: muted, type: "solid", width: 1 } } : { type: "shadow", shadowStyle: { color: grid } },
      valueFormatter: (v) => typeof v === "number" ? (p.format ?? plain)(v) : "—"
    },
    xAxis: flat ? values : names,
    yAxis: flat ? names : values,
    series: p.series.map((s, i) => line ? {
      name: s.name,
      type: "line",
      data: s.data,
      symbol: "circle",
      symbolSize: 8,
      showSymbol: s.data.length < 2,
      lineStyle: { width: 2, cap: "round", join: "round" },
      itemStyle: { borderColor: surface, borderWidth: 2 },
      ...p.series.length === 1 && { areaStyle: { opacity: 0.1 } }
    } : {
      name: s.name,
      type: "bar",
      data: s.data,
      stack: p.stacked ? "all" : void 0,
      barMaxWidth: flat ? 14 : 22,
      barGap: "10%",
      emphasis: { focus: "series" },
      // In a stack only the last part gets the rounded end; a gap in the card's colour separates the parts.
      itemStyle: { borderRadius: p.stacked && i < p.series.length - 1 ? 0 : flat ? [0, 4, 4, 0] : [4, 4, 0, 0], borderColor: surface, borderWidth: p.stacked ? 1 : 0 }
    })
  };
}
function mountChart(el) {
  const chart = init(el);
  const size = new ResizeObserver(() => chart.resize());
  size.observe(el);
  return {
    update: (p, dark) => chart.setOption(chartOption(p, dark), true),
    destroy() {
      size.disconnect();
      chart.dispose();
    }
  };
}
export {
  mountChart as m,
  plain as p
};
