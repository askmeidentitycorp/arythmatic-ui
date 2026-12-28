/** The command palette's searching, grouping, shortcut and recent-items logic, shared by the Vue and React palettes. */
export interface Command<Icon = unknown> {
    id: string;
    label: string;
    /** A second, quieter line */
    description?: string;
    /** Heading it is listed under, e.g. "Go to", "Create" */
    group?: string;
    /** Other words that find it: ['invoice', 'bill'] */
    keywords?: string[];
    /** Keys shown at the end, one per key: ['Ctrl', 'N']. Only shown: the app handles the shortcut itself. */
    shortcut?: string[];
    icon?: Icon;
    disabled?: boolean;
    onSelect: () => unknown;
}
export interface CommandGroup<C> {
    id: string;
    label: string;
    items: C[];
}
/** How well a text matches: whole start 4, a word's start 3, anywhere 2, the letters in order 1, else 0. */
export declare function textScore(text: string, query: string): number;
/** The best match over a command's label (counted fully), keywords and description (counted less). */
export declare const commandScore: (c: Command, query: string) => number;
/**
 * The commands to list, grouped. With no query: the recent ones first under `recentLabel`, then the rest in the order given.
 * With a query: only the matches, best first within each group; groups follow their best match. `filter: false` keeps the app's own order (server results).
 */
export declare function groupCommands<C extends Command>(commands: C[], query: string, opts: {
    recent?: string[];
    recentLabel: string;
    otherLabel?: string;
    filter?: boolean;
}): CommandGroup<C>[];
/**
 * Whether a key press is the shortcut: 'mod+k' (Cmd on a Mac, Ctrl elsewhere), 'ctrl+shift+p', '/'.
 * A shortcut without Ctrl, Cmd or Alt is ignored while typing in a field, so '/' still types a slash there.
 */
export declare function hotkeyMatches(e: KeyboardEvent, hotkey: string): boolean;
/** The shortcut as keys to show: 'mod+k' is ['⌘', 'K'] on a Mac, ['Ctrl', 'K'] elsewhere. */
export declare const hotkeyKeys: (hotkey: string) => string[];
/** Recent command ids, newest first, kept in localStorage under the app's key. */
export declare function readRecent(key?: string): string[];
export declare function saveRecent(key: string | undefined, id: string, max?: number): string[];
/** The next enabled row from `at`, moving by `step` (1, -1) or to an end ('first', 'last'); wraps round. -1 when none can be chosen. */
export declare function moveActive(items: {
    disabled?: boolean;
}[], at: number, step: 1 | -1 | 'first' | 'last'): number;
