import { reactive } from 'vue'
import { readTheme, saveTheme, toStyle, type ThemeChoice, type ThemeMode, type ThemeStyleName } from './theme'

const mq = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null

let key = 'ary.theme'
const theme = reactive({
  style: 'normal' as ThemeChoice['style'],
  mode: 'light' as ThemeMode,
  systemDark: !!mq?.matches,
  get dark(): boolean { return this.mode === 'system' ? this.systemDark : this.mode === 'dark' },
  /** 'solid' is taken as 'normal' */
  set(p: { style?: ThemeStyleName; mode?: ThemeMode }) {
    Object.assign(theme, p, p.style ? { style: toStyle(p.style) ?? 'normal' } : {})
    saveTheme(key, theme)
  },
})
mq?.addEventListener('change', (e) => { theme.systemDark = e.matches })

/** Load the saved look. Call once in main.ts, before mounting, with the same key as the no-flash script in index.html. */
export function setupTheme(storageKey: string, defaults?: { style: ThemeStyleName; mode: ThemeMode }) {
  key = storageKey
  Object.assign(theme, readTheme(key, defaults))
}

/** The person's look: `theme.style`, `theme.mode`, `theme.dark`, `theme.set({ mode: 'dark' })`. Works outside components too. */
export const useTheme = () => theme
