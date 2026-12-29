import { useRef, useState, type ReactNode } from 'react'
import { navSvg } from '../navIcons'
import { cx, Icon } from './basics'
import { useLabels, useLink } from './theme'

export interface BreadcrumbItem { label: string; /** Leave out on the last one: it is the page you are on */ href?: string }
/**
 * Where a page sits: Courses › Zero Trust › Lesson 3. The last item is this page. On phones the middle ones fold into "…", which opens them.
 * Give it to PageHeader's `breadcrumb`.
 *
 *   <Breadcrumb items={[{ label: 'Courses', href: '/courses' }, { label: 'Zero Trust', href: '/courses/9' }, { label: 'Lesson 3' }]} />
 */
export function Breadcrumb({ items, label }: { items: BreadcrumbItem[]; label?: string }) {
  const labels = useLabels()
  label ??= labels.breadcrumb
  const Link = useLink()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLElement>(null)
  // The fold goes away when opened: keep the keyboard where it was, on the first item it showed.
  const unfold = () => { setOpen(true); requestAnimationFrame(() => box.current?.querySelector<HTMLElement>('.mid a')?.focus()) }
  // Phones (CSS): the first, the fold, and this page. Only when the fold hides two or more.
  const folds = !open && items.length > 3
  return (
    <nav ref={box} className={cx('ary-crumbs', folds && 'folds')} aria-label={label}>
      <ol>
        {items.map((it, i) => {
          const last = i === items.length - 1
          const mid = i > 0 && !last
          return [
            i === 1 && folds && (
              <li key="fold" className="ary-crumbs__fold">
                <button type="button" aria-label={labels.showFullPath} title={labels.showFullPath} aria-expanded={false} onClick={unfold}>…</button>
                <Icon svg={navSvg.chevronRight} className="ary-crumbs__sep ary-flip" />
              </li>
            ),
            <li key={i} className={cx(mid && 'mid')}>
              {last || !it.href ? <span aria-current={last ? 'page' : undefined}>{it.label}</span> : <Link href={it.href}>{it.label}</Link>}
              {!last && <Icon svg={navSvg.chevronRight} className="ary-crumbs__sep ary-flip" />}
            </li>,
          ]
        })}
      </ol>
    </nav>
  )
}

/**
 * A count or a dot on something, or on its own: unread messages, new items. 0 hides the count unless `showZero`.
 * `label` is what a screen reader hears ("5 unread"), as the number alone means little; a dot without one is decoration.
 *
 *   <Badge count={128} max={99} label="128 unread"><IconButton label="Messages" icon={…} /></Badge>   → 99+
 */
export function Badge({ count, max = 99, dot, tone = 'danger', showZero, label, children }: {
  count?: number; max?: number; dot?: boolean; tone?: 'danger' | 'brand' | 'neutral' | 'success'; showZero?: boolean; label?: string; children?: ReactNode
}) {
  const hidden = !dot && (count === undefined || (count <= 0 && !showZero))
  const text = count !== undefined && count > max ? `${new Intl.NumberFormat().format(max)}+` : new Intl.NumberFormat().format(count ?? 0)
  const mark = hidden ? null : (
    <span className={cx('ary-badge', tone, dot && 'dot', children != null && 'over')} aria-hidden={label ? true : undefined}>{dot ? null : text}</span>
  )
  return (
    <span className={cx('ary-badge-box', children == null && 'alone')}>
      {children}{mark}{label && !hidden && <span className="ary-sr">{label}</span>}
    </span>
  )
}
