/**
 * A row of headline numbers.
 *
 *   <StatCards :stats="[{ label: 'Paid', value: money(1200, 'INR'), trend: { text: '+9%', direction: 'up' } }]" />
 *
 * `direction` is good or bad, not the sign: fewer refunds is `up`.
 */
export interface StatCard {
    label: string;
    /** Shown as given: format money and dates first. */
    value: string | number;
    hint?: string;
    trend?: {
        text: string;
        direction: 'up' | 'down' | 'flat';
    };
}
type __VLS_Props = {
    stats: StatCard[];
    loading?: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
