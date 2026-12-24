// @vitest-environment node
import { renderToString } from 'react-dom/server'
import { expect, it } from 'vitest'
import { Alert, AppShell, Badge, Banner, Breadcrumb, Button, CommandPalette, DataTable, DropdownMenu, EntityCard, IconButton, Pagination, RelativeTime, RowActionsMenu, SkeletonCards, Spinner, StatusPill, ThemeProvider, ToastHost, Tooltip } from '../src/react'
import { DatePicker, DateRangePicker } from '../src/react/dates'
import { Chart } from '../src/react/chart'
import { RichTextEditor } from '../src/react/editor'

it('renders on the server, as Next.js does first', () => {
  const html = renderToString(
    <ThemeProvider storageKey="t"><AppShell appName="Notes" storageKey="c" path="/" nav={[{ items: [{ label: 'Home', href: '/', icon: null }] }]} user={{ name: 'Asha Rao' }}>
      <EntityCard title="Course" /><RelativeTime value={0} /><RowActionsMenu label="Actions" actions={[{ key: 'e', label: 'Edit', onClick() {} }]} />
      <Chart label="Revenue" categories={['Jan']} series={[{ name: 'Paid', data: [5] }]} /><RichTextEditor label="Body" value="<p>a</p>" onChange={() => {}} />
    </AppShell></ThemeProvider>,
  )
  for (const text of ['Asha Rao', 'Course', 'Revenue']) expect(html).toContain(text)
})

it('renders the feedback components on the server', () => {
  const html = renderToString(
    <ThemeProvider storageKey="t"><Banner tone="warning" onDismiss={() => {}}>Trial ends soon</Banner><Alert title="Heads up">Body</Alert>
      <Tooltip content="Tip"><button>Info</button></Tooltip><IconButton label="Delete" icon={null} /><Spinner /><SkeletonCards count={1} />
      <DataTable rows={[]} loading rowKey={() => 1} columns={[]} /><StatusPill tone="live">Live</StatusPill><ToastHost /></ThemeProvider>,
  )
  for (const text of ['Trial ends soon', 'Heads up', 'aria-label="Delete"', 'Notifications', 'ary-pill live', 'ary-skel-table']) expect(html).toContain(text)
})

it('the navigation and data components render on the server too', () => {
  const html = renderToString(<>
    <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Lesson 3' }]} /><Badge count={120} />
    <Pagination page={2} total={100} pageSize={10} onChange={() => {}} />
    <DataTable rows={[{ id: 1 }]} rowKey={(r) => r.id} pageSize={10} columns={[{ key: 'id', title: 'ID', sort: true, render: (r) => r.id }]} />
    <DropdownMenu trigger={<Button>Options</Button>} items={[{ key: 'a', label: 'A', onSelect() {} }]} />
    <DatePicker label="Due" value={new Date(2026, 11, 24)} onChange={() => {}} locale="en-GB" /><DateRangePicker label="Period" value={{ from: undefined }} onChange={() => {}} />
    <CommandPalette commands={[]} />
  </>)
  for (const text of ['Lesson 3', '99+', '11–20 of 100', 'Options', '24/12/2026', 'Period']) expect(html).toContain(text)
})
