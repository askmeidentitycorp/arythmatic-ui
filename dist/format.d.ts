/** `info`: LMS's blue notes. `live`, `scheduled`, `soon`: a meeting's or webinar's time (Meetings' status map); `live` pulses. */
export type PillTone = 'success' | 'neutral' | 'warn' | 'danger' | 'brand' | 'info' | 'live' | 'scheduled' | 'soon';
/** StatusPill's solid colour for each tone. */
export declare const toneColor: Record<PillTone, string>;
/** "3 days ago", "in 2 hours"; anything under 45 seconds is "now". */
export declare function relativeTime(date: Date, now?: Date): string;
/** "7 Dec 2026, 15:42" in the viewer's locale. */
export declare function exactDateTime(date: Date): string;
/** Money in its own currency; never guesses a currency when none is given. "—" when there is no amount. */
export declare function money(amount: number | string | null | undefined, currency?: string | null): string;
/** Up to two initials: "Asha Rao" → "AR", "asha@x.com" → "AX". */
export declare const initials: (name?: string | null) => string;
/** For pages moving off <a-tag color="green">: Ant's colour names as StatusPill tones. */
export declare const tagTone: (color?: string | null) => PillTone;
/** A stored code in words: "pending_review" → "Pending review". */
export declare function humanize(code?: string | null): string;
/** A person's own avatar colour. */
export declare const personColor: (name?: string | null) => string;
/** One of the five cover tints (--tint-1…5), the same every time for the same key. */
export declare const tint: (key: string | number) => {
    background: string;
    color: string;
};
/** 0–100, whole; null when there is no number. */
export declare const percent: (v?: number | null) => number | null;
/** 9,999 in full, then 12K. */
export declare const compactCount: (n: number) => string;
/** null for empty and unreadable dates. */
export declare function toDate(v?: string | number | Date | null): Date | null;
export interface DistPart {
    label: string;
    value: number;
    color: string;
}
/** Parts that are more than zero, each with its share as "46%". */
export declare function distParts(parts: DistPart[]): {
    share: string;
    label: string;
    value: number;
    color: string;
}[];
