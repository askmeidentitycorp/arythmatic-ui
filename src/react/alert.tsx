import type { ReactNode } from 'react'
import type { FeedbackTone } from '../feedbackSvg'
import { closeSvg, toneSvg } from '../feedbackSvg'
import { cx, Icon } from './basics'
import { useLabels } from './theme'

export type AlertTone = FeedbackTone
interface Shared { tone?: AlertTone; action?: ReactNode; /** Adds the named close button; remember the choice yourself */ onDismiss?: () => void; className?: string; children?: ReactNode }

function Dismiss({ onClick }: { onClick: () => void }) {
  const labels = useLabels()
  return <button type="button" className="ary-dismiss" aria-label={labels.dismiss} onClick={onClick}><Icon svg={closeSvg} /></button>
}

/**
 * Something to know about one part of a page, staying until it is fixed or dismissed: "This course has no lessons yet".
 *
 *   <Alert tone="warning" title="Payment overdue" action={<Button size="small">Pay now</Button>}>The invoice was due on 3 Dec.</Alert>
 *
 * About the whole app or account (a trial running out): Banner. Just happened and will pass: toast(). Errors are read out at once.
 */
export const Alert = ({ tone = 'info', title, action, onDismiss, className, children }: Shared & { title?: ReactNode }) => (
  <div className={cx('ary-alert', tone, className)} role={tone === 'error' ? 'alert' : 'status'}>
    <Icon svg={toneSvg[tone]} className="ary-alert__icon" />
    <div className="ary-alert__text">{title && <strong className="ary-alert__title">{title}</strong>}{children && <span className="ary-alert__desc">{children}</span>}</div>
    {action && <div className="ary-alert__action">{action}</div>}
    {onDismiss && <Dismiss onClick={onDismiss} />}
  </div>
)

/**
 * News about the whole app or account, full width at the top of the page: a trial running out, a failed payment, planned downtime.
 * One at a time. Replaces the LMS TrialBanner and BillingStatusBanner shells.
 *
 *   <Banner tone="warning" action={<Button size="small">View plans</Button>} onDismiss={hide}>Your trial ends in 3 days.</Banner>
 */
export const Banner = ({ tone = 'info', action, onDismiss, className, children }: Shared) => (
  <div className={cx('ary-banner', tone, className)} role={tone === 'error' ? 'alert' : 'status'}>
    <div className="ary-banner__inner">
      <Icon svg={toneSvg[tone]} className="ary-banner__icon" />
      <span className="ary-banner__text">{children}</span>
      {action && <span className="ary-banner__action">{action}</span>}
    </div>
    {onDismiss && <Dismiss onClick={onDismiss} />}
  </div>
)
