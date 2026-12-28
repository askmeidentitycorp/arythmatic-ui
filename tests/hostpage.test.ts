// The library's CSS must not change an app's own page: only base.css (opt-in, and in style.css) may.
import { readFileSync } from 'node:fs'
import { afterEach, expect, it } from 'vitest'

const read = (name: string) => readFileSync(`src/css/${name}.css`, 'utf8')
/** What each published stylesheet holds (vite.config.ts), without the fonts' @font-face rules, which style nothing. */
const SHEETS = {
  'react.css': ['tokens', 'components'],
  'scoped.css': ['tokens', 'ant', 'components'],
  'tokens.css': ['tokens'],
}

/** Every style rule as [selector, body], @media unwrapped, @keyframes left out. */
function rules(css: string): [string, string][] {
  const out: [string, string][] = []
  const src = css.replace(/\/\*[\s\S]*?\*\//g, '')
  let i = 0
  while (i < src.length) {
    const open = src.indexOf('{', i)
    if (open < 0) break
    const head = src.slice(i, open).trim()
    let depth = 1, j = open + 1
    while (depth && j < src.length) { if (src[j] === '{') depth++; else if (src[j] === '}') depth--; j++ }
    const body = src.slice(open + 1, j - 1)
    if (head.startsWith('@media') || head.startsWith('@supports')) out.push(...rules(body))
    else if (!head.startsWith('@')) out.push([head, body])
    i = j
  }
  return out
}
/** "a, :is(b, c)" → ["a", ":is(b, c)"] */
const split = (sel: string) => {
  const parts: string[] = []
  let depth = 0, start = 0
  for (let k = 0; k < sel.length; k++) {
    if (sel[k] === '(') depth++
    else if (sel[k] === ')') depth--
    else if (sel[k] === ',' && !depth) { parts.push(sel.slice(start, k)); start = k + 1 }
  }
  return [...parts, sel.slice(start)].map((s) => s.trim())
}
const OURS = /\.ary-|\.ant-|ary-tutor|\[data-ary-|\[class[\^*]="\s?(ary|ant)-"\]/

it.each(Object.entries(SHEETS))('%s styles only the library and Ant, never the page', (_, files) => {
  for (const file of files) for (const [sel, body] of rules(read(file))) {
    const onlyVariables = body.split(';').every((d) => !d.trim() || d.trim().startsWith('--'))
    for (const s of split(sel)) {
      if (s.startsWith(':root') && onlyVariables) continue // the tokens themselves
      expect(s, `${file}.css: ${s}`).toMatch(OURS)
    }
  }
})

it('base.css is where the page defaults went', () => {
  const sels = rules(read('base')).flatMap(([s]) => split(s))
  expect(sels).toEqual(expect.arrayContaining(['::selection', 'body', 'h1', '*']))
  // and the shell no longer switches off transitions for everything inside it
  expect(read('components')).not.toMatch(/\.ary-shell \*/)
})

// The same, the way a browser sees it: a plain page's computed styles don't move.
const PROPS = ['margin-top', 'font-family', 'font-size', 'color', 'background-color', 'transition-duration', 'animation-duration', 'text-wrap']
const plainPage = () => {
  document.body.innerHTML = '<h1>Title</h1><p class="note">Text <a href="#">link</a></p><button>Go</button><input><ul><li>one</li></ul>'
  return ['body', 'h1', 'p', 'a', 'button', 'input', 'li'].map((sel) => {
    const cs = getComputedStyle(document.querySelector(sel)!)
    return [sel, Object.fromEntries(PROPS.map((p) => [p, cs.getPropertyValue(p)]))]
  })
}
const withCss = (css: string) => {
  const style = document.createElement('style')
  style.textContent = css
  document.head.append(style)
  return plainPage()
}
afterEach(() => { document.head.innerHTML = ''; document.body.innerHTML = '' })

it.each(Object.entries(SHEETS))("a plain page looks the same with %s", (_, files) => {
  const before = plainPage()
  expect(withCss(files.map(read).join('\n'))).toEqual(before)
})

it('…and base.css does change it, so the check above can see a change', () => {
  const before = plainPage()
  expect(withCss(read('tokens') + read('base'))).not.toEqual(before)
})
