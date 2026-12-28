/**
 * Something is on its way. Read out as `label`.
 *   <Spinner />   <Spinner size="lg" label="Loading recordings" />
 * Waiting for a list, a table or cards? Show their skeleton instead.
 */
export declare const Spinner: ({ size, label, className }: {
    size?: "sm" | "md" | "lg";
    label?: string;
    className?: string;
}) => import("react").JSX.Element;
/** Lines of grey where text will be. The last line is shorter, as a paragraph's is. */
export declare const SkeletonText: ({ lines, label }: {
    lines?: number;
    label?: string;
}) => import("react").JSX.Element;
/** A table on its way, shaped like DataTable: a header, then rows with a person or name first. DataTable shows it for its first load. */
export declare const SkeletonTable: ({ rows, columns, label }: {
    rows?: number;
    columns?: number;
    label?: string;
}) => import("react").JSX.Element;
/** A grid of cards on its way, shaped like CardGrid and EntityCard. `variant` matches the cards to come; give the CardGrid's `min`. */
export declare const SkeletonCards: ({ count, min, variant, label }: {
    count?: number;
    min?: number;
    variant?: "cover" | "compact";
    label?: string;
}) => import("react").JSX.Element;
/** A list on its way: rows of a picture and two lines. No box of its own. `avatar={false}` for rows without a picture. */
export declare const SkeletonList: ({ rows, avatar, label }: {
    rows?: number;
    avatar?: boolean;
    label?: string;
}) => import("react").JSX.Element;
