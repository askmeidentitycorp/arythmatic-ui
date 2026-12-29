import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { Button, DropdownMenu } from '../src/react'

beforeEach(() => vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} }))
afterEach(() => cleanup())

it('DropdownMenu: keyboard, groups, ticks that stay open, a submenu, and danger', async () => {
  const exp = vi.fn(), tick = vi.fn()
  render(<DropdownMenu trigger={<Button>Options</Button>} items={[
    { type: 'group', key: 'g', label: 'Show', items: [{ type: 'checkbox', key: 'a', label: 'Archived', checked: false, onCheckedChange: tick }] },
    { type: 'separator' },
    { key: 'export', label: 'Export', shortcut: ['Ctrl', 'E'], onSelect: exp },
    { type: 'submenu', key: 'share', label: 'Share', items: [{ key: 'link', label: 'Copy link', onSelect() {} }] },
    { key: 'del', label: 'Delete', danger: true, onSelect() {} },
  ]} />)
  const trigger = screen.getByRole('button', { name: 'Options' })
  trigger.focus()
  fireEvent.keyDown(trigger, { key: 'Enter' })
  const menu = screen.getByRole('menu')
  expect(within(menu).getByText('Show')).toBeTruthy()
  const box = screen.getByRole('menuitemcheckbox', { name: 'Archived' })
  expect(box.getAttribute('aria-checked')).toBe('false')
  fireEvent.click(box)
  expect(tick).toHaveBeenCalledWith(true)
  expect(screen.queryByRole('menu')).toBeTruthy() // still open
  expect(screen.getByRole('menuitem', { name: 'Share' }).getAttribute('aria-haspopup')).toBe('menu')
  expect(screen.getByRole('menuitem', { name: 'Delete' }).className).toContain('danger')
  fireEvent.click(screen.getByRole('menuitem', { name: /Export/ }))
  expect(exp).toHaveBeenCalledOnce()
  await act(async () => {})
  expect(screen.queryByRole('menu')).toBeNull()
})
