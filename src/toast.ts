/**
 * Toasts: a short note that something just happened ("Invoice sent"), in a corner, gone on its own.
 * Framework-free: one list, drawn by the Vue or the React <ToastHost />. Put one host at the root of the app,
 * then call toast() from anywhere: a store, a request helper, a component.
 *
 *   toast.success('Invoice sent', { action: { label: 'Undo', onClick: unsend } })
 *   toast.error("Couldn't save", 'The server didn't answer.')      a description as the second argument, as the LMS store has it
 *   toast.promise(save(), { loading: 'Saving…', success: 'Saved', error: (e) => errorReason(e) })
 *
 * Not for something the person must act on before going on (a modal), a problem with one field (say it at the field),
 * or a state of the whole page, such as a trial running out (a Banner).
 */
import { anyShown } from './layers'

export type ToastTone = 'info' | 'success' | 'warning' | 'error' | 'loading'
export interface ToastAction { label: string; onClick: () => unknown }
export interface ToastOptions {
  tone?: ToastTone
  /** A second line: the reason, or what happens next */
  description?: string
  /** One button, such as Undo. The toast closes when it is pressed. */
  action?: ToastAction
  /** ms on screen; 0 stays until closed. Errors and toasts with an action stay longer. */
  duration?: number
  /** Reuse an id to change a toast in place: a "Saving…" that becomes "Saved". */
  id?: string
}
export interface ToastItem { id: string; message: string; tone: ToastTone; description?: string; action?: ToastAction; duration: number }
/** What a host draws, and what it reads out: the newest toast's words, polite or, for errors, at once. */
export interface ToastState { items: ToastItem[]; polite: string; alert: string }

/** More than this many at once is noise: older ones wait, with their clocks stopped, until there is room. */
export const TOAST_LIMIT = 3
const DURATION: Record<ToastTone, number> = { info: 4000, success: 4000, warning: 6000, error: 8000, loading: 0 }
/** Time to read a button and reach it (WCAG 2.2.1) */
const WITH_ACTION = 10000

let state: ToastState = { items: [], polite: '', alert: '' }
const listeners = new Set<() => void>()
const clocks = new Map<string, { left: number; started: number; handle?: ReturnType<typeof setTimeout> }>()
const pausedBy = new Set<string>()
let seq = 0
let said = 0

function run(t: ToastItem) {
  let c = clocks.get(t.id)
  if (!c) clocks.set(t.id, (c = { left: t.duration, started: 0 }))
  if (c.handle) return
  c.started = Date.now()
  c.handle = setTimeout(() => dismiss(t.id), Math.max(0, c.left))
}
function stop(id: string) {
  const c = clocks.get(id)
  if (!c?.handle) return
  clearTimeout(c.handle)
  c.handle = undefined
  c.left -= Date.now() - c.started
}
/** Clocks run only for toasts on screen, and not while the pointer or focus is on them. */
function sync() {
  const shown = new Set(state.items.slice(-TOAST_LIMIT).map((t) => t.id))
  for (const t of state.items) {
    if (t.duration > 0 && shown.has(t.id) && !pausedBy.size) run(t)
    else stop(t.id)
  }
}
function set(next: Partial<ToastState>) {
  state = { ...state, ...next }
  sync()
  listeners.forEach((l) => l())
}
// The same words twice in a row would not be read out again; a zero-width space makes them new.
const speak = (t: ToastItem) => `${t.message}${t.description ? `. ${t.description}` : ''}${++said % 2 ? '\u200b' : ''}`

function show(message: string, options: ToastOptions = {}): string {
  const tone = options.tone ?? 'info'
  const id = options.id ?? `ary-toast-${++seq}`
  const item: ToastItem = {
    id, message, tone, description: options.description, action: options.action,
    duration: options.duration ?? (options.action && tone !== 'loading' ? Math.max(DURATION[tone], WITH_ACTION) : DURATION[tone]),
  }
  const at = state.items.findIndex((t) => t.id === id)
  if (at >= 0) { stop(id); clocks.delete(id) } // a changed toast starts its clock again
  const items = at >= 0 ? state.items.map((t, i) => (i === at ? item : t)) : [...state.items, item]
  set({ items, ...(tone === 'error' ? { alert: speak(item) } : { polite: speak(item) }) })
  return id
}

/** Closes one toast, or all of them. */
function dismiss(id?: string) {
  const gone = id === undefined ? state.items : state.items.filter((t) => t.id === id)
  if (!gone.length) return
  for (const t of gone) { stop(t.id); clocks.delete(t.id) }
  set({ items: id === undefined ? [] : state.items.filter((t) => t.id !== id) })
}

type More = string | Omit<ToastOptions, 'tone'>
const as = (tone: ToastTone) => (message: string, more?: More) => show(message, { ...(typeof more === 'string' ? { description: more } : more), tone })

export interface PromiseMessages<T> {
  loading: string
  success: string | ((value: T) => string)
  error: string | ((error: unknown) => string)
}
/** "Saving…" until the promise settles, then "Saved" or the error, in the same place. Returns the promise. */
function promise<T>(p: Promise<T>, m: PromiseMessages<T>): Promise<T> {
  const id = show(m.loading, { tone: 'loading' })
  p.then(
    (v) => show(typeof m.success === 'function' ? m.success(v) : m.success, { id, tone: 'success' }),
    (e) => show(typeof m.error === 'function' ? m.error(e) : m.error, { id, tone: 'error' }),
  )
  return p
}

export const toast = Object.assign(show, {
  info: as('info'), success: as('success'), warning: as('warning'), error: as('error'),
  /** Stays until you change it by its id, or close it */
  loading: as('loading'),
  promise, dismiss,
})

// ---- For the hosts ----
export const getToastState = () => state
const EMPTY: ToastState = { items: [], polite: '', alert: '' }
/** The server never has toasts. */
export const getServerToastState = () => EMPTY
export function subscribeToasts(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}
/** Stops every clock while `reason` holds ('hover', 'focus'); resumeToasts(reason) lets them run again. */
export function pauseToasts(reason: string) { pausedBy.add(reason); sync() }
export function resumeToasts(reason: string) { pausedBy.delete(reason); sync() }

// Matches closed layers too (Ant keeps them in the page, hidden): anyShown keeps the ones on screen.
const OPEN_LAYER = 'dialog[open], [aria-modal="true"], .ant-modal-wrap, .ant-dropdown, .ant-select-dropdown'
/** A native popover (React menus) is open; engines without :popover-open have none. */
const popoverOpen = () => { try { return !!document.querySelector('[popover]:popover-open') } catch { return false } }
/**
 * Escape closes the newest toast. Not when a dialog or menu is open: that Escape is theirs.
 * The hosts listen on the document while they are mounted.
 */
export function toastKeydown(e: KeyboardEvent) {
  if (e.key !== 'Escape' || e.defaultPrevented || !state.items.length) return
  const inToasts = e.target instanceof Element && !!e.target.closest('.ary-toasts')
  if (!inToasts && (anyShown(OPEN_LAYER) || popoverOpen())) return
  dismiss(state.items[state.items.length - 1]!.id)
}
