import { useId } from 'react'
import { navSvg } from '../navIcons'
import { clampPage, fill, pageCount, pageItems, rangeText } from '../paging'
import { cx, Icon } from './basics'
import { useLabels } from './theme'

export interface PaginationProps {
  /** The page shown, from 1 */
  page: number
  /** Rows in all pages together */
  total: number
  pageSize: number
  /** A new page, or a new page size (then the page is the one holding the first row shown before) */
  onChange: (page: number, pageSize: number) => void
  /** Adds the page-size menu: [20, 50, 100] */
  pageSizes?: number[]
  /** Pages either side of the current one before a gap */
  around?: number
  /** Leaves out "1–20 of 128" */
  hideSummary?: boolean
  /** Names the landmark when a page has two: "Invoices pages" */
  label?: string
  className?: string
}

/**
 * Pages under a list: "1–20 of 128", previous and next, the page numbers with gaps, and how many rows a page holds.
 * On phones the numbers give way to "Page 3 of 7". DataTable draws one itself when you give it `pageSize`.
 *
 *   <Pagination page={page} total={128} pageSize={20} pageSizes={[20, 50, 100]} onChange={(p, size) => load(p, size)} />
 */
export function Pagination({ page, total, pageSize, onChange, pageSizes, around = 1, hideSummary, label, className }: PaginationProps) {
  const labels = useLabels()
  label ??= labels.pagination
  const sizeId = useId()
  const count = pageCount(total, pageSize)
  const at = clampPage(page, total, pageSize)
  const go = (p: number) => { if (p !== at && p >= 1 && p <= count) onChange(p, pageSize) }
  const summary = hideSummary ? '' : rangeText(at, pageSize, total, labels.rangeOf)
  return (
    <nav className={cx('ary-pager', className)} aria-label={label}>
      {summary && <span className="ary-pager__summary" aria-live="polite">{summary}</span>}
      <div className="ary-pager__pages">
        <button type="button" className="ary-pager__btn ary-pager__step" aria-label={labels.previousPage} title={labels.previousPage} disabled={at <= 1} onClick={() => go(at - 1)}>
          <Icon svg={navSvg.chevronLeft} className="ary-flip" />
        </button>
        <ol className="ary-pager__list">
          {pageItems(at, count, around).map((p, i) => p === 'gap'
            ? <li key={`gap${i}`} className="ary-pager__gap" aria-hidden>…</li>
            : <li key={p}><button type="button" className="ary-pager__btn" aria-label={`${labels.page} ${p}`} aria-current={p === at ? 'page' : undefined} onClick={() => go(p)}>{p}</button></li>)}
        </ol>
        <span className="ary-pager__compact">{fill(labels.pageOf, { page: at, count })}</span>
        <button type="button" className="ary-pager__btn ary-pager__step" aria-label={labels.nextPage} title={labels.nextPage} disabled={at >= count} onClick={() => go(at + 1)}>
          <Icon svg={navSvg.chevronRight} className="ary-flip" />
        </button>
      </div>
      {pageSizes && pageSizes.length > 1 && (
        <span className="ary-pager__size">
          <label className="ary-sr" htmlFor={sizeId}>{labels.rowsPerPage}</label>
          <select id={sizeId} className="ary-input" value={pageSize} onChange={(e) => {
            const size = Number(e.target.value)
            onChange(Math.floor(((at - 1) * pageSize) / size) + 1, size)
          }}>
            {pageSizes.map((s) => <option key={s} value={s}>{fill(labels.perPage, { size: s })}</option>)}
          </select>
        </span>
      )}
    </nav>
  )
}
