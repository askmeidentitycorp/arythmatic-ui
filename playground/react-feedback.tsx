import trash from '@arythmatic/icons/svg/ui/Trash2.svg?raw'
import { useState } from 'react'
import { Alert, Banner, Button, Icon, IconButton, PageHeader, SkeletonCards, SkeletonList, SkeletonTable, SkeletonText, Spinner, StatusPill, toast, ToastHost, Tooltip, type PillTone } from '../src/react'

// Stay on screen, so they can be looked at
function examples() {
  toast.info('Two people joined the batch', { duration: 0 })
  toast.success('Invoice sent', { description: 'Asha gets it by email in a minute.', action: { label: 'Undo', onClick: () => toast('Sending undone') }, duration: 0 })
  toast.error("Couldn't save the course", { description: "The server didn't answer. Your changes are still here.", duration: 0 })
}
const save = () => toast.promise(new Promise((r) => setTimeout(r, 1500)), { loading: 'Saving…', success: 'Saved', error: "Couldn't save" })
const tones: [PillTone, string][] = [['success', 'Paid'], ['neutral', 'Draft'], ['warn', 'Pending'], ['danger', 'Failed'], ['brand', 'New'], ['info', 'Note'], ['live', 'Live'], ['scheduled', 'Scheduled'], ['soon', 'Waiting']]
const row = { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } as const

/** The React side of the Feedback page: the same states as playground/Feedback.vue. */
export function Feedback() {
  const [banner, setBanner] = useState(true)
  const [alert, setAlert] = useState(true)
  return <>
    {banner && <Banner tone="warning" action={<Button size="small">View plans</Button>} onDismiss={() => setBanner(false)}>Your trial ends in 3 days.</Banner>}
    <PageHeader title="Feedback" summary="Toasts, spinners, skeletons, tooltips, alerts, banners and status pills" />

    <h2 className="ary-section">Toast</h2>
    <div style={row}>
      <Button variant="primary" onClick={examples}>Show examples</Button>
      <Button onClick={() => toast.success('Course published')}>Success</Button>
      <Button onClick={() => toast.warning('Seats almost gone', '2 of 40 left.')}>Warning</Button>
      <Button onClick={() => toast.error('Payment failed', 'The card was declined.')}>Error</Button>
      <Button onClick={save}>Promise</Button>
      <Button onClick={() => toast.dismiss()}>Close all</Button>
    </div>

    <h2 className="ary-section">Status pills</h2>
    <p style={row}>{tones.map(([tone, text]) => <StatusPill key={tone} tone={tone}>{text}</StatusPill>)}</p>

    <h2 className="ary-section">Tooltip</h2>
    <div style={row}>
      <IconButton label="Delete course" icon={<Icon svg={trash} />} />
      <IconButton label="Delete, no tooltip" icon={<Icon svg={trash} />} noTooltip />
      <Tooltip content="Shown on hover, keyboard focus and long press"><Button>Hover or focus me</Button></Tooltip>
    </div>

    <h2 className="ary-section">Alert and Banner</h2>
    <div style={{ display: 'grid', gap: 12, maxWidth: 720 }}>
      <Alert tone="info">Lessons unlock one week at a time.</Alert>
      {alert && <Alert tone="success" title="Certificates issued" onDismiss={() => setAlert(false)}>All 24 learners who finished got theirs by email.</Alert>}
      <Alert tone="warning" title="Payment overdue" action={<Button size="small">Pay now</Button>}>The invoice was due on 3 Dec.</Alert>
      <Alert tone="error" title="Couldn't connect to Zoom">Reconnect it in Settings, then try again.</Alert>
    </div>
    <div style={{ display: 'grid', gap: 8, marginTop: 16 }}>
      <Banner tone="info">Planned maintenance on Sunday, 02:00 to 03:00 UTC.</Banner>
      <Banner tone="success">Your plan is active again.</Banner>
      <Banner tone="error" action={<Button size="small">Update card</Button>}>Your last payment failed.</Banner>
    </div>

    <h2 className="ary-section">Spinner</h2>
    <div style={{ ...row, gap: 24 }}><Spinner size="sm" /><Spinner /><Spinner size="lg" label="Loading recordings" /><Button loading>Saving</Button></div>

    <h2 className="ary-section">Skeleton</h2>
    <div style={{ display: 'grid', gap: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
        <div className="ary-surface" style={{ padding: 16 }}><SkeletonText /></div>
        <div className="ary-surface" style={{ padding: '0 16px' }}><SkeletonList rows={3} /></div>
      </div>
      <SkeletonTable rows={4} columns={4} />
      <SkeletonCards count={3} />
    </div>
    <ToastHost />
  </>
}
