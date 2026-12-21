import type { Editor } from '@tiptap/core';
import type { SvgName } from './svg';
import type { Labels } from './words';
/** The formatting both editors keep. Anything else in saved HTML (colours, alignment, tables) is dropped when it is opened. */
export declare const editorExtensions: (placeholder?: string) => (import("@tiptap/core").Extension<import("@tiptap/starter-kit").StarterKitOptions, any> | import("@tiptap/core").Node<import("@tiptap/extension-image").ImageOptions, any> | import("@tiptap/core").Extension<import("@tiptap/extensions").PlaceholderOptions, any>)[];
/** '' for an empty document, not '<p></p>'. */
export declare const editorHtml: (e: Editor) => string;
/** Show another value without reporting it back as an edit. */
export declare function syncEditor(e: Editor | null | undefined, html: string): void;
export interface EditorTool {
    name: keyof Labels & SvgName;
    run: (e: Editor) => void;
    active?: string;
}
/** Toolbar groups, split by a divider. */
export declare const editorTools: EditorTool[][];
export type Block = 'paragraph' | 'heading' | 'subheading';
export declare const blocks: Block[];
/** `top` is the heading level "Heading" makes; "Subheading" is one below it. */
export declare const currentBlock: (e: Editor, top: number) => Block;
export declare function setBlock(e: Editor, block: Block, top: 1 | 2): void;
/** "example.com" → "https://example.com"; {{fields}}, mailto: and full addresses stay as typed. */
export declare const fullUrl: (typed: string) => string;
/** False when the address isn't allowed (javascript:, a picture that isn't https). Empty takes the link off. */
export declare function applyLink(e: Editor, typed: string): boolean;
export declare function applyImage(e: Editor, typed: string, alt: string): boolean;
