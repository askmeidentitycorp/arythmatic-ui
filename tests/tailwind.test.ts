// react.css sits beside Tailwind 4, whose theme variables live in @layer theme. Ours are unlayered, so a shared name
// would win and resize Tailwind's utilities (text-sm, rounded-sm, ease-out…). None of Tailwind's names may be ours.
import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

const sizes = (pre: string, names: string[]) => names.map((n) => `--${pre}-${n}`)
// Tailwind 4's default theme, the families near ours (tailwindcss/theme.css)
const TAILWIND = [
  ...sizes('text', ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl', '8xl', '9xl']),
  ...sizes('leading', ['none', 'tight', 'snug', 'normal', 'relaxed', 'loose']),
  ...sizes('ease', ['in', 'out', 'in-out']),
  ...sizes('radius', ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl']),
  ...sizes('shadow', ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl']),
  ...sizes('font', ['sans', 'serif', 'mono']),
  ...sizes('font-weight', ['thin', 'light', 'normal', 'medium', 'semibold', 'bold']),
  ...sizes('tracking', ['tight', 'normal', 'wide']),
  ...sizes('breakpoint', ['sm', 'md', 'lg', 'xl']),
  '--spacing',
]

it("no library variable has a Tailwind 4 theme variable's name", () => {
  const ours = new Set([...readFileSync('src/css/tokens.css', 'utf8').matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]))
  expect(TAILWIND.filter((n) => ours.has(n))).toEqual([])
})
