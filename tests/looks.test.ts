import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { GLASS_DEFAULTS, rimDisplacement } from '../src/glass'

const css = readFileSync('src/css/tokens.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
const block = (sel: string) => {
  const b = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].find(([, s]) => s!.trim() === sel)
  return Object.fromEntries([...(b?.[2] ?? '').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1]!, m[2]!.replace(/\s+/g, ' ').trim()]))
}

// The Figma file's Clay effects (Meetings mobile screens), one-to-one: Figma's shadow blur is CSS's blur radius.
it('Clay light uses the Figma values', () => {
  const c = block(':root[data-style="clay"]')
  expect(c['--fx-raised']).toBe('inset 0 -1px 2px rgba(0, 0, 0, .25), inset 0 2px 4px rgba(255, 255, 255, .35), 0 1px 2px rgba(0, 0, 0, .25)')
  expect(c['--fx-raised-accent']).toBe('inset 0 -1.25px 2.5px rgba(0, 0, 0, .25), inset 0 1.25px 3.75px rgba(255, 255, 255, .25), 0 1.25px 1.25px rgba(0, 0, 0, .30)')
  expect(c['--fx-avatar']).toBe('0 1px 2px rgba(0, 0, 0, .25), inset 0 -1px 2px rgba(0, 0, 0, .25), inset 0 1px 3px rgba(255, 255, 255, .25)')
})

it('Clay dark uses the Figma values', () => {
  expect(block(':root[data-style="clay"][data-mode="dark"]')['--fx-raised'])
    .toBe('inset 0 -1px 3px rgba(0, 0, 0, .30), inset 0 1px 3px rgba(255, 255, 255, .25), 0 1px 2px rgba(0, 0, 0, .25)')
})

it('Clay cards are flat: the effect is on the controls', () => {
  for (const sel of [':root[data-style="clay"]', ':root[data-style="clay"][data-mode="dark"]']) expect(block(sel)['--card-shadow']).toBe('none')
})

it('Normal has no control effects', () => {
  const n = block(':root')
  expect([n['--fx-raised'], n['--fx-raised-accent'], n['--fx-avatar']]).toEqual(['none', 'none', 'none'])
})

it('Glass has something behind it to bend', () => {
  for (const sel of [':root[data-style="glass"]', ':root[data-style="glass"][data-mode="dark"]']) expect(block(sel)['--bg-art']).toMatch(/gradient/)
})

it('the glass rim bends most near the edge and not at all on the flat top', () => {
  const d = [...rimDisplacement(20, GLASS_DEFAULTS)]
  const peak = d.indexOf(Math.max(...d))
  expect(peak).toBeLessThan(d.length / 3) // the steep outer part of the rim
  expect(d[d.length - 1]!).toBeCloseTo(0, 5)
  for (let i = peak + 1; i < d.length; i++) expect(d[i]!).toBeLessThanOrEqual(d[i - 1]! + 1e-6) // then it eases off
  expect(Math.max(...d)).toBeLessThan(GLASS_DEFAULTS.depth) // never moves the backdrop further than the glass is thick
})

it('more refraction bends more', () => {
  const low = rimDisplacement(20, { ...GLASS_DEFAULTS, refraction: 0.3 })
  const high = rimDisplacement(20, GLASS_DEFAULTS)
  expect(Math.max(...high)).toBeGreaterThan(Math.max(...low))
})
