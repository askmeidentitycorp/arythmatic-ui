import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { Alert, Banner, DataTable, IconButton, SkeletonCards, SkeletonList, SkeletonTable, SkeletonText, Spinner, StatusPill, toast, ToastHost, Tooltip } from '../src/react'

beforeEach(() => {
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
  // Radix measures the trigger
  vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} })
})
afterEach(() => { act(() => toast.dismiss()); cleanup(); vi.useRealTimers() })

it('ToastHost draws the newest three, reads errors out at once, runs the action and closes on Escape', () => {
  render(<ToastHost />)
  const undo = vi.fn()
  act(() => { toast('one'); toast('two'); toast.success('Sent', { action: { label: 'Undo', onClick: undo } }); toast.error('Failed', 'No network') })
  expect(document.querySelectorAll('.ary-toast')).toHaveLength(3)
  expect(screen.getByRole('alert').textContent).toContain('Failed. No network')
  fireEvent.click(screen.getByRole('button', { name: 'Undo' }))
  expect(undo).toHaveBeenCalledOnce()
  act(() => { fireEvent.keyDown(document, { key: 'Escape' }) })
  expect([...document.querySelectorAll('.ary-toast__title')].map((t) => t.textContent)).toEqual(['one', 'two'])
})

it('the pointer on the toasts stops their clocks', () => {
  vi.useFakeTimers()
  render(<ToastHost />)
  act(() => { toast('Hello') })
  fireEvent.mouseEnter(document.querySelector('.ary-toasts')!)
  act(() => { vi.advanceTimersByTime(10000) })
  expect(document.querySelectorAll('.ary-toast')).toHaveLength(1)
  fireEvent.mouseLeave(document.querySelector('.ary-toasts')!)
  act(() => { vi.advanceTimersByTime(4000) })
  expect(document.querySelectorAll('.ary-toast')).toHaveLength(0)
})

// jsdom keeps no :focus-visible; say which focus is the keyboard's
const keyboardFocus = (on: boolean) => {
  const real = Element.prototype.matches
  return vi.spyOn(Element.prototype, 'matches').mockImplementation(function (this: Element, sel: string) { return sel === ':focus-visible' ? on : real.call(this, sel) })
}

it('Tooltip opens on keyboard focus and closes on Escape; IconButton has one unless told not to', async () => {
  const kb = keyboardFocus(true)
  render(<><Tooltip content="More about this"><button>Info</button></Tooltip><IconButton label="Delete" icon={null} /><IconButton label="Archive" icon={null} noTooltip /></>)
  act(() => { screen.getByRole('button', { name: 'Info' }).focus() })
  expect((await screen.findByRole('tooltip')).textContent).toBe('More about this')
  act(() => { fireEvent.keyDown(document.activeElement!, { key: 'Escape' }) })
  expect(screen.queryByRole('tooltip')).toBeNull()
  act(() => { screen.getByRole('button', { name: 'Delete' }).focus() })
  expect((await screen.findByRole('tooltip')).textContent).toBe('Delete')
  act(() => { screen.getByRole('button', { name: 'Archive' }).focus() })
  expect(screen.queryByRole('tooltip')).toBeNull()
  expect(screen.getByRole('button', { name: 'Archive' }).getAttribute('title')).toBeNull()
  kb.mockRestore()
})

it('Tooltip stays shut when a script puts focus back (a menu pick, a dialog closing)', async () => {
  const kb = keyboardFocus(false)
  render(<IconButton label="Delete" icon={null} />)
  act(() => { screen.getByRole('button', { name: 'Delete' }).focus() })
  await new Promise((r) => setTimeout(r, 50))
  expect(screen.queryByRole('tooltip')).toBeNull()
  kb.mockRestore()
})

it('Alert and Banner: errors are alerts, the close button is named', () => {
  const onDismiss = vi.fn()
  render(<><Alert tone="error" title="Couldn't connect" onDismiss={onDismiss}>Try again.</Alert><Banner tone="info">Maintenance on Sunday</Banner></>)
  expect(screen.getByRole('alert').textContent).toContain("Couldn't connectTry again.")
  expect(screen.getByRole('status').textContent!.trim()).toBe('Maintenance on Sunday')
  fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }))
  expect(onDismiss).toHaveBeenCalledOnce()
})

it('Spinner, the skeletons and DataTable loading say they are loading', () => {
  const { container } = render(<><Spinner label="Loading files" /><SkeletonText /><SkeletonTable columns={2} /><SkeletonCards count={1} /><SkeletonList rows={2} /><DataTable rows={[]} loading rowKey={() => 1} columns={[]} /></>)
  expect(screen.getByRole('status').textContent).toBe('Loading files')
  expect(container.querySelectorAll('[aria-busy=true]')).toHaveLength(5)
  expect([...container.querySelectorAll('.ary-skel')].every((s) => s.closest('[aria-hidden=true]'))).toBe(true)
  expect(container.querySelectorAll('.ary-skel-table')).toHaveLength(2)
})

it('StatusPill live pulses; the other tones keep their look', () => {
  const { container } = render(<><StatusPill tone="live">Live</StatusPill><StatusPill tone="info">Note</StatusPill></>)
  const [live, info] = container.querySelectorAll('.ary-pill')
  expect(live!.className).toBe('ary-pill live')
  expect(info!.className).toBe('ary-pill')
  expect((info as HTMLElement).style.backgroundColor).toBe('var(--tint-2-ink)')
})
