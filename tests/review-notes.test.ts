// Follow-ups from the #3 review: translations that reached past messages, layers inside the trapped drawer,
// direction going back to undefined, and accent tints that stayed amber.
import { mount } from '@vue/test-utils'
import { afterEach, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import { ACTIONS_KEY, DataTable, ThemeProvider } from '../src'
import { trapFocus } from '../src/focusTrap'
import { accentTokens, applyDirection, setAccent } from '../src/theme'

afterEach(() => { document.body.innerHTML = ''; document.documentElement.removeAttribute('dir'); setAccent(null) })

it("DataTable's hidden actions header is in the provider's words", () => {
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }))
  const w = mount(ThemeProvider, { props: { messages: { actions: 'Aktionen' } }, slots: { default: () => h(DataTable, { dataSource: [{ id: 1, name: 'A' }], rowKey: 'id', columns: [{ title: 'Name', dataIndex: 'name' }, { key: ACTIONS_KEY, title: 'x' }] }) } })
  expect(w.find('thead').text()).toContain('Aktionen')
})

it('the drawer trap leaves Tab and Escape to a layer opened from inside it', () => {
  document.body.innerHTML = '<div id="box"><button id="a">a</button><button id="b">b</button></div><div role="dialog"><button id="in">in</button></div>'
  const onEscape = vi.fn()
  const release = trapFocus(document.getElementById('box')!, { onEscape })
  document.getElementById('in')!.focus()
  const esc = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
  document.dispatchEvent(esc)
  expect(onEscape).not.toHaveBeenCalled()
  expect(esc.defaultPrevented).toBe(false)
  document.getElementById('a')!.focus()
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
  expect(onEscape).toHaveBeenCalledTimes(1)
  release()
})

it('direction going back to undefined removes the dir it set, not one the app set', async () => {
  applyDirection('rtl'); expect(document.documentElement.dir).toBe('rtl')
  applyDirection(undefined); expect(document.documentElement.hasAttribute('dir')).toBe(false)
  document.documentElement.dir = 'ltr'
  applyDirection(undefined); expect(document.documentElement.dir).toBe('ltr')
  await nextTick()
})

it('setAccent also tints the assist background and Normal light\'s selected-tab glow', () => {
  const t = accentTokens('#2563eb')
  expect(t.light['--assist-bg']).not.toBe('#fff7e3')
  setAccent('#2563eb')
  const css = document.getElementById('ary-accent')!.textContent!
  expect(css).toContain('--assist-bg')
  expect(css).toMatch(/--active-shadow: 0 2px 8px rgba\(37, 99, 235, 0\.18\)/)
})
