import { type Component } from 'vue';
import type { Direction } from '../words';
export interface NavItem {
    label: string;
    icon: Component;
    /** A path in this app… */
    to?: string;
    /** …or a page outside it, opened in a new tab */
    href?: string;
    /** Unread count; 0 hides it */
    badge?: number;
}
export interface NavSection {
    title?: string;
    items: NavItem[];
}
type __VLS_Props = {
    appName: string;
    nav: NavSection[];
    /** Under the divider, below Appearance: Settings, All apps */
    bottomNav?: NavItem[];
    user?: {
        name: string;
        sub?: string;
        avatar?: string | null;
    } | null;
    /** localStorage key that remembers a collapsed sidebar */
    storageKey: string;
    direction?: Direction;
};
type __VLS_Slots = {
    default(): unknown;
    'user-menu'?(): unknown; /** Another logo in place of Arythmatic's */
    logo?(p: {
        collapsed: boolean;
    }): unknown;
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
