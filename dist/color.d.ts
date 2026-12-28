type RGB = [number, number, number];
export declare function rgb(hex: string): RGB;
export declare const hex: (c: RGB) => string;
/** `a` moved `t` of the way to `b` (0 = a, 1 = b). */
export declare const mix: (a: string, b: string, t: number) => string;
/** `color` at `alpha`, as rgba() for CSS. */
export declare const alpha: (color: string, a: number) => string;
/** WCAG 2 contrast ratio of two opaque colours, 1 to 21. */
export declare const contrast: (a: string, b: string) => number;
/** The first colour on the way from `from` to `to` (in 2% steps) that `ok` accepts; `to` if none does. */
export declare function towards(from: string, to: string, ok: (c: string) => boolean): string;
export {};
