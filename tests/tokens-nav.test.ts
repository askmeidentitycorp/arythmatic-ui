import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

it('the CSS for these components uses only the theme variables', () => {
  const css = readFileSync('src/css/components.css', 'utf8').split('/* ---- navigation and data ---- */')[1]!
  expect(css).not.toMatch(/#[0-9a-f]{3,8}\b/i)
  expect(css).not.toMatch(/font-size:\s*\d+px/)
  expect(css).not.toMatch(/z-index:\s*\d/)
})
