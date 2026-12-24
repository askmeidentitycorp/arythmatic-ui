// @vitest-environment node
import { renderToString } from 'react-dom/server'
import { expect, it } from 'vitest'
import { Alert, AppShell, Banner, DataTable, EntityCard, IconButton, RelativeTime, RowActionsMenu, SkeletonCards, Spinner, StatusPill, ThemeProvider, ToastHost, Tooltip } from '../src/react'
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
