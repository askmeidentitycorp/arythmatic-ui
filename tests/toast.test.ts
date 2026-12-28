import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { getToastState, pauseToasts, resumeToasts, toast, toastKeydown, TOAST_LIMIT } from '../src/toast'

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { toast.dismiss(); resumeToasts('hover'); vi.useRealTimers(); document.body.innerHTML = '' })
const items = () => getToastState().items

it('shows a toast, closes it after its time, and takes a description as the second argument', () => {
  const id = toast.success('Saved', 'Asha gets an email.')
  expect(items()).toEqual([expect.objectContaining({ id, message: 'Saved', tone: 'success', description: 'Asha gets an email.', duration: 4000 })])
  expect(getToastState().polite).toContain('Saved. Asha gets an email.')
  vi.advanceTimersByTime(3999)
  expect(items()).toHaveLength(1)
  vi.advanceTimersByTime(1)
  expect(items()).toHaveLength(0)
})

it('errors are read out at once and stay longer; an action stays long enough to reach', () => {
  toast.error('Payment failed')
  expect(getToastState().alert).toContain('Payment failed')
  expect(items()[0]!.duration).toBe(8000)
  expect(toast('Sent', { action: { label: 'Undo', onClick() {} } })).toBeTruthy()
  expect(items()[1]!.duration).toBe(10000)
  expect(toast.loading('Uploading')).toBeTruthy()
  expect(items()[2]!.duration).toBe(0)
})

it('pausing stops the clock and keeps the time left', () => {
  toast.info('Hello')
  vi.advanceTimersByTime(3000)
  pauseToasts('hover')
  vi.advanceTimersByTime(10000)
  expect(items()).toHaveLength(1)
  resumeToasts('hover')
  vi.advanceTimersByTime(999)
  expect(items()).toHaveLength(1)
  vi.advanceTimersByTime(1)
  expect(items()).toHaveLength(0)
})

it(`only the newest ${TOAST_LIMIT} run their clocks; the rest wait their turn`, () => {
  for (let i = 1; i <= 5; i++) toast.info(`t${i}`)
  vi.advanceTimersByTime(4000)
  expect(items().map((t) => t.message)).toEqual(['t1', 't2'])
  vi.advanceTimersByTime(4000)
  expect(items()).toHaveLength(0)
})

it('promise turns the loading toast into success or error, in place', async () => {
  vi.useRealTimers()
  const ok = toast.promise(Promise.resolve(3), { loading: 'Saving…', success: (n) => `Saved ${n}`, error: 'No' })
  expect(items()[0]).toMatchObject({ tone: 'loading', message: 'Saving…' })
  await ok
  await Promise.resolve()
  expect(items()).toEqual([expect.objectContaining({ tone: 'success', message: 'Saved 3' })])
  const bad = toast.promise(Promise.reject(new Error('x')), { loading: 'Saving…', success: 'Saved', error: (e) => `Failed: ${(e as Error).message}` })
  await bad.catch(() => {})
  await Promise.resolve()
  expect(items()[1]).toMatchObject({ tone: 'error', message: 'Failed: x' })
})

it('Escape closes the newest, unless a dialog is open', () => {
  toast.info('a'); toast.info('b')
  const esc = () => { const e = new KeyboardEvent('keydown', { key: 'Escape' }); document.body.dispatchEvent(e); toastKeydown(e) }
  esc()
  expect(items().map((t) => t.message)).toEqual(['a'])
  document.body.innerHTML = '<div aria-modal="true"></div>'
  esc()
  expect(items()).toHaveLength(1)
  toast.dismiss()
  expect(items()).toHaveLength(0)
})

it('a closed Ant dropdown or dialog left in the page does not keep Escape from the toasts', () => {
  const esc = () => { const e = new KeyboardEvent('keydown', { key: 'Escape' }); document.body.dispatchEvent(e); toastKeydown(e) }
  // What ant-design-vue leaves after a select, a dropdown and a drawer have opened and closed: v-show's inline display: none
  document.body.innerHTML = `
    <div><div class="ant-select-dropdown" style="display: none"></div></div>
    <div style="display: none"><div class="ant-dropdown"></div></div>
    <div class="ant-drawer" style="display: none"><div role="dialog" aria-modal="true"></div></div>`
  toast.info('a'); toast.info('b')
  esc()
  expect(items().map((t) => t.message)).toEqual(['a'])
  // The same select open: its Escape
  document.querySelector<HTMLElement>('.ant-select-dropdown')!.style.display = ''
  esc()
  expect(items()).toHaveLength(1)
  toast.dismiss()
  document.body.innerHTML = ''
})
