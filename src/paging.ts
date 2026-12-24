import { words } from './words'

/**
 * A page's buttons: 1 … 9 10 11 … 20. Always the first and last, `around` either side of the current one, and gaps for the rest.
 * Always the same number of buttons, so the one under the pointer doesn't jump away as pages change.
 */
export function pageItems(page: number, count: number, around = 1): (number | 'gap')[] {
  const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
  const slots = 2 * around + 5
  if (count <= slots) return range(1, Math.max(0, count))
  if (page <= around + 3) return [...range(1, slots - 2), 'gap', count]
  if (page >= count - around - 2) return [1, 'gap', ...range(count - slots + 3, count)]
  return [1, 'gap', ...range(page - around, page + around), 'gap', count]
}

/** How many pages, at least one. */
export const pageCount = (total: number, size: number) => Math.max(1, Math.ceil(total / Math.max(1, size)))

/** The page, kept between 1 and the last page. */
export const clampPage = (page: number, total: number, size: number) => Math.min(Math.max(1, Math.floor(page) || 1), pageCount(total, size))

/** Fills {name} slots in a label: fill('{from}–{to} of {total}', { from: 1, to: 20, total: 128 }). Numbers in the reader's own digits. */
export const fill = (text: string, values: Record<string, number | string>) =>
  text.replace(/\{(\w+)\}/g, (all, k: string) => (k in values ? (typeof values[k] === 'number' ? new Intl.NumberFormat().format(values[k] as number) : String(values[k])) : all))

/** "1–20 of 128"; "0 of 0" reads oddly, so nothing at all when there are no rows. */
export function rangeText(page: number, size: number, total: number, label: string = words.rangeOf) {
  if (total <= 0) return ''
  const from = (page - 1) * size + 1
  return fill(label, { from, to: Math.min(total, page * size), total })
}
