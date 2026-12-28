/**
 * News about the whole app or account, full width at the top of the page: a trial running out, a payment that failed,
 * planned downtime. One at a time. Replaces the LMS TrialBanner and BillingStatusBanner shells.
 *
 *   <Banner tone="warning" :on-dismiss="hide">Your trial ends in 3 days. <template #action><a-button size="small">View plans</a-button></template></Banner>
 *
 * Inside a page, about one part of it, use Ant's <a-alert> (style.css gives it the same tones); for news that passes, a toast.
 * `onDismiss` adds the named close button; remember the choice yourself.
 */
import { type FeedbackTone } from '../feedbackSvg';
type __VLS_Props = {
    tone?: FeedbackTone;
    onDismiss?: () => void;
};
type __VLS_Slots = {
    default(): unknown;
    action?(): unknown;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    tone: FeedbackTone;
    onDismiss: () => void;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
