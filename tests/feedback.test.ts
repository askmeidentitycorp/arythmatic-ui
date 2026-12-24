import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import { Banner, DataTable, IconButton, SkeletonCards, SkeletonList, SkeletonTable, SkeletonText, Spinner, StatusPill, toast, ToastHost } from '../src'

beforeEach(() => { vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} })) })
afterEach(() => { toast.dismiss(); document.body.innerHTML = '' })

it('ToastHost draws the newest three, reads them out, runs the action and closes on Escape', async () => {
  const w = mount(ToastHost, { attachTo: document.body })
  const undo = vi.fn()
  toast('one'); toast('two'); toast.success('Sent', { description: 'By email', action: { label: 'Undo', onClick: undo } }); toast.error('Failed')
  await nextTick()
  expect(w.findAll('.ary-toast').map((t) => t.find('.ary-toast__title').text())).toEqual(['two', 'Sent', 'Failed'])
  expect(w.get('[role=alert]').text()).toContain('Failed')
  expect(w.get('[role=status]').text()).toContain('Sent. By email')
  expect(w.findAll('button[aria-label=Dismiss]')).toHaveLength(3)
  await w.findAll('.ary-toast__action')[0]!.trigger('click')
  expect(undo).toHaveBeenCalledOnce()
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  await nextTick()
  expect(w.findAll('.ary-toast').map((t) => t.find('.ary-toast__title').text())).toEqual(['one', 'two'])
  w.unmount()
})

it('Spinner and the skeletons say they are loading, and hide their shapes', () => {
  expect(mount(Spinner, { props: { label: 'Loading files' } }).get('[role=status]').text()).toBe('Loading files')
  for (const c of [SkeletonText, SkeletonTable, SkeletonCards, SkeletonList]) {
    const w = mount(c as never)
    expect(w.attributes('aria-busy')).toBe('true')
    expect(w.get('.ary-sr').text()).toBe('Loading…')
    expect(w.findAll('.ary-skel').every((s) => s.element.closest('[aria-hidden=true]'))).toBe(true)
  }
  expect(mount(SkeletonTable, { props: { rows: 3, columns: 5 } }).findAll('.ary-skel-table__row')).toHaveLength(4)
  expect(mount(SkeletonCards, { props: { count: 2, variant: 'compact' } }).findAll('.ary-card__cover')).toHaveLength(0)
})

it('DataTable shows the table skeleton on its first load, as wide as its columns', () => {
  const w = mount(DataTable, { props: { loading: true, dataSource: [], columns: [{ key: 'a' }, { key: 'b' }] } as never })
  expect(w.find('.ary-skel-table').exists()).toBe(true)
  expect(w.findAll('.ary-skel-table__row.head .ary-skel-table__cell')).toHaveLength(2)
})

it('Banner has a named close button only when it can be dismissed; errors are alerts', async () => {
  const onDismiss = vi.fn()
  const w = mount(Banner, { props: { tone: 'error', onDismiss }, slots: { default: 'Payment failed', action: () => h('button', 'Update card') } })
  expect(w.attributes('role')).toBe('alert')
  await w.get('button[aria-label=Dismiss]').trigger('click')
  expect(onDismiss).toHaveBeenCalledOnce()
  const quiet = mount(Banner, { slots: { default: 'Maintenance on Sunday' } })
  expect(quiet.attributes('role')).toBe('status')
  expect(quiet.find('button').exists()).toBe(false)
})

it('StatusPill: the new tones have colours, and live pulses', () => {
  for (const tone of ['info', 'live', 'scheduled', 'soon'] as const) expect(mount(StatusPill, { props: { tone }, slots: { default: 'x' } }).attributes('style')).toContain('var(--')
  expect(mount(StatusPill, { props: { tone: 'live' }, slots: { default: 'Live' } }).classes()).toContain('live')
  expect(mount(StatusPill, { props: { tone: 'success' }, slots: { default: 'Paid' } }).classes()).not.toContain('live')
})

it('IconButton keeps its name with or without the tooltip', () => {
  const icon = () => h('i')
  const tip = mount(IconButton, { props: { label: 'Delete', icon } })
  expect(tip.findComponent({ name: 'ATooltip' }).exists()).toBe(true)
  const bare = mount(IconButton, { props: { label: 'Delete', icon, noTooltip: true } })
  expect(bare.get('button').attributes('aria-label')).toBe('Delete')
  expect(bare.findComponent({ name: 'ATooltip' }).exists()).toBe(false)
})
