// @vitest-environment node
import { renderToString } from 'react-dom/server'
import { expect, it } from 'vitest'
import { AppShell, EntityCard, RelativeTime, RowActionsMenu, ThemeProvider } from '../src/react'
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
