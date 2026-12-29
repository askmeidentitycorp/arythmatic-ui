/** Dates without a time, as the date pickers show and read them, in the reader's locale. */
/** Midnight that day, local time. */
export declare const startOfDay: (d: Date) => Date;
export declare const sameDay: (a?: Date | null, b?: Date | null) => boolean;
/** The order and separator of a numeric date in this locale: en-GB is day, month, year with "/". */
export declare function dateOrder(locale?: string): {
    order: ("year" | "month" | "day")[];
    separator: string;
};
/** "24/12/2026" in en-GB, "12/24/2026" in en-US: numbers only, so people can type it back. */
export declare const formatDay: (d: Date | null | undefined, locale?: string) => string;
/** What to type, as a hint: "DD/MM/YYYY". Pass `words` for other languages: { day: 'JJ', month: 'MM', year: 'AAAA' }. */
export declare function datePattern(locale?: string, words?: {
    day: string;
    month: string;
    year: string;
}): string;
/** Digits from any of those sets as 0-9, so a date shown as ٢٤/١٢/٢٠٢٦ can be typed back. */
export declare const asciiDigits: (text: string) => string;
/** What someone typed, read in their locale's order, or as 2026-12-24. Null when it isn't a real day. */
export declare function parseDay(text: string, locale?: string): Date | null;
/** Whether a day is outside min and max (both included). */
export declare const outOfRange: (d: Date, min?: Date | null, max?: Date | null) => boolean;
/** The first day of the week in this locale: 0 Sunday, 1 Monday. Monday where the browser doesn't say. */
export declare function weekStart(locale?: string): 0 | 1 | 2 | 3 | 4 | 5 | 6;
