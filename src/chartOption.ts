import { BarChart, LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent } from 'echarts/components'
import { init, use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'

use([BarChart, LineChart, GridComponent, TooltipComponent, CanvasRenderer])

/**
 * Series colours in their fixed order: amber, blue, clay red, green, violet. They tell apart with every common kind of
 * colour blindness and hold 3:1 on the card, in light and dark; neighbours are what was checked, so don't reorder them.
 * ECharts draws on a canvas, so the CSS variables can't reach it.
 */
export const chartColors = {
  light: ['#c98600', '#2f6fc4', '#d0553a', '#178f6c', '#8a55b5'],
  dark: ['#d08a00', '#3987e5', '#d95f45', '#25a07a', '#a074d0'],
}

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
  const muted = dark ? '#c2b9aa' : '#5c5346'
  const grid = dark ? 'rgba(255, 255, 255, .08)' : 'rgba(41, 34, 28, .08)'
  const surface = dark ? '#211d19' : '#ffffff'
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
      trigger: 'axis', backgroundColor: surface, borderColor: grid, textStyle: { color: dark ? '#ebe5da' : '#29221c', fontSize: 12 },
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
