type __VLS_Props = {
    label: string;
    placeholder?: string;
    fields?: {
        key: string;
        label: string;
    }[];
    images?: boolean;
    topHeading?: 1 | 2;
    disabled?: boolean;
};
type __VLS_ModelProps = {
    modelValue: string;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        tools?: (props: {
            editor: import("@tiptap/vue-3").Editor;
        }) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: string) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
}>, {
    topHeading: 1 | 2;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
