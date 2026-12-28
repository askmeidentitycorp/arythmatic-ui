import type { CSSProperties } from 'react'
import { cx } from './basics'
import { useLabels } from './theme'

/**
 * Something is on its way. Read out as `label`.
 *   <Spinner />   <Spinner size="lg" label="Loading recordings" />
 * Waiting for a list, a table or cards? Show their skeleton instead.
 */
export function Spinner({ size = 'md', label, className }: { size?: 'sm' | 'md' | 'lg'; label?: string; className?: string }) {
  const labels = useLabels()
  return <span className={cx('ary-spin', size, className)} role="status"><span className="ary-spin__ring" aria-hidden /><span className="ary-sr">{label ?? labels.loading}</span></span>
}

function Busy({ label, className, style, children }: { label?: string; className?: string; style?: CSSProperties; children: React.ReactNode }) {
  const labels = useLabels()
  return <div className={className} style={style} aria-busy><span className="ary-sr">{label ?? labels.loading}</span>{children}</div>
}
const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1)

/** Lines of grey where text will be. The last line is shorter, as a paragraph's is. */
export const SkeletonText = ({ lines = 3, label }: { lines?: number; label?: string }) => (
  <Busy label={label} className="ary-skel-text">{range(lines).map((i) => <i key={i} className="ary-skel" style={i === lines && lines > 1 ? { width: '60%' } : undefined} aria-hidden />)}</Busy>
)

// Cells of different widths read as a table, not stripes.
const WIDTHS = ['70%', '45%', '55%', '35%', '60%']
/** A table on its way, shaped like DataTable: a header, then rows with a person or name first. DataTable shows it for its first load. */
export const SkeletonTable = ({ rows = 6, columns = 4, label }: { rows?: number; columns?: number; label?: string }) => (
  <Busy label={label} className="ary-surface ary-table ary-skel-table">
    <div className="ary-skel-table__row head" aria-hidden>{range(columns).map((c) => <span key={c} className="ary-skel-table__cell"><i className="ary-skel" style={{ width: '40%' }} /></span>)}</div>
    {range(rows).map((r) => (
      <div key={r} className="ary-skel-table__row" aria-hidden>
        {range(columns).map((c) => <span key={c} className="ary-skel-table__cell">{c === 1 && <i className="ary-skel round" />}<i className="ary-skel" style={{ width: WIDTHS[(r + c) % WIDTHS.length] }} /></span>)}
      </div>
    ))}
  </Busy>
)

/** A grid of cards on its way, shaped like CardGrid and EntityCard. `variant` matches the cards to come; give the CardGrid's `min`. */
export const SkeletonCards = ({ count = 6, min = 280, variant = 'cover', label }: { count?: number; min?: number; variant?: 'cover' | 'compact'; label?: string }) => (
  <Busy label={label} className="ary-cards" style={{ '--ary-card-min': `${min}px` } as CSSProperties}>
    {range(count).map((i) => (
      <div key={i} className={cx('ary-surface ary-card ary-skel-card', variant)} aria-hidden>
        {variant === 'cover' && <div className="ary-card__cover ary-skel block" />}
        <div className="ary-card__body">
          <i className="ary-skel title" style={{ width: '75%' }} />
          <i className="ary-skel" style={{ width: '45%' }} />
          <div className="ary-card__foot"><span className="ary-skel-row"><i className="ary-skel round" /><i className="ary-skel" style={{ width: '6em' }} /></span><i className="ary-skel" style={{ width: '4em' }} /></div>
        </div>
      </div>
    ))}
  </Busy>
)

/** A list on its way: rows of a picture and two lines. No box of its own. `avatar={false}` for rows without a picture. */
export const SkeletonList = ({ rows = 5, avatar = true, label }: { rows?: number; avatar?: boolean; label?: string }) => (
  <Busy label={label} className="ary-skel-list">
    {range(rows).map((i) => (
      <div key={i} className="ary-skel-list__row" aria-hidden>
        {avatar && <i className="ary-skel round lg" />}
        <span className="ary-skel-list__text"><i className="ary-skel" style={{ width: i % 2 ? '55%' : '40%' }} /><i className="ary-skel" style={{ width: i % 2 ? '30%' : '45%' }} /></span>
      </div>
    ))}
  </Busy>
)
