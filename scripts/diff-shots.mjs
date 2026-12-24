// Compares two folders of scripts/pages.mjs screenshots (main and the PR) and writes a diff image for each
// page and look that changed, plus a summary for the PR.
//   node scripts/diff-shots.mjs <before> <after> <out>
// It never fails the build: a change to a look is often the point of the PR. Reviewers look at the images.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import pixelmatch from 'pixelmatch'
import { PNG } from 'pngjs'

const [before, after, out] = process.argv.slice(2)
if (!before || !after || !out) throw new Error('usage: diff-shots.mjs <before> <after> <out>')
mkdirSync(out, { recursive: true })
const rows = []
for (const name of readdirSync(after).filter((f) => f.endsWith('.png'))) {
  if (!existsSync(join(before, name))) { rows.push(`| ${name} | new page |`); continue }
  const a = PNG.sync.read(readFileSync(join(before, name))), b = PNG.sync.read(readFileSync(join(after, name)))
  // Full-page shots change height when content moves: compare the shared area and say so.
  const w = Math.min(a.width, b.width), h = Math.min(a.height, b.height)
  const crop = (img) => { const c = new PNG({ width: w, height: h }); PNG.bitblt(img, c, 0, 0, w, h, 0, 0); return c }
  const diff = new PNG({ width: w, height: h })
  const changed = pixelmatch(crop(a).data, crop(b).data, diff.data, w, h, { threshold: 0.1 })
  const resized = a.height !== b.height || a.width !== b.width
  if (!changed && !resized) continue
  writeFileSync(join(out, name), PNG.sync.write(diff))
  rows.push(`| ${name} | ${((changed / (w * h)) * 100).toFixed(2)}% of pixels${resized ? `, size ${a.width}x${a.height} to ${b.width}x${b.height}` : ''} |`)
}
for (const name of readdirSync(before).filter((f) => f.endsWith('.png') && !existsSync(join(after, f))))
  rows.push(`| ${name} | page removed |`)
const summary = rows.length ? `| Screenshot | Change |\n|---|---|\n${rows.join('\n')}\n` : 'No visual change in any look.\n'
writeFileSync(join(out, 'summary.md'), summary)
console.log(summary)
