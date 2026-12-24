import { BarChart, LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent } from 'echarts/components'
import { init, use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { chartColors, chartInk } from './tokens/generated'

use([BarChart, LineChart, GridComponent, TooltipComponent, CanvasRenderer])

/** Series colours in their fixed order (amber, blue, clay red, green, violet), from tokens.json; don't reorder them. */
export { chartColors }

export interface ChartSeries { name: string; data: (number | null)[] }
export interface ChartProps {
  /** Says what the chart shows, for people who can't see it: "Paid invoices by month" */
  label: string
  type?: 'bar' | 'line'
  categories: string[]
  /** At most five, always in the same order, so a series keeps its colour when others are filtered out. Fold the rest into "Other". */
  series: ChartSeries[]
  /** Bars only: long category names read better sideways */
  horizontal?: boolean
  /** Bars only: parts of a whole */
  stacked?: boolean
  height?: number
  /** For the tooltip and the table: (v) => money(v, 'INR') */
  format?: (v: number) => string
  /** Counts: no 0.5 on the axis */
  integer?: boolean
}

export const plain = (v: number) => new Intl.NumberFormat().format(v)
const compact = (v: number) => new Intl.NumberFormat(undefined, { notation: Math.abs(v) >= 10000 ? 'compact' : 'standard', maximumFractionDigits: 1 }).format(v)

export function chartOption(p: ChartProps, dark: boolean) {
  const { muted, grid, surface, text } = chartInk[dark ? 'dark' : 'light']
  const colors = dark ? chartColors.dark : chartColors.light
  const line = p.type === 'line'
  const flat = !!p.horizontal && !line
  if (p.series.length > colors.length) console.warn(`Chart "${p.label}": ${p.series.length} series, but only ${colors.length} colours that tell apart. Fold the small ones into "Other".`)
  const values = {
    type: 'value', minInterval: p.integer ? 1 : undefined, splitLine: { lineStyle: { color: grid } }, axisLine: { show: false }, axisTick: { show: false },
    axisLabel: { color: muted, fontSize: 11, formatter: compact },
  }
  const names = {
    type: 'category', data: p.categories, inverse: flat, boundaryGap: !line, axisTick: { show: false }, axisLine: { lineStyle: { color: grid } },
    axisLabel: { color: muted, fontSize: 11, hideOverlap: true, ...(flat && { width: 150, overflow: 'truncate' }) },
  }
  return {
    color: colors,
    textStyle: { fontFamily: "'Stack Sans Text', system-ui, sans-serif" },
    animationDuration: globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 0 : 400,
    grid: { left: 4, right: 16, top: 10, bottom: 4, containLabel: true },
    tooltip: {
      trigger: 'axis', backgroundColor: surface, borderColor: grid, textStyle: { color: text, fontSize: 12 },
      axisPointer: line ? { type: 'line', lineStyle: { color: muted, type: 'solid', width: 1 } } : { type: 'shadow', shadowStyle: { color: grid } },
      valueFormatter: (v: unknown) => (typeof v === 'number' ? (p.format ?? plain)(v) : '—'),
    },
    xAxis: flat ? values : names,
    yAxis: flat ? names : values,
    series: p.series.map((s, i) => (line
      ? { name: s.name, type: 'line', data: s.data, symbol: 'circle', symbolSize: 8, showSymbol: s.data.length < 2, lineStyle: { width: 2, cap: 'round', join: 'round' },
          itemStyle: { borderColor: surface, borderWidth: 2 }, ...(p.series.length === 1 && { areaStyle: { opacity: 0.1 } }) }
      : { name: s.name, type: 'bar', data: s.data, stack: p.stacked ? 'all' : undefined, barMaxWidth: flat ? 14 : 22, barGap: '10%', emphasis: { focus: 'series' },
          // In a stack only the last part gets the rounded end; a gap in the card's colour separates the parts.
          itemStyle: { borderRadius: p.stacked && i < p.series.length - 1 ? 0 : flat ? [0, 4, 4, 0] : [4, 4, 0, 0], borderColor: surface, borderWidth: p.stacked ? 1 : 0 } })),
  }
}

/** Draws in `el` and follows its size. `update` on every change of props or mode. */
export function mountChart(el: HTMLElement) {
  const chart = init(el)
  const size = new ResizeObserver(() => chart.resize())
  size.observe(el)
  return {
    update: (p: ChartProps, dark: boolean) => chart.setOption(chartOption(p, dark), true),
    destroy() { size.disconnect(); chart.dispose() },
  }
}
