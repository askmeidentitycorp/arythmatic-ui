// Shared by the tests: tokens.css read the way the browser cascades it, and WCAG contrast that understands rgba.
import { readFileSync } from 'node:fs'

const css = readFileSync('src/css/tokens.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
export const blocks = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, sel, body]) => ({
  sel: sel!.trim(), vars: Object.fromEntries([...body!.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1]!, m[2]!.replace(/\s+/g, ' ').trim()])),
}))

/** The variables a style and mode end up with, in the cascade's order, var()s replaced. */
export function cssTokens(style: string, dark: boolean): Record<string, string> {
  const want = [':root', ...(dark ? [':root[data-mode="dark"]'] : []), ...(style === 'normal' ? [] : [`:root[data-style="${style}"]`]),
    ...(dark && style !== 'normal' ? [`:root[data-style="${style}"][data-mode="dark"]`] : [])]
  const v: Record<string, string> = Object.assign({}, ...want.map((s) => blocks.find((b) => b.sel === s)?.vars))
  const get = (x: string): string => x.replace(/var\((--[\w-]+)\)/g, (_, n: string) => get(v[n]!))
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, get(x)]))
}

export const STYLE_NAMES = ['normal', 'clay', 'glass'] as const
export const looks = STYLE_NAMES.flatMap((s) => [false, true].map((dark) => [s, dark] as const))

/** #fff and rgba(255, 255, 255, 0.5) written the same way. */
export const norm = (v: string) => v.toLowerCase().replace(/\s+/g, '').replace(/([(,])0\./g, '$1.')

type RGBA = [number, number, number, number]
export function parseColor(c: string): RGBA {
  const s = c.trim().toLowerCase()
  if (s.startsWith('#')) {
    const h = s.length === 4 ? [...s.slice(1)].map((x) => x + x).join('') : s.slice(1)
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), 1]
  }
  const m = s.match(/rgba?\(([^)]+)\)/)
  if (!m) throw new Error(`not a colour: ${c}`)
  const [r, g, b, a = 1] = m[1]!.split(/[\s,/]+/).filter(Boolean).map(Number)
  return [r!, g!, b!, a]
}
/** `top` laid over an opaque `bottom`. */
export function over(top: string, bottom: string): string {
  const [r, g, b, a] = parseColor(top)
  const [R, G, B] = parseColor(bottom)
  const mix = (x: number, y: number) => Math.round(x * a + y * (1 - a))
  return `#${[mix(r, R), mix(g, G), mix(b, B)].map((n) => n.toString(16).padStart(2, '0')).join('')}`
}
const lum = (c: string) => {
  const [r, g, b] = parseColor(c).slice(0, 3).map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}
/** WCAG contrast of two opaque colours. */
export const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x! + 0.05) / (y! + 0.05) }

/** The surfaces things sit on in a look, made opaque over the page background. */
export const SURFACES = ['--bg', '--surface', '--surface-solid', '--surface-raised', '--surface-2', '--surface-3', '--hover', '--row-hover', '--sidebar-bg', '--active-bg', '--tile-bg']
export function grounds(c: Record<string, string>, names = SURFACES): Record<string, string> {
  return Object.fromEntries(names.map((n) => [n, n === '--bg' ? c['--bg']! : over(c[n]!, c['--bg']!)]))
}
