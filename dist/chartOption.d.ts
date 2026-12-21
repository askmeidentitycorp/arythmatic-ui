/**
 * Series colours in their fixed order: amber, blue, clay red, green, violet. They tell apart with every common kind of
 * colour blindness and hold 3:1 on the card, in light and dark; neighbours are what was checked, so don't reorder them.
 * ECharts draws on a canvas, so the CSS variables can't reach it.
 */
export declare const chartColors: {
    light: string[];
    dark: string[];
};
export interface ChartSeries {
    name: string;
    data: (number | null)[];
}
export interface ChartProps {
    /** Says what the chart shows, for people who can't see it: "Paid invoices by month" */
    label: string;
    type?: 'bar' | 'line';
    categories: string[];
    /** At most five, always in the same order, so a series keeps its colour when others are filtered out. Fold the rest into "Other". */
    series: ChartSeries[];
    /** Bars only: long category names read better sideways */
    horizontal?: boolean;
    /** Bars only: parts of a whole */
    stacked?: boolean;
    height?: number;
    /** For the tooltip and the table: (v) => money(v, 'INR') */
    format?: (v: number) => string;
    /** Counts: no 0.5 on the axis */
    integer?: boolean;
}
export declare const plain: (v: number) => string;
export declare function chartOption(p: ChartProps, dark: boolean): {
    color: string[];
    textStyle: {
        fontFamily: string;
    };
    animationDuration: number;
    grid: {
        left: number;
        right: number;
        top: number;
        bottom: number;
        containLabel: boolean;
    };
    tooltip: {
        trigger: string;
        backgroundColor: string;
        borderColor: string;
        textStyle: {
            color: string;
            fontSize: number;
        };
        axisPointer: {
            type: string;
            lineStyle: {
                color: string;
                type: string;
                width: number;
            };
            shadowStyle?: undefined;
        } | {
            type: string;
            shadowStyle: {
                color: string;
            };
            lineStyle?: undefined;
        };
        valueFormatter: (v: unknown) => string;
    };
    xAxis: {
        type: string;
        minInterval: number | undefined;
        splitLine: {
            lineStyle: {
                color: string;
            };
        };
        axisLine: {
            show: boolean;
        };
        axisTick: {
            show: boolean;
        };
        axisLabel: {
            color: string;
            fontSize: number;
            formatter: (v: number) => string;
        };
    } | {
        type: string;
        data: string[];
        inverse: boolean;
        boundaryGap: boolean;
        axisTick: {
            show: boolean;
        };
        axisLine: {
            lineStyle: {
                color: string;
            };
        };
        axisLabel: {
            width?: number | undefined;
            overflow?: string | undefined;
            color: string;
            fontSize: number;
            hideOverlap: boolean;
        };
    };
    yAxis: {
        type: string;
        minInterval: number | undefined;
        splitLine: {
            lineStyle: {
                color: string;
            };
        };
        axisLine: {
            show: boolean;
        };
        axisTick: {
            show: boolean;
        };
        axisLabel: {
            color: string;
            fontSize: number;
            formatter: (v: number) => string;
        };
    } | {
        type: string;
        data: string[];
        inverse: boolean;
        boundaryGap: boolean;
        axisTick: {
            show: boolean;
        };
        axisLine: {
            lineStyle: {
                color: string;
            };
        };
        axisLabel: {
            width?: number | undefined;
            overflow?: string | undefined;
            color: string;
            fontSize: number;
            hideOverlap: boolean;
        };
    };
    series: ({
        areaStyle?: {
            opacity: number;
        } | undefined;
        name: string;
        type: string;
        data: (number | null)[];
        symbol: string;
        symbolSize: number;
        showSymbol: boolean;
        lineStyle: {
            width: number;
            cap: string;
            join: string;
        };
        itemStyle: {
            borderColor: string;
            borderWidth: number;
            borderRadius?: undefined;
        };
        stack?: undefined;
        barMaxWidth?: undefined;
        barGap?: undefined;
        emphasis?: undefined;
    } | {
        name: string;
        type: string;
        data: (number | null)[];
        stack: string | undefined;
        barMaxWidth: number;
        barGap: string;
        emphasis: {
            focus: string;
        };
        itemStyle: {
            borderRadius: number | number[];
            borderColor: string;
            borderWidth: number;
        };
    })[];
};
/** Draws in `el` and follows its size. `update` on every change of props or mode. */
export declare function mountChart(el: HTMLElement): {
    update: (p: ChartProps, dark: boolean) => void;
    destroy(): void;
};
