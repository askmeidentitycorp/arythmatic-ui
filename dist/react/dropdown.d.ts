import { type ReactElement, type ReactNode } from 'react';
import { type DangerConfirm, type MenuItem } from './basics';
/** One row of a DropdownMenu. Plain rows need only `key`, `label` and `onSelect`. */
export type DropdownItem = {
    type?: 'item';
    key: string;
    label: ReactNode;
    icon?: ReactNode; /** Keys shown at the end: ['Ctrl', 'D'] */
    shortcut?: string[];
    danger?: boolean;
    disabled?: boolean; /** Why it's disabled */
    title?: string;
    onSelect: () => unknown;
} | {
    type: 'checkbox';
    key: string;
    label: ReactNode;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    disabled?: boolean;
} | {
    type: 'separator';
    key?: string;
} | {
    type: 'group';
    key: string; /** Heading over the rows */
    label?: string;
    items: DropdownItem[];
} | {
    type: 'submenu';
    key: string;
    label: ReactNode;
    icon?: ReactNode;
    disabled?: boolean;
    items: DropdownItem[];
};
/**
 * A menu of actions under a button, on Radix: arrow keys, typing a letter, Home and End, submenus to the side, Escape.
 * Checkbox rows stay open when ticked. Destructive rows go last, behind a separator.
 *
 *   <DropdownMenu trigger={<Button>Sort</Button>} items={[
 *     { type: 'group', key: 'view', label: 'Show', items: [{ type: 'checkbox', key: 'archived', label: 'Archived', checked, onCheckedChange: setChecked }] },
 *     { type: 'separator' },
 *     { key: 'export', label: 'Export', shortcut: ['Ctrl', 'E'], onSelect: exportAll },
 *   ]} />
 */
export declare function DropdownMenu({ trigger, items, align, side, open, onOpenChange, label }: {
    /** One element that takes a ref: a Button or IconButton */
    trigger: ReactElement;
    items: DropdownItem[];
    align?: 'start' | 'center' | 'end';
    side?: 'top' | 'bottom';
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Names the menu when the button's own name doesn't fit */
    label?: string;
}): import("react").JSX.Element;
export interface RowAction extends MenuItem {
    hidden?: boolean;
    confirm?: DangerConfirm;
}
/** The one ⋮ menu for a row or card. Destructive actions go last, in red; one with `confirm` asks first. */
export declare function RowActionsMenu({ actions, label, className }: {
    actions: RowAction[];
    label: string;
    className?: string;
}): import("react").JSX.Element | null;
