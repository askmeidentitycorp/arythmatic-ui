import type { Editor } from '@tiptap/core'
import Image from '@tiptap/extension-image'
import { Placeholder } from '@tiptap/extensions'
import StarterKit from '@tiptap/starter-kit'
import type { SvgName } from './svg'
import type { Labels } from './words'

/** The formatting both editors keep. Anything else in saved HTML (colours, alignment, tables) is dropped when it is opened. */
export const editorExtensions = (placeholder?: string) => [
  StarterKit.configure({ link: { openOnClick: false, defaultProtocol: 'https', HTMLAttributes: { rel: 'noopener noreferrer', target: '_blank' } } }),
  Image, // always, so an old picture survives even when the toolbar has no image button
  Placeholder.configure({ placeholder: placeholder ?? '' }),
]

/** '' for an empty document, not '<p></p>'. */
export const editorHtml = (e: Editor) => (e.isEmpty && !e.getHTML().includes('<img') ? '' : e.getHTML())

/** Show another value without reporting it back as an edit. */
export function syncEditor(e: Editor | null | undefined, html: string) {
  if (e && html !== editorHtml(e)) e.commands.setContent(html, { emitUpdate: false })
}

export interface EditorTool { name: keyof Labels & SvgName; run: (e: Editor) => void; active?: string }
const mark = (name: EditorTool['name'], run: EditorTool['run'], active: string = name): EditorTool => ({ name, run, active })
/** Toolbar groups, split by a divider. */
export const editorTools: EditorTool[][] = [
  [
    mark('bold', (e) => e.chain().focus().toggleBold().run()),
    mark('italic', (e) => e.chain().focus().toggleItalic().run()),
    mark('underline', (e) => e.chain().focus().toggleUnderline().run()),
  ],
  [
    mark('list', (e) => e.chain().focus().toggleBulletList().run(), 'bulletList'),
    mark('listOrdered', (e) => e.chain().focus().toggleOrderedList().run(), 'orderedList'),
    mark('quote', (e) => e.chain().focus().toggleBlockquote().run(), 'blockquote'),
  ],
]

export type Block = 'paragraph' | 'heading' | 'subheading'
export const blocks: Block[] = ['paragraph', 'heading', 'subheading']
/** `top` is the heading level "Heading" makes; "Subheading" is one below it. */
export const currentBlock = (e: Editor, top: number): Block => (e.isActive('heading', { level: top + 1 }) || [3, 4, 5, 6].some((level) => level > top && e.isActive('heading', { level })) ? 'subheading' : e.isActive('heading') ? 'heading' : 'paragraph')
export function setBlock(e: Editor, block: Block, top: 1 | 2) {
  const c = e.chain().focus()
  if (block === 'paragraph') c.setParagraph().run()
  else c.setHeading({ level: block === 'heading' ? top : ((top + 1) as 2 | 3) }).run()
}

/** "example.com" → "https://example.com"; {{fields}}, mailto: and full addresses stay as typed. */
export const fullUrl = (typed: string) => (/^[\w-]+(\.[\w-]+)+([/?#:]|$)/.test(typed.trim()) ? `https://${typed.trim()}` : typed.trim())
/** False when the address isn't allowed (javascript:, a picture that isn't https). Empty takes the link off. */
export function applyLink(e: Editor, typed: string): boolean {
  const c = e.chain().focus().extendMarkRange('link')
  const href = fullUrl(typed)
  if (!href) return c.unsetLink().run()
  if (/^\s*(javascript|data|vbscript):/i.test(href)) return false
  // Nothing selected and not on a link: write the address itself, or nothing would appear.
  if (e.state.selection.empty && !e.isActive('link')) return c.insertContent({ type: 'text', text: typed.trim(), marks: [{ type: 'link', attrs: { href } }] }).run()
  return c.setLink({ href }).run()
}
export function applyImage(e: Editor, typed: string, alt: string): boolean {
  const src = fullUrl(typed)
  return /^https:\/\//i.test(src) && e.chain().focus().setImage({ src, alt }).run()
}
