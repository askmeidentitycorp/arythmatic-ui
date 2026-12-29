/**
 * Ant Design Vue markup that screen readers and axe trip on, and that no prop reaches. Vue's ThemeProvider runs this
 * while it is mounted, so every app gets it:
 *   - the table's sort arrows carry aria-label="caret-up"; the header already says how it is sorted (aria-sort)
 *   - the pager's page-size select points aria-owns / aria-activedescendant at a list that is not there while closed,
 *     and has no name
 *   - the small pager's page box and the quick jumper have no name
 * It only sets an attribute when it differs, so its own writes settle at once.
 */
import type { Labels } from './words';
export declare function fixAnt(root: ParentNode, words: Pick<Labels, 'page' | 'rowsPerPage'>): void;
/** Watch the page and fix what Ant renders; returns the stop function. A no-op without a DOM. */
export declare function watchAnt(words: () => Pick<Labels, 'page' | 'rowsPerPage'>): () => void;
