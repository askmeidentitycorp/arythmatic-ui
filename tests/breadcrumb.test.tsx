import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Badge, Breadcrumb, PageHeader } from '../src/react'

afterEach(() => cleanup())

it('Breadcrumb: a landmark, the page marked, and the fold opens the rest', () => {
  render(<PageHeader title="Lesson 3" breadcrumb={<Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Courses', href: '/c' }, { label: 'Zero Trust', href: '/c/1' }, { label: 'Lesson 3' }]} />} />)
  expect(screen.getAllByRole('navigation')).toHaveLength(1) // PageHeader doesn't wrap it in a second one
  expect(screen.getByText('Lesson 3', { selector: 'span' }).getAttribute('aria-current')).toBe('page')
  expect(screen.getByRole('link', { name: 'Courses' }).closest('li')!.className).toBe('mid')
  fireEvent.click(screen.getByRole('button', { name: 'Show the full path' }))
  expect(screen.queryByRole('button', { name: 'Show the full path' })).toBeNull()
})

it('Badge: 99+, hidden at 0, a dot, and words for screen readers', () => {
  const { container, rerender } = render(<Badge count={128} label="128 unread"><button>Inbox</button></Badge>)
  expect(container.querySelector('.ary-badge')!.textContent).toBe('99+')
  expect(container.querySelector('.ary-badge')!.getAttribute('aria-hidden')).toBe('true')
  expect(screen.getByText('128 unread').className).toBe('ary-sr')
  rerender(<Badge count={0} />)
  expect(container.querySelector('.ary-badge')).toBeNull()
  rerender(<Badge count={0} showZero tone="neutral" />)
  expect(container.querySelector('.ary-badge.neutral')!.textContent).toBe('0')
  rerender(<Badge dot><button>Updates</button></Badge>)
  expect(container.querySelector('.ary-badge.dot')).toBeTruthy()
})
