import { beforeEach, expect, it } from 'vitest'
import { applyTheme, readTheme, saveTheme } from '../src/theme'
import { contrast, cssTokens, looks } from './helpers'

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
