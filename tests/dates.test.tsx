import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { datePattern, formatDay, parseDay, weekStart } from '../src/dates'
import { DatePicker, DateRangePicker, type DateRange } from '../src/react/dates'

beforeEach(() => vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} }))
afterEach(() => cleanup())

it('dates are typed and read in the locale order, and 2026-12-24 always works', () => {
  expect(formatDay(new Date(2026, 11, 24), 'en-GB')).toBe('24/12/2026')
  expect(formatDay(new Date(2026, 11, 24), 'en-US')).toBe('12/24/2026')
  expect(datePattern('en-US')).toBe('MM/DD/YYYY')
  expect(parseDay('3/1/2026', 'en-GB')).toEqual(new Date(2026, 0, 3))
  expect(parseDay('3/1/2026', 'en-US')).toEqual(new Date(2026, 2, 1))
  expect(parseDay('2026-12-24', 'en-US')).toEqual(new Date(2026, 11, 24))
  expect(parseDay('24.12.26', 'de-DE')).toEqual(new Date(2026, 11, 24))
  for (const bad of ['', '31/02/2026', '12/2026', 'soon']) expect(parseDay(bad, 'en-GB')).toBeNull()
  expect([0, 1]).toContain(weekStart('en-US'))
})

it('DatePicker reads typed dates in the locale, refuses days outside min and max, clears, and picks from the calendar', async () => {
  const onChange = vi.fn()
  function Field() {
    const [d, setD] = useState<Date | null>(new Date(2026, 11, 24))
    return <DatePicker label="Due" locale="en-GB" value={d} min={new Date(2026, 11, 1)} max={new Date(2026, 11, 31)} onChange={(v) => { onChange(v); setD(v) }} />
  }
  render(<Field />)
  const input = screen.getByLabelText<HTMLInputElement>('Due')
  expect(input.value).toBe('24/12/2026')
  expect(input.placeholder).toBe('DD/MM/YYYY')
  fireEvent.change(input, { target: { value: '5/12/2026' } })
  fireEvent.keyDown(input, { key: 'Enter' })
  expect(onChange).toHaveBeenLastCalledWith(new Date(2026, 11, 5))
  fireEvent.change(input, { target: { value: '05/01/2027' } }) // after max
  fireEvent.blur(input)
  expect(input.value).toBe('05/12/2026')
  fireEvent.change(input, { target: { value: '31/02/2026' } }) // no such day
  fireEvent.blur(input)
  expect(input.value).toBe('05/12/2026')
  fireEvent.click(screen.getByRole('button', { name: 'Clear: Due' }))
  expect(onChange).toHaveBeenLastCalledWith(null)
  fireEvent.click(screen.getByRole('button', { name: 'Choose a date: Due' }))
  const dialog = screen.getByRole('dialog', { name: 'Choose a date: Due' })
  expect(within(dialog).getByRole('grid')).toBeTruthy()
  expect(within(dialog).getByRole('button', { name: 'Previous month' }).getAttribute('aria-disabled')).toBe('true') // min is in this month
  fireEvent.click(within(dialog).getByRole('button', { name: /Thursday, 10 December 2026/ }))
  expect(onChange).toHaveBeenLastCalledWith(new Date(2026, 11, 10))
  await act(async () => {})
  expect(screen.queryByRole('dialog')).toBeNull()
})

it('DateRangePicker keeps start before end', () => {
  const onChange = vi.fn()
  function Field() {
    const [r, setR] = useState<DateRange>({ from: new Date(2026, 0, 10), to: undefined })
    return <DateRangePicker label="Period" locale="en-US" value={r} onChange={(v) => { onChange(v); setR(v) }} />
  }
  render(<Field />)
  const end = screen.getByLabelText<HTMLInputElement>('Period, End')
  fireEvent.change(end, { target: { value: '01/03/2026' } })
  fireEvent.blur(end)
  expect(onChange).toHaveBeenLastCalledWith({ from: new Date(2026, 0, 3), to: new Date(2026, 0, 10) })
})

it('reads back a day shown in a locale with its own digits', () => {
  const day = new Date(2026, 11, 24)
  for (const locale of ['ar-EG', 'fa-IR', 'hi-IN-u-nu-deva', 'bn-BD']) expect(parseDay(formatDay(day, locale), locale), locale).toEqual(day)
  expect(parseDay('٢٤/١٢/٢٠٢٦', 'ar-EG')).toEqual(day)
})
