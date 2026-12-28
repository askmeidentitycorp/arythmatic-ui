import { type ReactNode } from 'react';
export declare function Tooltip({ content, children, side, delay }: {
    content: ReactNode;
    children: ReactNode;
    side?: 'top' | 'bottom' | 'left' | 'right';
    delay?: number;
}): import("react").JSX.Element;
