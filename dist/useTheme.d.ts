import { type ThemeChoice, type ThemeMode, type ThemeStyleName } from './theme';
/** Load the saved look. Call once in main.ts, before mounting, with the same key as the no-flash script in index.html. */
export declare function setupTheme(storageKey: string, defaults?: {
    style: ThemeStyleName;
    mode: ThemeMode;
}): void;
/** The person's look: `theme.style`, `theme.mode`, `theme.dark`, `theme.set({ mode: 'dark' })`. Works outside components too. */
export declare const useTheme: () => {
    style: ThemeChoice["style"];
    mode: ThemeMode;
    systemDark: boolean;
    readonly dark: boolean;
    set: (p: {
        style?: ThemeStyleName;
        mode?: ThemeMode;
    }) => void;
};
