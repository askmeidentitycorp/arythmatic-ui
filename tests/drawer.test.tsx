// The phone drawer holds keyboard focus while it is open (Vue and React share focusTrap.ts).
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import { AppShell as VueAppShell } from '../src/shell'
import { AppShell } from '../src/react'

beforeEach(() => { vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} })) })
afterEach(() => { cleanup(); document.body.innerHTML = '' })

const press = (key: string, shiftKey = false) => fireEvent.keyDown(document.activeElement ?? document.body, { key, shiftKey })
function checkTrap(open: () => void, menu: () => HTMLElement, sidebar: () => HTMLElement, isOpen: () => boolean) {
  open()
  const inside = [...sidebar().querySelectorAll<HTMLElement>('a[href], button')]
  expect(inside.length).toBeGreaterThan(2)
  expect(document.activeElement).toBe(inside[0]) // focus moved into the drawer
  inside.at(-1)!.focus()
  press('Tab')
  expect(document.activeElement).toBe(inside[0]) // Tab past the end wraps to the start
  press('Tab', true)
  expect(document.activeElement).toBe(inside.at(-1)) // and Shift+Tab back to the end
  press('Escape')
}

it('React: the phone drawer keeps focus inside, closes on Escape and gives focus back to the menu button', async () => {
  render(<AppShell appName="A" storageKey="k" path="/" nav={[{ items: [{ label: 'One', href: '/one', icon: <i /> }, { label: 'Two', href: '/two', icon: <i /> }] }]}>page</AppShell>)
  const menu = () => screen.getByRole('button', { name: 'Open menu' })
  checkTrap(() => act(() => { menu().click() }), menu, () => document.querySelector('.sidebar')!, () => true)
  await act(async () => {})
  expect(document.querySelector('.ary-shell')!.classList.contains('open')).toBe(false)
  expect(document.activeElement).toBe(menu())
})

it('Vue: the phone drawer keeps focus inside, closes on Escape and gives focus back to the menu button', async () => {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:p*', component: { render: () => null } }] })
  router.push('/')
  await router.isReady()
  const w = mount(VueAppShell, { attachTo: document.body, props: { appName: 'A', storageKey: 'k', nav: [{ items: [{ label: 'One', to: '/one', icon: () => h('i') }, { label: 'Two', to: '/two', icon: () => h('i') }] }] }, global: { plugins: [router] } })
  const menu = () => w.get('.mobile-bar .icon-btn').element as HTMLElement
  await w.get('.mobile-bar .icon-btn').trigger('click')
  await nextTick(); await nextTick()
  checkTrap(() => {}, menu, () => w.get('.sidebar').element as HTMLElement, () => true)
  await nextTick(); await nextTick()
  expect(w.get('.ary-shell').classes()).not.toContain('open')
  expect(document.activeElement).toBe(menu())
  w.unmount()
})

