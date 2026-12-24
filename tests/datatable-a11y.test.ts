import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { DataTable } from '../src'

beforeEach(() => { vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} })) })

it('DataTable: a half-picked Select all is native indeterminate, not aria-checked (axe aria-conditional-attr)', async () => {
  const rows = [{ id: 1, n: 'a' }, { id: 2, n: 'b' }]
  const w = mount(DataTable, { attachTo: document.body, props: { dataSource: rows, columns: [{ title: 'Name', key: 'n', dataIndex: 'n' }], rowKey: 'id',
    rowSelection: { selectedRowKeys: [1], onChange() {} } } })
  await flushPromises()
  const root = w.element as HTMLElement
  const all = () => root.querySelector<HTMLInputElement>('thead input.ant-checkbox-input')!
  expect(all()).toBeTruthy()
  expect(all().hasAttribute('aria-checked')).toBe(false)
  expect(all().indeterminate).toBe(true)
  await w.setProps({ rowSelection: { selectedRowKeys: [1, 2], onChange() {} } } as never)
  await flushPromises(); await nextTick()
  expect(all().hasAttribute('aria-checked')).toBe(false)
  expect(all().indeterminate).toBe(false)
  expect(root.querySelectorAll('input[aria-checked]')).toHaveLength(0)
  w.unmount()
})
