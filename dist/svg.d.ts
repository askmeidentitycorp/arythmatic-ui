export declare const svg: {
    alertTriangle: string;
    bold: string;
    chevronDown: string;
    ellipsisVertical: string;
    image: string;
    inbox: string;
    italic: string;
    link: string;
    list: string;
    listOrdered: string;
    menu: string;
    palette: string;
    panelLeftClose: string;
    panelLeftOpen: string;
    quote: string;
    redo: string;
    refreshCw: string;
    search: string;
    underline: string;
    undo: string;
    x: string;
};
export type SvgName = keyof typeof svg;
/** Sized like text: 1em. */
export declare const sized: (raw: string) => string;
