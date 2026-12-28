import { type ReactNode } from 'react';
/**
 * A few words about the thing under the pointer or keyboard focus: what an icon button does, the full text of a cut-off name.
 *
 *   <Tooltip content="Archive"><button …/></Tooltip>      the child must take a ref and props (a DOM element or a component that passes them on)
 *
 * Opens after 400 ms on hover, at once on keyboard focus, on a long press on touch screens; Escape closes it.
 * Never put the only copy of something in a tooltip: phones rarely see it. IconButton already has one.
 */
export declare function Tooltip({ content, children, side, delay }: {
    content: ReactNode;
    children: ReactNode;
    side?: 'top' | 'bottom' | 'left' | 'right';
    delay?: number;
}): import("react").JSX.Element;
