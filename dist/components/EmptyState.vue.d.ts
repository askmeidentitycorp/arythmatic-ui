/**
 * Nothing to show, after a load that worked (a failed one is ErrorState): what's missing, why, and the first step.
 *
 *   <EmptyState title="No invoices yet" description="Invoices you send show up here."><a-button>New invoice</a-button></EmptyState>
 *
 * `compact` is for small places: a panel, a dropdown.
 */
import type { Component } from 'vue';
type __VLS_Props = {
    title: string;
    description?: string;
    icon?: Component;
    compact?: boolean;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
