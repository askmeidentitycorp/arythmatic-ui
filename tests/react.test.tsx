import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { AppShell, Button, DataTable, EntityCard, FilterBar, Modal, RowActionsMenu, StatusTabs, TextField, ThemeProvider, useTheme } from '../src/react'

beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
  // IconButton's tooltip (Radix) measures its trigger when focus comes back to it
  vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} })
  // jsdom has neither dialogs nor popovers
  HTMLDialogElement.prototype.showModal = function () { this.open = true; this.querySelector('button')?.focus() }
  HTMLDialogElement.prototype.close = function () { this.open = false }
  HTMLElement.prototype.hidePopover = function () { document.querySelector<HTMLElement>(`[popovertarget="${this.id}"]`)?.focus() }
})
afterEach(() => { cleanup(); vi.useRealTimers() })
const toggle = (el: Element, newState: string) => act(() => { el.dispatchEvent(Object.assign(new Event('toggle'), { newState })) })
const openMenu = (name: string) => toggle(document.getElementById(screen.getByRole('button', { name }).getAttribute('popovertarget')!)!, 'open')

it('ThemeProvider reads the saved look, saves a change, and stays light when fixed', () => {
  localStorage.setItem('t', '{"style":"glass","mode":"dark"}')
  const Set = () => { const t = useTheme(); return <button onClick={() => t.set({ style: 'clay' })}>{t.style}</button> }
  const page = (fixed: boolean) => <ThemeProvider storageKey="t" fixed={fixed}><Set /></ThemeProvider>
  const { rerender } = render(page(false))
  expect(document.documentElement.dataset).toMatchObject({ style: 'glass', mode: 'dark' })
  fireEvent.click(screen.getByText('glass'))
  expect(JSON.parse(localStorage.getItem('t')!)).toEqual({ style: 'clay', mode: 'dark' })
  rerender(page(true))
  expect(document.documentElement.dataset).toMatchObject({ style: 'normal', mode: 'light' })
})

it('FilterBar waits while typing and drops pending text when the page resets it', () => {
  vi.useFakeTimers()
  const onSearch = vi.fn()
  const { rerender } = render(<FilterBar search="" onSearch={onSearch} />)
  const box = screen.getByRole<HTMLInputElement>('searchbox')
  fireEvent.change(box, { target: { value: 'as' } })
  vi.advanceTimersByTime(299)
  expect(onSearch).not.toHaveBeenCalled()
  vi.advanceTimersByTime(1)
  expect(onSearch).toHaveBeenCalledWith('as')
  rerender(<FilterBar search="as" onSearch={onSearch} />)
  fireEvent.change(box, { target: { value: 'asha' } })
  rerender(<FilterBar search="" onSearch={onSearch} />)
  vi.runAllTimers()
  expect(onSearch).toHaveBeenCalledTimes(1)
  expect(box.value).toBe('')
})

it('DataTable shows one state at a time and keeps rows picked on other pages', () => {
  const table = (p: object) => <DataTable rows={[{ id: 1 }, { id: 2 }]} rowKey={(r) => r.id} columns={[{ key: 'id', title: 'ID', render: (r) => `row ${r.id}` }]} {...p} />
  const onSelect = vi.fn()
  const { rerender, container } = render(table({ rows: [], loading: true }))
  expect(container.querySelector('[aria-busy=true]')).toBeTruthy()
  rerender(table({ error: 'No network' }))
  expect(screen.getByRole('alert').textContent).toContain('No network')
  rerender(table({ rows: [] }))
  expect(container.querySelector('.ary-empty')).toBeTruthy()
  rerender(table({ selected: [9, 1], onSelect }))
  const all = screen.getByRole<HTMLInputElement>('checkbox', { name: 'Select all' })
  expect(all.indeterminate).toBe(true)
  fireEvent.click(all)
  expect(onSelect).toHaveBeenCalledWith([9, 1, 2])
})

it('a destructive row action comes last and asks first', async () => {
  const remove = vi.fn()
  render(<RowActionsMenu label="Actions" actions={[{ key: 'd', label: 'Delete', danger: true, confirm: { title: 'Delete it?', okText: 'Delete user' }, onClick: remove }, { key: 'e', label: 'Edit', onClick() {} }]} />)
  screen.getByRole('button', { name: 'Actions' }).focus()
  openMenu('Actions')
  expect(screen.getAllByRole('menuitem', { hidden: true }).map((b) => b.textContent)).toEqual(['Edit', 'Delete'])
  fireEvent.click(screen.getByText('Delete'))
  expect(remove).not.toHaveBeenCalled()
  expect(document.activeElement?.textContent).toBe('Cancel')
  fireEvent.click(screen.getByText('Cancel'))
  await waitFor(() => expect(document.activeElement?.getAttribute('aria-label')).toBe('Actions'))
  fireEvent.click(screen.getByText('Delete'))
  await act(async () => { fireEvent.click(screen.getByText('Delete user')) })
  expect(remove).toHaveBeenCalledOnce()
  expect(screen.queryByText('Delete it?')).toBeNull()
})

it('StatusTabs, TextField, Modal and Button', () => {
  const onClose = vi.fn()
  function Page() {
    const [v, set] = useState<string | null>(null)
    return <><StatusTabs label="Status" value={v} onChange={set} tabs={[{ value: null, label: 'All', count: 0 }, { value: 'a', label: 'Active' }]} />
      <TextField label="Email" error="Enter an email" /><Button loading>Save</Button></>
  }
  const { unmount } = render(<Page />)
  fireEvent.keyDown(screen.getByRole('tablist'), { key: 'ArrowRight' })
  expect(screen.getByRole('tab', { name: 'Active' }).getAttribute('aria-selected')).toBe('true')
  const input = screen.getByLabelText('Email')
  expect(document.getElementById(input.getAttribute('aria-describedby')!)!.textContent).toBe('Enter an email')
  expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Save' }).disabled).toBe(true)
  unmount()
  render(<Modal open title="Rename" onClose={onClose}>x</Modal>)
  fireEvent.click(screen.getByRole('button', { name: 'Close' }))
  expect(onClose).toHaveBeenCalledOnce()
})

it('AppShell marks the longest matching page, and cards link', () => {
  render(<AppShell appName="Notes" storageKey="c" path="/a/b/9" nav={[{ items: [{ label: 'A', href: '/a', icon: null }, { label: 'B', href: '/a/b', icon: null }, { label: 'Home', href: '/', icon: null }] }]}><EntityCard title="Course" href="/x" /></AppShell>)
  expect(document.querySelectorAll('[aria-current=page]')).toHaveLength(1)
  expect(screen.getByText('B').closest('a')!.getAttribute('aria-current')).toBe('page')
  expect(screen.getByRole('link', { name: 'Course' }).getAttribute('href')).toBe('/x')
})
