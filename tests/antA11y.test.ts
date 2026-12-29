// antA11y: Ant markup that axe flags, mended in place.
import { expect, it } from 'vitest'
import { fixAnt } from '../src/antA11y'

const words = { page: 'Page', rowsPerPage: 'Rows per page' }

it('sort arrows lose their caret names; the header says how it is sorted', () => {
  document.body.innerHTML = '<th aria-sort="ascending"><span class="ant-table-column-sorter"><span class="anticon" role="img" aria-label="caret-up"></span></span></th>'
  fixAnt(document, words)
  const icon = document.querySelector('.anticon')!
  expect(icon.hasAttribute('aria-label')).toBe(false)
  expect(icon.getAttribute('aria-hidden')).toBe('true')
})

it('the page-size select has a name, and points at no list while closed', () => {
  document.body.innerHTML = '<div class="ant-pagination-options"><div class="ant-select"><input class="ant-select-selection-search-input" role="combobox" aria-controls="rc_list" aria-owns="rc_list" aria-activedescendant="rc_list_0"></div></div>'
  fixAnt(document, words)
  const input = document.querySelector('input')!
  expect(input.getAttribute('aria-label')).toBe('Rows per page')
  expect(input.getAttribute('aria-expanded')).toBe('false')
  expect(input.hasAttribute('aria-owns')).toBe(false)
  expect(input.hasAttribute('aria-activedescendant')).toBe(false)
})

it('the small pager and the quick jumper get a name; a name already there stays', () => {
  document.body.innerHTML = '<li class="ant-pagination-simple-pager"><input type="text"></li><div class="ant-pagination-options-quick-jumper"><input aria-label="Go to"></div>'
  fixAnt(document, words)
  const [simple, jumper] = document.querySelectorAll('input')
  expect(simple!.getAttribute('aria-label')).toBe('Page')
  expect(jumper!.getAttribute('aria-label')).toBe('Go to')
})
