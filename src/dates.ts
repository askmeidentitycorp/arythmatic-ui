/** Dates without a time, as the date pickers show and read them, in the reader's locale. */

/** Midnight that day, local time. */
export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
export const sameDay = (a?: Date | null, b?: Date | null) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

const NUMERIC = { day: '2-digit', month: '2-digit', year: 'numeric', calendar: 'gregory' } as const
/** The order and separator of a numeric date in this locale: en-GB is day, month, year with "/". */
export function dateOrder(locale?: string) {
  const parts = new Intl.DateTimeFormat(locale, NUMERIC).formatToParts(new Date(2033, 10, 22))
  const order = parts.filter((p) => p.type === 'day' || p.type === 'month' || p.type === 'year').map((p) => p.type as 'day' | 'month' | 'year')
  return { order, separator: parts.find((p) => p.type === 'literal')?.value ?? '/' }
}

/** "24/12/2026" in en-GB, "12/24/2026" in en-US: numbers only, so people can type it back. */
export const formatDay = (d: Date | null | undefined, locale?: string) => (d ? new Intl.DateTimeFormat(locale, NUMERIC).format(d) : '')

/** What to type, as a hint: "DD/MM/YYYY". Pass `words` for other languages: { day: 'JJ', month: 'MM', year: 'AAAA' }. */
export function datePattern(locale?: string, words = { day: 'DD', month: 'MM', year: 'YYYY' }) {
  const { order, separator } = dateOrder(locale)
  return order.map((t) => words[t]).join(separator)
}

// The zero of each digit set a locale may show (Arabic-Indic, Persian, Devanagari, Bengali, Thai, Myanmar, full-width…)
const ZEROS = [0x660, 0x6f0, 0x7c0, 0x966, 0x9e6, 0xa66, 0xae6, 0xb66, 0xbe6, 0xc66, 0xce6, 0xd66, 0xde6, 0xe50, 0xed0, 0xf20, 0x1040, 0x1090, 0x17e0, 0x1810, 0x1946, 0x19d0, 0xa8d0, 0xa900, 0xa9d0, 0xaa50, 0xff10]
/** Digits from any of those sets as 0-9, so a date shown as ٢٤/١٢/٢٠٢٦ can be typed back. */
export const asciiDigits = (text: string) => text.replace(/\p{Nd}/gu, (c) => {
  const cp = c.codePointAt(0)!
  const zero = ZEROS.find((z) => cp >= z && cp <= z + 9)
  return zero === undefined ? c : String(cp - zero)
})

/** What someone typed, read in their locale's order, or as 2026-12-24. Null when it isn't a real day. */
export function parseDay(text: string, locale?: string): Date | null {
  const t = asciiDigits(text).trim()
  if (!t) return null
  const nums = t.split(/\D+/).filter(Boolean).map(Number)
  if (nums.length !== 3) return null
  const iso = /^\d{4}\D/.test(t)
  const order = iso ? ['year', 'month', 'day'] : dateOrder(locale).order
  const v = Object.fromEntries(order.map((k, i) => [k, nums[i]!])) as Record<'day' | 'month' | 'year', number>
  if (v.year < 100) v.year += 2000
  const d = new Date(v.year, v.month - 1, v.day)
  return d.getFullYear() === v.year && d.getMonth() === v.month - 1 && d.getDate() === v.day ? d : null
}

/** Whether a day is outside min and max (both included). */
export const outOfRange = (d: Date, min?: Date | null, max?: Date | null) =>
  (!!min && startOfDay(d) < startOfDay(min)) || (!!max && startOfDay(d) > startOfDay(max))

/** The first day of the week in this locale: 0 Sunday, 1 Monday. Monday where the browser doesn't say. */
export function weekStart(locale?: string): 0 | 1 | 2 | 3 | 4 | 5 | 6 {
  try {
    const loc = new Intl.Locale(locale ?? new Intl.DateTimeFormat().resolvedOptions().locale) as Intl.Locale & { getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number } }
    const first = (loc.getWeekInfo?.() ?? loc.weekInfo)?.firstDay
    return (first ? first % 7 : 1) as 0 | 1
  } catch {
    return 1
  }
}
