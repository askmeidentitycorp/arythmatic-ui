/** The command palette's searching, grouping, shortcut and recent-items logic, shared by the Vue and React palettes. */

export interface Command<Icon = unknown> {
  id: string
  label: string
  /** A second, quieter line */
  description?: string
  /** Heading it is listed under, e.g. "Go to", "Create" */
  group?: string
  /** Other words that find it: ['invoice', 'bill'] */
  keywords?: string[]
  /** Keys shown at the end, one per key: ['Ctrl', 'N']. Only shown: the app handles the shortcut itself. */
  shortcut?: string[]
  icon?: Icon
  disabled?: boolean
  onSelect: () => unknown
}
export interface CommandGroup<C> { id: string; label: string; items: C[] }

const norm = (s: string) => s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()

/** How well a text matches: whole start 4, a word's start 3, anywhere 2, the letters in order 1, else 0. */
export function textScore(text: string, query: string): number {
  const t = norm(text), q = norm(query.trim())
  if (!q) return 1
  if (t.startsWith(q)) return 4
  if (new RegExp(`(^|[^\\p{L}\\p{N}])${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'u').test(t)) return 3
  if (t.includes(q)) return 2
  let i = 0
  for (const ch of t) if (ch === q[i]) i++
  return i === q.length ? 1 : 0
}
/** The best match over a command's label (counted fully), keywords and description (counted less). */
export const commandScore = (c: Command, query: string) =>
  Math.max(textScore(c.label, query), ...(c.keywords ?? []).map((k) => textScore(k, query) * 0.9), c.description ? textScore(c.description, query) * 0.5 : 0)

/**
 * The commands to list, grouped. With no query: the recent ones first under `recentLabel`, then the rest in the order given.
 * With a query: only the matches, best first within each group; groups follow their best match. `filter: false` keeps the app's own order (server results).
 */
export function groupCommands<C extends Command>(commands: C[], query: string, opts: { recent?: string[]; recentLabel: string; otherLabel?: string; filter?: boolean }): CommandGroup<C>[] {
  const q = query.trim()
  const groups = new Map<string, { label: string; items: { c: C; s: number }[] }>()
  const add = (id: string, label: string, c: C, s: number) => {
    if (!groups.has(id)) groups.set(id, { label, items: [] })
    groups.get(id)!.items.push({ c, s })
  }
  const recent = !q ? (opts.recent ?? []).map((id) => commands.find((c) => c.id === id)).filter((c): c is C => !!c) : []
  for (const c of recent) add('recent', opts.recentLabel, c, 1)
  for (const c of commands) {
    if (recent.includes(c)) continue
    const s = q && opts.filter !== false ? commandScore(c, q) : 1
    if (s > 0) add(`g:${c.group ?? ''}`, c.group ?? opts.otherLabel ?? '', c, s)
  }
  const list = [...groups].map(([id, g]) => ({ id, label: g.label, best: Math.max(...g.items.map((x) => x.s)), items: q ? [...g.items].sort((a, b) => b.s - a.s) : g.items }))
  if (q && opts.filter !== false) list.sort((a, b) => b.best - a.best) // stable: ties keep their order
  return list.map((g) => ({ id: g.id, label: g.label, items: g.items.map((x) => x.c) }))
}

const isMac = () => typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
/**
 * Whether a key press is the shortcut: 'mod+k' (Cmd on a Mac, Ctrl elsewhere), 'ctrl+shift+p', '/'.
 * A shortcut without Ctrl, Cmd or Alt is ignored while typing in a field, so '/' still types a slash there.
 */
export function hotkeyMatches(e: KeyboardEvent, hotkey: string): boolean {
  const parts = hotkey.toLowerCase().split('+')
  const key = parts.pop()!
  const want = { ctrl: parts.includes('ctrl') || (parts.includes('mod') && !isMac()), meta: parts.includes('meta') || (parts.includes('mod') && isMac()), alt: parts.includes('alt'), shift: parts.includes('shift') }
  if (e.key?.toLowerCase() !== key && e.code?.toLowerCase() !== `key${key}`) return false
  if (e.ctrlKey !== want.ctrl || e.metaKey !== want.meta || e.altKey !== want.alt) return false
  if (want.shift !== e.shiftKey && key.length === 1 && /[a-z]/.test(key)) return false
  const plain = !want.ctrl && !want.meta && !want.alt
  const t = e.target as HTMLElement | null
  return !(plain && t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName)))
}
/** The shortcut as keys to show: 'mod+k' is ['⌘', 'K'] on a Mac, ['Ctrl', 'K'] elsewhere. */
export const hotkeyKeys = (hotkey: string) => hotkey.split('+').map((k) => {
  const l = k.toLowerCase()
  if (l === 'mod') return isMac() ? '⌘' : 'Ctrl'
  return ({ ctrl: 'Ctrl', meta: '⌘', alt: isMac() ? '⌥' : 'Alt', shift: '⇧' } as Record<string, string>)[l] ?? k.toUpperCase()
})

/** Recent command ids, newest first, kept in localStorage under the app's key. */
export function readRecent(key?: string): string[] {
  if (!key) return []
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? '[]')
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []
  } catch { return [] }
}
export function saveRecent(key: string | undefined, id: string, max = 5): string[] {
  const next = [id, ...readRecent(key).filter((x) => x !== id)].slice(0, max)
  if (key) try { localStorage.setItem(key, JSON.stringify(next)) } catch { /* private mode */ }
  return next
}

/** The next enabled row from `at`, moving by `step` (1, -1) or to an end ('first', 'last'); wraps round. -1 when none can be chosen. */
export function moveActive(items: { disabled?: boolean }[], at: number, step: 1 | -1 | 'first' | 'last'): number {
  const n = items.length
  if (!n) return -1
  const dir = step === 'first' ? 1 : step === 'last' ? -1 : step
  let i = step === 'first' || (at < 0 && dir === 1) ? -1 : step === 'last' || at < 0 ? n : at
  for (let k = 0; k < n; k++) {
    i = (i + dir + n) % n
    if (!items[i]!.disabled) return i
  }
  return -1
}
