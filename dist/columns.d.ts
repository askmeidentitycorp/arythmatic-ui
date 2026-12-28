export declare const ACTIONS_KEY = "actions";
/** The last DataTable column, for RowActionsMenu: narrow, pinned to the end, its header read out but not shown.
 * DataTable puts its own translated word in the header, so `title` only matters for a plain a-table. */
export declare const actionsColumn: (width?: number, title?: string) => {
    key: string;
    title: import("vue").VNode<import("vue").RendererNode, import("vue").RendererElement, {
        [key: string]: any;
    }>;
    width: number;
    align: "center";
    fixed: "right";
};
