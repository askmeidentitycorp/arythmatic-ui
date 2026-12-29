import { type ComponentType, type ReactNode } from 'react';
import { type ThemeAttrs, type ThemeChoice, type ThemeMode, type ThemeStyleName } from '../theme';
import { type Direction, type Labels } from '../words';
/** Words the components say on their own, in English. Give ThemeProvider `messages` to change them; `Object.assign(labels, {…})` before the first render still works. */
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
    notifications: string;
    dismiss: string;
    pagination: string;
    previousPage: string;
    nextPage: string;
    page: string;
    rangeOf: string;
    pageOf: string;
    perPage: string;
    rowsPerPage: string;
    breadcrumb: string;
    showFullPath: string;
    chooseDate: string;
    startDate: string;
    endDate: string;
    previousMonth: string;
    nextMonth: string;
    months: string;
    commandPalette: string;
    searchCommands: string;
    recent: string;
    noResults: string;
    toMove: string;
    toChoose: string;
    toClose: string;
};
export interface Theme extends ThemeChoice {
    dark: boolean;
    /** 'solid' is taken as 'normal' */
    set: (p: {
        style?: ThemeStyleName;
        mode?: ThemeMode;
    }) => void;
}
/** What a link is drawn with: Next's Link, or a plain <a>. */
export type LinkComponent = ComponentType<any> | 'a';
export declare const useTheme: () => Theme;
export declare const useLink: () => LinkComponent;
/** The words for a component: the nearest provided `messages`, else `labels`. */
export declare function useLabels(): Labels;
export declare const useDirection: () => Direction | undefined;
/** Words for one part of the app, over those above it: <MessagesProvider messages={{ retry: t('retry') }}>…</MessagesProvider> */
export declare function MessagesProvider({ messages, children }: {
    messages: Partial<Labels>;
    children: ReactNode;
}): import("react").JSX.Element;
/**
 * Wrap the app in this once, in the root layout: <ThemeProvider storageKey="notes.theme" link={Link}>…</ThemeProvider>
 * `fixed`: always Normal, light, for pages customers see. The server renders Normal, light too; the no-flash script in the README covers the gap.
 * `darkClass`, `lightClass`, `themeAttr`, `styleAttr`, `normalName`: also put the look on <html> under the app's own names,
 * so its CSS keeps working (ThemeAttrs in theme.ts): <ThemeProvider storageKey="connect.theme" themeAttr="data-theme">
 * `messages`: the components' words in the app's language, over `labels`. `direction`: 'rtl' sets dir on <html> and mirrors the shell.
 * `accent`: a tenant's colour in place of amber (setAccent in theme.ts); null goes back to amber.
 */
export declare function ThemeProvider({ storageKey, defaults, fixed, link, children, messages, direction, accent, darkClass, lightClass, themeAttr, styleAttr, normalName }: {
    storageKey: string;
    defaults?: {
        style: ThemeStyleName;
        mode: ThemeMode;
    };
    fixed?: boolean;
    link?: LinkComponent;
    children: ReactNode;
    messages?: Partial<Labels>;
    direction?: Direction;
    accent?: string | null;
} & ThemeAttrs): import("react").JSX.Element;
/** Style cards and a Light / Dark / System switch. AppShell has it in the sidebar; also fits a settings page. */
export declare function AppearancePicker(): import("react").JSX.Element;
