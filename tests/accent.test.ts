// setAccent: a tenant's colour in place of amber, with text on it and in it still readable in every look.
import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { h } from 'vue'
import { ThemeProvider } from '../src'
import { accentTokens, antTheme, antTokens, setAccent } from '../src/theme'
import { contrast, cssTokens, grounds, looks, over } from './helpers'

const TENANTS = ['#2563eb', '#16a34a', '#ffaa00', '#e11d48', '#777777', '#0f172a', '#fde047']

afterEach(() => setAccent(null))

it.each(TENANTS)('%s: text on the accent and its hover is 4.5:1', (color) => {
  for (const t of Object.values(accentTokens(color))) {
    expect(contrast(t['--on-primary'], t['--primary']), 'on-primary on primary').toBeGreaterThanOrEqual(4.5)
    expect(contrast(t['--on-primary'], t['--primary-2']), 'on-primary on primary-2').toBeGreaterThanOrEqual(4.5)
  }
})

it.each(TENANTS)('%s: accent-coloured text is 4.5:1 on every surface of every look, and on its soft tint', (color) => {
  const t = accentTokens(color)
  for (const [style, dark] of looks) {
    const a = t[dark ? 'dark' : 'light']
    const c = cssTokens(style, dark)
    for (const [name, ground] of Object.entries(grounds(c))) {
      expect(contrast(a['--primary-ink'], ground), `${style} ${dark ? 'dark' : 'light'}: ink on ${name}`).toBeGreaterThanOrEqual(4.5)
      expect(contrast(a['--primary-ink'], over(a['--primary-soft'], ground)), `ink on soft over ${name}`).toBeGreaterThanOrEqual(4.5)
      expect(contrast(a['--focus-ring'], ground), `ring on ${name}`).toBeGreaterThanOrEqual(3)
    }
  }
})

it('keeps the colour the tenant gave when it already works, and picks the text colour by contrast', () => {
  expect(accentTokens('#2563eb').light['--primary']).toBe('#2563eb')
  expect(accentTokens('#2563eb').light['--on-primary']).toBe('#fff') // white on blue
  expect(accentTokens('#ffaa00').light['--on-primary']).toBe(cssTokens('normal', false)['--on-primary']) // dark on amber, as today
  expect(accentTokens('#16a34a').light['--on-primary']).toBe(cssTokens('normal', false)['--on-primary'])
  expect(accentTokens('#e11d48').light['--on-primary']).toBe('#fff')
  expect(accentTokens('#abc').light['--primary']).toBe('#aabbcc')
  expect(() => accentTokens('blue')).toThrow(/not a #rgb/)
})

it('puts it on the page above every look, and takes it off again', () => {
  const t = setAccent('#2563eb')!
  const style = document.getElementById('ary-accent')!
  expect(style.textContent).toContain(`--primary: #2563eb;`)
  expect(style.textContent).toContain(`--primary-ink: ${t.light['--primary-ink']};`)
  expect(style.textContent).toMatch(/:root:root:root:root\[data-mode="dark"\] \{[^}]*--primary-ink: /)
  setAccent('#16a34a')
  expect(document.querySelectorAll('#ary-accent')).toHaveLength(1)
  setAccent(null)
  expect(document.getElementById('ary-accent')).toBeNull()
})

it("Ant gets the tenant's colour too", () => {
  const ant = { defaultAlgorithm: 'd', darkAlgorithm: 'D' }
  const t = accentTokens('#2563eb')
  expect(antTheme('clay', true, ant, '#2563eb').token).toMatchObject({ colorPrimary: '#2563eb', colorLink: t.dark['--primary-ink'] })
  expect(antTheme('normal', false, ant).token.colorPrimary).toBe(cssTokens('normal', false)['--primary'])
})

beforeEach(() => { vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} })) })
it("ThemeProvider's accent prop sets it, and leaves an app's own setAccent alone when not given", async () => {
  setAccent('#e11d48')
  mount(ThemeProvider, { slots: { default: () => h('i') } })
  expect(document.getElementById('ary-accent')!.textContent).toContain('#e11d48')
  const w = mount(ThemeProvider, { props: { accent: '#16a34a' }, slots: { default: () => h('i') } })
  expect(document.getElementById('ary-accent')!.textContent).toContain('#16a34a')
  await w.setProps({ accent: null })
  expect(document.getElementById('ary-accent')).toBeNull()
})

it('a colour it cannot read warns and keeps amber instead of throwing', () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  expect(setAccent('rgb(37, 99, 235)')).toBeNull()
  expect(document.getElementById('ary-accent')).toBeNull()
  expect(antTheme('normal', false, { defaultAlgorithm: 'd', darkAlgorithm: 'D' }, '#2563ebff').token.colorPrimary).toBe(antTokens('normal', false).primary)
  expect(warn).toHaveBeenCalledTimes(2)
  warn.mockRestore()
})
