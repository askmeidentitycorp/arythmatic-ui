import { type ReactNode } from 'react';
export interface TabItem {
    value: string;
    label: ReactNode;
    /** A number after the label; leave out while unknown */
    count?: number;
    disabled?: boolean;
    /** What shows while this tab is picked */
    content: ReactNode;
}
/**
 * Pill tabs over panels: "Details, Activity, Files" on a record.
 *
 *   <Tabs label="Course sections" tabs={[{ value: 'details', label: 'Details', content: <Details /> }, …]} />
 *
 * Arrow keys, Home and End move between tabs. To filter one list ("All 42, Draft 9"), use StatusTabs: it has no panels.
 */
export declare function Tabs({ label, tabs, value, defaultValue, onValueChange, className }: {
    /** What the tabs are for, read out on the tab list */
    label: string;
    tabs: TabItem[];
    /** Controlled: the picked tab… */
    value?: string;
    /** …or uncontrolled, starting here (the first tab otherwise) */
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    className?: string;
}): import("react").JSX.Element;
interface ChoiceOwn {
    label: ReactNode;
    hint?: ReactNode;
    /** What's wrong and how to fix it; turns the control red */
    error?: ReactNode;
    disabled?: boolean;
    required?: boolean;
    /** For a plain form post */
    name?: string;
    id?: string;
    className?: string;
}
/**
 * A labelled checkbox: <Checkbox label="Email me a copy" checked={copy} onCheckedChange={setCopy} />.
 * `checked="indeterminate"` for a "some of these" box above a list.
 */
export declare function Checkbox({ label, hint, error, checked, defaultChecked, onCheckedChange, disabled, required, name, value, id, className }: ChoiceOwn & {
    checked?: boolean | 'indeterminate';
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    value?: string;
}): import("react").JSX.Element;
/** An on/off setting that takes effect at once: <Switch label="Notify me" checked={on} onCheckedChange={setOn} />. In a form saved with a button, use a Checkbox. */
export declare function Switch({ label, hint, error, checked, defaultChecked, onCheckedChange, disabled, required, name, id, className }: ChoiceOwn & {
    checked?: boolean;
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
}): import("react").JSX.Element;
export interface RadioOption {
    value: string;
    label: ReactNode; /** A line under this option */
    hint?: ReactNode;
    disabled?: boolean;
}
/**
 * One of a few options, all in view: <RadioGroup label="Billing" options={[{ value: 'month', label: 'Monthly' }, …]} value={v} onValueChange={setV} />.
 * More than about six, or short of room: a SelectField.
 */
export declare function RadioGroup({ label, hint, error, options, value, defaultValue, onValueChange, disabled, required, name, id, orientation, className }: ChoiceOwn & {
    /** The question, read out for the group */
    label: ReactNode;
    options: RadioOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    orientation?: 'vertical' | 'horizontal';
}): import("react").JSX.Element;
export {};
