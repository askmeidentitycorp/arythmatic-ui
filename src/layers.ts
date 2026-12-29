/**
 * Whether a layer is on screen. Ant keeps a dropdown, picker or drawer in the page after it first opens and hides it with
 * an inline `display: none` (v-show) on it or a parent, never with its `-hidden` class, so a selector alone matches closed
 * layers too. Walks up the parents; layers are few and this runs on a key press, not per frame.
 */
export function isShown(el: Element): boolean {
  for (let n: Element | null = el; n; n = n.parentElement) {
    if (n instanceof HTMLElement && n.hidden) return false
    if (getComputedStyle(n).display === 'none') return false
  }
  return true
}

/** Some element matching `selector` is on screen. */
export const anyShown = (selector: string) => [...document.querySelectorAll(selector)].some(isShown)
