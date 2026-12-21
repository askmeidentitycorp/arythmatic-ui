/**
 * The top of every page: title on the left, actions on the right.
 *
 *   <PageHeader title="Transactions" summary="128 payments this month, 3 failed">
 *     <template #actions><a-button type="primary">New payment</a-button></template>
 *   </PageHeader>
 *
 * `summary` says what the page holds right now, not what it is for.
 */
type __VLS_Props = {
    title: string;
    summary?: string;
};
type __VLS_Slots = {
    breadcrumb?(): unknown;
    summary?(): unknown;
    actions?(): unknown;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
