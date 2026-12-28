/**
 * Whether a layer is on screen. Ant keeps a dropdown, picker or drawer in the page after it first opens and hides it with
 * an inline `display: none` (v-show) on it or a parent, never with its `-hidden` class, so a selector alone matches closed
 * layers too. Walks up the parents; layers are few and this runs on a key press, not per frame.
 */
export declare function isShown(el: Element): boolean;
/** Some element matching `selector` is on screen. */
export declare const anyShown: (selector: string) => boolean;
