import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { useRef, useState } from 'react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { Button, Checkbox, Drawer, Modal, RadioGroup, Switch, Tabs, TextField } from '../src/react'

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
