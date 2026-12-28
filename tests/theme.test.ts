import { readFileSync } from 'node:fs'
import { beforeEach, expect, it } from 'vitest'
import { antTheme, antTokens, applyTheme, readTheme, saveTheme, toStyle } from '../src/theme'
import { contrast, cssTokens, grounds, looks, over } from './helpers'

it.each(looks)('text is readable (4.5:1): %s, dark %s', (style, dark) => {
  const c = cssTokens(style, dark)
  for (const text of ['--ink', '--text', '--text-2', '--muted', '--danger', '--primary-ink']) {
    for (const ground of ['--bg', '--surface-solid']) expect(contrast(c[text]!, c[ground]!), `${text} on ${ground}`).toBeGreaterThanOrEqual(4.5)
  }
  for (let n = 1; n <= 5; n++) expect(contrast(c[`--tint-${n}-ink`]!, c[`--tint-${n}`]!), `tint ${n}`).toBeGreaterThanOrEqual(4.5)
  expect(contrast(c['--on-primary']!, c['--primary']!)).toBeGreaterThanOrEqual(4.5)
})

it.each(looks)('muted text is 4.5:1 on every surface, --surface-3 included: %s, dark %s', (style, dark) => {
  const c = cssTokens(style, dark)
  for (const [name, ground] of Object.entries(grounds(c))) expect(contrast(over(c['--muted']!, c['--bg']!), ground), `--muted on ${name}`).toBeGreaterThanOrEqual(4.5)
})

// WCAG 1.4.11: the edge of a field has to be seen. Dividers stay light (--line, --line-strong); only fields use --line-input.
it.each(looks)('input borders are 3:1 on whatever the input sits on: %s, dark %s', (style, dark) => {
  const c = cssTokens(style, dark)
  for (const [name, ground] of Object.entries(grounds(c, ['--bg', '--surface', '--surface-solid', '--surface-raised', '--surface-2']))) {
    expect(contrast(over(c['--line-input']!, c['--bg']!), ground), `--line-input on ${name}`).toBeGreaterThanOrEqual(3)
  }
})

it('fields use --line-input, dividers don\'t', () => {
  const css = readFileSync('src/css/components.css', 'utf8')
  for (const field of ['.ary-input', '.ary-search', '.ary-editor']) expect(css).toMatch(new RegExp(`^\\${field} \\{[^}]*border: 1px solid var\\(--line-input\\)`, 'm'))
  expect(antTokens('normal', false).input).toBe(cssTokens('normal', false)['--line-input'])
  // Ant: only field components take it; the global border (buttons, tags, lists) stays a divider colour
  const theme = antTheme('normal', false, { defaultAlgorithm: 'd', darkAlgorithm: 'D' })
  expect(theme.token.colorBorder).toBe(cssTokens('normal', false)['--line-strong'])
  for (const name of ['Input', 'Select', 'DatePicker', 'Checkbox', 'Radio']) expect((theme.components as Record<string, { colorBorder?: string }>)[name]?.colorBorder, name).toBe(cssTokens('normal', false)['--line-input'])
  expect((theme.components as Record<string, { colorBorder?: string }>).Button?.colorBorder).toBeUndefined()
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

it("puts the app's own names on <html> too", () => {
  const el = document.documentElement
  applyTheme('clay', true, { darkClass: 'dark', lightClass: 'light', themeAttr: 'data-theme', styleAttr: 'data-visual-style' })
  expect([el.classList.contains('dark'), el.classList.contains('light'), el.dataset.theme, el.dataset.visualStyle]).toEqual([true, false, 'dark', 'clay'])
  applyTheme('normal', false, { darkClass: 'dark', lightClass: 'light', themeAttr: 'data-theme', styleAttr: 'data-visual-style', normalName: 'solid' })
  expect([el.classList.contains('dark'), el.classList.contains('light'), el.dataset.theme, el.dataset.visualStyle]).toEqual([false, true, 'light', 'solid'])
  // without options it leaves the app's names alone
  applyTheme('glass', true)
  expect([el.dataset.style, el.dataset.theme, el.classList.contains('dark')]).toEqual(['glass', 'light', false])
})

it("takes 'solid' as Normal, wherever a style comes in", () => {
  applyTheme('solid', false)
  expect(document.documentElement.dataset.style).toBe('normal')
  localStorage.setItem('k', '{"style":"solid","mode":"dark"}')
  expect(readTheme('k')).toEqual({ style: 'normal', mode: 'dark' })
  expect(readTheme('none', { style: 'solid', mode: 'light' })).toEqual({ style: 'normal', mode: 'light' })
  expect(toStyle('solid')).toBe('normal')
  expect(toStyle('neon')).toBeUndefined()
  expect(antTokens('solid', true)).toEqual(antTokens('normal', true))
})
