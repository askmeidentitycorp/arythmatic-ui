import { flushPromises, mount } from '@vue/test-utils'
import { Editor } from '@tiptap/core'
import { readFileSync } from 'node:fs'
import { afterEach, expect, it, vi } from 'vitest'
import { DistBar, distParts, EntityCard, percent } from '../src'
import { chartOption, type ChartProps } from '../src/chartOption'
import { RichTextEditor } from '../src/editor'
import { applyImage, applyLink, currentBlock, editorExtensions, editorHtml, fullUrl, setBlock } from '../src/editorTools'

afterEach(() => { document.body.innerHTML = '' })
const open = (content: string) => new Editor({ extensions: editorExtensions(), content })

it('EntityCard falls back to initials when the picture fails, and ticks', async () => {
  const w = mount(EntityCard, { props: { title: 'Zero Trust', image: 'x.png', selectable: true, meta: ['14 lessons', null, 'Self-paced'] } })
  expect(w.find('.ary-card__initials').exists()).toBe(false)
  await w.get('img').trigger('error')
  expect(w.get('.ary-card__initials').text()).toBe('ZT')
  expect(w.findAll('.ary-card__meta span').map((m) => m.text())).toEqual(['14 lessons', 'Self-paced'])
  await w.get('input').setValue(true)
  expect(w.emitted('update:selected')).toEqual([[true]])
  await w.setProps({ image: 'y.png' })
  expect(w.find('img').exists()).toBe(true)
})

it('DistBar leaves out empty parts and says the shares', () => {
  const parts = [{ label: 'Pro', value: 3, color: 'red' }, { label: 'None', value: 0, color: 'blue' }, { label: 'Free', value: 1, color: 'green' }]
  expect(distParts(parts).map((p) => p.share)).toEqual(['75%', '25%'])
  expect(distParts([])).toEqual([])
  expect(mount(DistBar, { props: { label: 'Seats', parts } }).get('[role=img]').attributes('aria-label')).toBe('Seats: Pro 75%, Free 25%')
  expect([percent(null), percent(-4), percent(140), percent(33.4)]).toEqual([null, 0, 100, 33])
})

it('charts have one axis, and square inner stack parts', () => {
  const p: ChartProps = { label: 'x', categories: ['a'], series: [{ name: 's', data: [1] }] }
  const two = chartOption({ ...p, stacked: true, series: [...p.series, { name: 't', data: [2] }] }, true)
  expect(two.series.map((s: any) => s.itemStyle.borderRadius)).toEqual([0, [4, 4, 0, 0]])
  expect((chartOption({ ...p, horizontal: true }, false).yAxis as any).data).toEqual(['a'])
})

it('the editor keeps old headings and pictures, and gives "" when empty', () => {
  const html = '<h1>A</h1><h4>B</h4><p><strong>c</strong></p><img src="https://a.test/x.png" alt="x">'
  expect(editorHtml(open(html))).toBe(html)
  expect(editorHtml(open('<p></p>'))).toBe('')
  expect(editorHtml(open('<img src="https://a.test/x.png">'))).toContain('<img')
})

it('links: adds https, keeps fields and mailto, refuses scripts', () => {
  expect(['example.com/a', 'https://a.test', 'mailto:a@b.test', '{{link}}'].map(fullUrl)).toEqual(['https://example.com/a', 'https://a.test', 'mailto:a@b.test', '{{link}}'])
  const e = open('<p>hello</p>')
  e.commands.selectAll()
  expect(applyLink(e, ' javascript:alert(1)')).toBe(false)
  expect(e.getHTML()).toBe('<p>hello</p>')
  applyLink(e, 'example.com')
  expect(e.getHTML()).toContain('href="https://example.com"')
  applyLink(e, '')
  expect(e.getHTML()).toBe('<p>hello</p>')
  expect(applyImage(e, 'http://a.test/x.png', '')).toBe(false)
  const empty = open('')
  applyLink(empty, 'example.com')
  expect(empty.getText()).toBe('example.com')
})

it('headings follow topHeading', () => {
  const e = open('<p>a</p><p>b</p>')
  for (const top of [1, 2] as const) {
    setBlock(e, 'heading', top)
    expect([e.getHTML(), currentBlock(e, top)]).toEqual([`<h${top}>a</h${top}><p>b</p>`, 'heading'])
    setBlock(e, 'subheading', top)
    expect([e.getHTML(), currentBlock(e, top)]).toEqual([`<h${top + 1}>a</h${top + 1}><p>b</p>`, 'subheading'])
  }
})

it('RichTextEditor takes a new value without reporting it back', async () => {
  const w = mount(RichTextEditor, { props: { modelValue: '<p>a</p>', label: 'Message', fields: [{ key: 'name', label: 'Name' }] }, attachTo: document.body })
  await flushPromises()
  await w.setProps({ modelValue: '<p>b</p>' })
  expect(w.get('[role=textbox]').text()).toBe('b')
  expect(w.emitted('update:modelValue')).toBeUndefined()
  const fields = w.findAll('select')[1]!
  await fields.setValue('name')
  expect(w.emitted('update:modelValue')!.at(-1)![0]).toContain('{{name}}')
  vi.restoreAllMocks()
})

it("the frame's styles don't reach the page inside it", () => {
  const css = readFileSync('src/css/components.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
  expect(css.match(/\.ary-shell[\w.:()-]* +[.:][^,{]*/g)).toBeNull()
})
