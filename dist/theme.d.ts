/**
 * The theme without a framework: which look a person picked, putting it on <html>, and the Ant Design values that go
 * with it. No imports, so React apps (`antd` takes the same token names) and plain pages can use it too.
 */
export type ThemeStyle = 'normal' | 'clay' | 'glass';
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
/** The choice saved under `key`; `defaults` fills in whatever is missing or unknown. */
export declare function readTheme(key: string, defaults?: ThemeChoice): ThemeChoice;
export declare function saveTheme(key: string, { style, mode }: ThemeChoice): void;
/** Put a look on <html>; tokens.css does the rest. */
export declare function applyTheme(style: ThemeStyle, dark: boolean): void;
/** Ant Design works out its own palette and can't read CSS variables, so these repeat tokens.css (tests/theme.test.ts checks they agree). */
export declare function antTokens(style: ThemeStyle, dark: boolean): {
    primary: string;
    link: string;
    layout: string;
    container: string;
    elevated: string;
    border: string;
    border2: string;
    text: string;
    text2: string;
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
 */
export declare function antTheme<A>(style: ThemeStyle, dark: boolean, ant: {
    defaultAlgorithm: A;
    darkAlgorithm: A;
}): {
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
