import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { groupCommands, hotkeyMatches, moveActive, readRecent, saveRecent, type Command } from '../commands'
import { navSvg } from '../navIcons'
import { cx, Icon } from './basics'
import { useLabels } from './theme'

export interface CommandPaletteProps {
  commands: Command<ReactNode>[]
  /** Leave out to let the palette keep its own; `hotkey` opens it either way */
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** 'mod+k' is Cmd+K on a Mac and Ctrl+K elsewhere; null for none */
  hotkey?: string | null
  placeholder?: string
  /** localStorage key for the recently chosen commands: 'crm.recent-commands'. None, no recent list. */
  recentKey?: string
  maxRecent?: number
  /** Each change to the search text, for results from the server */
  onQueryChange?: (query: string) => void
  /** Results are on their way */
  loading?: boolean
  /** false: list `commands` as given, the app has searched them already */
  filter?: boolean
  emptyText?: string
}

/**
 * Jump anywhere or run an action from the keyboard: Ctrl+K (Cmd+K on a Mac) opens it, typing narrows it, the arrows pick, Enter runs.
 * Recent choices come first. Mount it once, in the app's frame.
 *
 *   <CommandPalette recentKey="notes.recent" commands={[
 *     { id: 'new', label: 'New note', group: 'Create', shortcut: ['Ctrl', 'N'], onSelect: create },
 *     { id: 'home', label: 'Home', group: 'Go to', keywords: ['start'], onSelect: () => router.push('/') },
 *   ]} />
 */
export function CommandPalette({ commands, open: openProp, onOpenChange, hotkey = 'mod+k', placeholder, recentKey, maxRecent = 5,
  onQueryChange, loading, filter = true, emptyText }: CommandPaletteProps) {
  const labels = useLabels()
  placeholder ??= labels.searchCommands
  emptyText ??= labels.noResults
  const id = useId()
  const ref = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [ownOpen, setOwnOpen] = useState(false)
  const open = openProp ?? ownOpen
  const setOpen = (v: boolean) => { if (openProp === undefined) setOwnOpen(v); onOpenChange?.(v) }
  const latest = useRef(setOpen)
  latest.current = setOpen
  const [query, setQuery] = useState('')
  const [recent, setRecent] = useState<string[]>([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (!hotkey) return
    const on = (e: globalThis.KeyboardEvent) => { if (hotkeyMatches(e, hotkey)) { e.preventDefault(); latest.current(true) } }
    addEventListener('keydown', on)
    return () => removeEventListener('keydown', on)
  }, [hotkey])

  useEffect(() => {
    const d = ref.current
    if (!d || !open) return
    const before = document.activeElement as HTMLElement | null
    setQuery('')
    onQueryChange?.('')
    setRecent(readRecent(recentKey))
    if (!d.open) d.showModal()
    input.current?.focus()
    return () => { d.close(); before?.focus() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const groups = useMemo(() => groupCommands(commands, query, { recent, recentLabel: labels.recent, filter }), [commands, query, recent, filter])
  const flat = groups.flatMap((g) => g.items)
  const at = Math.min(active, flat.length - 1)
  const optionId = (i: number) => `${id}-o${i}`
  useEffect(() => setActive(moveActive(flat, -1, 'first')), [query, commands]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (open) document.getElementById(optionId(at))?.scrollIntoView?.({ block: 'nearest' }) }, [at, open]) // eslint-disable-line react-hooks/exhaustive-deps

  function choose(c?: Command<ReactNode>) {
    if (!c || c.disabled) return
    setRecent(saveRecent(recentKey, c.id, maxRecent))
    setOpen(false)
    c.onSelect()
  }
  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    const step = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : e.key === 'PageDown' ? 'last' : e.key === 'PageUp' ? 'first' : null
    if (step !== null) { e.preventDefault(); setActive(moveActive(flat, at, step)) }
    else if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); choose(flat[at]) }
  }
  let n = -1
  const any = flat.length > 0
  return (
    <dialog ref={ref} className="ary-cmdk" role="dialog" aria-label={labels.commandPalette}
      onCancel={(e) => { e.preventDefault(); setOpen(false) }} onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false) }}>
      {open && <div className="ary-cmdk__box">
        <div className="ary-cmdk__search">
          <Icon svg={navSvg.search} className="ary-cmdk__glass" />
          <input ref={input} type="text" role="combobox" aria-label={placeholder} placeholder={placeholder} value={query} autoComplete="off" spellCheck={false}
            aria-expanded={any} aria-controls={any ? `${id}-list` : undefined} aria-autocomplete="list" aria-activedescendant={any && at >= 0 ? optionId(at) : undefined}
            onChange={(e) => { setQuery(e.target.value); onQueryChange?.(e.target.value) }} onKeyDown={onKeyDown} />
          {loading && <span className="ary-spinner" role="status" aria-label={labels.loading} />}
        </div>
        {any ? (
          <div className="ary-cmdk__list" id={`${id}-list`} role="listbox" aria-label={labels.commandPalette}>
            {groups.map((g) => (
              <div key={g.id} role="group" aria-labelledby={g.label ? `${id}-${g.id}` : undefined}>
                {g.label && <div className="ary-cmdk__group" id={`${id}-${g.id}`}>{g.label}</div>}
                {g.items.map((c) => {
                  const i = ++n
                  return (
                    <div key={c.id} id={optionId(i)} role="option" aria-selected={i === at} aria-disabled={c.disabled || undefined} className={cx('ary-cmdk__item', i === at && 'active')}
                      onMouseMove={() => { if (i !== at && !c.disabled) setActive(i) }} onMouseDown={(e) => e.preventDefault()} onClick={() => choose(c)}>
                      {c.icon && <span className="ary-cmdk__icon" aria-hidden>{c.icon}</span>}
                      <span className="ary-cmdk__text"><span className="ary-cmdk__label">{c.label}</span>{c.description && <span className="ary-cmdk__desc">{c.description}</span>}</span>
                      {c.shortcut && <span className="ary-menu__keys" aria-hidden>{c.shortcut.map((k) => <kbd key={k}>{k}</kbd>)}</span>}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        ) : <div className="ary-cmdk__empty" role="status">{loading ? labels.loading : emptyText}</div>}
        <div className="ary-cmdk__foot" aria-hidden>
          <span><kbd>↑</kbd><kbd>↓</kbd> {labels.toMove}</span><span><kbd>↵</kbd> {labels.toChoose}</span><span><kbd>Esc</kbd> {labels.toClose}</span>
        </div>
      </div>}
    </dialog>
  )
}
