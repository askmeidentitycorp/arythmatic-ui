import { type ThemeChoice } from './theme';
/** Load the saved look. Call once in main.ts, before mounting, with the same key as the no-flash script in index.html. */
export declare function setupTheme(storageKey: string, defaults?: ThemeChoice): void;
/** The person's look: `theme.style`, `theme.mode`, `theme.dark`, `theme.set({ mode: 'dark' })`. Works outside components too. */
export declare const useTheme: () => {
    style: ThemeChoice["style"];
    mode: ThemeChoice["mode"];
    systemDark: boolean;
    readonly dark: boolean;
    set: (p: Partial<ThemeChoice>) => void;
};
