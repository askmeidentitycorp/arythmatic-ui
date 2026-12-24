/**
 * The one place colours come from: src/tokens/tokens.json. This writes
 *   src/css/tokens.css        the CSS variables, comments included
 *   src/tokens/generated.ts   the same values for what can't read CSS variables: Ant Design, ECharts, avatars
 * `npm run tokens` runs it, and `npm run build` runs it first. `--check` only says whether the files are up to date.
 * tests/tokens.test.ts imports the functions below, so the test and the build read the JSON the same way.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

// Not new URL(…, import.meta.url): Vite rewrites that pattern when the tests import this file.
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const at = (p) => join(root, p)
export const JSON_PATH = 'src/tokens/tokens.json'
export const CSS_PATH = 'src/css/tokens.css'
export const TS_PATH = 'src/tokens/generated.ts'

export const STYLES = ['normal', 'clay', 'glass']
export const MODES = ['light', 'dark']
/** The selector each look's block sits under. Clay and Glass dark also get Normal dark's values, then their light ones, as in the cascade. */
export const SELECTORS = {
  'normal-light': ':root',
  'normal-dark': ':root[data-mode="dark"]',
  'clay-light': ':root[data-style="clay"]',
  'clay-dark': ':root[data-style="clay"][data-mode="dark"]',
  'glass-light': ':root[data-style="glass"]',
  'glass-dark': ':root[data-style="glass"][data-mode="dark"]',
}

export const readJson = () => JSON.parse(readFileSync(at(JSON_PATH), 'utf8'))

/** The variables in a list of lines: strings are comments, objects are one CSS line each. */
const vars = (lines) => Object.fromEntries(lines.filter((l) => typeof l === 'object').flatMap((l) => Object.entries(l).filter(([k]) => k.startsWith('--'))))

/** A look's variables as the browser ends up with them, `var()`s still in. */
export function lookVars(json, style, mode) {
  const order = ['normal-light', ...(mode === 'dark' ? ['normal-dark'] : []), ...(style !== 'normal' ? [`${style}-light`] : []),
    ...(style !== 'normal' && mode === 'dark' ? [`${style}-dark`] : [])]
  return Object.assign(vars(json.shared), vars(json.scales), ...order.map((k) => vars(json.looks[k].tokens)))
}

/** The same with every var() replaced by its value. */
export function resolvedVars(json, style, mode) {
  const v = lookVars(json, style, mode)
  const get = (value, seen = []) => value.replace(/var\((--[\w-]+)\)/g, (_, name) => {
    if (seen.includes(name) || !(name in v)) throw new Error(`tokens.json: ${name} is missing or refers to itself`)
    return get(v[name], [...seen, name])
  })
  return Object.fromEntries(Object.entries(v).map(([k, value]) => [k, get(value)]))
}

/** "--primary" is the look's token, "14px" a number, anything else as written. */
const value = (look, spec) => {
  const v = typeof spec === 'string' && spec.startsWith('--') ? look[spec] : spec
  if (v === undefined) throw new Error(`tokens.json: no token ${spec}`)
  return /^-?[\d.]+px$/.test(v) ? parseFloat(v) : v
}
const pick = (look, map) => Object.fromEntries(Object.entries(map).filter(([k]) => !k.startsWith('$')).map(([k, spec]) => [k, value(look, spec)]))

/** `top` laid over the opaque `bottom`, as #rrggbb. Takes #rgb, #rrggbb and rgb(a). */
export function over(top, bottom) {
  const rgba = (c) => {
    c = c.trim()
    if (c.startsWith('#')) { const h = c.length === 4 ? [...c.slice(1)].map((x) => x + x).join('') : c.slice(1); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(1) }
    const p = c.match(/\(([^)]+)\)/)[1].split(/[\s,/]+/).filter(Boolean).map(Number)
    return [p[0], p[1], p[2], p[3] ?? 1]
  }
  const [r, g, b, a] = rgba(top)
  const [R, G, B] = rgba(bottom)
  return `#${[[r, R], [g, G], [b, B]].map(([x, y]) => Math.round(x * a + y * (1 - a)).toString(16).padStart(2, '0')).join('')}`
}

/** Everything generated.ts holds, as plain data. */
export function generatedData(json) {
  const look = (s, m) => resolvedVars(json, s, m)
  return {
    antLooks: Object.fromEntries(STYLES.map((s) => [s, Object.fromEntries(MODES.map((m) => [m, pick(look(s, m), json.ant.look)]))])),
    antShared: pick(look('normal', 'light'), json.ant.shared),
    chartColors: json.chart.series,
    chartInk: Object.fromEntries(MODES.map((m) => [m, { ...pick(look('normal', m), json.chart.ink), grid: json.chart.grid[m] }])),
    peopleColors: json.people.colors,
    accentText: pick(look('normal', 'light'), json.accent.text),
    accentGrounds: Object.fromEntries(MODES.map((m) => [m, [...new Set(STYLES.flatMap((s) => {
      const v = look(s, m)
      return json.accent.grounds.map((g) => over(v[g], v['--bg']))
    }))]])),
  }
}

// ---- Writing ----
const comment = (text, indent) => {
  const lines = text.split('\n')
  return lines.length === 1 ? `${indent}/* ${text} */` : `${indent}/* ${lines[0]}\n${lines.slice(1).map((l) => `${indent}   ${l}`).join('\n')} */`
}
const cssLines = (lines, indent = '  ') => lines.map((l) => {
  if (l === '') return ''
  if (typeof l === 'string') return comment(l, indent)
  const decl = Object.entries(l).filter(([k]) => k.startsWith('--')).map(([k, v]) => `${k}: ${v};`).join(' ')
  return `${indent}${decl}${l.$comment ? ` /* ${l.$comment} */` : ''}`
}).join('\n')

export function renderCss(json) {
  const head = ['/* ------------------------------------------------------------------ *',
    ...json.$comment.map((l) => ` * ${l}`.trimEnd()),
    ` * Generated from ${JSON_PATH} by scripts/build-tokens.mjs: change the JSON, then \`npm run tokens\`.`,
    ' * ------------------------------------------------------------------ */']
  const blocks = Object.entries(json.looks).map(([key, look]) => {
    const body = key === 'normal-light'
      ? [cssLines(json.shared), comment(`---- ${look.$comment} ----`, '  '), cssLines(look.tokens), '', comment(`---- ${json.scales[0]} ----`, '  '), cssLines(json.scales.slice(1))].join('\n')
      : cssLines(look.tokens)
    const title = key === 'normal-light' ? '' : `${comment(`---- ${look.$comment} ----`, '')}\n`
    return `${title}${SELECTORS[key]} {\n${body}\n}\n`
  })
  return `${head.join('\n')}\n${blocks.join('\n')}`
}

export function renderTs(json) {
  const d = generatedData(json)
  // Objects and lists that hold no others go on one line.
  const tidy = (v) => JSON.stringify(v, null, 2)
    .replace(/([{[])\n\s+([^{}[\]]*?)\n\s*([}\]])/g, (_, open, inner, close) => `${open} ${inner.split(/,\n\s+/).join(', ')} ${close}`)
    .replace(/"(\w+)": /g, '$1: ')
  const out = (name, v, doc) => `${doc ? `/** ${doc} */\n` : ''}export const ${name} = ${tidy(v)}\n`
  return [
    `// Generated from ${JSON_PATH} by scripts/build-tokens.mjs. Don't edit: change the JSON, then \`npm run tokens\`.`,
    '',
    out('antLooks', d.antLooks, "Each look's Ant Design values, for antTokens()."),
    out('antShared', d.antShared, json.ant.shared.$comment),
    out('chartColors', d.chartColors, json.chart.$comment),
    out('chartInk', d.chartInk, "Axis text, grid, tooltip and card colours for charts, from Normal's tokens."),
    out('peopleColors', d.peopleColors, json.people.$comment),
    out('accentText', d.accentText, 'The two text colours setAccent() picks --on-primary from.'),
    out('accentGrounds', d.accentGrounds, "Every look's surfaces, opaque, by mode: --primary-ink has to read on all of them."),
  ].join('\n')
}

/** What the files on disk should hold. */
export const outputs = (json = readJson()) => ({ [CSS_PATH]: renderCss(json), [TS_PATH]: renderTs(json) })

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes('--check')
  let stale = 0
  for (const [file, text] of Object.entries(outputs())) {
    const now = (() => { try { return readFileSync(at(file), 'utf8').replace(/\r\n/g, '\n') } catch { return '' } })()
    if (now === text) continue
    if (check) { console.error(`${file} is out of date: run npm run tokens`); stale++ } else { writeFileSync(at(file), text); console.log(`wrote ${file}`) }
  }
  process.exit(stale ? 1 : 0)
}
