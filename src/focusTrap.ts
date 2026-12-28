/** A layer opened from inside the trap (a dialog, Ant's popovers, a native popover) handles its own keys. */
const LAYER = 'dialog[open], [role="dialog"], [role="alertdialog"], .ant-popover, .ant-dropdown, .ant-select-dropdown, .ant-picker-dropdown, .ant-modal-wrap, [popover]'

/** What Tab can reach. */
const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled):not([type="hidden"]), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]'

/**
 * Keeps keyboard focus inside `box` (the AppShell drawer on phones): focus moves to its first control, Tab and
 * Shift+Tab wrap round inside it, Escape calls `onEscape`. The returned function lets go and puts focus back on
 * `returnTo`, the button that opened it. No framework, so Vue and React share it.
 */
export function trapFocus(box: HTMLElement, { onEscape, returnTo }: { onEscape: () => void; returnTo?: HTMLElement | null }) {
  // checkVisibility leaves out what CSS hides (the collapse button in the drawer); older browsers and jsdom lack it.
  const items = () => [...box.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => !el.closest('[inert], [hidden]') && (el.checkVisibility?.() ?? true))
  const onKey = (e: KeyboardEvent) => {
    const at0 = document.activeElement
    if (at0 && !box.contains(at0) && at0.closest(LAYER)) return
    if (e.key === 'Escape') { e.preventDefault(); onEscape(); return }
    if (e.key !== 'Tab') return
    const list = items()
    if (!list.length) return
    const at = document.activeElement
    const [first, last] = [list[0]!, list[list.length - 1]!]
    if (e.shiftKey && (at === first || !box.contains(at))) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && (at === last || !box.contains(at))) { e.preventDefault(); first.focus() }
  }
  document.addEventListener('keydown', onKey, true)
  items()[0]?.focus()
  return () => {
    document.removeEventListener('keydown', onKey, true)
    returnTo?.focus()
  }
}
