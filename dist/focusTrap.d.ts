/**
 * Keeps keyboard focus inside `box` (the AppShell drawer on phones): focus moves to its first control, Tab and
 * Shift+Tab wrap round inside it, Escape calls `onEscape`. The returned function lets go and puts focus back on
 * `returnTo`, the button that opened it. No framework, so Vue and React share it.
 */
export declare function trapFocus(box: HTMLElement, { onEscape, returnTo }: {
    onEscape: () => void;
    returnTo?: HTMLElement | null;
}): () => void;
