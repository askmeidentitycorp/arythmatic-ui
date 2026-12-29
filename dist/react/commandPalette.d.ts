import { type ReactNode } from 'react';
import { type Command } from '../commands';
export interface CommandPaletteProps {
    commands: Command<ReactNode>[];
    /** Leave out to let the palette keep its own; `hotkey` opens it either way */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** 'mod+k' is Cmd+K on a Mac and Ctrl+K elsewhere; null for none */
    hotkey?: string | null;
    placeholder?: string;
    /** localStorage key for the recently chosen commands: 'crm.recent-commands'. None, no recent list. */
    recentKey?: string;
    maxRecent?: number;
    /** Each change to the search text, for results from the server */
    onQueryChange?: (query: string) => void;
    /** Results are on their way */
    loading?: boolean;
    /** false: list `commands` as given, the app has searched them already */
    filter?: boolean;
    emptyText?: string;
}
/**
 * Jump anywhere or run an action from the keyboard: Ctrl+K (Cmd+K on a Mac) opens it, typing narrows it, the arrows pick, Enter runs.
 * Recent choices come first. Mount it once, in the app's frame.
 *
 *   <CommandPalette recentKey="notes.recent" commands={[
 *     { id: 'new', label: 'New note', group: 'Create', shortcut: ['Ctrl', 'N'], onSelect: create },
 *     { id: 'home', label: 'Home', group: 'Go to', keywords: ['start'], onSelect: () => router.push('/') },
 *   ]} />
 */
export declare function CommandPalette({ commands, open: openProp, onOpenChange, hotkey, placeholder, recentKey, maxRecent, onQueryChange, loading, filter, emptyText }: CommandPaletteProps): import("react").JSX.Element;
