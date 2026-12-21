import { type Component } from 'vue';
import { type DangerConfirm } from '../confirmDanger';
export interface RowAction {
    key: string;
    label: string;
    icon?: Component;
    danger?: boolean;
    disabled?: boolean;
    hidden?: boolean;
    /** Tooltip, e.g. why it is disabled */
    title?: string;
    confirm?: DangerConfirm;
    onClick: () => unknown;
}
type __VLS_Props = {
    actions: RowAction[]; /** Read out for the button, e.g. "Actions for Asha" */
    label: string;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
