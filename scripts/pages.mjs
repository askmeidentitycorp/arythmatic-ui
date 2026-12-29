// Every playground page, in all six looks: a screenshot of each, and an axe accessibility check.
//   node scripts/pages.mjs [--out shots] [--port 5390] [--browser chromium] [--no-axe]
// Pages are found by following the playground's own nav links, so a new playground page is checked without
// changing this file. Fails (exit 1) on a serious or critical axe issue or an error on the page.
// CI runs it on the PR and on main, then scripts/diff-shots.mjs shows what the change did to each look.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import AxeBuilder from '@axe-core/playwright'
import playwright from 'playwright'
import { createServer } from 'vite'

const { values: arg } = parseArgs({ options: {
  out: { type: 'string', default: 'shots' }, port: { type: 'string', default: '5390' },
  browser: { type: 'string', default: 'chromium' }, 'no-axe': { type: 'boolean', default: false },
} })
const LOOKS = ['normal', 'clay', 'glass'].flatMap((style) => ['light', 'dark'].map((mode) => ({ style, mode })))
const ENTRIES = ['/', '/react.html'] // the Vue playground and the React one

const server = await createServer({ configFile: 'vite.config.ts', root: 'playground', logLevel: 'warn',
  server: { port: Number(arg.port), strictPort: true, host: 'localhost' } })
await server.listen()
const base = `http://localhost:${arg.port}`
const browser = await playwright[arg.browser].launch()
mkdirSync(arg.out, { recursive: true })
const report = { pages: [], axe: [], errors: [] }

try {
  // Find the pages once, in Normal light.
  const probe = await browser.newPage()
  const pages = []
  for (const entry of ENTRIES) {
    await probe.goto(base + entry)
    await probe.waitForLoadState('networkidle')
    const hashes = await probe.$$eval('a[href^="#/"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))])
    for (const h of hashes.length ? hashes : ['#/']) pages.push(entry + h)
  }
  await probe.close()
  report.pages = [...new Set(pages)]

  for (const look of LOOKS) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 }, reducedMotion: 'reduce' })
    await ctx.addInitScript((t) => localStorage.setItem('ary-ui.theme', JSON.stringify(t)), look)
    const page = await ctx.newPage()
    page.on('pageerror', (e) => report.errors.push({ look, url: page.url(), message: e.message }))
    for (const path of report.pages) {
      await page.goto(base + path)
      await page.waitForLoadState('networkidle')
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(300) // the glass maps are drawn after layout
      const name = `${look.style}-${look.mode}${path.replace(/[^a-z0-9]+/gi, '-').replace(/-$/, '')}.png`
      await page.screenshot({ path: join(arg.out, name), fullPage: true })
      if (!arg['no-axe']) {
        const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
        for (const v of violations.filter((x) => x.impact === 'serious' || x.impact === 'critical'))
          report.axe.push({ look, path, id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 5).map((n) => n.target.join(' ')) })
      }
    }
    await ctx.close()
  }
} finally {
  await browser.close()
  await server.close()
}

// Known issues: printed on every run but not failing it, so the check is a signal from its first run. Each names the
// page, the axe rule and where it gets fixed; take an entry out in the PR that fixes it (the run says when one is gone).
const KNOWN = [
  { path: '/', id: 'aria-conditional-attr', why: "Ant's aria-checked=\"mixed\" on the native Select all box; fixed by the feedback PR" },
  { path: '/forms', id: 'aria-required-attr', why: "Ant Switch and Select without a name; fixed by Field/SelectField in the overlays-forms PR" },
  { path: '/forms', id: 'aria-valid-attr-value', why: 'Ant Select inside a label-only FormItem; fixed in the overlays-forms PR' },
  { path: '/forms', id: 'button-name', why: 'Ant Switch without a name; fixed in the overlays-forms PR' },
  { path: '/forms', id: 'label', why: 'Ant Select inputs without a label; fixed in the overlays-forms PR' },
]
const isKnown = (a) => KNOWN.some((k) => a.path.replace(/^\/?#/, '') === k.path && a.id === k.id)
report.known = report.axe.filter(isKnown)
report.axe = report.axe.filter((a) => !isKnown(a))
const gone = KNOWN.filter((k) => !report.known.some((a) => a.path.replace(/^\/?#/, '') === k.path && a.id === k.id))

writeFileSync(join(arg.out, 'report.json'), JSON.stringify(report, null, 2))
console.log(`${report.pages.length} pages x ${LOOKS.length} looks in ${arg.browser}: ${report.axe.length} serious or critical axe issues, ${report.errors.length} page errors`)
for (const a of report.axe) console.log(`  axe ${a.impact} ${a.id} on ${a.path} (${a.look.style} ${a.look.mode}): ${a.help}\n    ${a.nodes.join('\n    ')}`)
for (const e of report.errors) console.log(`  error on ${e.url} (${e.look.style} ${e.look.mode}): ${e.message}`)
if (report.known.length) console.log(`${report.known.length} known axe issues (not failing): ${[...new Set(report.known.map((a) => `${a.id} on ${a.path}`))].join(', ')}`)
for (const k of gone) console.log(`  known issue gone, take it out of KNOWN in scripts/pages.mjs: ${k.id} on ${k.path}`)
process.exitCode = report.axe.length || report.errors.length ? 1 : 0
