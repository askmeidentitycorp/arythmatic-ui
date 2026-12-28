export interface PaginationProps {
    /** The page shown, from 1 */
    page: number;
    /** Rows in all pages together */
    total: number;
    pageSize: number;
    /** A new page, or a new page size (then the page is the one holding the first row shown before) */
    onChange: (page: number, pageSize: number) => void;
    /** Adds the page-size menu: [20, 50, 100] */
    pageSizes?: number[];
    /** Pages either side of the current one before a gap */
    around?: number;
    /** Leaves out "1–20 of 128" */
    hideSummary?: boolean;
    /** Names the landmark when a page has two: "Invoices pages" */
    label?: string;
    className?: string;
}
/**
 * Pages under a list: "1–20 of 128", previous and next, the page numbers with gaps, and how many rows a page holds.
 * On phones the numbers give way to "Page 3 of 7". DataTable draws one itself when you give it `pageSize`.
 *
 *   <Pagination page={page} total={128} pageSize={20} pageSizes={[20, 50, 100]} onChange={(p, size) => load(p, size)} />
 */
export declare function Pagination({ page, total, pageSize, onChange, pageSizes, around, hideSummary, label, className }: PaginationProps): import("react").JSX.Element;
