import { createContext, use, useEffect, useLayoutEffect, useMemo, useState, type ComponentType, type ReactNode } from 'react'
import { syncGlass } from '../glass'
import { applyTheme, MODES, readTheme, saveTheme, STYLES, type ThemeChoice } from '../theme'
import { words } from '../words'

/** Words the components say on their own. In a translated app, `Object.assign(labels, {…})` before the first render. */
export const labels = { ...words }

export interface Theme extends ThemeChoice {
  dark: boolean
  set: (p: Partial<ThemeChoice>) => void
}
/** What a link is drawn with: Next's Link, or a plain <a>. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type LinkComponent = ComponentType<any> | 'a'

const ThemeContext = createContext<Theme>({ style: 'normal', mode: 'light', dark: false, set() {} })
const LinkContext = createContext<LinkComponent>('a')
export const useTheme = () => use(ThemeContext)
export const useLink = () => use(LinkContext)

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect
const DEFAULTS: ThemeChoice = { style: 'normal', mode: 'light' }

/**
 * Wrap the app in this once, in the root layout: <ThemeProvider storageKey="notes.theme" link={Link}>…</ThemeProvider>
 * `fixed`: always Normal, light, for pages customers see. The server renders Normal, light too; the no-flash script in the README covers the gap.
 */
export function ThemeProvider({ storageKey, defaults = DEFAULTS, fixed = false, link = 'a', children }: {
  storageKey: string; defaults?: ThemeChoice; fixed?: boolean; link?: LinkComponent; children: ReactNode
}) {
  const [choice, setChoice] = useState(defaults)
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
    applyTheme(style, dark)
    syncGlass(style === 'glass') // the lit rim and, in Chromium, the bending (glass.ts)
  }, [ready, style, dark])
  const theme = useMemo<Theme>(() => ({
    style, mode: choice.mode, dark,
    set(p) { const next = { ...choice, ...p }; setChoice(next); saveTheme(storageKey, next) },
  }), [choice, style, dark, storageKey])
  return <ThemeContext value={theme}><LinkContext value={link}>{children}</LinkContext></ThemeContext>
}

/** Style cards and a Light / Dark / System switch. AppShell has it in the sidebar; also fits a settings page. */
export function AppearancePicker() {
  const theme = useTheme()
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
