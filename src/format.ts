/** `info`: LMS's blue notes. `live`, `scheduled`, `soon`: a meeting's or webinar's time (Meetings' status map); `live` pulses. */
export type PillTone = 'success' | 'neutral' | 'warn' | 'danger' | 'brand' | 'info' | 'live' | 'scheduled' | 'soon'
/** StatusPill's solid colour for each tone. */
export const toneColor: Record<PillTone, string> = {
  success: 'var(--success)', neutral: 'var(--muted)', warn: 'var(--warning)', danger: 'var(--danger)', brand: 'var(--primary)',
  info: 'var(--tint-2-ink)', live: 'var(--danger)', scheduled: 'var(--primary)', soon: 'var(--warning)',
}

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * 24 * 3600], ['month', 30 * 24 * 3600], ['week', 7 * 24 * 3600], ['day', 24 * 3600], ['hour', 3600], ['minute', 60],
]

/** "3 days ago", "in 2 hours"; anything under 45 seconds is "now". */
export function relativeTime(date: Date, now: Date = new Date()): string {
  const diff = (date.getTime() - now.getTime()) / 1000
  const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' })
  if (Math.abs(diff) < 45) return rtf.format(0, 'second')
  const [unit, secs] = UNITS.find(([, s]) => Math.abs(diff) >= s) ?? ['minute', 60]
  return rtf.format(Math.round(diff / secs), unit)
}

/** "7 Dec 2026, 15:42" in the viewer's locale. */
export function exactDateTime(date: Date): string {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date)
}

/** Money in its own currency; never guesses a currency when none is given. "—" when there is no amount. */
export function money(amount: number | string | null | undefined, currency?: string | null): string {
  if (amount === null || amount === undefined || amount === '') return '—'
  const n = Number(amount)
  if (!Number.isFinite(n)) return '—'
  const plain = () => new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(n)
  if (!currency) return plain()
  const code = currency.toUpperCase()
  try {
    return new Intl.NumberFormat(undefined, { style: 'currency', currency: code }).format(n)
  } catch {
    return `${code} ${plain()}` // not an ISO code
  }
}

/** Up to two initials: "Asha Rao" → "AR", "asha@x.com" → "AX". */
export const initials = (name?: string | null) =>
  (name ?? '').split(/[\s@.]+/).filter(Boolean).slice(0, 2).map((p) => [...p][0]).join('').toUpperCase() || '?'

const TONES: Record<string, PillTone> = {
  green: 'success', success: 'success', lime: 'success',
  red: 'danger', error: 'danger', volcano: 'danger', danger: 'danger',
  orange: 'warn', gold: 'warn', warning: 'warn', yellow: 'warn', warn: 'warn',
  blue: 'brand', processing: 'brand', cyan: 'brand', geekblue: 'brand', purple: 'brand', magenta: 'brand', brand: 'brand',
}
/** For pages moving off <a-tag color="green">: Ant's colour names as StatusPill tones. */
export const tagTone = (color?: string | null): PillTone => TONES[color?.toLowerCase() ?? ''] ?? 'neutral'

/** A stored code in words: "pending_review" → "Pending review". */
export function humanize(code?: string | null): string {
  const words = (code ?? '').replace(/[_\s-]+/g, ' ').trim()
  return words ? words[0]!.toUpperCase() + words.slice(1).toLowerCase() : '—'
}

// All dark enough for white text, in both modes.
const PEOPLE = ['#3b6a8f', '#2b7a4b', '#946000', '#a8455a', '#7d4f7a', '#2a7570', '#b4501d', '#4f4840']
const hash = (s: string) => [...s].reduce((h, ch) => (h * 31 + ch.codePointAt(0)!) >>> 0, 0)
/** A person's own avatar colour. */
export const personColor = (name?: string | null) => PEOPLE[hash(name ?? '') % PEOPLE.length]!
/** One of the five cover tints (--tint-1…5), the same every time for the same key. */
export const tint = (key: string | number) => {
  const n = (hash(String(key).trim().toLowerCase()) % 5) + 1
  return { background: `var(--tint-${n})`, color: `var(--tint-${n}-ink)` }
}
/** 0–100, whole; null when there is no number. */
export const percent = (v?: number | null) => (Number.isFinite(v) ? Math.round(Math.min(100, Math.max(0, v!))) : null)
/** 9,999 in full, then 12K. */
export const compactCount = (n: number) => new Intl.NumberFormat(undefined, { notation: n >= 10000 ? 'compact' : 'standard' }).format(n)
/** null for empty and unreadable dates. */
export function toDate(v?: string | number | Date | null): Date | null {
  if (v === null || v === undefined || v === '') return null
  const d = new Date(v)
  return Number.isNaN(d.getTime()) ? null : d
}

export interface DistPart { label: string; value: number; color: string }
/** Parts that are more than zero, each with its share as "46%". */
export function distParts(parts: DistPart[]) {
  const shown = parts.filter((p) => p.value > 0)
  const total = shown.reduce((sum, p) => sum + p.value, 0)
  return shown.map((p) => ({ ...p, share: new Intl.NumberFormat(undefined, { style: 'percent' }).format(p.value / total) }))
}
