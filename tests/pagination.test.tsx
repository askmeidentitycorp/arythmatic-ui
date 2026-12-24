import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Pagination } from '../src/react'
import { clampPage, pageItems, rangeText } from '../src/paging'

afterEach(() => cleanup())

it('pageItems keeps the ends and the same number of buttons', () => {
  expect(pageItems(1, 1)).toEqual([1])
  expect(pageItems(1, 5)).toEqual([1, 2, 3, 4, 5])
  expect(pageItems(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7])
  expect(pageItems(10, 20)).toEqual([1, 'gap', 9, 10, 11, 'gap', 20])
  expect(pageItems(1, 20)).toEqual([1, 2, 3, 4, 5, 'gap', 20])
  expect(pageItems(18, 20)).toEqual([1, 'gap', 16, 17, 18, 19, 20])
  expect(pageItems(10, 30, 2)).toHaveLength(9)
  expect(pageItems(0, 0)).toEqual([])
  expect(rangeText(7, 20, 128)).toBe('121–128 of 128')
  expect(rangeText(1, 20, 0)).toBe('')
  expect([clampPage(0, 100, 10), clampPage(99, 100, 10), clampPage(3, 0, 10)]).toEqual([1, 10, 1])
})

it('Pagination names its buttons, marks the page, and keeps the first row when the size changes', () => {
  const onChange = vi.fn()
  render(<Pagination page={5} total={128} pageSize={10} pageSizes={[10, 50]} onChange={onChange} />)
  const nav = screen.getByRole('navigation', { name: 'Pagination' })
  expect([...nav.querySelectorAll('li')].map((li) => li.textContent)).toEqual(['1', '…', '4', '5', '6', '…', '13'])
  expect(screen.getByRole('button', { name: 'Page 5' }).getAttribute('aria-current')).toBe('page')
  expect(nav.textContent).toContain('41–50 of 128')
  fireEvent.click(screen.getByRole('button', { name: 'Next page' }))
  expect(onChange).toHaveBeenLastCalledWith(6, 10)
  fireEvent.change(screen.getByLabelText('Rows per page'), { target: { value: '50' } })
  expect(onChange).toHaveBeenLastCalledWith(1, 50)
  cleanup()
  render(<Pagination page={1} total={5} pageSize={10} onChange={onChange} />)
  expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Previous page' }).disabled).toBe(true)
  expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Next page' }).disabled).toBe(true)
})
