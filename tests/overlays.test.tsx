import { act, cleanup, fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react'
import { useRef, useState } from 'react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { Button, Checkbox, Drawer, MenuItems, Modal, Popover, RadioGroup, Switch, Tabs, TextField } from '../src/react'
import { useDialogContent } from '../src/react/basics'

beforeEach(() => {
  // Radix sizes its hidden form inputs with ResizeObserver; jsdom has none
  vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} })
})
afterEach(() => { cleanup(); vi.unstubAllGlobals() })

it('Drawer is a named dialog: focus in on the first field, Escape closes the top one, focus goes back', async () => {
  function Page() {
    const [open, setOpen] = useState(false)
    const [nested, setNested] = useState(false)
    return <>
      <Button onClick={() => setOpen(true)}>Edit</Button>
      <Drawer open={open} onClose={() => setOpen(false)} title="Edit customer" description="Saved when you press Save." side="left" size="large"
        footer={<Button onClick={() => setNested(true)}>More</Button>}>
        <TextField label="Name" />
      </Drawer>
      <Drawer open={nested} onClose={() => setNested(false)} title="More" side="bottom">x</Drawer>
    </>
  }
  render(<Page />)
  const opener = screen.getByRole('button', { name: 'Edit' })
  opener.focus()
  fireEvent.click(opener)
  const dialog = screen.getByRole('dialog', { name: 'Edit customer' })
  expect(dialog.className).toContain('left')
  expect(dialog.className).toContain('large')
  expect(dialog.className).toContain('phone-sheet')
  expect(document.getElementById(dialog.getAttribute('aria-describedby')!)!.textContent).toBe('Saved when you press Save.')
  expect(document.activeElement).toBe(screen.getByLabelText('Name'))
  expect(screen.getByRole('button', { name: 'Close' })).toBeTruthy()

  fireEvent.click(screen.getByRole('button', { name: 'More' }))
  const top = screen.getByRole('dialog', { name: 'More' })
  expect(top.className).not.toContain('phone-sheet') // already a sheet
  fireEvent.keyDown(top, { key: 'Escape' })
  await waitFor(() => expect(screen.queryByRole('dialog', { name: 'More' })).toBeNull())
  expect(screen.getByRole('dialog', { name: 'Edit customer' })).toBeTruthy()

  fireEvent.keyDown(screen.getByLabelText('Name'), { key: 'Escape' })
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  await waitFor(() => expect(document.activeElement).toBe(opener))
})

it('Modal takes initialFocusRef, a name without a title, and can ignore clicks outside', async () => {
  const onClose = vi.fn()
  function Page({ backdrop }: { backdrop: boolean }) {
    const email = useRef<HTMLInputElement>(null)
    return <Modal open onClose={onClose} ariaLabel="Search" size="small" closeOnBackdrop={backdrop} initialFocusRef={email}>
      <TextField label="Name" /><TextField ref={email} label="Email" />
    </Modal>
  }
  const { rerender } = render(<Page backdrop={false} />)
  const dialog = screen.getByRole('dialog', { name: 'Search' })
  expect(dialog.className).toContain('small')
  expect(dialog.querySelector('h2')).toBeNull()
  expect(document.activeElement).toBe(screen.getByLabelText('Email'))
  // A click on the dimmed page: Radix listens for pointerdown outside the content
  act(() => { document.body.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true })) })
  expect(onClose).not.toHaveBeenCalled()
  rerender(<Page backdrop />)
  fireEvent.keyDown(dialog, { key: 'Escape' })
  expect(onClose).toHaveBeenCalledOnce()
})

it('Modal labelledBy names it from the page’s own heading', () => {
  render(<Modal open onClose={() => {}} labelledBy="h"><h3 id="h">Pick a file</h3></Modal>)
  expect(screen.getByRole('dialog', { name: 'Pick a file' })).toBeTruthy()
})

it('Tabs: one panel at a time, named by its tab; disabled tabs and counts', () => {
  const onValueChange = vi.fn()
  render(<Tabs label="Sections" onValueChange={onValueChange} tabs={[
    { value: 'a', label: 'Details', content: 'Details panel' },
    { value: 'b', label: 'Files', count: 1200, disabled: true, content: 'Files panel' },
    { value: 'c', label: 'Activity', content: 'Activity panel' },
  ]} />)
  expect(screen.getByRole('tablist', { name: 'Sections' })).toBeTruthy()
  expect(screen.getByRole('tabpanel').textContent).toBe('Details panel')
  expect(screen.getByRole('tab', { name: /Files/ }).textContent).toContain('1,200')
  const files = screen.getByRole<HTMLButtonElement>('tab', { name: /Files/ })
  expect(files.disabled).toBe(true)
  fireEvent.mouseDown(screen.getByRole('tab', { name: 'Activity' }), { button: 0 })
  expect(onValueChange).toHaveBeenCalledWith('c')
  expect(screen.getByRole('tabpanel').textContent).toBe('Activity panel')
  expect(document.getElementById(screen.getByRole('tabpanel').getAttribute('aria-labelledby')!)!.textContent).toBe('Activity')
})

it('Checkbox, Switch and RadioGroup are labelled, described, and report changes', () => {
  const onCheck = vi.fn()
  const onSwitch = vi.fn()
  const onPick = vi.fn()
  render(<>
    <Checkbox label="Email me a copy" hint="To the address on file." onCheckedChange={onCheck} />
    <Checkbox label="Some rows" checked="indeterminate" />
    <Switch label="Notify me" error="Turn this on to get replies." onCheckedChange={onSwitch} />
    <Switch label="Archived" disabled />
    <RadioGroup label="Billing" hint="You can change it later." defaultValue="m" onValueChange={onPick} options={[{ value: 'm', label: 'Monthly' }, { value: 'y', label: 'Yearly', hint: 'Two months free.' }, { value: 'l', label: 'Lifetime', disabled: true }]} />
  </>)
  const box = screen.getByRole('checkbox', { name: 'Email me a copy' })
  expect(document.getElementById(box.getAttribute('aria-describedby')!)!.textContent).toBe('To the address on file.')
  fireEvent.click(box)
  expect(onCheck).toHaveBeenCalledWith(true)
  expect(box.getAttribute('aria-checked')).toBe('true')
  fireEvent.click(screen.getByText('Email me a copy')) // the label toggles it too
  expect(onCheck).toHaveBeenLastCalledWith(false)
  expect(screen.getByRole('checkbox', { name: 'Some rows' }).getAttribute('aria-checked')).toBe('mixed')

  const sw = screen.getByRole('switch', { name: 'Notify me' })
  expect(sw.getAttribute('aria-invalid')).toBe('true')
  expect(document.getElementById(sw.getAttribute('aria-describedby')!)!.className).toContain('error')
  fireEvent.click(sw)
  expect(onSwitch).toHaveBeenCalledWith(true)
  expect(screen.getByRole<HTMLButtonElement>('switch', { name: 'Archived' }).disabled).toBe(true)

  const group = screen.getByRole('radiogroup', { name: 'Billing' })
  expect(document.getElementById(group.getAttribute('aria-describedby')!)!.textContent).toBe('You can change it later.')
  const yearly = screen.getByRole('radio', { name: 'Yearly' })
  expect(document.getElementById(yearly.getAttribute('aria-describedby')!)!.textContent).toBe('Two months free.')
  fireEvent.click(yearly)
  expect(onPick).toHaveBeenCalledWith('y')
  expect(screen.getByRole<HTMLButtonElement>('radio', { name: 'Lifetime' }).disabled).toBe(true)
})

// jsdom has no popover API: open it the way the browser reports it, with a toggle event
const toggle = (el: HTMLElement, newState: 'open' | 'closed') => act(() => { el.dispatchEvent(Object.assign(new Event('toggle'), { newState })) })

it('Popover follows its trigger when the page scrolls', () => {
  render(<Popover menu="Options" trigger={(p) => <button {...p}>Options</button>}>{(close) => <MenuItems close={close} items={[{ key: 'a', label: 'A', onClick() {} }]} />}</Popover>)
  const trigger = screen.getByRole('button', { name: 'Options' })
  let top = 100
  trigger.getBoundingClientRect = () => ({ top, bottom: top + 30, left: 20, right: 120, width: 100, height: 30, x: 20, y: top, toJSON() {} })
  const pop = document.getElementById(trigger.getAttribute('popovertarget')!)!
  toggle(pop, 'open')
  expect(pop.style.top).toBe('136px')
  top = 40
  act(() => { window.dispatchEvent(new Event('scroll')) })
  expect(pop.style.top).toBe('76px')
})

it('Escape inside a Popover in a Modal closes the Popover, not the Modal', async () => {
  const onClose = vi.fn()
  const hide = vi.fn()
  HTMLElement.prototype.hidePopover = hide
  const real = Element.prototype.matches
  const spy = vi.spyOn(Element.prototype, 'matches').mockImplementation(function (this: Element, sel: string) { return sel === ':popover-open' ? true : real.call(this, sel) })
  render(<Modal open title="Edit" onClose={onClose}><Popover menu="More" trigger={(p) => <button {...p}>More</button>}>{(close) => <MenuItems close={close} items={[{ key: 'a', label: 'A', onClick() {} }]} />}</Popover></Modal>)
  const pop = document.getElementById(screen.getByRole('button', { name: 'More' }).getAttribute('popovertarget')!)!
  toggle(pop, 'open')
  // jsdom hides [popover] with its own stylesheet, so find the item without the accessibility tree
  const item = await waitFor(() => { const el = pop.querySelector<HTMLElement>('[role=menuitem]'); expect(el).toBeTruthy(); return el! })
  act(() => { item.focus() })
  fireEvent.keyDown(document.activeElement!, { key: 'Escape' })
  expect(hide).toHaveBeenCalled()
  expect(onClose).not.toHaveBeenCalled()
  spy.mockRestore()
})

it('A press on a toast is not a press outside the Modal or Drawer under it', () => {
  // jsdom never fires Radix's outside press, so this checks the handler both dialogs pass to it; the browser check
  // (_runs/ui-prs) clicks a real toast over a real Modal.
  const { result } = renderHook(() => useDialogContent({ title: 'Edit', open: true, onClose() {} }))
  const press = (target: Element) => { const e = new Event('pointerdownoutside', { cancelable: true }); Object.defineProperty(e, 'target', { value: target }); result.current.onPointerDownOutside(e); return e.defaultPrevented }
  document.body.innerHTML = '<div class="ary-toasts"><div class="ary-toast"><button>✕</button></div></div><main></main>'
  expect(press(document.querySelector('.ary-toast button')!)).toBe(true)
  expect(press(document.querySelector('main')!)).toBe(false)
  document.body.innerHTML = ''
})
