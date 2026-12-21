type __VLS_Props = {
    dataSource?: any[];
    loading?: boolean;
    /** What went wrong, in words; replaces the table. */
    error?: string | null;
    errorTitle?: string;
    onRetry?: () => void;
    /** With `row-selection`: names a row's checkbox for screen readers, (r) => r.name */
    rowLabel?: (record: any) => string;
};
type __VLS_Slots = {
    empty?(): any;
    [name: string]: ((scope: any) => any) | undefined;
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
