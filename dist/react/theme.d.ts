import { type ComponentType, type ReactNode } from 'react';
import { type ThemeChoice } from '../theme';
/** Words the components say on their own. In a translated app, `Object.assign(labels, {…})` before the first render. */
export declare const labels: {
    retry: string;
    loadFailed: string;
    loadFailedHint: string;
    loading: string;
    nothingHere: string;
    noMatches: string;
    search: string;
    clearFilters: string;
    clear: string;
    selected: string;
    clearSelection: string;
    actions: string;
    moreActions: string;
    cancel: string;
    appearance: string;
    normal: string;
    clay: string;
    glass: string;
    light: string;
    dark: string;
    system: string;
    mainNavigation: string;
    openMenu: string;
    closeMenu: string;
    expandSidebar: string;
    collapseSidebar: string;
    select: string;
    selectAll: string;
    close: string;
    viewAsTable: string;
    formatting: string;
    paragraph: string;
    heading: string;
    subheading: string;
    bold: string;
    italic: string;
    underline: string;
    list: string;
    listOrdered: string;
    quote: string;
    link: string;
    image: string;
    undo: string;
    redo: string;
    insertField: string;
    webAddress: string;
    imageAddress: string;
    imageText: string;
    apply: string;
    remove: string;
};
export interface Theme extends ThemeChoice {
    dark: boolean;
    set: (p: Partial<ThemeChoice>) => void;
}
/** What a link is drawn with: Next's Link, or a plain <a>. */
export type LinkComponent = ComponentType<any> | 'a';
export declare const useTheme: () => Theme;
export declare const useLink: () => LinkComponent;
/**
 * Wrap the app in this once, in the root layout: <ThemeProvider storageKey="notes.theme" link={Link}>…</ThemeProvider>
 * `fixed`: always Normal, light, for pages customers see. The server renders Normal, light too; the no-flash script in the README covers the gap.
 */
export declare function ThemeProvider({ storageKey, defaults, fixed, link, children }: {
    storageKey: string;
    defaults?: ThemeChoice;
    fixed?: boolean;
    link?: LinkComponent;
    children: ReactNode;
}): import("react").JSX.Element;
/** Style cards and a Light / Dark / System switch. AppShell has it in the sidebar; also fits a settings page. */
export declare function AppearancePicker(): import("react").JSX.Element;
