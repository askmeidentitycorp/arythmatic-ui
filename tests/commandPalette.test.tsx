import { mount } from '@vue/test-utils'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { CommandPalette as VueCommandPalette } from '../src'
import { groupCommands, hotkeyMatches, moveActive, textScore } from '../src/commands'
import { CommandPalette, type Command } from '../src/react'

beforeEach(() => {
  localStorage.clear()
  HTMLDialogElement.prototype.showModal = function () { this.open = true }
  HTMLDialogElement.prototype.close = function () { this.open = false }
})
afterEach(() => { cleanup(); document.body.innerHTML = '' })

it('groupCommands: recent first, then matches best first; disabled rows are skipped by the arrows', () => {
  const c = (id: string, label: string, group?: string, keywords?: string[]): Command => ({ id, label, group, keywords, onSelect() {} })
  const all = [c('a', 'Dashboard', 'Go to', ['home']), c('b', 'Billing', 'Go to'), c('n', 'New invoice', 'Create', ['bill'])]
  expect(groupCommands(all, '', { recent: ['n', 'gone'], recentLabel: 'Recent' }).map((g) => [g.label, g.items.map((i) => i.id)]))
    .toEqual([['Recent', ['n']], ['Go to', ['a', 'b']]])
  expect(groupCommands(all, 'bill', { recentLabel: 'Recent' }).map((g) => g.items.map((i) => i.id))).toEqual([['b'], ['n']])
  expect(groupCommands(all, 'zz', { recentLabel: 'Recent', filter: false }).flatMap((g) => g.items).length).toBe(3)
  expect([textScore('New invoice', 'inv'), textScore('Dashboard', 'dbd'), textScore('Dashboard', 'x')]).toEqual([3, 1, 0])
  expect(textScore('Résumé', 'resu')).toBe(4)
  const rows = [{}, { disabled: true }, {}]
  expect([moveActive(rows, 0, 1), moveActive(rows, 2, 1), moveActive(rows, 0, -1), moveActive(rows, -1, -1), moveActive([], 0, 1)]).toEqual([2, 0, 2, 2, -1])
})

it('hotkeyMatches: mod is Ctrl off a Mac, and a plain key never fires while typing', () => {
  const key = (init: KeyboardEventInit, target?: Element) => {
    const e = new KeyboardEvent('keydown', init)
    if (target) Object.defineProperty(e, 'target', { value: target })
    return e
  }
  expect(hotkeyMatches(key({ key: 'k', ctrlKey: true }), 'mod+k')).toBe(true)
  expect(hotkeyMatches(key({ key: 'k' }), 'mod+k')).toBe(false)
  expect(hotkeyMatches(key({ key: 'K', ctrlKey: true, shiftKey: true }), 'mod+k')).toBe(false)
  expect(hotkeyMatches(key({ key: 'p', ctrlKey: true, shiftKey: true }), 'ctrl+shift+p')).toBe(true)
  expect(hotkeyMatches(key({ key: '/' }, document.createElement('div')), '/')).toBe(true)
  expect(hotkeyMatches(key({ key: '/' }, document.createElement('input')), '/')).toBe(false)
})

it('CommandPalette: the hotkey opens it, typing narrows, arrows skip disabled rows, Enter runs, recent come first', () => {
  const ran: string[] = []
  const cmd = (id: string, label: string, more: Partial<Command> = {}): Command => ({ id, label, group: more.group ?? 'Go to', onSelect: () => ran.push(id), ...more })
  const commands = [cmd('home', 'Dashboard', { keywords: ['start'] }), cmd('people', 'Learners'), cmd('locked', 'Invite', { group: 'Create', disabled: true }), cmd('new', 'New course', { group: 'Create' })]
  render(<><input aria-label="elsewhere" /><CommandPalette commands={commands} recentKey="t.recent" /></>)
  expect(screen.queryByRole('combobox')).toBeNull()
  screen.getByLabelText('elsewhere').focus()
  fireEvent.keyDown(window, { key: 'k', ctrlKey: true })
  const box = screen.getByRole('combobox')
  expect(document.activeElement).toBe(box)
  expect(screen.getAllByRole('group').map((g) => g.firstElementChild!.textContent)).toEqual(['Go to', 'Create'])
  fireEvent.change(box, { target: { value: 'start' } }) // a keyword
  expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Dashboard'])
  fireEvent.change(box, { target: { value: 'zzz' } })
  expect(screen.getByRole('status').textContent).toBe('No results')
  expect(box.getAttribute('aria-expanded')).toBe('false')
  fireEvent.change(box, { target: { value: '' } })
  fireEvent.keyDown(box, { key: 'ArrowDown' })
  fireEvent.keyDown(box, { key: 'ArrowDown' }) // over the disabled Invite
  expect(document.getElementById(box.getAttribute('aria-activedescendant')!)!.textContent).toBe('New course')
  fireEvent.keyDown(box, { key: 'Enter' })
  expect(ran).toEqual(['new'])
  expect(screen.queryByRole('combobox')).toBeNull()
  expect(document.activeElement).toBe(screen.getByLabelText('elsewhere'))
  fireEvent.keyDown(window, { key: 'k', ctrlKey: true })
  const groups = screen.getAllByRole('group')
  expect(groups[0]!.firstElementChild!.textContent).toBe('Recent')
  expect(within(groups[0]!).getAllByRole('option').map((o) => o.textContent)).toEqual(['New course'])
})

it('Vue CommandPalette: the hotkey opens it, arrows and Enter run a command, focus goes back', async () => {
  const run = vi.fn()
  const before = document.createElement('button')
  document.body.append(before)
  before.focus()
  const w = mount(VueCommandPalette, {
    attachTo: document.body,
    props: { recentKey: 't.recent', commands: [
      { id: 'a', label: 'Dashboard', group: 'Go to', onSelect: run },
      { id: 'b', label: 'Invite', group: 'Create', disabled: true, onSelect: run },
      { id: 'c', label: 'New course', group: 'Create', description: 'Draft first', onSelect: () => run('c') },
    ] },
  })
  expect(w.find('[role=combobox]').exists()).toBe(false)
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))
  await nextTick(); await nextTick(); await nextTick()
  expect(w.emitted('update:open')).toEqual([[true]])
  await w.setProps({ open: true })
  await nextTick()
  const box = w.get('input[role=combobox]')
  expect(document.activeElement).toBe(box.element)
  expect(w.findAll('[role=group]').map((g) => g.find('.ary-cmdk__group').text())).toEqual(['Go to', 'Create'])
  await box.trigger('keydown', { key: 'ArrowDown' })
  expect(w.get(`#${box.attributes('aria-activedescendant')}`).text()).toContain('New course')
  await box.setValue('zzz')
  expect(w.get('[role=status]').text()).toBe('No results')
  await box.setValue('')
  await box.trigger('keydown', { key: 'ArrowUp' })
  await box.trigger('keydown', { key: 'Enter' })
  expect(run).toHaveBeenCalledWith('c')
  expect(w.emitted('update:open')!.at(-1)).toEqual([false])
  expect(JSON.parse(localStorage.getItem('t.recent')!)).toEqual(['c'])
  w.unmount()
})
