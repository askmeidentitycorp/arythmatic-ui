/**
 * The theme without a framework: which look a person picked, putting it on <html>, and the Ant Design values that go
 * with it. No framework imports, so React apps (`antd` takes the same token names) and plain pages can use it too.
 */
import { antLooks, antShared } from './tokens/generated'

export type ThemeStyle = 'normal' | 'clay' | 'glass'
export type ThemeMode = 'light' | 'dark' | 'system'
export interface ThemeChoice { style: ThemeStyle; mode: ThemeMode }

export const STYLES: { value: ThemeStyle; label: string }[] = [
  { value: 'normal', label: 'Normal' }, { value: 'clay', label: 'Clay' }, { value: 'glass', label: 'Glass' },
]
export const MODES: { value: ThemeMode; label: string }[] = [
  { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }, { value: 'system', label: 'System' },
]

/** The choice saved under `key`; `defaults` fills in whatever is missing or unknown. */
export function readTheme(key: string, defaults: ThemeChoice = { style: 'normal', mode: 'light' }): ThemeChoice {
  try {
    const v = JSON.parse(localStorage.getItem(key) || '{}')
    return {
      style: STYLES.some((s) => s.value === v?.style) ? v.style : defaults.style,
      mode: MODES.some((m) => m.value === v?.mode) ? v.mode : defaults.mode,
    }
  } catch {
    return { ...defaults }
  }
}

export function saveTheme(key: string, { style, mode }: ThemeChoice) {
  try { localStorage.setItem(key, JSON.stringify({ style, mode })) } catch { /* private mode */ }
}

/** Put a look on <html>; tokens.css does the rest. */
export function applyTheme(style: ThemeStyle, dark: boolean) {
  const el = document.documentElement
  el.dataset.style = style
  el.dataset.mode = dark ? 'dark' : 'light'
  el.style.colorScheme = dark ? 'dark' : 'light'
}

/** Ant Design works out its own palette and can't read CSS variables, so the build writes each look's values from tokens.json (src/tokens/generated.ts). */
export function antTokens(style: ThemeStyle, dark: boolean) {
  return antLooks[style][dark ? 'dark' : 'light']
}

/**
 * The `theme` object for Ant's ConfigProvider. Pass Ant's own `theme` export for its algorithms:
 *
 *   import { theme as ant } from 'ant-design-vue' // or 'antd'
 *   antTheme('normal', false, ant)
 */
export function antTheme<A>(style: ThemeStyle, dark: boolean, ant: { defaultAlgorithm: A; darkAlgorithm: A }) {
  const t = antTokens(style, dark)
  return {
    algorithm: dark ? ant.darkAlgorithm : ant.defaultAlgorithm,
    token: {
      colorPrimary: t.primary,
      colorLink: t.link,
      colorLinkHover: t.primary,
      colorWarning: antShared.warning,
      colorSuccess: antShared.success,
      colorError: t.error,
      colorTextPlaceholder: t.placeholder,
      colorTextDescription: t.text2,
      colorText: t.text,
      colorTextSecondary: t.text2,
      colorBorder: t.border,
      colorBorderSecondary: t.border2,
      colorBgLayout: t.layout,
      colorBgContainer: t.container,
      colorBgElevated: t.elevated,
      borderRadius: t.radius,
      borderRadiusLG: t.radiusLG,
      controlHeight: antShared.controlHeight,
      fontFamily: antShared.font,
      fontSize: antShared.fontSize,
      boxShadowTertiary: 'none',
    },
    components: {
      Card: { paddingLG: antShared.cardPadding },
      Table: { headerBg: 'transparent', headerColor: t.text2, rowHoverBg: t.rowHover, borderColor: t.border2 },
      Button: { borderRadius: 999, borderRadiusSM: 999, borderRadiusLG: 999, primaryShadow: 'none', defaultShadow: 'none' }, // dark text on amber: base.css
      Segmented: { itemSelectedBg: t.elevated, trackBg: t.track },
      Tabs: { itemSelectedColor: t.text, inkBarColor: t.primary, itemHoverColor: t.text, itemActiveColor: t.text },
    },
  }
}
