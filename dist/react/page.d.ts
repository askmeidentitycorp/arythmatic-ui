import { type ReactNode } from 'react';
import { type DistPart, type PillTone } from '../format';
import { type RowAction } from './dropdown';
/** The top of every page: title, one line saying what it holds right now, actions. */
export declare function PageHeader({ title, summary, breadcrumb, actions }: {
    title: string;
    summary?: ReactNode;
    breadcrumb?: ReactNode;
    actions?: ReactNode;
}): import("react").JSX.Element;
/** A row's state: a coloured dot on a soft tint. `color` for sets of stages with one colour each; `live` pulses (not with reduced motion). */
export declare const StatusPill: ({ tone, color, children }: {
    tone?: PillTone;
    color?: string;
    children: ReactNode;
}) => import("react").JSX.Element;
export interface StatCard {
    label: string;
    value: string | number;
    hint?: string; /** Good or bad, not the sign: fewer refunds is `up` */
    trend?: {
        text: string;
        direction: 'up' | 'down' | 'flat';
    };
}
export declare const StatCards: ({ stats, loading }: {
    stats: StatCard[];
    loading?: boolean;
}) => import("react").JSX.Element;
export interface StatusTab {
    value: string | null;
    label: string;
    count?: number;
}
/** "All 42, Published 28, Draft 9" above a list. Arrow keys move between them. */
export declare function StatusTabs({ tabs, value, onChange, label }: {
    tabs: StatusTab[];
    value: string | null;
    onChange: (v: string | null) => void;
    label: string;
}): import("react").JSX.Element;
/** Search and filters above a list. `onSearch` waits 300 ms after typing; Enter sends it at once. No `onSearch`, no search box. */
export declare function FilterBar({ search, onSearch, searchLabel, activeFilters, onClear, end, children }: {
    search?: string;
    onSearch?: (v: string) => void;
    searchLabel?: string;
    activeFilters?: number;
    onClear?: () => void;
    end?: ReactNode;
    children?: ReactNode;
}): import("react").JSX.Element;
export interface FilterOption {
    value: string;
    label: string;
}
/** One filter as a pill: "Type ⌄" opens its options, "Type: Video ✕" once set. */
export declare function FilterChip({ label, options, value, onChange }: {
    label: string;
    options: FilterOption[];
    value: string | null;
    onChange: (v: string | null) => void;
}): import("react").JSX.Element;
/** Shows above a list while rows are selected, and stays in view as it scrolls. */
export declare function BulkActionBar({ count, onClear, children }: {
    count: number;
    onClear: () => void;
    children?: ReactNode;
}): false | import("react").JSX.Element;
/** Nothing to show, after a load that worked: what's missing, why, and the first step as children. */
export declare const EmptyState: ({ title, description, icon, compact, children }: {
    title: string;
    description?: string;
    icon?: ReactNode;
    compact?: boolean;
    children?: ReactNode;
}) => import("react").JSX.Element;
/** A load that failed, in place of what it would have shown. */
export declare function ErrorState({ title, message, retrying, onRetry }: {
    title?: string;
    message?: string;
    retrying?: boolean;
    onRetry?: () => void;
}): import("react").JSX.Element;
/** A person's picture, or their initials on a colour that stays theirs. */
export declare function PersonAvatar({ name, src, size }: {
    name?: string | null;
    src?: string | null;
    size?: number;
}): import("react").JSX.Element;
/** Avatar and name, with an optional second line and link. */
export declare function PersonCell({ name, avatar, sub, href }: {
    name?: string | null;
    avatar?: string | null;
    sub?: string | null;
    href?: string;
}): import("react").JSX.Element;
/** A short bar with its percentage; "—" when there is no value. */
export declare function ProgressCell({ value, label }: {
    value?: number | null;
    label: string;
}): import("react").JSX.Element;
export declare const MoneyCell: ({ amount, currency, muted }: {
    amount?: number | string | null;
    currency?: string | null;
    muted?: boolean;
}) => import("react").JSX.Element;
/** "3 days ago", with the exact date and time on hover. */
export declare function RelativeTime({ value }: {
    value?: string | number | Date | null;
}): import("react").JSX.Element;
/** One whole split into parts, instead of a pie. Give each part its own colour, so it keeps it as numbers change. */
export declare function DistBar({ label, parts, legend }: {
    label: string;
    parts: DistPart[];
    legend?: boolean;
}): import("react").JSX.Element;
/** Equal columns at least `min` px wide, one column on phones. */
export declare const CardGrid: ({ min, children }: {
    min?: number;
    children: ReactNode;
}) => import("react").JSX.Element;
export interface EntityCardProps {
    title: string;
    href?: string;
    /** `cover`: the picture, or initials on a tint. `compact`: no cover. `file`: a type tile ("PDF") in its place. */
    variant?: 'cover' | 'compact' | 'file';
    image?: string | null;
    /** Things with the same key get the same tint: a category, else an id */
    tintKey?: string | number;
    coverLabel?: string;
    status?: {
        label: string;
        tone?: PillTone;
        color?: string;
    };
    meta?: (string | null | undefined | false)[];
    fileType?: string;
    selected?: boolean;
    /** Adds the checkbox */
    onSelect?: (selected: boolean) => void;
    /** Some card is selected: keep every checkbox in view */
    selecting?: boolean;
    actions?: RowAction[];
    state?: ReactNode;
    footer?: ReactNode;
}
/** One thing in a grid: a course, a batch, a file. The whole card opens `href`. */
export declare function EntityCard({ title, href, variant, image, tintKey, coverLabel, status, meta, fileType, selected, onSelect, selecting, actions, state, footer }: EntityCardProps): import("react").JSX.Element;
export type SortOrder = 'asc' | 'desc';
export interface TableSort {
    key: string;
    order: SortOrder;
}
export interface Column<T> {
    key: string;
    title: ReactNode;
    width?: number;
    align?: 'end';
    render: (row: T) => ReactNode;
    /** Sorts the rows here: (a, b) => a.amount - b.amount, written for ascending. `true` only marks it sortable; `onSortChange` sorts on the server. */
    sort?: ((a: T, b: T) => number) | true;
}
export interface DataTableProps<T> {
    rows?: T[];
    rowKey: (row: T) => string | number;
    columns: Column<T>[];
    loading?: boolean;
    error?: string | null;
    errorTitle?: string;
    onRetry?: () => void;
    empty?: ReactNode;
    /** Row keys. With `onSelect`, adds the checkboxes */
    selected?: (string | number)[];
    onSelect?: (keys: (string | number)[]) => void;
    /** Names a row's checkbox: (r) => r.name */
    rowLabel?: (row: T) => string;
    /** The sorted column. Leave it out and the table keeps its own, starting from `defaultSort`. */
    sort?: TableSort | null;
    defaultSort?: TableSort | null;
    onSortChange?: (sort: TableSort | null) => void;
    /** Turns pages on. Without `total` the table pages `rows` itself. */
    pageSize?: number;
    /** Server paging: `rows` is one page and this is the count of all of them */
    total?: number;
    /** The page, from 1. Leave it out and the table keeps its own. */
    page?: number;
    onPageChange?: (page: number, pageSize: number) => void;
    /** Adds the page-size menu */
    pageSizes?: number[];
}
/**
 * The one table look, with its loading, empty and error states, sorting and pages.
 *
 *   <DataTable rows={rows} rowKey={(r) => r.id} columns={[{ key: 'name', title: 'Name', sort: (a, b) => a.name.localeCompare(b.name), render: (r) => <PersonCell name={r.name} /> }]}
 *     pageSize={20} loading={loading} error={error} onRetry={load} empty={<EmptyState title="No payments yet" />} />
 *
 * Server side: give `sort`, `onSortChange`, `page`, `total` and `onPageChange`, mark columns `sort: true`, and pass one page of rows.
 */
export declare function DataTable<T>({ rows, rowKey, columns, loading, error, errorTitle, onRetry, empty, selected, onSelect, rowLabel, sort, defaultSort, onSortChange, pageSize, total, page, onPageChange, pageSizes }: DataTableProps<T>): import("react").JSX.Element;
