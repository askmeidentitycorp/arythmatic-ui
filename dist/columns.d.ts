export declare const ACTIONS_KEY = "actions";
/** The last DataTable column, for RowActionsMenu: narrow, pinned to the end, its header read out but not shown. */
export declare const actionsColumn: (width?: number) => {
    key: string;
    title: import("vue").VNode<import("vue").RendererNode, import("vue").RendererElement, {
        [key: string]: any;
    }>;
    width: number;
    align: "center";
    fixed: "right";
};
