import { type ComponentProps, type ReactNode } from 'react';
import { type SvgName } from '../svg';
export declare const cx: (...names: (string | false | null | undefined)[]) => string;
/** An SVG string from @arythmatic/icons: <Icon svg={bell} />. Decorative; name the button or link around it. */
export declare const Icon: ({ svg: raw, className }: {
    svg: string;
    className?: string;
}) => import("react").JSX.Element;
export declare const Own: ({ name, className }: {
    name: SvgName;
    className?: string;
}) => import("react").JSX.Element;
/** The wordmark, or the A `mark` where space is tight. As tall as its box. */
export declare const ArythmaticLogo: ({ mark }: {
    mark?: boolean;
}) => import("react").JSX.Element;
export interface ButtonProps extends ComponentProps<'button'> {
    /** One `primary` per view; `text` for quiet actions */
    variant?: 'default' | 'primary' | 'text';
    danger?: boolean;
    size?: 'small' | 'middle';
    loading?: boolean;
    icon?: ReactNode;
}
export declare function Button({ variant, danger, size, loading, icon, className, disabled, children, type, ...rest }: ButtonProps): import("react").JSX.Element;
/**
 * An icon-only button that can't ship without a name. The name shows as a tooltip on hover, keyboard focus and long press;
 * `tooltip` says something else there, `noTooltip` leaves it out (a toolbar that labels its buttons another way).
 */
export declare const IconButton: ({ label, icon, className, tooltip, noTooltip, ...rest }: Omit<ButtonProps, "children" | "icon"> & {
    label: string;
    icon: ReactNode;
    tooltip?: string;
    noTooltip?: boolean;
}) => import("react").JSX.Element;
interface FieldOwn {
    label: string;
    hint?: ReactNode; /** What's wrong and how to fix it; turns the field red */
    error?: ReactNode;
}
/** A labelled input: <TextField label="Email" type="email" error={errors.email} /> */
export declare function TextField({ label, hint, error, className, ...rest }: FieldOwn & ComponentProps<'input'>): import("react").JSX.Element;
export declare function TextArea({ label, hint, error, className, ...rest }: FieldOwn & ComponentProps<'textarea'>): import("react").JSX.Element;
/** The browser's own select, with <option>s as children. */
export declare function SelectField({ label, hint, error, className, ...rest }: FieldOwn & ComponentProps<'select'>): import("react").JSX.Element;
/** A dialog over the page: <Modal open={open} title="Rename" onClose={close} footer={<Button variant="primary">Save</Button>}>…</Modal>. Escape and the backdrop close it. */
export declare function Modal({ open, title, onClose, footer, children }: {
    open: boolean;
    title: string;
    onClose: () => void;
    footer?: ReactNode;
    children?: ReactNode;
}): import("react").JSX.Element | null;
export interface DangerConfirm {
    title: string; /** What will happen, in a sentence */
    content?: string; /** The verb: "Delete user", never "OK" */
    okText: string;
}
/** Asks before something destructive. Focus starts on Cancel; the button spins until `onConfirm` settles, then it closes. Report errors inside `onConfirm`. */
export declare function ConfirmDanger({ title, content, okText, onConfirm, onClose }: DangerConfirm & {
    onConfirm: () => unknown;
    onClose: () => void;
}): import("react").JSX.Element;
/** A button that opens something beside it, over everything else; closes on Escape or a click elsewhere. `children` gets `close`. */
export declare function Popover({ trigger, children, side, menu }: {
    trigger: (p: {
        popoverTarget: string;
        'aria-expanded': boolean;
        'aria-haspopup': 'menu' | 'dialog';
    }) => ReactNode;
    children: (close: () => void) => ReactNode;
    side?: 'bottom' | 'top' | 'end';
    menu?: string;
}): import("react").JSX.Element;
export interface MenuItem {
    key: string;
    label: string;
    icon?: ReactNode;
    danger?: boolean;
    disabled?: boolean; /** Why it's disabled */
    title?: string;
    onClick: () => unknown;
}
/** The rows inside a menu Popover. Red ones go behind a divider: list them last. */
export declare const MenuItems: ({ items, close }: {
    items: MenuItem[];
    close: () => void;
}) => import("react").JSX.Element;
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
export {};
