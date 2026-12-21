import type { Editor } from '@tiptap/core';
import { type ReactNode } from 'react';
/**
 * Formatted text as HTML: <RichTextEditor value={html} onChange={setHtml} label="Message" placeholder="Write a message" />
 * `fields` adds "Insert field", which writes {{key}}; `images` adds pictures by web address; `topHeading={1}` for emails; `tools` adds your own buttons.
 * The HTML is whatever a person typed or pasted: clean it on the server before you show it to others.
 */
export declare function RichTextEditor({ value, onChange, label, placeholder, fields, images, topHeading, disabled, tools }: {
    value: string;
    onChange: (html: string) => void;
    label: string;
    placeholder?: string;
    fields?: {
        key: string;
        label: string;
    }[];
    images?: boolean;
    topHeading?: 1 | 2;
    disabled?: boolean;
    tools?: (editor: Editor) => ReactNode;
}): import("react").JSX.Element;
