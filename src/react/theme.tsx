import { createContext, use, useEffect, useLayoutEffect, useMemo, useState, type ComponentType, type ReactNode } from 'react'
import { syncGlass } from '../glass'
import { applyTheme, MODES, readTheme, saveTheme, setAccent, STYLES, toStyle, type ThemeAttrs, type ThemeChoice, type ThemeMode, type ThemeStyleName } from '../theme'
import { words, type Direction, type Labels } from '../words'

/** Words the components say on their own, in English. Give ThemeProvider `messages` to change them; `Object.assign(labels, {…})` before the first render still works. */
export const labels = { ...words }

export interface Theme extends ThemeChoice {
  dark: boolean
  /** 'solid' is taken as 'normal' */
  set: (p: { style?: ThemeStyleName; mode?: ThemeMode }) => void
}
/** What a link is drawn with: Next's Link, or a plain <a>. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type LinkComponent = ComponentType<any> | 'a'

const ThemeContext = createContext<Theme>({ style: 'normal', mode: 'light', dark: false, set() {} })
const LinkContext = createContext<LinkComponent>('a')
const MessagesContext = createContext<Partial<Labels>>({})
const DirectionContext = createContext<Direction | undefined>(undefined)
export const useTheme = () => use(ThemeContext)
export const useLink = () => use(LinkContext)
/** The words for a component: the nearest provided `messages`, else `labels`. */
export function useLabels(): Labels {
  const given = use(MessagesContext)
  return useMemo(() => ({ ...labels, ...given }), [given])
}
export const useDirection = () => use(DirectionContext)

/** Words for one part of the app, over those above it: <MessagesProvider messages={{ retry: t('retry') }}>…</MessagesProvider> */
export function MessagesProvider({ messages, children }: { messages: Partial<Labels>; children: ReactNode }) {
  const above = use(MessagesContext)
  const merged = useMemo(() => ({ ...above, ...messages }), [above, messages])
  return <MessagesContext value={merged}>{children}</MessagesContext>
}

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect
const DEFAULTS: ThemeChoice = { style: 'normal', mode: 'light' }

/**
 * Wrap the app in this once, in the root layout: <ThemeProvider storageKey="notes.theme" link={Link}>…</ThemeProvider>
 * `fixed`: always Normal, light, for pages customers see. The server renders Normal, light too; the no-flash script in the README covers the gap.
 * `darkClass`, `lightClass`, `themeAttr`, `styleAttr`, `normalName`: also put the look on <html> under the app's own names,
 * so its CSS keeps working (ThemeAttrs in theme.ts): <ThemeProvider storageKey="connect.theme" themeAttr="data-theme">
 * `messages`: the components' words in the app's language, over `labels`. `direction`: 'rtl' sets dir on <html> and mirrors the shell.
 * `accent`: a tenant's colour in place of amber (setAccent in theme.ts); null goes back to amber.
 */
export function ThemeProvider({ storageKey, defaults = DEFAULTS, fixed = false, link = 'a', children, messages, direction, accent, darkClass, lightClass, themeAttr, styleAttr, normalName }: {
  storageKey: string; defaults?: { style: ThemeStyleName; mode: ThemeMode }; fixed?: boolean; link?: LinkComponent; children: ReactNode
  messages?: Partial<Labels>; direction?: Direction; accent?: string | null
} & ThemeAttrs) {
  const [choice, setChoice] = useState<ThemeChoice>(() => ({ style: toStyle(defaults.style) ?? 'normal', mode: defaults.mode }))
  const [systemDark, setSystemDark] = useState(false)
  const [ready, setReady] = useState(false)
  useBrowserLayoutEffect(() => {
    setChoice(readTheme(storageKey, defaults))
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    setSystemDark(mq.matches)
    setReady(true)
    const follow = (e: MediaQueryListEvent) => setSystemDark(e.matches)
    mq.addEventListener('change', follow)
    return () => mq.removeEventListener('change', follow)
    // Only the key matters: `defaults` is often a new object each render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey])
  const style = fixed ? 'normal' : choice.style
  const dark = !fixed && (choice.mode === 'system' ? systemDark : choice.mode === 'dark')
  // Not before the saved choice is read, or the first paint would undo the no-flash script.
  useBrowserLayoutEffect(() => {
    if (!ready) return
    applyTheme(style, dark, { darkClass, lightClass, themeAttr, styleAttr, normalName })
    syncGlass(style === 'glass') // the lit rim and, in Chromium, the bending (glass.ts)
  }, [ready, style, dark, darkClass, lightClass, themeAttr, styleAttr, normalName])
  useBrowserLayoutEffect(() => { if (direction) document.documentElement.dir = direction }, [direction])
  // Only when given: an app may call setAccent() itself.
  useBrowserLayoutEffect(() => { if (accent !== undefined) setAccent(accent) }, [accent])
  const theme = useMemo<Theme>(() => ({
    style, mode: choice.mode, dark,
    set(p) {
      const next = { style: toStyle(p.style) ?? choice.style, mode: p.mode ?? choice.mode }
      setChoice(next)
      saveTheme(storageKey, next)
    },
  }), [choice, style, dark, storageKey])
  const page = <ThemeContext value={theme}><LinkContext value={link}><DirectionContext value={direction}>{children}</DirectionContext></LinkContext></ThemeContext>
  // Always the same root, so translations that arrive after the first render don't remount the app.
  return <MessagesProvider messages={messages ?? NO_MESSAGES}>{page}</MessagesProvider>
}

const NO_MESSAGES = {}

/** Style cards and a Light / Dark / System switch. AppShell has it in the sidebar; also fits a settings page. */
export function AppearancePicker() {
  const theme = useTheme()
  const labels = useLabels()
  return (
    <div className="ary-appearance">
      <strong className="ary-appearance__title">{labels.appearance}</strong>
      <div className="ary-appearance__styles">
        {STYLES.map((s) => (
          <button key={s.value} type="button" className={`ary-appearance__card${theme.style === s.value ? ' on' : ''}`} aria-pressed={theme.style === s.value} onClick={() => theme.set({ style: s.value })}>
            <span className={`ary-appearance__swatch ${s.value} ${theme.dark ? 'd' : 'l'}`}><i /><i /><i /></span>{labels[s.value]}
          </button>
        ))}
      </div>
      <div className="ary-segmented" role="group" aria-label={labels.appearance}>
        {MODES.map((m) => <button key={m.value} type="button" aria-pressed={theme.mode === m.value} onClick={() => theme.set({ mode: m.value })}>{labels[m.value]}</button>)}
      </div>
    </div>
  )
}
