import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, expect, it, vi } from 'vitest'
import { DataTable, type TableSort } from '../src/react'

afterEach(() => cleanup())

const people = Array.from({ length: 25 }, (_, i) => ({ id: i + 1, score: (i * 7) % 25 }))
const cols = [
  { key: 'id', title: 'ID', render: (r: { id: number }) => `#${r.id}` },
  { key: 'score', title: 'Score', sort: (a: { score: number }, b: { score: number }) => a.score - b.score, render: (r: { score: number }) => String(r.score) },
]
const cells = (col: number) => screen.getAllByRole('row').slice(1).map((r) => r.querySelectorAll('td')[col]!.textContent)

it('DataTable sorts on its own: ascending, descending, then as given, from page one', () => {
  render(<DataTable rows={people} rowKey={(r) => r.id} columns={cols} pageSize={10} />)
  expect(cells(0)).toHaveLength(10)
  fireEvent.click(screen.getByRole('button', { name: 'Page 2' }))
  expect(cells(0)[0]).toBe('#11')
  const sortBtn = screen.getByRole('button', { name: 'Score' })
  const th = sortBtn.closest('th')!
  expect(th.hasAttribute('aria-sort')).toBe(false)
  fireEvent.click(sortBtn)
  expect(th.getAttribute('aria-sort')).toBe('ascending')
  expect(cells(1).slice(0, 3)).toEqual(['0', '1', '2'])
  expect(screen.getByRole('button', { name: 'Page 1' }).getAttribute('aria-current')).toBe('page')
  fireEvent.click(sortBtn)
  expect(th.getAttribute('aria-sort')).toBe('descending')
  expect(cells(1)[0]).toBe('24')
  fireEvent.click(sortBtn)
  expect(th.hasAttribute('aria-sort')).toBe(false)
  expect(cells(0)[0]).toBe('#1')
  // No pageSize: every row, no pages, as before
  cleanup()
  render(<DataTable rows={people} rowKey={(r) => r.id} columns={cols} />)
  expect(cells(0)).toHaveLength(25)
  expect(screen.queryByRole('navigation')).toBeNull()
})

it('DataTable on the server: says what changed and shows the rows it is given', () => {
  const onSort = vi.fn(), onPage = vi.fn()
  function Page() {
    const [sort, setSort] = useState<TableSort | null>(null)
    const [page, setPage] = useState(2)
    return <DataTable rows={people.slice(0, 5)} total={200} page={page} pageSize={5} rowKey={(r) => r.id} sort={sort}
      onSortChange={(s) => { onSort(s); setSort(s) }} onPageChange={(p, s) => { onPage(p, s); setPage(p) }} columns={cols.map((c) => ({ ...c, sort: c.sort && true }))} />
  }
  render(<Page />)
  expect(cells(0)).toEqual(['#1', '#2', '#3', '#4', '#5']) // not sliced again
  expect(screen.getByRole('navigation').textContent).toContain('6–10 of 200')
  fireEvent.click(screen.getByRole('button', { name: 'Score' }))
  expect(onSort).toHaveBeenCalledWith({ key: 'score', order: 'asc' })
  expect(onPage).toHaveBeenCalledWith(1, 5)
  expect(cells(0)[0]).toBe('#1') // the server sorts
  fireEvent.keyDown(screen.getByRole('button', { name: 'Score' }), { key: 'Enter' })
})
