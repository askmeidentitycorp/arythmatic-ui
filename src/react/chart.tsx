import { useEffect, useRef } from 'react'
import { chartColors, mountChart, plain, type ChartProps } from '../chartOption'
import { useLabels, useTheme } from './theme'

export { chartColors, type ChartProps, type ChartSeries } from '../chartOption'

/** Bars or lines in the theme's colours, with a tooltip and the same numbers as a table. Parts of a whole are a DistBar, not a pie. */
export function Chart(props: ChartProps) {
  const { label, categories, series, height = 260, format = plain } = props
  const { dark } = useTheme()
  const labels = useLabels()
  const el = useRef<HTMLDivElement>(null)
  const chart = useRef<ReturnType<typeof mountChart>>(undefined)
  useEffect(() => { chart.current = mountChart(el.current!); return () => chart.current?.destroy() }, [])
  // As text, so new arrays with the same numbers don't redraw it on every render.
  const drawn = JSON.stringify(props)
  const latest = useRef(props)
  useEffect(() => { latest.current = props })
  useEffect(() => { chart.current?.update({ ...latest.current, format: (v) => (latest.current.format ?? plain)(v) }, dark) }, [drawn, dark])
  return (
    <figure className="ary-chart">
      {series.length > 1 && <ul className="ary-dist__legend" aria-hidden>{series.map((s, i) => <li key={s.name}><i style={{ background: chartColors[dark ? 'dark' : 'light'][i] }} />{s.name}</li>)}</ul>}
      <div ref={el} role="img" aria-label={label} style={{ height }} />
      <details>
        <summary>{labels.viewAsTable}</summary>
        <div className="ary-chart__scroll"><table>
          <caption className="ary-sr">{label}</caption>
          <thead><tr><td />{series.map((s) => <th key={s.name} scope="col">{s.name}</th>)}</tr></thead>
          <tbody>{categories.map((c, i) => <tr key={i}><th scope="row">{c}</th>{series.map((s) => <td key={s.name}>{s.data[i] == null ? '—' : format(s.data[i]!)}</td>)}</tr>)}</tbody>
        </table></div>
      </details>
    </figure>
  )
}
