// svgIcon for Vue, and an entry for apps without Ant Design or vue-router.
import { mount } from '@vue/test-utils'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { expect, it } from 'vitest'
import * as core from '../src/core'
import * as main from '../src'
import * as shell from '../src/shell'

it('svgIcon is exported for Vue apps', () => {
  const Icon = main.svgIcon('<svg width="24" height="24"><path d="M0 0"/></svg>')
  const w = mount(Icon)
  expect(w.html()).toContain('width="1em"')
  expect(w.classes()).toEqual(expect.arrayContaining(['anticon', 'ary-icon']))
})

/** Every module `file` pulls in, following relative imports (and the script of .vue files). */
function graph(file: string, seen = new Set<string>()): Set<string> {
  if (seen.has(file)) return seen
  seen.add(file)
  const src = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
  for (const m of src.matchAll(/(?:import|export)[^'"]*?from\s+['"]([^'"]+)['"]|import\s+['"]([^'"]+)['"]/g)) {
    const spec = (m[1] ?? m[2])!
    if (!spec.startsWith('.')) { seen.add(spec); continue }
    const base = resolve(dirname(file), spec)
    const hit = [base, `${base}.ts`, `${base}.tsx`, join(base, 'index.ts')].find((p) => existsSync(p) && !readdirSafe(p))
    if (hit) graph(hit, seen)
  }
  return seen
}
const readdirSafe = (p: string) => { try { readdirSync(p); return true } catch { return false } }

it('@arythmatic/ui/core loads neither Ant Design nor vue-router', () => {
  const deps = [...graph(resolve('src/core.ts'))]
  expect(deps.filter((d) => /^(ant-design-vue|vue-router)/.test(d))).toEqual([])
  expect(deps.some((d) => d.endsWith('StatusTabs.vue'))).toBe(true) // it did follow the components
})

it('the main entry still has everything, so apps keep their imports', () => {
  for (const name of Object.keys(core)) expect(main, name).toHaveProperty(name)
  expect(main.AppShell).toBe(shell.AppShell)
  for (const name of ['ThemeProvider', 'DataTable', 'FilterBar', 'confirmDanger', 'labels', 'useTheme', 'svgIcon']) expect(main, name).toHaveProperty(name)
})

