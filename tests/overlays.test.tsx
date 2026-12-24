import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { useRef, useState } from 'react'
import { afterEach, expect, it, vi } from 'vitest'
import { Button, Drawer, Modal, TextField } from '../src/react'

afterEach(cleanup)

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
