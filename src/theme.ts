/**
 * The theme without a framework: which look a person picked, putting it on <html>, and the Ant Design values that go
 * with it. No framework imports, so React apps (`antd` takes the same token names) and plain pages can use it too.
 */
import { antLooks, antShared } from './tokens/generated'

export type ThemeStyle = 'normal' | 'clay' | 'glass'
/** What apps call a style: 'solid' is Meetings' and Notes' name for Normal. */
export type ThemeStyleName = ThemeStyle | 'solid'
export type ThemeMode = 'light' | 'dark' | 'system'
export interface ThemeChoice { style: ThemeStyle; mode: ThemeMode }

export const STYLES: { value: ThemeStyle; label: string }[] = [
  { value: 'normal', label: 'Normal' }, { value: 'clay', label: 'Clay' }, { value: 'glass', label: 'Glass' },
]
export const MODES: { value: ThemeMode; label: string }[] = [
  { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }, { value: 'system', label: 'System' },
]

/** A style by any of its names ('solid' is 'normal'); undefined when it isn't one. */
export function toStyle(name: unknown): ThemeStyle | undefined {
  if (name === 'solid') return 'normal'
  return STYLES.find((s) => s.value === name)?.value
}

/** The choice saved under `key`; `defaults` fills in whatever is missing or unknown. A saved 'solid' reads as 'normal'. */
export function readTheme(key: string, defaults: { style: ThemeStyleName; mode: ThemeMode } = { style: 'normal', mode: 'light' }): ThemeChoice {
  const fallback = { style: toStyle(defaults.style) ?? 'normal', mode: defaults.mode }
  try {
    const v = JSON.parse(localStorage.getItem(key) || '{}')
    return {
      style: toStyle(v?.style) ?? fallback.style,
      mode: MODES.some((m) => m.value === v?.mode) ? v.mode : fallback.mode,
    }
  } catch {
    return fallback
  }
}

export function saveTheme(key: string, { style, mode }: ThemeChoice) {
  try { localStorage.setItem(key, JSON.stringify({ style, mode })) } catch { /* private mode */ }
}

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
  darkClass?: string
  /** A class on <html> in light mode, e.g. 'light' */
  lightClass?: string
  /** An attribute set to 'light' or 'dark', e.g. 'data-theme' */
  themeAttr?: string
  /** An attribute set to the style, e.g. 'data-visual-style' */
  styleAttr?: string
  /** What styleAttr calls Normal: 'solid' in Meetings and Notes. Default 'normal'. */
  normalName?: string
}

/** Put a look on <html>; tokens.css does the rest. `attrs` also sets the app's own names for it. */
export function applyTheme(style: ThemeStyleName, dark: boolean, attrs: ThemeAttrs = {}) {
  const el = document.documentElement
  const s = toStyle(style) ?? 'normal'
  const mode = dark ? 'dark' : 'light'
  el.dataset.style = s
  el.dataset.mode = mode
  el.style.colorScheme = mode
  if (attrs.darkClass) el.classList.toggle(attrs.darkClass, dark)
  if (attrs.lightClass) el.classList.toggle(attrs.lightClass, !dark)
  if (attrs.themeAttr) el.setAttribute(attrs.themeAttr, mode)
  if (attrs.styleAttr) el.setAttribute(attrs.styleAttr, s === 'normal' ? (attrs.normalName ?? 'normal') : s)
}

/** Ant Design works out its own palette and can't read CSS variables, so the build writes each look's values from tokens.json (src/tokens/generated.ts). */
export function antTokens(style: ThemeStyleName, dark: boolean) {
  return antLooks[toStyle(style) ?? 'normal'][dark ? 'dark' : 'light']
}

/**
 * The `theme` object for Ant's ConfigProvider. Pass Ant's own `theme` export for its algorithms:
 *
 *   import { theme as ant } from 'ant-design-vue' // or 'antd'
 *   antTheme('normal', false, ant)
 */
export function antTheme<A>(style: ThemeStyleName, dark: boolean, ant: { defaultAlgorithm: A; darkAlgorithm: A }) {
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
