import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import { AppShell, DataTable, FilterBar, humanize, initials, money, relativeTime, RowActionsMenu, StatusTabs, ThemeProvider, useTheme } from '../src'

const icon = () => h('i')
beforeEach(() => { vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} })) })
afterEach(() => { vi.useRealTimers(); document.body.innerHTML = '' })

it('ThemeProvider follows the choice, and stays light when fixed', async () => {
  const w = mount(ThemeProvider, { props: { fixed: false }, slots: { default: 'x' } })
  useTheme().set({ style: 'clay', mode: 'dark' })
  await nextTick()
  expect(document.documentElement.dataset).toMatchObject({ style: 'clay', mode: 'dark' })
  await w.setProps({ fixed: true })
  expect(document.documentElement.dataset).toMatchObject({ style: 'normal', mode: 'light' })
})

it('FilterBar waits while typing, sends on Enter, and drops pending text when the page resets it', async () => {
  vi.useFakeTimers()
  const w = mount(FilterBar, { props: { search: '' } })
  const input = w.get('input')
  await input.setValue('as')
  vi.advanceTimersByTime(299)
  expect(w.emitted('update:search')).toBeUndefined()
  vi.advanceTimersByTime(1)
  expect(w.emitted('update:search')).toEqual([['as']])
  await w.setProps({ search: 'as' })
  await input.setValue('asha')
  await input.trigger('keydown', { key: 'Enter', keyCode: 13 })
  expect(w.emitted('update:search')).toEqual([['as'], ['asha']])
  await w.setProps({ search: 'asha' })
  await input.setValue('ashar')
  await w.setProps({ search: '' })
  vi.runAllTimers()
  expect(w.emitted('update:search')).toHaveLength(2)
  expect(input.element.value).toBe('')
  expect(mount(FilterBar).find('input').exists()).toBe(false)
})

it('DataTable shows one state at a time', async () => {
  const onRetry = vi.fn()
  const w = mount(DataTable, { props: { loading: true, columns: [{ title: 'Name', key: 'n' }], rowKey: 'id' }, slots: { empty: 'No rows', bodyCell: ({ record }: any) => `cell ${record.n}` } })
  expect(w.find('[aria-busy=true]').exists()).toBe(true)
  await w.setProps({ loading: false })
  expect(w.text()).toBe('No rows')
  await w.setProps({ dataSource: [{ id: 1, n: 'Asha' }] })
  expect(w.text()).toContain('cell Asha')
  await w.setProps({ error: 'Offline' })
  expect(w.text()).toContain('Offline')
  expect(w.find('table').exists()).toBe(false)
  expect(w.find('button').exists()).toBe(false)
  await w.setProps({ onRetry })
  await w.get('button').trigger('click')
  expect(onRetry).toHaveBeenCalledOnce()
})

it('RowActionsMenu puts destructive actions last and asks before running one', async () => {
  const remove = vi.fn()
  const w = mount(RowActionsMenu, { attachTo: document.body, props: { label: 'Actions for Asha', actions: [
    { key: 'del', label: 'Delete', danger: true, onClick: remove, confirm: { title: 'Delete Asha?', okText: 'Delete user' } },
    { key: 'edit', label: 'Edit', onClick() {} }, { key: 'x', label: 'Hidden', hidden: true, onClick() {} },
  ] } })
  await w.get('button[aria-label="Actions for Asha"]').trigger('click')
  await vi.waitFor(() => expect(document.querySelectorAll('[role=menuitem]').length).toBe(2))
  const items = [...document.querySelectorAll<HTMLElement>('[role=menuitem]')]
  expect(items.map((i) => i.textContent)).toEqual(['Edit', 'Delete'])
  items[1]!.click()
  await vi.waitFor(() => expect(document.body.textContent).toContain('Delete Asha?'))
  expect(remove).not.toHaveBeenCalled()
  ;[...document.querySelectorAll<HTMLElement>('.ant-modal button')].find((b) => b.textContent!.includes('Delete user'))!.click()
  await flushPromises()
  expect(remove).toHaveBeenCalledOnce()
})

it('StatusTabs moves with the arrow keys', async () => {
  const w = mount(StatusTabs, { props: { label: 'Status', modelValue: null, tabs: [{ value: null, label: 'All', count: 0 }, { value: 'a', label: 'A' }] } })
  await w.trigger('keydown', { key: 'ArrowLeft' })
  expect(w.emitted('update:modelValue')).toEqual([['a']])
  expect(w.findAll('.ary-tabs__n').map((n) => n.text())).toEqual(['0'])
})

it('AppShell selects the longest matching link', async () => {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:p(.*)*', component: icon }] })
  await router.push('/users/teams/4')
  const w = mount(AppShell, { global: { plugins: [router] }, props: { appName: 'App', storageKey: 'c', nav: [{ items: [
    { to: '/', label: 'Home', icon }, { to: '/users', label: 'Users', icon }, { to: '/users/teams', label: 'Teams', icon, badge: 120 }] }] } })
  expect(w.findAll('[aria-current=page]').map((a) => a.get('.label').text())).toEqual(['Teams'])
  expect(w.get('.badge').text()).toBe('99+')
  await router.push('/usersettings')
  expect(w.findAll('[aria-current=page]')).toHaveLength(0)
  await w.get('.collapse').trigger('click')
  expect(localStorage.getItem('c')).toBe('1')
})

it('formats', () => {
  expect([money(null, 'INR'), money('x'), money(5, 'POINTS')]).toEqual(['—', '—', 'POINTS 5'])
  expect([humanize('pending_review'), humanize('')]).toEqual(['Pending review', '—'])
  expect([initials('Asha Rao'), initials('asha@x.com'), initials('')]).toEqual(['AR', 'AX', '?'])
  const now = new Date('2026-12-22T12:00:00Z')
  expect([relativeTime(new Date('2026-12-22T11:59:50Z'), now), relativeTime(new Date('2026-12-22T11:59:10Z'), now), relativeTime(new Date('2026-12-19T12:00:00Z'), now)])
    .toEqual(['now', '1 minute ago', '3 days ago'])
})
