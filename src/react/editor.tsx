import type { Editor } from '@tiptap/core'
import { EditorContent, useEditor, useEditorState } from '@tiptap/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { applyImage, applyLink, blocks, currentBlock, editorExtensions, editorHtml, editorTools, setBlock, syncEditor, type Block } from '../editorTools'
import { Button, cx, Own } from './basics'
import { useLabels } from './theme'
import type { SvgName } from '../svg'
import type { Labels } from '../words'

/**
 * Formatted text as HTML: <RichTextEditor value={html} onChange={setHtml} label="Message" placeholder="Write a message" />
 * `fields` adds "Insert field", which writes {{key}}; `images` adds pictures by web address; `topHeading={1}` for emails; `tools` adds your own buttons.
 * The HTML is whatever a person typed or pasted: clean it on the server before you show it to others.
 */
export function RichTextEditor({ value, onChange, label, placeholder, fields, images, topHeading = 2, disabled = false, tools }: {
  value: string; onChange: (html: string) => void; label: string; placeholder?: string; fields?: { key: string; label: string }[]; images?: boolean; topHeading?: 1 | 2; disabled?: boolean; tools?: (editor: Editor) => ReactNode
}) {
  const change = useRef(onChange)
  useEffect(() => { change.current = onChange })
  const known = useRef(value) // what the editor last took or gave: only a different value is new
  const editor = useEditor({
    immediatelyRender: false, // drawn in the browser only, so the server's HTML matches
    content: value,
    editable: !disabled,
    extensions: editorExtensions(placeholder),
    editorProps: { attributes: { role: 'textbox', 'aria-multiline': 'true', 'aria-label': label } },
    onUpdate: ({ editor: e }) => change.current((known.current = editorHtml(e))),
  })
  useEffect(() => {
    if (!editor || value === known.current) return
    known.current = value
    syncEditor(editor, value)
  }, [editor, value])
  useEffect(() => { editor?.setEditable(!disabled) }, [editor, disabled])
  const now = useEditorState({ editor, selector: ({ editor: e }) => (e ? {
    active: [...editorTools.flat().map((t) => t.active!), 'link'].filter((n) => e.isActive(n)), block: currentBlock(e, topHeading), undo: e.can().undo(), redo: e.can().redo(),
  } : null) })

  const labels = useLabels()
  const [asking, setAsking] = useState<'link' | 'image' | null>(null)
  const [address, setAddress] = useState('')
  const [alt, setAlt] = useState('')
  const [refused, setRefused] = useState(false)
  function ask(what: 'link' | 'image') {
    setAsking(asking === what ? null : what)
    setAddress(what === 'link' ? editor?.getAttributes('link').href ?? '' : '')
    setAlt('')
    setRefused(false)
  }
  function apply(typed: string) {
    if (!editor) return
    const ok = asking === 'link' ? applyLink(editor, typed) : applyImage(editor, typed, alt)
    setRefused(!ok)
    if (ok) setAsking(null)
  }
  const onEnter = (e: React.KeyboardEvent) => { if (e.key === 'Enter') { e.preventDefault(); apply(address) } }
  const tool = (name: keyof Labels & SvgName, run: () => void, more?: React.ButtonHTMLAttributes<HTMLButtonElement>) =>
    <button key={name} type="button" className="ary-editor__tool" title={labels[name]} aria-label={labels[name]} onClick={run} {...more}><Own name={name} /></button>
  const addressLabel = asking === 'link' ? labels.webAddress : labels.imageAddress
  return (
    <div className={cx('ary-editor', disabled && 'disabled')}>
      {editor && now && !disabled && (
        <div className="ary-editor__bar" role="toolbar" aria-label={labels.formatting}>
          <select className="ary-editor__select" aria-label={labels.formatting} value={now.block} onChange={(e) => setBlock(editor, e.target.value as Block, topHeading)}>{blocks.map((b) => <option key={b} value={b}>{labels[b]}</option>)}</select>
          {editorTools.map((group, i) => <span key={i} style={{ display: 'contents' }}><span className="ary-editor__sep" />{group.map((t) => tool(t.name, () => t.run(editor), { 'aria-pressed': now.active.includes(t.active!) }))}</span>)}
          <span className="ary-editor__sep" />
          {tool('link', () => ask('link'), { 'aria-pressed': now.active.includes('link'), 'aria-expanded': asking === 'link' })}
          {images && tool('image', () => ask('image'), { 'aria-expanded': asking === 'image' })}
          {!!fields?.length && (
            <select className="ary-editor__select" aria-label={labels.insertField} value="" onChange={(e) => editor.chain().focus().insertContent(`{{${e.target.value}}}`).run()}>
              <option value="" disabled>{labels.insertField}</option>{fields.map((f) => <option key={f.key} value={f.key}>{f.label}</option>)}
            </select>
          )}
          {tools?.(editor)}
          <span className="ary-editor__end">{tool('undo', () => editor.chain().focus().undo().run(), { disabled: !now.undo })}{tool('redo', () => editor.chain().focus().redo().run(), { disabled: !now.redo })}</span>
        </div>
      )}
      {asking && (
        <div className="ary-editor__ask" onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); setAsking(null) } }}>
          <input key={asking} autoFocus className="ary-input" inputMode="url" aria-label={addressLabel} placeholder={addressLabel} aria-invalid={refused} value={address} onChange={(e) => setAddress(e.target.value)} onKeyDown={onEnter} />
          {asking === 'image' && <input className="ary-input" aria-label={labels.imageText} placeholder={labels.imageText} value={alt} onChange={(e) => setAlt(e.target.value)} onKeyDown={onEnter} />}
          <Button variant="primary" onClick={() => apply(address)}>{labels.apply}</Button>
          {asking === 'link' && now?.active.includes('link') && <Button onClick={() => apply('')}>{labels.remove}</Button>}
        </div>
      )}
      <EditorContent editor={editor} className="ary-editor__content" />
    </div>
  )
}
