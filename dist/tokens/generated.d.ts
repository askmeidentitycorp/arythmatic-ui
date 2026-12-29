/** Each look's Ant Design values, for antTokens(). */
export declare const antLooks: {
    normal: {
        light: {
            primary: string;
            link: string;
            layout: string;
            container: string;
            elevated: string;
            border: string;
            input: string;
            border2: string;
            text: string;
            text2: string;
            placeholder: string;
            error: string;
            rowHover: string;
            track: string;
            radius: number;
            radiusLG: number;
        };
        dark: {
            primary: string;
            link: string;
            layout: string;
            container: string;
            elevated: string;
            border: string;
            input: string;
            border2: string;
            text: string;
            text2: string;
            placeholder: string;
            error: string;
            rowHover: string;
            track: string;
            radius: number;
            radiusLG: number;
        };
    };
    clay: {
        light: {
            primary: string;
            link: string;
            layout: string;
            container: string;
            elevated: string;
            border: string;
            input: string;
            border2: string;
            text: string;
            text2: string;
            placeholder: string;
            error: string;
            rowHover: string;
            track: string;
            radius: number;
            radiusLG: number;
        };
        dark: {
            primary: string;
            link: string;
            layout: string;
            container: string;
            elevated: string;
            border: string;
            input: string;
            border2: string;
            text: string;
            text2: string;
            placeholder: string;
            error: string;
            rowHover: string;
            track: string;
            radius: number;
            radiusLG: number;
        };
    };
    glass: {
        light: {
            primary: string;
            link: string;
            layout: string;
            container: string;
            elevated: string;
            border: string;
            input: string;
            border2: string;
            text: string;
            text2: string;
            placeholder: string;
            error: string;
            rowHover: string;
            track: string;
            radius: number;
            radiusLG: number;
        };
        dark: {
            primary: string;
            link: string;
            layout: string;
            container: string;
            elevated: string;
            border: string;
            input: string;
            border2: string;
            text: string;
            text2: string;
            placeholder: string;
            error: string;
            rowHover: string;
            track: string;
            radius: number;
            radiusLG: number;
        };
    };
};
/** Ant derives its alert and message backgrounds from these, so they are mid-tone fills, not text colours. */
export declare const antShared: {
    font: string;
    warning: string;
    success: string;
    controlHeight: number;
    fontSize: number;
    cardPadding: number;
};
/** Series colours in their fixed order: amber, blue, clay red, green, violet. They tell apart with every common kind of colour blindness and hold 3:1 on the card, in light and dark; neighbours are what was checked, so don't reorder them. ECharts draws on a canvas, so the CSS variables can't reach it: axis text, tooltip and card colours come from Normal's tokens. */
export declare const chartColors: {
    light: string[];
    dark: string[];
};
/** Axis text, grid, tooltip and card colours for charts, from Normal's tokens. */
export declare const chartInk: {
    light: {
        muted: string;
        surface: string;
        text: string;
        grid: string;
    };
    dark: {
        muted: string;
        surface: string;
        text: string;
        grid: string;
    };
};
/** Avatar colours (personColor): all dark enough for white text, in both modes. */
export declare const peopleColors: string[];
/** The two text colours setAccent() picks --on-primary from. */
export declare const accentText: {
    dark: string;
    light: string;
};
/** Every look's surfaces, opaque, by mode: --primary-ink has to read on all of them. */
export declare const accentGrounds: {
    light: string[];
    dark: string[];
};
