import { isValidElement, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { compactCount, distParts, exactDateTime, initials, money, percent, personColor, relativeTime, tint, toDate, toneColor, type DistPart, type PillTone } from '../format'
import { clampPage } from '../paging'
import { Button, cx, MenuItems, Own, Popover } from './basics'
import { RowActionsMenu, type RowAction } from './dropdown'
import { Breadcrumb } from './nav'
import { Pagination } from './pagination'
import { SkeletonTable } from './skeleton'
import { useLabels, useLink } from './theme'

/** The top of every page: title, one line saying what it holds right now, actions. */
export function PageHeader({ title, summary, breadcrumb, actions }: { title: string; summary?: ReactNode; breadcrumb?: ReactNode; actions?: ReactNode }) {
  const labels = useLabels()
  return (
  <header className="ary-header">
    <div className="ary-header__text">
      {/* A Breadcrumb is its own landmark */}
      {breadcrumb && (isValidElement(breadcrumb) && breadcrumb.type === Breadcrumb ? <div className="ary-header__line">{breadcrumb}</div> : <nav className="ary-header__line" aria-label={labels.breadcrumb}>{breadcrumb}</nav>)}
      <h1 className="ary-header__title">{title}</h1>
      {summary && <div className="ary-header__line">{summary}</div>}
    </div>
    {actions && <div className="ary-header__actions">{actions}</div>}
  </header>
  )
}

/** A row's state: a coloured dot on a soft tint. `color` for sets of stages with one colour each; `live` pulses (not with reduced motion). */
export const StatusPill = ({ tone = 'neutral', color, children }: { tone?: PillTone; color?: string; children: ReactNode }) =>
  <span className={cx('ary-pill', tone === 'live' && 'live')} style={{ backgroundColor: color ?? toneColor[tone] }}><span className="ary-pill__text">{children}</span></span>

export interface StatCard { label: string; value: string | number; hint?: string; /** Good or bad, not the sign: fewer refunds is `up` */ trend?: { text: string; direction: 'up' | 'down' | 'flat' } }
export const StatCards = ({ stats, loading }: { stats: StatCard[]; loading?: boolean }) => (
  <div className="ary-stats" aria-busy={loading}>
    {stats.map((s) => (
      <div key={s.label} className="ary-surface ary-stats__stat">
        <div className="ary-stats__top"><span className="ary-stats__label">{s.label}</span>{s.trend && !loading && <span className={`ary-delta ${s.trend.direction}`}>{s.trend.text}</span>}</div>
        {loading ? <span className="ary-stats__skeleton" aria-hidden /> : <span className="ary-stats__value">{s.value}</span>}
        {s.hint && !loading && <span className="ary-muted ary-small">{s.hint}</span>}
      </div>
    ))}
  </div>
)

export interface StatusTab { value: string | null; label: string; count?: number }
/** "All 42, Published 28, Draft 9" above a list. Arrow keys move between them. */
export function StatusTabs({ tabs, value, onChange, label }: { tabs: StatusTab[]; value: string | null; onChange: (v: string | null) => void; label: string }) {
  const at = tabs.findIndex((t) => t.value === value)
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const last = tabs.length - 1
    const forward = getComputedStyle(e.currentTarget).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? last : e.key === 'ArrowLeft' || e.key === 'ArrowRight' ? (e.key === forward ? (at >= last ? 0 : at + 1) : at <= 0 ? last : at - 1) : -1
    if (!tabs[next]) return
    e.preventDefault()
    onChange(tabs[next].value)
    e.currentTarget.querySelectorAll<HTMLElement>('[role=tab]')[next]?.focus()
  }
  return (
    <div className="ary-tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {tabs.map((t, i) => (
        <button key={String(t.value)} type="button" role="tab" className="ary-tabs__tab" aria-selected={i === at} tabIndex={i === Math.max(0, at) ? 0 : -1} onClick={() => onChange(t.value)}>
          {t.label}{t.count !== undefined && <span className="ary-tabs__n">{compactCount(t.count)}</span>}
        </button>
      ))}
    </div>
  )
}

/** Search and filters above a list. `onSearch` waits 300 ms after typing; Enter sends it at once. No `onSearch`, no search box. */
export function FilterBar({ search = '', onSearch, searchLabel, activeFilters = 0, onClear, end, children }: {
  search?: string; onSearch?: (v: string) => void; searchLabel?: string; activeFilters?: number; onClear?: () => void; end?: ReactNode; children?: ReactNode
}) {
  const labels = useLabels()
  searchLabel ??= labels.search
  const [text, setText] = useState(search)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const send = useRef(onSearch)
  useEffect(() => { send.current = onSearch })
  // The page changed it (a reset, a link): what was being typed must not overwrite that.
  useEffect(() => { clearTimeout(timer.current); setText(search); return () => clearTimeout(timer.current) }, [search])
  function type(v: string, wait = 300) {
    setText(v)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => { if (v !== search) send.current?.(v) }, wait)
  }
  return (
    <div className="ary-surface ary-filters">
      {onSearch && (
        <label className="ary-filters__search ary-search">
          <Own name="search" className="ary-muted" />
          <input type="search" value={text} placeholder={searchLabel} aria-label={searchLabel} onChange={(e) => type(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') type(text, 0) }} />
        </label>
      )}
      {children}
      {activeFilters > 0 && <Button variant="text" size="small" onClick={onClear}>{labels.clearFilters} ({activeFilters})</Button>}
      {end && <div className="ary-filters__end">{end}</div>}
    </div>
  )
}

export interface FilterOption { value: string; label: string }
/** One filter as a pill: "Type ⌄" opens its options, "Type: Video ✕" once set. */
export function FilterChip({ label, options, value, onChange }: { label: string; options: FilterOption[]; value: string | null; onChange: (v: string | null) => void }) {
  const labels = useLabels()
  const current = options.find((o) => o.value === value)
  return (
    <span className={cx('ary-filter', current && 'on')}>
      <Popover menu={label} trigger={(p) => <button type="button" className="ary-filter__btn ary-filter__pick" {...p}>{label}{current ? <>: <strong>{current.label}</strong></> : <Own name="chevronDown" />}</button>}>
        {(close) => <MenuItems close={close} items={options.map((o) => ({ key: o.value, label: o.label, onClick: () => onChange(o.value) }))} />}
      </Popover>
      {current && <button type="button" className="ary-filter__btn ary-filter__clear" aria-label={`${labels.clear}: ${label}`} onClick={() => onChange(null)}><Own name="x" /></button>}
    </span>
  )
}

/** Shows above a list while rows are selected, and stays in view as it scrolls. */
export function BulkActionBar({ count, onClear, children }: { count: number; onClear: () => void; children?: ReactNode }) {
  const labels = useLabels()
  return count > 0 && (
    <div className="ary-surface ary-bulk" role="region" aria-label={labels.actions}>
      <span aria-live="polite"><b className="ary-bulk__count">{count}</b> {labels.selected}</span>
      {children}
      <Button variant="text" className="ary-bulk__clear" onClick={onClear}>{labels.clearSelection}</Button>
    </div>
  )
}

/** Nothing to show, after a load that worked: what's missing, why, and the first step as children. */
export const EmptyState = ({ title, description, icon, compact, children }: { title: string; description?: string; icon?: ReactNode; compact?: boolean; children?: ReactNode }) => (
  <div className={cx('ary-empty', compact && 'compact')}>
    <span className="ary-empty__icon" aria-hidden>{icon ?? <Own name="inbox" />}</span>
    <strong className="ary-empty__title">{title}</strong>
    {description && <span className="ary-muted">{description}</span>}
    {children && <div className="ary-empty__action">{children}</div>}
  </div>
)

/** A load that failed, in place of what it would have shown. */
export function ErrorState({ title, message, retrying, onRetry }: { title?: string; message?: string; retrying?: boolean; onRetry?: () => void }) {
  const labels = useLabels()
  return (
    <div className="ary-error" role="alert">
      <Own name="alertTriangle" className="ary-error__icon" />
      <div className="ary-error__text"><strong>{title ?? labels.loadFailed}</strong><span>{message ?? labels.loadFailedHint}</span></div>
      {onRetry && <Button loading={retrying} icon={<Own name="refreshCw" />} onClick={onRetry}>{labels.retry}</Button>}
    </div>
  )
}

/** A person's picture, or their initials on a colour that stays theirs. */
export function PersonAvatar({ name, src, size = 28 }: { name?: string | null; src?: string | null; size?: number }) {
  const [broken, setBroken] = useState<string>()
  const box = { width: size, height: size, fontSize: Math.round(size * 0.4) }
  return src && broken !== src
    ? <img className="ary-avatar" style={box} src={src} alt="" loading="lazy" onError={() => setBroken(src)} />
    : <span className="ary-avatar" style={{ ...box, background: personColor(name) }} aria-hidden>{initials(name)}</span>
}
/** Avatar and name, with an optional second line and link. */
export function PersonCell({ name, avatar, sub, href }: { name?: string | null; avatar?: string | null; sub?: string | null; href?: string }) {
  const Link = useLink()
  if (!name) return <span className="ary-muted">—</span>
  return (
    <span className="ary-person">
      <PersonAvatar name={name} src={avatar} />
      <span className="ary-person__text">
        {href ? <Link href={href} className="ary-person__name ary-ellipsis" title={name}>{name}</Link> : <span className="ary-person__name ary-ellipsis" title={name}>{name}</span>}
        {sub && <span className="ary-muted ary-small ary-ellipsis" title={sub}>{sub}</span>}
      </span>
    </span>
  )
}
/** A short bar with its percentage; "—" when there is no value. */
export function ProgressCell({ value, label }: { value?: number | null; label: string }) {
  const pct = percent(value)
  return pct === null ? <span className="ary-muted">—</span> : (
    <span className="ary-progress" role="progressbar" aria-label={label} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <span className="ary-progress__bar"><i style={{ width: `${pct}%` }} /></span><span className="ary-muted ary-small ary-progress__num">{pct}%</span>
    </span>
  )
}
// suppressHydrationWarning: the server's locale, time zone and clock are not the reader's.
export const MoneyCell = ({ amount, currency, muted }: { amount?: number | string | null; currency?: string | null; muted?: boolean }) =>
  <span className={cx('ary-money', muted && 'muted')} suppressHydrationWarning>{money(amount, currency)}</span>
/** "3 days ago", with the exact date and time on hover. */
export function RelativeTime({ value }: { value?: string | number | Date | null }) {
  const date = toDate(value)
  return date ? <time dateTime={date.toISOString()} title={exactDateTime(date)} suppressHydrationWarning>{relativeTime(date)}</time> : <span className="ary-muted">—</span>
}

/** One whole split into parts, instead of a pie. Give each part its own colour, so it keeps it as numbers change. */
export function DistBar({ label, parts, legend }: { label: string; parts: DistPart[]; legend?: boolean }) {
  const shown = distParts(parts)
  return (
    <div className="ary-dist">
      <div className="ary-dist__bar" role="img" aria-label={`${label}: ${shown.map((p) => `${p.label} ${p.share}`).join(', ')}`}>{shown.map((p) => <span key={p.label} style={{ flexGrow: p.value, background: p.color }} title={`${p.label}: ${p.value} (${p.share})`} />)}</div>
      {legend && <ul className="ary-dist__legend" aria-hidden>{shown.map((p) => <li key={p.label}><i style={{ background: p.color }} />{p.label} <b>{p.share}</b></li>)}</ul>}
    </div>
  )
}

/** Equal columns at least `min` px wide, one column on phones. */
export const CardGrid = ({ min = 280, children }: { min?: number; children: ReactNode }) => <div className="ary-cards" style={{ '--ary-card-min': `${min}px` } as React.CSSProperties}>{children}</div>

export interface EntityCardProps {
  title: string
  href?: string
  /** `cover`: the picture, or initials on a tint. `compact`: no cover. `file`: a type tile ("PDF") in its place. */
  variant?: 'cover' | 'compact' | 'file'
  image?: string | null
  /** Things with the same key get the same tint: a category, else an id */
  tintKey?: string | number
  coverLabel?: string
  status?: { label: string; tone?: PillTone; color?: string }
  meta?: (string | null | undefined | false)[]
  fileType?: string
  selected?: boolean
  /** Adds the checkbox */
  onSelect?: (selected: boolean) => void
  /** Some card is selected: keep every checkbox in view */
  selecting?: boolean
  actions?: RowAction[]
  state?: ReactNode
  footer?: ReactNode
}
/** One thing in a grid: a course, a batch, a file. The whole card opens `href`. */
export function EntityCard({ title, href, variant = 'cover', image, tintKey, coverLabel, status, meta, fileType, selected, onSelect, selecting, actions = [], state, footer }: EntityCardProps) {
  const Link = useLink()
  const labels = useLabels()
  const [broken, setBroken] = useState<string>()
  const picture = variant === 'cover' && image && broken !== image
  const colors = tint(tintKey ?? title)
  return (
    <article className={cx('ary-surface ary-card', variant, selected && 'selected', (selecting || selected) && 'selecting')}>
      {variant === 'cover' && (
        <div className="ary-card__cover" style={picture ? undefined : colors}>
          {picture ? <img src={image} alt="" loading="lazy" onError={() => setBroken(image)} /> : <><span className="ary-card__initials" aria-hidden>{initials(title)}</span>{coverLabel && <span className="ary-card__cover-label ary-ellipsis">{coverLabel}</span>}</>}
        </div>
      )}
      <div className="ary-card__head">
        {variant === 'file' && <span className="ary-card__tile" style={colors} aria-hidden>{fileType}</span>}
        {status && <StatusPill tone={status.tone} color={status.color}>{status.label}</StatusPill>}
        <span className="ary-card__tools">
          {onSelect && <label className="ary-card__check"><input type="checkbox" checked={!!selected} aria-label={`${labels.select}: ${title}`} onChange={(e) => onSelect(e.target.checked)} /></label>}
          <RowActionsMenu className="ary-card__menu" actions={actions} label={`${labels.actions}: ${title}`} />
        </span>
      </div>
      <div className="ary-card__body">
        <h2 className="ary-card__title" title={title}>{href ? <Link href={href}>{title}</Link> : title}</h2>
        {meta?.some(Boolean) && <p className="ary-card__meta">{meta.filter(Boolean).map((m) => <span key={m as string}>{m}</span>)}</p>}
        {state && <div className="ary-card__state">{state}</div>}
        {footer && <div className="ary-card__foot">{footer}</div>}
      </div>
    </article>
  )
}

export type SortOrder = 'asc' | 'desc'
export interface TableSort { key: string; order: SortOrder }
export interface Column<T> {
  key: string; title: ReactNode; width?: number; align?: 'end'; render: (row: T) => ReactNode
  /** Sorts the rows here: (a, b) => a.amount - b.amount, written for ascending. `true` only marks it sortable; `onSortChange` sorts on the server. */
  sort?: ((a: T, b: T) => number) | true
}
const ARIA_SORT = { asc: 'ascending', desc: 'descending' } as const
// Ascending, descending, then back to how the rows came: Ant's order, as in the Vue table.
const nextSort = (key: string, now: TableSort | null): TableSort | null =>
  now?.key !== key ? { key, order: 'asc' } : now.order === 'asc' ? { key, order: 'desc' } : null
const SortMark = () => <svg className="ary-table__sort-mark" viewBox="0 0 8 12" width="8" height="12" aria-hidden><path className="up" d="M4 1 7 5H1z" /><path className="down" d="M4 11 1 7h6z" /></svg>

export interface DataTableProps<T> {
  rows?: T[]; rowKey: (row: T) => string | number; columns: Column<T>[]; loading?: boolean; error?: string | null; errorTitle?: string; onRetry?: () => void; empty?: ReactNode
  /** Row keys. With `onSelect`, adds the checkboxes */
  selected?: (string | number)[]; onSelect?: (keys: (string | number)[]) => void
  /** Names a row's checkbox: (r) => r.name */
  rowLabel?: (row: T) => string
  /** The sorted column. Leave it out and the table keeps its own, starting from `defaultSort`. */
  sort?: TableSort | null; defaultSort?: TableSort | null; onSortChange?: (sort: TableSort | null) => void
  /** Turns pages on. Without `total` the table pages `rows` itself. */
  pageSize?: number
  /** Server paging: `rows` is one page and this is the count of all of them */
  total?: number
  /** The page, from 1. Leave it out and the table keeps its own. */
  page?: number; onPageChange?: (page: number, pageSize: number) => void
  /** Adds the page-size menu */
  pageSizes?: number[]
}
/**
 * The one table look, with its loading, empty and error states, sorting and pages.
 *
 *   <DataTable rows={rows} rowKey={(r) => r.id} columns={[{ key: 'name', title: 'Name', sort: (a, b) => a.name.localeCompare(b.name), render: (r) => <PersonCell name={r.name} /> }]}
 *     pageSize={20} loading={loading} error={error} onRetry={load} empty={<EmptyState title="No payments yet" />} />
 *
 * Server side: give `sort`, `onSortChange`, `page`, `total` and `onPageChange`, mark columns `sort: true`, and pass one page of rows.
 */
export function DataTable<T>({ rows = [], rowKey, columns, loading, error, errorTitle, onRetry, empty, selected, onSelect, rowLabel,
  sort, defaultSort = null, onSortChange, pageSize, total, page, onPageChange, pageSizes }: DataTableProps<T>) {
  const labels = useLabels()
  const [ownSort, setOwnSort] = useState<TableSort | null>(defaultSort)
  const [ownPage, setOwnPage] = useState(1)
  const [ownSize, setOwnSize] = useState(pageSize)
  useEffect(() => setOwnSize(pageSize), [pageSize])
  const sorted = sort === undefined ? ownSort : sort
  const size = ownSize ?? pageSize
  const server = total !== undefined
  const count = server ? total : rows.length
  const at = size ? clampPage(page ?? ownPage, count, size) : 1
  function setPage(p: number, s = size!) {
    if (page === undefined) setOwnPage(p)
    if (s !== size) setOwnSize(s)
    onPageChange?.(p, s)
  }
  function sortBy(key: string) {
    const next = nextSort(key, sorted)
    if (sort === undefined) setOwnSort(next)
    onSortChange?.(next)
    if (size && at !== 1) setPage(1)
  }
  if (error) return <ErrorState title={errorTitle} message={error} retrying={loading} onRetry={onRetry} />
  if (!rows.length && loading) return <SkeletonTable columns={Math.min(6, Math.max(1, columns.length || 4))} />
  if (!rows.length && !(server && count > 0)) return <div className="ary-surface ary-table">{empty ?? <EmptyState title={labels.nothingHere} />}</div>
  const compare = columns.find((c) => c.key === sorted?.key)?.sort
  let shown = typeof compare === 'function' && !server ? [...rows].sort((a, b) => (sorted!.order === 'asc' ? 1 : -1) * compare(a, b)) : rows
  if (size && !server) shown = shown.slice((at - 1) * size, at * size)
  const keys = shown.map(rowKey)
  const on = new Set(selected)
  const picked = keys.filter((k) => on.has(k)).length
  // Rows picked on another page or behind a filter stay picked.
  const others = (selected ?? []).filter((k) => !keys.includes(k))
  return (
    <div className="ary-surface ary-table">
      <div className="ary-table__scroll" aria-busy={loading}>
        <table>
          <thead><tr>
            {onSelect && <th className="ary-table__check"><input type="checkbox" aria-label={labels.selectAll} checked={keys.length > 0 && picked === keys.length} ref={(el) => { if (el) el.indeterminate = picked > 0 && picked < keys.length }} onChange={(e) => onSelect(e.target.checked ? [...others, ...keys] : others)} /></th>}
            {columns.map((c) => {
              const order = sorted?.key === c.key ? sorted.order : undefined
              return (
                <th key={c.key} scope="col" style={{ width: c.width, textAlign: c.align }} aria-sort={order ? ARIA_SORT[order] : undefined}>
                  {c.sort ? <button type="button" className={cx('ary-table__sort', order)} onClick={() => sortBy(c.key)}>{c.title}<SortMark /></button> : c.title}
                </th>
              )
            })}
          </tr></thead>
          <tbody>{shown.map((r, i) => {
            const k = keys[i]!
            return (
              <tr key={k} className={on.has(k) ? 'selected' : undefined}>
                {onSelect && <td className="ary-table__check"><input type="checkbox" aria-label={`${labels.select}: ${rowLabel?.(r) ?? k}`} checked={on.has(k)} onChange={(e) => onSelect(e.target.checked ? [...(selected ?? []), k] : (selected ?? []).filter((x) => x !== k))} /></td>}
                {columns.map((c) => <td key={c.key} style={{ textAlign: c.align }}>{c.render(r)}</td>)}
              </tr>
            )
          })}</tbody>
        </table>
      </div>
      {size ? <Pagination className="ary-table__pager" page={at} total={count} pageSize={size} pageSizes={pageSizes} onChange={setPage} /> : null}
    </div>
  )
}
