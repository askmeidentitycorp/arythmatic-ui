/**
 * A page's buttons: 1 … 9 10 11 … 20. Always the first and last, `around` either side of the current one, and gaps for the rest.
 * Always the same number of buttons, so the one under the pointer doesn't jump away as pages change.
 */
export declare function pageItems(page: number, count: number, around?: number): (number | 'gap')[];
/** How many pages, at least one. */
export declare const pageCount: (total: number, size: number) => number;
/** The page, kept between 1 and the last page. */
export declare const clampPage: (page: number, total: number, size: number) => number;
/** Fills {name} slots in a label: fill('{from}–{to} of {total}', { from: 1, to: 20, total: 128 }). Numbers in the reader's own digits. */
export declare const fill: (text: string, values: Record<string, number | string>) => string;
/** "1–20 of 128"; "0 of 0" reads oddly, so nothing at all when there are no rows. */
export declare function rangeText(page: number, size: number, total: number, label?: string): string;
