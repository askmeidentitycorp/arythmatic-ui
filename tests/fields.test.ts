import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import { Drawer } from '../src'

beforeEach(() => { vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} })) })
afterEach(() => { vi.unstubAllGlobals(); document.body.innerHTML = '' })
const attach = () => document.body.appendChild(document.createElement('div'))
const described = (el: Element) => document.getElementById(el.getAttribute('aria-describedby') ?? '')?.textContent

it('Drawer: a named dialog, focus on the first field, Tab goes round, Escape closes the top one, focus goes back', async () => {
  const Page = defineComponent({
    setup() {
      const open = ref(false)
      const nested = ref(false)
      return () => [
        h('button', { id: 'opener', onClick: () => { open.value = true } }, 'Edit'),
        h(Drawer, { open: open.value, 'onUpdate:open': (v: boolean) => { open.value = v }, title: 'Edit customer', description: 'Saved when you press Save.' }, {
          default: () => [h('input', { id: 'name' }), h('button', { id: 'more', onClick: () => { nested.value = true } }, 'More')],
        }),
        h(Drawer, { open: nested.value, 'onUpdate:open': (v: boolean) => { nested.value = v }, title: 'More' }, { default: () => 'x' }),
      ]
    },
  })
  const w = mount(Page, { attachTo: attach() })
  const opener = document.getElementById('opener')!
  opener.focus()
  opener.click()
  await flushPromises()
  await new Promise((r) => setTimeout(r, 50))
  const dialog = document.querySelector('[role="dialog"][aria-modal="true"]')!
  expect(document.getElementById(dialog.getAttribute('aria-labelledby')!)!.textContent).toBe('Edit customer')
  expect(described(dialog)).toBe('Saved when you press Save.')
  expect(document.activeElement?.id).toBe('name')

  // Tab from the last stop goes back to the first, Shift+Tab from the first to the last
  const stops = [...dialog.querySelectorAll<HTMLElement>('button, input')]
  const tab = (el: HTMLElement, shiftKey = false) => { el.focus(); el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey, bubbles: true, cancelable: true })) }
  tab(stops.at(-1)!)
  expect(document.activeElement).toBe(stops[0])
  tab(stops[0]!, true)
  expect(document.activeElement).toBe(stops.at(-1))

  const more = dialog.querySelector<HTMLElement>('#more')!
  more.click()
  await flushPromises()
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  await nextTick()
  expect(w.findAllComponents(Drawer).map((d) => d.props('open'))).toEqual([true, false])
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  await flushPromises()
  expect(w.findAllComponents(Drawer)[0]!.props('open')).toBe(false)
  expect(document.activeElement).toBe(opener)
  w.unmount()
})
