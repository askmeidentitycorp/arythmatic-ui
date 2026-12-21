import { readFileSync } from 'node:fs'
import { beforeEach, expect, it } from 'vitest'
import { antTokens, applyTheme, readTheme, saveTheme, STYLES } from '../src/theme'

const css = readFileSync('src/css/tokens.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
const blocks = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, sel, body]) => ({
  sel: sel!.trim(), vars: Object.fromEntries([...body!.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1]!, m[2]!.trim()])),
}))
/** The variables a style and mode end up with, in the cascade's order. */
function cssTokens(style: string, dark: boolean): Record<string, string> {
  const want = [':root', ...(dark ? [':root[data-mode="dark"]'] : []), `:root[data-style="${style}"]`, ...(dark ? [`:root[data-style="${style}"][data-mode="dark"]`] : [])]
  return Object.assign({}, ...want.map((s) => blocks.find((b) => b.sel === s)?.vars))
}
/** #fff and rgba(255, 255, 255, 0.5) written the same way. */
const norm = (v: string) => v.toLowerCase().replace(/\s+/g, '').replace(/([(,])0\./g, '$1.')

const looks = STYLES.flatMap((s) => [false, true].map((dark) => [s.value, dark] as const))

it.each(looks)('Ant tokens agree with tokens.css: %s, dark %s', (style, dark) => {
  const t = antTokens(style, dark)
  const c = cssTokens(style, dark)
  expect([t.primary, t.layout, t.container, t.border, t.border2, t.text].map(norm))
    .toEqual([c['--primary'], c['--bg'], c['--surface'], c['--line-strong'], c['--line'], c['--text']].map((v) => norm(v!)))
  expect(`${t.radiusLG}px`).toBe(c['--radius'])
})

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}
const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x! + 0.05) / (y! + 0.05) }

it.each(looks)('text is readable (4.5:1): %s, dark %s', (style, dark) => {
  const c = cssTokens(style, dark)
  for (const text of ['--ink', '--text', '--text-2', '--muted', '--danger', '--primary-ink']) {
    for (const ground of ['--bg', '--surface-solid']) expect(contrast(c[text]!, c[ground]!), `${text} on ${ground}`).toBeGreaterThanOrEqual(4.5)
  }
  for (let n = 1; n <= 5; n++) expect(contrast(c[`--tint-${n}-ink`]!, c[`--tint-${n}`]!), `tint ${n}`).toBeGreaterThanOrEqual(4.5)
  expect(contrast(c['--on-primary']!, c['--primary']!)).toBeGreaterThanOrEqual(4.5)
})

beforeEach(() => localStorage.clear())

it('remembers a choice and ignores a broken one', () => {
  saveTheme('k', { style: 'clay', mode: 'dark' })
  expect(readTheme('k')).toEqual({ style: 'clay', mode: 'dark' })
  localStorage.setItem('k', '{"style":"neon","mode":"dark"}')
  expect(readTheme('k')).toEqual({ style: 'normal', mode: 'dark' })
  for (const bad of ['null', '{oops']) {
    localStorage.setItem('k', bad)
    expect(readTheme('k', { style: 'normal', mode: 'system' })).toEqual({ style: 'normal', mode: 'system' })
  }
})

it('puts the look on <html>', () => {
  applyTheme('glass', true)
  expect({ ...document.documentElement.dataset }).toEqual({ style: 'glass', mode: 'dark' })
  expect(document.documentElement.style.colorScheme).toBe('dark')
})
