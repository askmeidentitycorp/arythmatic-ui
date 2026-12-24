// Keyboard focus: every focusable part of the library shows the one ring (--focus-ring), and the ring is 3:1 on every surface.
import { cleanup, render } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { AppearancePicker, AppShell, Button, DataTable, EntityCard, ErrorState, FilterBar, FilterChip, IconButton, MenuItems, PersonCell, RowActionsMenu, SelectField, StatusTabs, TextArea, TextField } from '../src/react'
import { contrast, cssTokens, grounds, looks, over } from './helpers'

// IconButton's tooltip (Radix) measures its trigger with ResizeObserver, which jsdom lacks
beforeEach(() => vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} }))

const RING = 'var(--focus-ring-width) solid var(--focus-ring)'
const sheets = { components: readFileSync('src/css/components.css', 'utf8'), ant: readFileSync('src/css/ant.css', 'utf8') }
const ruleList = (css: string) => [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}@]+)\{([^{}]*)\}/g)].map(([, sel, body]) => ({ sel: sel!.trim(), body: body! }))

it.each(looks)('the focus ring is 3:1 on every surface: %s, dark %s', (style, dark) => {
  const c = cssTokens(style, dark)
  for (const [name, ground] of Object.entries(grounds(c))) expect(contrast(over(c['--focus-ring']!, c['--bg']!), ground), `ring on ${name}`).toBeGreaterThanOrEqual(3)
})

it('every outline is the ring, or none where a parent shows it', () => {
  // Where the outline is off, the ring is drawn on the thing around it: the card, the search box, the editor.
  // Dialog and drawer boxes only take focus from script on the way to their first field, which shows the ring.
  const OFF_OK = ['.ary-card__title a', '.ary-search input', '.ary-editor__content .tiptap', '.ary-modal', '.ary-drawer', '.ary-drawer__panel',
    // Menu rows draw the ring inside themselves (an inset shadow) when the keyboard lands on them.
    '.ary-menu__item',
    // The date box draws the ring around its input and calendar button together (:focus-within).
    '.ary-datefield__input',
    // The calendar box takes focus only to pass it to the day; the day shows the ring.
    '.ary-cal-pop:focus-visible',
    // The palette's search is the one field in its dialog and always has focus while open; the caret marks it.
    '.ary-cmdk__search input']
  for (const [file, css] of Object.entries(sheets)) for (const { sel, body } of ruleList(css)) {
    const outline = body.match(/(?:^|;)\s*outline:\s*([^;!]+)/)?.[1]?.trim()
    if (!outline) continue
    if (outline === '0' || outline === 'none') expect(OFF_OK, `${file}.css ${sel}`).toContain(sel)
    else expect(outline, `${file}.css ${sel}`).toBe(RING)
  }
})

beforeEach(() => {
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
  HTMLDialogElement.prototype.showModal = function () { this.open = true }
})
afterEach(cleanup)

/** The selectors that draw the ring, with :focus-visible as :focus, which jsdom can match after el.focus(). */
const ringRules = ruleList(sheets.components).filter((r) => r.body.includes('var(--focus-ring)')).flatMap((r) => {
  const parts: string[] = []
  let depth = 0, start = 0
  for (let k = 0; k < r.sel.length; k++) {
    const ch = r.sel[k]
    if (ch === '(') depth++
    else if (ch === ')') depth--
    else if (ch === ',' && !depth) { parts.push(r.sel.slice(start, k)); start = k + 1 }
  }
  return [...parts, r.sel.slice(start)].map((s) => s.trim().replace(/:focus-visible/g, ':focus'))
})
const shows = (el: HTMLElement) => {
  el.focus()
  for (let n: Element | null = el; n; n = n.parentElement) if (ringRules.some((s) => { try { return n!.matches(s) } catch { return false } })) return true
  return false
}

it("every focusable element in the React components shows the ring", () => {
  const icon = <i />
  render(
    <AppShell appName="App" storageKey="k" path="/a" nav={[{ title: 'Main', items: [{ label: 'A', href: '/a', icon, badge: 2 }] }]} bottomNav={[{ label: 'Help', href: 'https://x', external: true, icon }]}
      user={{ name: 'Asha Rao' }} userMenu={[{ key: 'out', label: 'Sign out', onClick() {} }]}>
      <StatusTabs label="Status" tabs={[{ value: null, label: 'All' }, { value: 'a', label: 'Active', count: 3 }]} value={null} onChange={() => {}} />
      <FilterBar search="" onSearch={() => {}} activeFilters={1} onClear={() => {}}>
        <FilterChip label="Plan" options={[{ value: 'p', label: 'Pro' }]} value="p" onChange={() => {}} />
      </FilterBar>
      <Button>Go</Button><IconButton label="Edit" icon={icon} />
      <TextField label="Name" /><TextArea label="Notes" /><SelectField label="Plan"><option>Pro</option></SelectField>
      <DataTable rows={[{ id: 1, name: 'Asha' }]} rowKey={(r) => r.id} columns={[{ key: 'name', title: 'Name', render: (r) => <PersonCell name={r.name} href="/p/1" /> }]}
        selected={[]} onSelect={() => {}} rowLabel={(r) => r.name} />
      <EntityCard title="Course" href="/c/1" onSelect={() => {}} actions={[{ key: "e", label: "Edit", onClick() {} }]} />
      <RowActionsMenu label="More" actions={[{ key: "e", label: "Edit", onClick() {} }]} />
      <ErrorState onRetry={() => {}} />
      <AppearancePicker />
      <div className="ary-popover menu"><MenuItems items={[{ key: 'a', label: 'Open', onClick() {} }]} close={() => {}} /></div>
    </AppShell>,
  )
  const focusable = [...document.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])')]
    .filter((el) => el.getAttribute('tabindex') !== '-1')
  expect(focusable.length).toBeGreaterThan(20)
  const missing = focusable.filter((el) => !shows(el)).map((el) => el.outerHTML.slice(0, 120))
  expect(missing).toEqual([])
})
