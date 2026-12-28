/**
 * An Ant select with its label attached to the combobox, so screen readers say what it's for.
 *
 *   <SelectField v-model:value="plan" label="Plan" hint="They can change it later." :options="plans" />
 *
 * Every other a-select prop and event passes through. Field puts the hint and error on the combobox; this also
 * says whether the list is open, and drops Ant's pointers to a list that doesn't exist until it opens.
 */
import { type SelectProps } from 'ant-design-vue';
type __VLS_Props = {
    label: string;
    hint?: string;
    error?: string;
    required?: boolean;
    id?: string;
};
type __VLS_ModelProps = {
    'value'?: SelectProps['value'];
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:value": (value: (string | number) | (string | number)[] | import("ant-design-vue/es/select").LabeledValue | import("ant-design-vue/es/select").LabeledValue[] | undefined) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:value"?: ((value: (string | number) | (string | number)[] | import("ant-design-vue/es/select").LabeledValue | import("ant-design-vue/es/select").LabeledValue[] | undefined) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
