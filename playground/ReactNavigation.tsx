import bell from '@arythmatic/icons/svg/ui/Bell.svg?raw'
import book from '@arythmatic/icons/svg/ui/BookOpen.svg?raw'
import plus from '@arythmatic/icons/svg/ui/Plus.svg?raw'
import settings from '@arythmatic/icons/svg/ui/Settings.svg?raw'
import users from '@arythmatic/icons/svg/ui/Users.svg?raw'
import { useState } from 'react'
import { Badge, Breadcrumb, Button, CommandPalette, DataTable, DropdownMenu, Icon, IconButton, PageHeader, Pagination, PersonCell, RowActionsMenu, StatusPill, hotkeyKeys,
  type Command, type TableSort } from '../src/react'
import { DatePicker, DateRangePicker, type DateRange } from '../src/react/dates'

const rows = Array.from({ length: 46 }, (_, i) => ({ id: i + 1, name: ['Asha Rao', 'Brian Otieno', 'Chen Wei', 'Dara Singh', 'Elena Petrova', 'Farah Khan'][i % 6]! + ` ${Math.floor(i / 6) + 1}`, score: (i * 37) % 100, live: i % 3 !== 0 }))
type Row = (typeof rows)[number]
// The server's side of server paging, here in memory
function serverPage(sort: TableSort | null, page: number, size: number) {
  const all = sort ? [...rows].sort((a, b) => (sort.order === 'asc' ? 1 : -1) * (sort.key === 'score' ? a.score - b.score : a.name.localeCompare(b.name))) : rows
  return all.slice((page - 1) * size, page * size)
}

export function Navigation() {
  const [page, setPage] = useState(3)
  const [size, setSize] = useState(20)
  const [archived, setArchived] = useState(true)
  const [compact, setCompact] = useState(false)
  const [said, setSaid] = useState('')
  const [due, setDue] = useState<Date | null>(new Date(2026, 11, 24))
  const [period, setPeriod] = useState<DateRange>({ from: new Date(2026, 11, 8), to: new Date(2026, 11, 19) })
  const [palette, setPalette] = useState(false)
  const [sort, setSort] = useState<TableSort | null>({ key: 'score', order: 'desc' })
  const [sPage, setSPage] = useState(1)
  const go = (what: string) => () => setSaid(what)
  const commands: Command[] = [
    { id: 'home', label: 'Dashboard', group: 'Go to', icon: <Icon svg={book} />, keywords: ['home', 'start'], onSelect: go('Dashboard') },
    { id: 'people', label: 'Learners', group: 'Go to', icon: <Icon svg={users} />, description: 'Everyone in your batches', keywords: ['students'], onSelect: go('Learners') },
    { id: 'alerts', label: 'Notifications', group: 'Go to', icon: <Icon svg={bell} />, onSelect: go('Notifications') },
    { id: 'new-note', label: 'New note', group: 'Create', icon: <Icon svg={plus} />, shortcut: ['Ctrl', 'Shift', 'N'], onSelect: go('New note') },
    { id: 'invite', label: 'Invite a learner', group: 'Create', icon: <Icon svg={plus} />, disabled: true, description: 'Your plan is full', onSelect: go('Invite') },
    { id: 'theme', label: 'Switch to dark mode', group: 'Settings', icon: <Icon svg={settings} />, keywords: ['appearance', 'theme'], onSelect: go('Dark mode') },
  ]
  return <>
    <PageHeader title="Navigation and data" summary="Pagination, sorting, menus, dates, breadcrumbs, badges and the command palette."
      breadcrumb={<Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Courses', href: '/courses' }, { label: 'Security', href: '/courses' }, { label: 'Zero Trust Basics', href: '/courses' }, { label: 'Lesson 3' }]} />}
      actions={<Button data-test="react-palette" onClick={() => setPalette(true)} icon={<Icon svg={users} />}>Search <kbd className="ary-chip">{hotkeyKeys('mod+k').join(' ')}</kbd></Button>} />
    <div style={{ display: 'grid', gap: 'var(--space-5)' }}>
      <section className="ary-surface" style={{ padding: 'var(--space-5)' }} aria-labelledby="r-menus">
        <h2 id="r-menus" className="ary-section" style={{ marginTop: 0 }}>Menus and badges</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-6)', alignItems: 'center' }}>
          <DropdownMenu trigger={<Button data-test="react-menu">Options</Button>} items={[
            { type: 'group', key: 'show', label: 'Show', items: [
              { type: 'checkbox', key: 'archived', label: 'Archived', checked: archived, onCheckedChange: setArchived },
              { type: 'checkbox', key: 'compact', label: 'Compact rows', checked: compact, onCheckedChange: setCompact },
            ] },
            { type: 'separator' },
            { key: 'export', label: 'Export', shortcut: ['Ctrl', 'E'], onSelect: go('Export') },
            { type: 'submenu', key: 'share', label: 'Share', items: [{ key: 'link', label: 'Copy link', onSelect: go('Copy link') }, { key: 'mail', label: 'Email', onSelect: go('Email') }] },
            { key: 'print', label: 'Print', disabled: true, title: 'Nothing to print yet', onSelect: go('Print') },
            { type: 'separator' },
            { key: 'delete', label: 'Delete all', danger: true, onSelect: go('Delete all') },
          ]} />
          <RowActionsMenu label="Actions for Asha Rao" actions={[{ key: 'edit', label: 'Edit', onClick: go('Edit') }, { key: 'del', label: 'Delete', danger: true, onClick: go('Delete'), confirm: { title: 'Delete Asha Rao?', okText: 'Delete learner' } }]} />
          <Badge count={5} label="5 unread"><IconButton label="Messages" icon={<Icon svg={bell} />} /></Badge>
          <Badge count={128} label="128 new"><Button>Inbox</Button></Badge>
          <Badge dot label="New updates"><Button>Updates</Button></Badge>
          <Badge count={12} tone="brand" /><Badge count={3} tone="neutral" /><Badge count={1} tone="success" /><Badge count={0} showZero tone="neutral" />
          <span className="ary-muted" aria-live="polite">{said && `Ran: ${said}`}</span>
        </div>
      </section>
      <section className="ary-surface" style={{ padding: 'var(--space-5)' }} aria-labelledby="r-dates">
        <h2 id="r-dates" className="ary-section" style={{ marginTop: 0 }}>Dates</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-5)', alignItems: 'start' }}>
          <div data-test="react-date"><DatePicker label="Due date" value={due} onChange={setDue} min={new Date(2026, 11, 3)} max={new Date(2027, 1, 28)} hint="From 3 Dec to the end of February." /></div>
          <DateRangePicker label="Period" value={period} onChange={setPeriod} />
          <DatePicker label="Starts" value={null} onChange={() => {}} error="Pick a date after today." />
          <DatePicker label="Locked" value={new Date(2026, 0, 5)} onChange={() => {}} disabled />
        </div>
      </section>
      <section className="ary-surface" style={{ padding: 'var(--space-5)' }} aria-labelledby="r-pages">
        <h2 id="r-pages" className="ary-section" style={{ marginTop: 0 }}>Pagination</h2>
        <Pagination page={page} total={1280} pageSize={size} pageSizes={[20, 50, 100]} onChange={(p, s) => { setPage(p); setSize(s) }} />
        <div style={{ height: 'var(--space-4)' }} />
        <Pagination page={1} total={45} pageSize={20} onChange={() => {}} label="Short list pages" />
      </section>
      <h2 className="ary-section">Table, sorted and paged here</h2>
      <DataTable<Row> rows={rows} rowKey={(r) => r.id} pageSize={8} defaultSort={{ key: 'score', order: 'desc' }} columns={[
        { key: 'name', title: 'Learner', sort: (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }), render: (r) => <PersonCell name={r.name} /> },
        { key: 'live', title: 'Status', render: (r) => <StatusPill tone={r.live ? 'success' : 'neutral'}>{r.live ? 'Live' : 'Draft'}</StatusPill> },
        { key: 'score', title: 'Score', align: 'end', sort: (a, b) => a.score - b.score, render: (r) => r.score },
      ]} />
      <h2 className="ary-section">Table, sorted and paged on the server</h2>
      <DataTable<Row> rows={serverPage(sort, sPage, 8)} rowKey={(r) => r.id} total={rows.length} page={sPage} pageSize={8} onPageChange={setSPage}
        sort={sort} onSortChange={(s) => { setSort(s); setSPage(1) }} columns={[
          { key: 'name', title: 'Learner', sort: true, render: (r) => r.name },
          { key: 'score', title: 'Score', align: 'end', sort: true, render: (r) => r.score },
        ]} />
    </div>
    <CommandPalette open={palette} onOpenChange={setPalette} recentKey="ary-ui.recent" commands={commands} />
  </>
}
