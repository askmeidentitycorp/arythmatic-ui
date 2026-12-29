declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<import("vue").DefineComponent<{
    title: string;
    /** A sentence under the title, read out with it */
    description?: string;
    /** Where it slides in from. `bottom` is a sheet. */
    side?: "right" | "left" | "bottom";
    /** Width from the side: small 360, middle 480, large 720 (px at 16 px text). Never wider than the screen. */
    size?: "small" | "middle" | "large";
    /** On phones a side drawer becomes a bottom sheet, easier to reach; false keeps it at the side */
    phoneSheet?: boolean;
    /** CSS selector of what gets focus on open, in place of the first field */
    initialFocus?: string;
    /** false: a click on the dimmed page doesn't close it (Escape and ✕ still do) */
    closeOnBackdrop?: boolean;
} & {
    open: boolean;
}, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<{
    title: string;
    /** A sentence under the title, read out with it */
    description?: string;
    /** Where it slides in from. `bottom` is a sheet. */
    side?: "right" | "left" | "bottom";
    /** Width from the side: small 360, middle 480, large 720 (px at 16 px text). Never wider than the screen. */
    size?: "small" | "middle" | "large";
    /** On phones a side drawer becomes a bottom sheet, easier to reach; false keeps it at the side */
    phoneSheet?: boolean;
    /** CSS selector of what gets focus on open, in place of the first field */
    initialFocus?: string;
    /** false: a click on the dimmed page doesn't close it (Escape and ✕ still do) */
    closeOnBackdrop?: boolean;
} & {
    open: boolean;
}> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
    size: "small" | "middle" | "large";
    side: "bottom" | "left" | "right";
    phoneSheet: boolean;
    closeOnBackdrop: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>, {
    default(): unknown;
    footer?(): unknown; /** Beside the ✕: a secondary action */
    extra?(): unknown;
}>;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
