import bell from '@arythmatic/icons/svg/ui/Bell.svg?raw'
import book from '@arythmatic/icons/svg/ui/BookOpen.svg?raw'
import users from '@arythmatic/icons/svg/ui/Users.svg?raw'
import layers from '@arythmatic/icons/svg/ui/Layers.svg?raw'
import compass from '@arythmatic/icons/svg/ui/Compass.svg?raw'
import '../src/css/fonts.css'
import '../src/css/tokens.css'
import '../src/css/components.css'
import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AppShell, BulkActionBar, Button, CardGrid, DataTable, DistBar, EmptyState, EntityCard, ErrorState, FilterBar, FilterChip, Icon, Modal, MoneyCell, PageHeader, PersonCell, ProgressCell,
  RelativeTime, RowActionsMenu, SelectField, StatCards, StatusPill, StatusTabs, TextArea, TextField, ThemeProvider, type PillTone } from '../src/react'
import { Chart, chartColors } from '../src/react/chart'
import { RichTextEditor } from '../src/react/editor'
import { courses, message, months, overdue, paid, picture } from './data'
import { Feedback } from './react-feedback'
import { Checkbox, Drawer, RadioGroup, Switch, Tabs, type DrawerProps } from '../src/react'
import { Navigation } from './ReactNavigation'

// What Tailwind's reset gives the React apps
document.head.insertAdjacentHTML('beforeend', '<style>*,::before,::after{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:14px/1.5 var(--font)}</style>')

const TONE: Record<string, PillTone> = { Active: 'success', Draft: 'neutral', Overdue: 'danger' }
const rows = ['Asha Rao', 'Brian Otieno', 'Chen Wei', 'Dara Singh'].map((name, i) => ({ id: i, name, status: Object.keys(TONE)[i % 3]!, amount: 1200.5 * (i + 1), updated: Date.now() - i * i * 9e7 }))
const actions = (name: string) => [{ key: 'edit', label: 'Edit', onClick() {} }, { key: 'del', label: 'Delete', danger: true, onClick: () => new Promise((r) => setTimeout(r, 600)), confirm: { title: `Delete ${name}?`, content: 'Their invoices are kept.', okText: 'Delete customer' } }]

function People() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<string | null>(null)
  const [selected, setSelected] = useState<(string | number)[]>([1])
  const [modal, setModal] = useState(false)
  const shown = rows.filter((r) => r.name.toLowerCase().includes(search.toLowerCase()) && (!status || r.status === status))
  return <>
    <PageHeader title="Customers" summary="4 customers, 1 overdue" actions={<><Button>Export</Button><Button variant="primary" onClick={() => setModal(true)}>New customer</Button></>} />
    <StatCards stats={[{ label: 'Paid', value: '₹4,82,000', hint: 'This month', trend: { text: '+9%', direction: 'up' } }, { label: 'Overdue', value: '₹12,400', hint: '1 invoice', trend: { text: '+2', direction: 'down' } }, { label: 'Customers', value: 128 }]} />
    <StatusTabs label="Customer status" value={status} onChange={setStatus} tabs={[{ value: null, label: 'All', count: 4 }, ...Object.keys(TONE).map((s) => ({ value: s, label: s, count: rows.filter((r) => r.status === s).length }))]} />
    <FilterBar search={search} onSearch={setSearch} searchLabel="Search customers" activeFilters={status ? 1 : 0} onClear={() => setStatus(null)}><FilterChip label="Status" value={status} onChange={setStatus} options={Object.keys(TONE).map((s) => ({ value: s, label: s }))} /></FilterBar>
    <BulkActionBar count={selected.length} onClear={() => setSelected([])}><Button size="small">Archive</Button></BulkActionBar>
    <DataTable rows={shown} rowKey={(r) => r.id} rowLabel={(r) => r.name} selected={selected} onSelect={setSelected} empty={<EmptyState title="No customers match" description="Try another name or clear the filters." />} columns={[
      { key: 'name', title: 'Customer', render: (r) => <PersonCell name={r.name} sub={`${r.name.split(' ')[0]!.toLowerCase()}@example.com`} href="#/courses" /> },
      { key: 'status', title: 'Status', render: (r) => <StatusPill tone={TONE[r.status]}>{r.status}</StatusPill> },
      { key: 'amount', title: 'Amount', align: 'end', render: (r) => <MoneyCell amount={r.amount} currency="INR" /> },
      { key: 'updated', title: 'Updated', render: (r) => <RelativeTime value={r.updated} /> },
      { key: 'actions', title: <span className="ary-sr">Actions</span>, width: 56, render: (r) => <RowActionsMenu label={`Actions for ${r.name}`} actions={actions(r.name)} /> },
    ]} />
    <Modal open={modal} title="New customer" onClose={() => setModal(false)} footer={<><Button onClick={() => setModal(false)}>Cancel</Button><Button variant="primary" onClick={() => setModal(false)}>Add customer</Button></>}>
      <div style={{ display: 'grid', gap: 16 }}><TextField label="Name" /><TextField label="Email" type="email" defaultValue="asha@" error="Enter a full email address, like asha@example.com" /><SelectField label="Plan" hint="They can change it later."><option>Starter</option><option>Pro</option></SelectField><TextArea label="Note" /></div>
    </Modal>
  </>
}
function Courses() {
  const [picked, setPicked] = useState<number[]>([])
  return <>
    <PageHeader title="Courses" summary="4 courses, 1 draft" />
    <CardGrid>{courses.map((c) => <EntityCard key={c.id} title={c.title} href="#/" image={c.id === 3 ? picture : null} tintKey={c.topic} coverLabel={c.topic} status={{ label: c.status, tone: c.status === 'Draft' ? 'neutral' : 'success' }} meta={c.meta} actions={actions(c.title)}
      selected={picked.includes(c.id)} selecting={picked.length > 0} onSelect={(on) => setPicked(on ? [...picked, c.id] : picked.filter((x) => x !== c.id))}
      state={<ProgressCell value={c.done} label="Completion" />} footer={<><PersonCell name={c.teacher} /><MoneyCell amount={c.price} currency="INR" /></>} />)}</CardGrid>
  </>
}
function Rest() {
  const [html, setHtml] = useState(message)
  return <>
    <PageHeader title="Charts, editor, states" />
    <div style={{ display: 'grid', gap: 20, maxWidth: 820 }}>
      <div className="ary-surface" style={{ padding: 20 }}><Chart label="Paid and overdue by month" categories={months} series={[{ name: 'Paid', data: paid }, { name: 'Overdue', data: overdue }]} stacked /></div>
      <div className="ary-surface" style={{ padding: 20 }}><DistBar legend label="Seats by plan" parts={[{ label: 'Pro', value: 46, color: chartColors.light[1]! }, { label: 'Starter', value: 31, color: chartColors.light[0]! }]} /></div>
      <RichTextEditor label="Email body" value={html} onChange={setHtml} images topHeading={1} fields={[{ key: 'name', label: 'Customer name' }]} />
      <ErrorState title="Couldn't load invoices" message="The server didn't answer. Try again in a minute." onRetry={() => {}} />
      <DataTable loading rowKey={() => 0} columns={[]} />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}><Button>Default</Button><Button variant="primary">Primary</Button><Button variant="text">Text</Button><Button danger>Danger</Button><Button variant="primary" danger>Delete</Button><Button loading>Saving</Button><Button disabled>Disabled</Button></div>
    </div>
  </>
}
// overlays and forms
function Overlays() {
  const [drawer, setDrawer] = useState<Pick<DrawerProps, 'side' | 'size'> | null>(null)
  const [nested, setNested] = useState(false)
  const [modal, setModal] = useState<'focus' | 'small' | null>(null)
  const [copy, setCopy] = useState(true)
  const [notify, setNotify] = useState(true)
  const [billing, setBilling] = useState('month')
  const email = useRef<HTMLInputElement>(null)
  const close = () => setDrawer(null)
  const tabs = [
    { value: 'details', label: 'Details', content: <p>Asha Rao, on the Pro plan since March.</p> },
    { value: 'activity', label: 'Activity', count: 12, content: <p>12 things happened this week.</p> },
    { value: 'files', label: 'Files', count: 0, content: <p>No files yet.</p> },
    { value: 'billing', label: 'Billing', disabled: true, content: null },
  ]
  return <>
    <PageHeader title="Overlays and forms" summary="Drawer, Modal, Tabs, Checkbox, Switch, RadioGroup." />
    <div style={{ display: 'grid', gap: 20, maxWidth: 820 }}>
      <section className="ary-surface" style={{ padding: 20 }} aria-label="Drawer and Modal">
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Button variant="primary" data-open="right" onClick={() => setDrawer({ side: 'right', size: 'middle' })}>Edit customer</Button>
          <Button onClick={() => setDrawer({ side: 'right', size: 'small' })}>Small</Button>
          <Button onClick={() => setDrawer({ side: 'right', size: 'large' })}>Large</Button>
          <Button onClick={() => setDrawer({ side: 'left', size: 'middle' })}>From the left</Button>
          <Button data-open="bottom" onClick={() => setDrawer({ side: 'bottom', size: 'middle' })}>Bottom sheet</Button>
          <Button data-open="modal" onClick={() => setModal('focus')}>Modal, focus on email</Button>
          <Button onClick={() => setModal('small')}>Small modal</Button>
        </div>
      </section>
      <section className="ary-surface" style={{ padding: 20 }} aria-label="Tabs">
        <Tabs label="Customer sections" tabs={tabs} />
      </section>
      <section className="ary-surface" style={{ padding: 20, display: 'grid', gap: 16 }} aria-label="Checkboxes and switches">
        <Checkbox label="Email me a copy" checked={copy} onCheckedChange={setCopy} />
        <Checkbox label="Unchecked, with a hint" hint="We send it to the address on file." />
        <Checkbox label="Some of the rows" checked="indeterminate" />
        <Checkbox label="I accept the terms" error="Accept the terms to go on." required />
        <Checkbox label="Disabled" disabled />
        <Checkbox label="Disabled, checked" disabled defaultChecked />
        <Switch label="Notify me when someone replies" hint="One email a day, at most." checked={notify} onCheckedChange={setNotify} />
        <Switch label="Weekly digest" />
        <Switch label="Archived" disabled />
        <Switch label="Disabled, on" disabled defaultChecked />
      </section>
      <section className="ary-surface" style={{ padding: 20, display: 'grid', gap: 20 }} aria-label="Radio groups">
        <RadioGroup label="Billing" value={billing} onValueChange={setBilling} options={[{ value: 'month', label: 'Monthly' }, { value: 'year', label: 'Yearly', hint: 'Two months free.' }, { value: 'life', label: 'Lifetime', disabled: true }]} />
        <RadioGroup label="Seats" orientation="horizontal" defaultValue="5" options={['1', '5', '20'].map((v) => ({ value: v, label: `${v} seats` }))} />
        <RadioGroup label="Plan" error="Pick a plan to go on." options={[{ value: 'starter', label: 'Starter' }, { value: 'pro', label: 'Pro' }]} />
        <RadioGroup label="Region" disabled defaultValue="in" options={[{ value: 'in', label: 'India' }, { value: 'eu', label: 'Europe' }]} />
      </section>
    </div>
    <Drawer open={!!drawer} onClose={close} side={drawer?.side} size={drawer?.size} title="Edit customer" description="Changes are saved when you press Save."
      footer={<><Button onClick={close}>Cancel</Button><Button variant="primary" onClick={close}>Save</Button></>}>
      <div style={{ display: 'grid', gap: 16 }}>
        <TextField label="Name" defaultValue="Asha Rao" />
        <SelectField label="Plan"><option>Starter</option><option>Pro</option></SelectField>
        <Switch label="Notify me when someone replies" checked={notify} onCheckedChange={setNotify} />
        <div><Button onClick={() => setNested(true)}>Open another drawer</Button></div>
        <p className="ary-muted">Tab stays inside. Escape, the close button and a click on the dimmed page close it.</p>
      </div>
    </Drawer>
    <Drawer open={nested} onClose={() => setNested(false)} size="small" title="Another drawer"><p>Escape closes only this one.</p></Drawer>
    <Modal open={modal === 'focus'} onClose={() => setModal(null)} title="Invite someone" description="They get an email with a link." initialFocusRef={email}
      footer={<><Button onClick={() => setModal(null)}>Cancel</Button><Button variant="primary" onClick={() => setModal(null)}>Send invite</Button></>}>
      <div style={{ display: 'grid', gap: 16 }}><TextField label="Name" /><TextField ref={email} label="Email" type="email" hint="Focus starts here, through initialFocusRef." /></div>
    </Modal>
    <Modal open={modal === 'small'} size="small" onClose={() => setModal(null)} title="Leave this page?" closeOnBackdrop={false}
      footer={<><Button data-first onClick={() => setModal(null)}>Stay</Button><Button variant="primary" onClick={() => setModal(null)}>Leave</Button></>}>Your changes aren't saved. A click outside doesn't close this one.</Modal>
  </>
}
function App() {
  const [path, setPath] = useState(location.hash.slice(1) || '/')
  useEffect(() => { const on = () => setPath(location.hash.slice(1) || '/'); addEventListener('hashchange', on); return () => removeEventListener('hashchange', on) }, [])
  const Link = ({ href, ...rest }: { href: string }) => <a href={`#${href.replace('#', '')}`} {...rest} />
  const [stable] = useState(() => Link)
  return (
    <ThemeProvider storageKey="ary-ui.theme" link={stable}>
      <AppShell appName="Arythmatic UI" storageKey="ary-ui.collapsed" path={path} user={{ name: 'Asha Rao', sub: 'Admin' }} userMenu={[{ key: 'out', label: 'Sign out', onClick() {} }]}
        nav={[{ title: 'React', items: [{ label: 'List page', href: '/', icon: <Icon svg={users} />, badge: 3 }, { label: 'Cards', href: '/courses', icon: <Icon svg={book} /> }, { label: 'Charts and more', href: '/rest', icon: <Icon svg={bell} /> }, { label: 'Feedback', href: '/feedback', icon: <Icon svg={bell} /> }, { label: 'Overlays and forms', href: '/overlays', icon: <Icon svg={layers} /> }, { label: 'Navigation and data', href: '/nav', icon: <Icon svg={compass} /> }] }]}
        bottomNav={[{ label: 'Vue version', href: '/index.html', icon: <Icon svg={book} />, external: true }]}>
        <div className="ary-page">{path === '/courses' ? <Courses /> : path === '/rest' ? <Rest /> : path === '/feedback' ? <Feedback /> : path === '/overlays' ? <Overlays /> : path === '/nav' ? <Navigation /> : <People />}</div>
      </AppShell>
    </ThemeProvider>
  )
}
createRoot(document.getElementById('app')!).render(<App />)
