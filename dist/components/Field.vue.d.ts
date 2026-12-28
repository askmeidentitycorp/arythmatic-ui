type __VLS_Props = {
    label: string;
    hint?: string;
    /** What's wrong and how to fix it; turns the field red */
    error?: string;
    /** Marks the label and tells screen readers; checking is still yours */
    required?: boolean;
    /** The control's id, when the page needs to know it */
    id?: string;
};
type __VLS_Slots = {
    default(p: FieldAttrs): unknown;
};
export interface FieldAttrs {
    id: string;
    'aria-describedby'?: string;
    'aria-invalid'?: 'true';
    'aria-required'?: 'true';
    /** Ant's own red border, for the controls that have one (Input, Select, DatePicker) */
    status?: 'error';
}
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
