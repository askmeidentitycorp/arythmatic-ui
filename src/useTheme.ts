import { reactive } from 'vue'
import { readTheme, saveTheme, type ThemeChoice } from './theme'

const mq = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null

let key = 'ary.theme'
const theme = reactive({
  style: 'normal' as ThemeChoice['style'],
  mode: 'light' as ThemeChoice['mode'],
  systemDark: !!mq?.matches,
  get dark(): boolean { return this.mode === 'system' ? this.systemDark : this.mode === 'dark' },
  set(p: Partial<ThemeChoice>) {
    Object.assign(theme, p)
    saveTheme(key, theme)
  },
})
mq?.addEventListener('change', (e) => { theme.systemDark = e.matches })

/** Load the saved look. Call once in main.ts, before mounting, with the same key as the no-flash script in index.html. */
export function setupTheme(storageKey: string, defaults?: ThemeChoice) {
  key = storageKey
  Object.assign(theme, readTheme(key, defaults))
}

/** The person's look: `theme.style`, `theme.mode`, `theme.dark`, `theme.set({ mode: 'dark' })`. Works outside components too. */
export const useTheme = () => theme
