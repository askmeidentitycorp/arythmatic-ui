import { BarChart, LineChart } from "echarts/charts";
import { GridComponent, TooltipComponent } from "echarts/components";
import { use, init } from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
use([BarChart, LineChart, GridComponent, TooltipComponent, CanvasRenderer]);
const chartColors = {
  light: ["#c98600", "#2f6fc4", "#d0553a", "#178f6c", "#8a55b5"],
  dark: ["#d08a00", "#3987e5", "#d95f45", "#25a07a", "#a074d0"]
};
const plain = (v) => new Intl.NumberFormat().format(v);
const compact = (v) => new Intl.NumberFormat(void 0, { notation: Math.abs(v) >= 1e4 ? "compact" : "standard", maximumFractionDigits: 1 }).format(v);
function chartOption(p, dark) {
  const muted = dark ? "#c2b9aa" : "#5c5346";
  const grid = dark ? "rgba(255, 255, 255, .08)" : "rgba(41, 34, 28, .08)";
  const surface = dark ? "#211d19" : "#ffffff";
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
      textStyle: { color: dark ? "#ebe5da" : "#29221c", fontSize: 12 },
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
  chartColors as c,
  mountChart as m,
  plain as p
};
