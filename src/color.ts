// Small colour sums for setAccent(): sRGB hex in and out, WCAG contrast. No framework.
type RGB = [number, number, number]

export function rgb(hex: string): RGB {
  const h = hex.trim().replace(/^#/, '')
  const full = h.length === 3 ? [...h].map((x) => x + x).join('') : h
  if (!/^[0-9a-f]{6}$/i.test(full)) throw new Error(`setAccent: "${hex}" is not a #rgb or #rrggbb colour`)
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as RGB
}
export const hex = (c: RGB) => `#${c.map((n) => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, '0')).join('')}`
/** `a` moved `t` of the way to `b` (0 = a, 1 = b). */
export const mix = (a: string, b: string, t: number) => { const [x, y] = [rgb(a), rgb(b)]; return hex(x.map((v, i) => v + (y[i]! - v) * t) as RGB) }
/** `color` at `alpha`, as rgba() for CSS. */
export const alpha = (color: string, a: number) => `rgba(${rgb(color).join(', ')}, ${a})`
const luminance = (c: string) => {
  const [r, g, b] = rgb(c).map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}
/** WCAG 2 contrast ratio of two opaque colours, 1 to 21. */
export const contrast = (a: string, b: string) => { const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m); return (x! + 0.05) / (y! + 0.05) }
/** The first colour on the way from `from` to `to` (in 2% steps) that `ok` accepts; `to` if none does. */
export function towards(from: string, to: string, ok: (c: string) => boolean) {
  for (let t = 0; t <= 1; t += 0.02) { const c = mix(from, to, t); if (ok(c)) return c }
  return to
}
