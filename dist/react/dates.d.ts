import { type DateRange } from 'react-day-picker';
export { datePattern, formatDay, parseDay } from '../dates';
interface FieldProps {
    /** Shown above the field, as TextField's */
    label: string;
    hint?: string;
    /** What's wrong and how to fix it; turns the field red */
    error?: string;
    /** Earliest and latest days that can be picked, both included */
    min?: Date | null;
    max?: Date | null;
    /** Other days that can't be picked: (d) => d.getDay() === 0 */
    isDisabled?: (day: Date) => boolean;
    disabled?: boolean;
    required?: boolean;
    /** A BCP 47 tag; the reader's own by default */
    locale?: string;
    /** Leaves out the ✕ */
    noClear?: boolean;
    className?: string;
}
/**
 * One day, typed or picked from a calendar. The box reads the reader's own order (24/12/2026 or 12/24/2026) and 2026-12-24;
 * Alt+↓ or the calendar button opens the calendar, where the arrow keys, Page Up and Page Down move. Vue apps use Ant's `a-date-picker`.
 *
 *   <DatePicker label="Due date" value={due} onChange={setDue} min={new Date()} hint="Customers see this on the invoice." />
 */
export declare const DatePicker: (p: FieldProps & {
    value: Date | null;
    onChange: (d: Date | null) => void;
}) => import("react").JSX.Element;
/**
 * A first and last day. Picking in the calendar takes two clicks, start then end; typing works in either box.
 *
 *   <DateRangePicker label="Period" value={period} onChange={setPeriod} max={new Date()} />
 */
export declare const DateRangePicker: (p: FieldProps & {
    value: DateRange;
    onChange: (r: DateRange) => void;
}) => import("react").JSX.Element;
export type { DateRange };
