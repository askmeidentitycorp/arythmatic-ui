/**
 * The theme without a framework: which look a person picked, putting it on <html>, and the Ant Design values that go
 * with it. No framework imports, so React apps (`antd` takes the same token names) and plain pages can use it too.
 */
import { alpha, contrast, mix, towards } from './color'
import { accentGrounds, accentText, antLooks, antShared } from './tokens/generated'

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
 *
 * `accent`: a tenant's colour, as given to setAccent(), so Ant's buttons and links match.
 */
export function antTheme<A>(style: ThemeStyleName, dark: boolean, ant: { defaultAlgorithm: A; darkAlgorithm: A }, accent?: string | null) {
  const a = accent ? tryAccent(accent)?.[dark ? 'dark' : 'light'] ?? null : null
  const t = { ...antTokens(style, dark), ...(a && { primary: a['--primary'], link: a['--primary-ink'] }) }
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
      // Fields get the 3:1 border (--line-input); buttons, tags, lists and dividers keep the global --line-strong.
      ...Object.fromEntries(FIELDS.map((name) => [name, { colorBorder: t.input }])),
    },
  }
}

/** Ant components whose border is a field's edge, so it has to be seen (WCAG 1.4.11). */
const FIELDS = ['Input', 'InputNumber', 'Select', 'Cascader', 'TreeSelect', 'AutoComplete', 'DatePicker', 'Checkbox', 'Radio', 'Mentions'] as const

/** The variables setAccent() sets, for light and for dark. */
export type AccentTokens = Record<'light' | 'dark', Record<'--primary' | '--primary-2' | '--primary-3' | '--primary-soft' | '--primary-ink' | '--primary-line' | '--primary-glow' | '--on-primary' | '--focus-ring' | '--assist-bg', string>>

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
export function accentTokens(color: string): AccentTokens {
  const [ink, white] = [accentText.dark, accentText.light]
  let primary = mix(color, color, 0) // #rgb to #rrggbb, and a bad colour throws here
  const on = contrast(ink, primary) >= contrast(white, primary) ? ink : white
  const away = on === ink ? white : ink
  if (contrast(on, primary) < 4.5) primary = towards(primary, away, (c) => contrast(on, c) >= 4.5)
  const base = { '--primary': primary, '--primary-2': mix(primary, away, 0.2), '--primary-3': mix(primary, ink, 0.15), '--on-primary': on, '--primary-glow': alpha(primary, 0.35) }
  const readable = (grounds: string[]) => (c: string) => grounds.every((g) => contrast(c, g) >= 4.5)
  // Light: soft and line are the accent over white; ink darkens towards the text colour.
  const lightSoft = mix(primary, white, 0.82)
  const lightInk = towards(primary, ink, readable([...accentGrounds.light, lightSoft]))
  // Dark: soft and line are see-through; ink lightens towards white, and must read on the soft tint over every surface.
  const darkSoftOver = accentGrounds.dark.map((g) => mix(g, primary, 0.14))
  const darkInk = towards(primary, white, readable([...accentGrounds.dark, ...darkSoftOver]))
  return {
    light: { ...base, '--primary-soft': lightSoft, '--primary-line': mix(primary, white, 0.5), '--primary-ink': lightInk, '--focus-ring': lightInk, '--assist-bg': mix(primary, white, 0.9) },
    dark: { ...base, '--primary-soft': alpha(primary, 0.14), '--primary-line': alpha(primary, 0.38), '--primary-ink': darkInk, '--focus-ring': darkInk, '--assist-bg': mix(accentGrounds.dark[0]!, primary, 0.1) },
  }
}

/**
 * Use a tenant's colour as the accent everywhere (Learner and Connect brand each tenant): setAccent('#2563eb').
 * It adds one <style> to <head> that outranks every look in tokens.css, so it holds in light and dark and in all
 * three styles. setAccent(null) goes back to amber. Pass the same colour to ThemeProvider's `accent` (or to
 * antTheme) so Ant's components match. Returns the values it set.
 */
/** accentTokens(), but a colour it can't read (rgb(), #rrggbbaa, a name) warns and keeps amber instead of crashing the page. */
function tryAccent(color: string): AccentTokens | null {
  try { return accentTokens(color) } catch (e) { console.warn(`${(e as Error).message}; keeping the default accent`); return null }
}

let ownDir = false
/**
 * The page's writing direction from a provider: sets dir on <html>, and when it goes back to undefined, removes the dir
 * this set (one the app set itself stays).
 */
export function applyDirection(direction: 'ltr' | 'rtl' | undefined, doc: Document = document) {
  if (direction) { doc.documentElement.dir = direction; ownDir = true }
  else if (ownDir) { doc.documentElement.removeAttribute('dir'); ownDir = false }
}

export function setAccent(color: string | null, doc: Document = document): AccentTokens | null {
  const id = 'ary-accent'
  doc.getElementById(id)?.remove()
  const t = color ? tryAccent(color) : null
  if (!t) return null
  const decl = (v: Record<string, string>) => Object.entries(v).map(([k, x]) => `${k}: ${x};`).join(' ')
  const el = doc.createElement('style')
  el.id = id
  // :root four times outranks the looks' selectors (three at most), so it wins wherever the sheet loads.
  el.textContent = `:root:root:root:root { ${decl(t.light)} }\n:root:root:root:root[data-mode="dark"] { ${decl(t.dark)} }\n`
    // Normal light's selected tab glows in the accent; Clay and Glass use their raised effect, dark a plain shadow.
    + `:root:root:root:root:not([data-style="clay"], [data-style="glass"], [data-mode="dark"]) { --active-shadow: 0 2px 8px ${alpha(t.light['--primary'], 0.18)}; }\n`
  doc.head.append(el)
  return t
}
