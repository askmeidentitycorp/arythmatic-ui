// tokens.json is the one source of colour: tokens.css, Ant's values, the chart colours and the avatar colours are made from it.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, it } from 'vitest'
import { generatedData, outputs, readJson, resolvedVars } from '../scripts/build-tokens.mjs'
import { chartColors } from '../src/chartOption'
import { peopleColors } from '../src/tokens/generated'
import { antTheme, antTokens } from '../src/theme'
import { cssTokens, looks, norm } from './helpers'

const json = readJson()
const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]))

it('the generated files are up to date with tokens.json (run npm run tokens)', () => {
  for (const [file, text] of Object.entries(outputs(json))) expect(readFileSync(file, 'utf8').replace(/\r\n/g, '\n'), file).toBe(text)
})

it.each(looks)('every variable in tokens.css is the JSON value: %s, dark %s', (style, dark) => {
  const fromJson = resolvedVars(json, style, dark ? 'dark' : 'light')
  const fromCss = cssTokens(style, dark)
  expect(Object.keys(fromCss).sort()).toEqual(Object.keys(fromJson).sort())
  for (const [k, v] of Object.entries(fromJson)) expect(norm(fromCss[k]!), k).toBe(norm(v))
})

it.each(looks)("Ant's values are the look's tokens: %s, dark %s", (style, dark) => {
  const c = cssTokens(style, dark)
  const t = antTokens(style, dark) as Record<string, string | number>
  for (const [key, token] of Object.entries(json.ant.look)) {
    const v = c[token]!
    expect(t[key], `${key} = ${token}`).toEqual(/^[\d.]+px$/.test(v) ? parseFloat(v) : v)
  }
  // and they reach the ConfigProvider theme
  const theme = antTheme(style, dark, { defaultAlgorithm: 'd', darkAlgorithm: 'D' })
  expect(theme.token).toMatchObject({ colorPrimary: c['--primary'], colorText: c['--text'], colorTextSecondary: c['--text-2'], colorBorder: t.border, colorError: c['--danger'] })
})

it('chart and avatar colours are the JSON ones', () => {
  expect(chartColors).toEqual(json.chart.series)
  expect(peopleColors).toEqual(json.people.colors)
  expect(generatedData(json).chartColors).toEqual(json.chart.series)
})

it('no colour is typed by hand in the TypeScript outside tokens.json', () => {
  // The logo is artwork, and glass.ts draws a neutral displacement map: neither is a theme colour.
  const skip = ['generated.ts', 'logo.ts', 'glass.ts']
  for (const file of files('src').filter((f) => /\.(ts|tsx|vue)$/.test(f) && !skip.some((s) => f.endsWith(s)))) {
    const code = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '').replace(/<!--[\s\S]*?-->/g, '')
    expect(code.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b(?![\w-])|rgba?\(\s*\d/gi), file).toBeNull()
  }
})

it('every token is used by the library, or kept on purpose', () => {
  const names = [json.shared, json.scales, ...Object.values(json.looks).map((l) => l.tokens)].flat()
    .flatMap((l) => (typeof l === 'object' ? Object.keys(l).filter((k) => k.startsWith('--')) : []))
  const code = files('src').filter((f) => /\.(css|ts|tsx|vue)$/.test(f) && !/generated\.ts$/.test(f)).map((f) => readFileSync(f, 'utf8')).join('\n')
  const used = (n: string) => code.includes(`var(${n})`) || code.includes(`var(${n},`)
  // The scales are the vocabulary for everyone; the tints are picked by number (format.ts tint()); the rest are read by the
  // apps' own CSS (checked in Learner, Connect, Notes, Meetings, CRM and the LMS dashboard) or set by setAccent.
  const kept = [/^--(space|ary-text|ary-leading|weight|z|dur|ary-ease|bp)-/, /^--tint-\d(-ink)?$/, /^--(assist-bg|assist-border|dot-track|faint|mint|primary-3|primary-glow|ary-shadow-sm)$/]
  expect([...new Set(names)].filter((n) => !used(n) && !kept.some((k) => k.test(n)))).toEqual([])
})
