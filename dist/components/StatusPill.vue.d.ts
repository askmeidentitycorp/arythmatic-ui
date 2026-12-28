/**
 * A row's state: a coloured dot on a soft tint of the same colour.
 *
 *   <StatusPill tone="success">Published</StatusPill>
 *   <StatusPill color="#7048e8">Qualified</StatusPill>   a fixed colour, for sets of stages with one colour each
 *   <StatusPill tone="live">Live</StatusPill>             a meeting under way: a red dot that pulses, and holds still for reduced motion
 *
 * Meetings' status map: scheduled → `scheduled`, waiting → `soon`, in_progress and live → `live`, ended → `neutral`, cancelled → `danger`.
 */
import { type PillTone } from '../format';
type __VLS_Props = {
    tone?: PillTone;
    color?: string;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    color: string;
    tone: PillTone;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
