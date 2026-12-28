/**
 * Jump anywhere or run an action from the keyboard: Ctrl+K (Cmd+K on a Mac) opens it, typing narrows it, the arrows pick, Enter runs.
 * Recent choices come first. Mount it once, in the app's frame. The React one takes the same props.
 *
 *   <CommandPalette v-model:open="palette" recent-key="lms.recent" :commands="[
 *     { id: 'new', label: 'New course', group: 'Create', icon: IconPlus, shortcut: ['Ctrl', 'N'], onSelect: create },
 *     { id: 'home', label: 'Dashboard', group: 'Go to', keywords: ['home'], onSelect: () => router.push('/') },
 *   ]" />
 *
 * Results from the server: `:filter="false"`, `:loading`, and watch `v-model:query`.
 */
import { type Component } from 'vue';
import { type Command } from '../commands';
type __VLS_Props = {
    commands: Command<Component>[];
    /** 'mod+k' is Cmd+K on a Mac and Ctrl+K elsewhere; null for none */
    hotkey?: string | null;
    placeholder?: string;
    /** localStorage key for the recently chosen commands. None, no recent list. */
    recentKey?: string;
    maxRecent?: number;
    /** Results are on their way */
    loading?: boolean;
    /** false: list `commands` as given, the app has searched them already */
    filter?: boolean;
    emptyText?: string;
};
type __VLS_ModelProps = {
    'open'?: boolean;
    'query'?: string;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
    "update:query": (value: string) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
    "onUpdate:query"?: ((value: string) => any) | undefined;
}>, {
    filter: boolean;
    open: boolean;
    hotkey: string | null;
    maxRecent: number;
    query: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
