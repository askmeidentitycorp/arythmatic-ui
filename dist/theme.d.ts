export type ThemeStyle = 'normal' | 'clay' | 'glass';
/** What apps call a style: 'solid' is Meetings' and Notes' name for Normal. */
export type ThemeStyleName = ThemeStyle | 'solid';
export type ThemeMode = 'light' | 'dark' | 'system';
export interface ThemeChoice {
    style: ThemeStyle;
    mode: ThemeMode;
}
export declare const STYLES: {
    value: ThemeStyle;
    label: string;
}[];
export declare const MODES: {
    value: ThemeMode;
    label: string;
}[];
/** A style by any of its names ('solid' is 'normal'); undefined when it isn't one. */
export declare function toStyle(name: unknown): ThemeStyle | undefined;
/** The choice saved under `key`; `defaults` fills in whatever is missing or unknown. A saved 'solid' reads as 'normal'. */
export declare function readTheme(key: string, defaults?: {
    style: ThemeStyleName;
    mode: ThemeMode;
}): ThemeChoice;
export declare function saveTheme(key: string, { style, mode }: ThemeChoice): void;
/**
 * The app's own names for the look, set on <html> beside the library's data-style and data-mode, so the app's
 * CSS keeps working while it moves over. Each app's current names:
 *   Learner          { darkClass: 'dark', lightClass: 'light' }
 *   Connect          { themeAttr: 'data-theme' }
 *   Notes            { darkClass: 'dark', themeAttr: 'data-theme', styleAttr: 'data-visual-style', normalName: 'solid' }
 *   Meetings         { themeAttr: 'data-theme', styleAttr: 'data-visual-style', normalName: 'solid' }
 */
export interface ThemeAttrs {
    /** A class on <html> in dark mode, e.g. 'dark' (Tailwind's dark: variant) */
    darkClass?: string;
    /** A class on <html> in light mode, e.g. 'light' */
    lightClass?: string;
    /** An attribute set to 'light' or 'dark', e.g. 'data-theme' */
    themeAttr?: string;
    /** An attribute set to the style, e.g. 'data-visual-style' */
    styleAttr?: string;
    /** What styleAttr calls Normal: 'solid' in Meetings and Notes. Default 'normal'. */
    normalName?: string;
}
/** Put a look on <html>; tokens.css does the rest. `attrs` also sets the app's own names for it. */
export declare function applyTheme(style: ThemeStyleName, dark: boolean, attrs?: ThemeAttrs): void;
/** Ant Design works out its own palette and can't read CSS variables, so the build writes each look's values from tokens.json (src/tokens/generated.ts). */
export declare function antTokens(style: ThemeStyleName, dark: boolean): {
    primary: string;
    link: string;
    layout: string;
    container: string;
    elevated: string;
    border: string;
    border2: string;
    text: string;
    text2: string;
    placeholder: string;
    error: string;
    rowHover: string;
    track: string;
    radius: number;
    radiusLG: number;
} | {
    primary: string;
    link: string;
    layout: string;
    container: string;
    elevated: string;
    border: string;
    border2: string;
    text: string;
    text2: string;
    placeholder: string;
    error: string;
    rowHover: string;
    track: string;
    radius: number;
    radiusLG: number;
} | {
    primary: string;
    link: string;
    layout: string;
    container: string;
    elevated: string;
    border: string;
    border2: string;
    text: string;
    text2: string;
    placeholder: string;
    error: string;
    rowHover: string;
    track: string;
    radius: number;
    radiusLG: number;
} | {
    primary: string;
    link: string;
    layout: string;
    container: string;
    elevated: string;
    border: string;
    border2: string;
    text: string;
    text2: string;
    placeholder: string;
    error: string;
    rowHover: string;
    track: string;
    radius: number;
    radiusLG: number;
} | {
    primary: string;
    link: string;
    layout: string;
    container: string;
    elevated: string;
    border: string;
    border2: string;
    text: string;
    text2: string;
    placeholder: string;
    error: string;
    rowHover: string;
    track: string;
    radius: number;
    radiusLG: number;
} | {
    primary: string;
    link: string;
    layout: string;
    container: string;
    elevated: string;
    border: string;
    border2: string;
    text: string;
    text2: string;
    placeholder: string;
    error: string;
    rowHover: string;
    track: string;
    radius: number;
    radiusLG: number;
};
/**
 * The `theme` object for Ant's ConfigProvider. Pass Ant's own `theme` export for its algorithms:
 *
 *   import { theme as ant } from 'ant-design-vue' // or 'antd'
 *   antTheme('normal', false, ant)
 *
 * `accent`: a tenant's colour, as given to setAccent(), so Ant's buttons and links match.
 */
export declare function antTheme<A>(style: ThemeStyleName, dark: boolean, ant: {
    defaultAlgorithm: A;
    darkAlgorithm: A;
}, accent?: string | null): {
    algorithm: A;
    token: {
        colorPrimary: string;
        colorLink: string;
        colorLinkHover: string;
        colorWarning: string;
        colorSuccess: string;
        colorError: string;
        colorTextPlaceholder: string;
        colorTextDescription: string;
        colorText: string;
        colorTextSecondary: string;
        colorBorder: string;
        colorBorderSecondary: string;
        colorBgLayout: string;
        colorBgContainer: string;
        colorBgElevated: string;
        borderRadius: number;
        borderRadiusLG: number;
        controlHeight: number;
        fontFamily: string;
        fontSize: number;
        boxShadowTertiary: string;
    };
    components: {
        Card: {
            paddingLG: number;
        };
        Table: {
            headerBg: string;
            headerColor: string;
            rowHoverBg: string;
            borderColor: string;
        };
        Button: {
            borderRadius: number;
            borderRadiusSM: number;
            borderRadiusLG: number;
            primaryShadow: string;
            defaultShadow: string;
        };
        Segmented: {
            itemSelectedBg: string;
            trackBg: string;
        };
        Tabs: {
            itemSelectedColor: string;
            inkBarColor: string;
            itemHoverColor: string;
            itemActiveColor: string;
        };
    };
};
/** The variables setAccent() sets, for light and for dark. */
export type AccentTokens = Record<'light' | 'dark', Record<'--primary' | '--primary-2' | '--primary-3' | '--primary-soft' | '--primary-ink' | '--primary-line' | '--primary-glow' | '--on-primary' | '--focus-ring', string>>;
/**
 * A tenant's accent in place of Arythmatic amber, worked out so text stays readable:
 *   --on-primary   dark or white, whichever reads better on it (4.5:1 or more; if neither does, the accent is
 *                  moved just far enough from that text colour that it does)
 *   --primary-2    the hover fill, a step further from the text on it; --primary-3 a deeper shade
 *   --primary-soft, --primary-line, --primary-glow   tints of it
 *   --primary-ink  accent-coloured text: darkened (light mode) or lightened (dark mode) until it is 4.5:1 on every
 *                  surface of every look and on --primary-soft
 *   --focus-ring   the same as --primary-ink, so the ring matches and stays 3:1 or more
 * Pure: setAccent() puts the result on the page.
 */
export declare function accentTokens(color: string): AccentTokens;
/**
 * Use a tenant's colour as the accent everywhere (Learner and Connect brand each tenant): setAccent('#2563eb').
 * It adds one <style> to <head> that outranks every look in tokens.css, so it holds in light and dark and in all
 * three styles. setAccent(null) goes back to amber. Pass the same colour to ThemeProvider's `accent` (or to
 * antTheme) so Ant's components match. Returns the values it set.
 */
export declare function setAccent(color: string | null, doc?: Document): AccentTokens | null;
