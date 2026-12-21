export interface StatusTab {
    /** null for "All" */
    value: string | null;
    label: string;
    /** Leave out while unknown, rather than showing a misleading 0. */
    count?: number;
}
type __VLS_Props = {
    tabs: StatusTab[];
    label: string;
};
type __VLS_ModelProps = {
    modelValue: string | null;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: string | null) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string | null) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
