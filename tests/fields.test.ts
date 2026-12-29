import { flushPromises, mount } from '@vue/test-utils'
import { DatePicker, Switch } from 'ant-design-vue'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import { Drawer, Field, SelectField } from '../src'

beforeEach(() => { vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} })) })
afterEach(() => { vi.unstubAllGlobals(); document.body.innerHTML = '' })
const attach = () => document.body.appendChild(document.createElement('div'))
const described = (el: Element) => document.getElementById(el.getAttribute('aria-describedby') ?? '')?.textContent

it('Field labels an Ant control and hangs the hint, error and required on the element people reach', async () => {
  const w = mount(Field, {
    attachTo: attach(),
    props: { label: 'Notify me', hint: 'One email a day.', required: true },
    slots: { default: (f: object) => h(Switch, { ...f, checked: true }) },
  })
  const sw = w.get('[role="switch"]').element
  expect(w.get('label').attributes('for')).toBe(sw.id)
  expect(described(sw)).toBe('One email a day.')
  expect(sw.getAttribute('aria-required')).toBe('true')
  expect(w.find('.ary-field__required').attributes('aria-hidden')).toBe('true')
  await w.setProps({ error: 'Turn it on to get replies.' })
  await flushPromises()
  expect(sw.getAttribute('aria-invalid')).toBe('true')
  expect(described(sw)).toBe('Turn it on to get replies.')
  w.unmount()
})

it('Field reaches inside controls that keep aria on an outer box (DatePicker)', async () => {
  const w = mount(Field, { attachTo: attach(), props: { label: 'Starts', error: 'Pick a date after today.' }, slots: { default: (f: object) => h(DatePicker, f) } })
  await flushPromises()
  const input = w.get('input').element
  expect(w.get('label').attributes('for')).toBe(input.id)
  expect(input.getAttribute('aria-invalid')).toBe('true')
  expect(described(input)).toBe('Pick a date after today.')
  w.unmount()
})

it('SelectField: the combobox is named, described, and says whether its list is open', async () => {
  const w = mount(SelectField, {
    attachTo: attach(),
    props: { label: 'Plan', hint: 'They can change it later.', options: [{ value: 1, label: 'Starter' }, { value: 2, label: 'Pro' }], value: 1 },
  })
  await flushPromises()
  const box = w.get('[role="combobox"]').element
  expect(w.get('label').attributes('for')).toBe(box.id)
  expect(described(box)).toBe('They can change it later.')
  expect(box.getAttribute('aria-expanded')).toBe('false')
  expect(box.hasAttribute('aria-activedescendant')).toBe(false)
  expect(box.hasAttribute('aria-owns')).toBe(false)
  // Ant's outer box no longer carries attributes meant for the combobox
  expect(w.find('.ant-select').attributes('aria-expanded')).toBeUndefined()
  w.unmount()
})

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

it('Drawer: an open date picker takes the first Escape; a closed one left in the page does not; closed, it is no modal', async () => {
  const open = ref(true)
  const Page = defineComponent({
    setup: () => () => h(Drawer, { open: open.value, 'onUpdate:open': (v: boolean) => { open.value = v }, title: 'Edit' }, { default: () => h('input') }),
  })
  const w = mount(Page, { attachTo: attach() })
  await flushPromises()
  // What ant-design-vue leaves in the page: the picker's popup, shown while open and hidden with display: none after
  const picker = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'ant-picker-dropdown' }))
  const esc = async () => { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await nextTick() }
  await esc()
  expect(open.value).toBe(true) // the picker's Escape
  picker.style.display = 'none'
  await esc()
  expect(open.value).toBe(false)
  await flushPromises()
  // Ant keeps a closed drawer's body in the page; it must not count as an open dialog (toasts check for one)
  expect(document.querySelector('[aria-modal="true"]')).toBeNull()
  w.unmount()
})
