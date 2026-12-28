import type { ReactNode } from 'react';
import type { FeedbackTone } from '../feedbackSvg';
export type AlertTone = FeedbackTone;
interface Shared {
    tone?: AlertTone;
    action?: ReactNode; /** Adds the named close button; remember the choice yourself */
    onDismiss?: () => void;
    className?: string;
    children?: ReactNode;
}
/**
 * Something to know about one part of a page, staying until it is fixed or dismissed: "This course has no lessons yet".
 *
 *   <Alert tone="warning" title="Payment overdue" action={<Button size="small">Pay now</Button>}>The invoice was due on 3 Dec.</Alert>
 *
 * About the whole app or account (a trial running out): Banner. Just happened and will pass: toast(). Errors are read out at once.
 */
export declare const Alert: ({ tone, title, action, onDismiss, className, children }: Shared & {
    title?: ReactNode;
}) => import("react").JSX.Element;
/**
 * News about the whole app or account, full width at the top of the page: a trial running out, a failed payment, planned downtime.
 * One at a time. Replaces the LMS TrialBanner and BillingStatusBanner shells.
 *
 *   <Banner tone="warning" action={<Button size="small">View plans</Button>} onDismiss={hide}>Your trial ends in 3 days.</Banner>
 */
export declare const Banner: ({ tone, action, onDismiss, className, children }: Shared) => import("react").JSX.Element;
export {};
