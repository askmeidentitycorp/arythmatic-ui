// components.css takes sizes, layers and timings from the scales in tokens.css, so they stay in step across components.
import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

const css = readFileSync('src/css/components.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')

it('no font size, layer or transition time is typed in: use --ary-text-*, --z-*, --dur-*', () => {
  expect(css.match(/font-size:\s*\d+(\.\d+)?px/g)).toBeNull()
  expect(css.match(/z-index:\s*-?\d+/g)).toBeNull()
  expect(css.match(/transition(-duration)?:[^;}]*\d*\.?\d+m?s\b/g)).toBeNull()
})

it('spacing comes from --space-*', () => {
  const spacing = [...css.matchAll(/(?:^|[\s;{])((?:gap|row-gap|column-gap|padding|margin)(?:-[a-z-]+)?)\s*:\s*([^;}]+)/g)]
    .filter(([, , value]) => /\d+px/.test(value!)).map(([, prop, value]) => `${prop}: ${value!.trim()}`)
  // The one hairline left: the gap between DistBar's parts
  expect(spacing).toEqual(['gap: 2px'])
})
