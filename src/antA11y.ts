/**
 * Ant Design Vue markup that screen readers and axe trip on, and that no prop reaches. Vue's ThemeProvider runs this
 * while it is mounted, so every app gets it:
 *   - the table's sort arrows carry aria-label="caret-up"; the header already says how it is sorted (aria-sort)
 *   - the pager's page-size select points aria-owns / aria-activedescendant at a list that is not there while closed,
 *     and has no name
 *   - the small pager's page box and the quick jumper have no name
 * It only sets an attribute when it differs, so its own writes settle at once.
 */
import type { Labels } from './words'

function set(el: Element, name: string, v: string | null) {
  if (el.getAttribute(name) === v) return
  if (v === null) el.removeAttribute(name)
  else el.setAttribute(name, v)
}

export function fixAnt(root: ParentNode, words: Pick<Labels, 'page' | 'rowsPerPage'>) {
  for (const icon of root.querySelectorAll('.ant-table-column-sorter .anticon')) { set(icon, 'aria-label', null); set(icon, 'aria-hidden', 'true') }
  for (const input of root.querySelectorAll('.ant-pagination-options .ant-select-selection-search-input')) {
    const open = !!input.closest('.ant-select-open')
    set(input, 'aria-expanded', String(open))
    if (!input.hasAttribute('aria-label') || input.getAttribute('aria-label') === '') set(input, 'aria-label', words.rowsPerPage)
    const list = document.getElementById(input.getAttribute('aria-controls') ?? '')
    if (!open || !list) { set(input, 'aria-owns', null); set(input, 'aria-activedescendant', null) }
  }
  for (const input of root.querySelectorAll('.ant-pagination-simple-pager input, .ant-pagination-options-quick-jumper input'))
    if (!input.getAttribute('aria-label')) set(input, 'aria-label', words.page)
}

/** Watch the page and fix what Ant renders; returns the stop function. A no-op without a DOM. */
export function watchAnt(words: () => Pick<Labels, 'page' | 'rowsPerPage'>): () => void {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return () => {}
  let pending = 0
  const run = () => { pending = 0; fixAnt(document, words()) }
  const schedule = () => { if (!pending) pending = requestAnimationFrame(run) }
  const watcher = new MutationObserver(schedule)
  watcher.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'aria-label', 'aria-owns', 'aria-activedescendant', 'aria-expanded'] })
  run()
  return () => { watcher.disconnect(); if (pending) cancelAnimationFrame(pending) }
}
