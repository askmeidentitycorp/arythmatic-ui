import { type RouteLocationRaw } from 'vue-router';
import { type PillTone } from '../format';
import { type RowAction } from './RowActionsMenu.vue';
type __VLS_Props = {
    title: string;
    to?: RouteLocationRaw;
    variant?: 'cover' | 'compact' | 'file';
    image?: string | null;
    /** Things with the same key get the same tint: a category, else an id. The title when left out. */
    tintKey?: string | number;
    coverLabel?: string;
    status?: {
        label: string;
        tone?: PillTone;
        color?: string;
    };
    meta?: (string | null | undefined | false)[];
    fileType?: string;
    selectable?: boolean;
    /** Some card is selected: keep every checkbox in view */
    selecting?: boolean;
    actions?: RowAction[];
};
type __VLS_Slots = {
    state?(): unknown;
    footer?(): unknown;
};
type __VLS_ModelProps = {
    'selected'?: boolean;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:selected": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:selected"?: ((value: boolean) => any) | undefined;
}>, {
    selected: boolean;
    actions: RowAction[];
    variant: "compact" | "cover" | "file";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
