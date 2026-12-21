import Image from "@tiptap/extension-image";
import { Placeholder } from "@tiptap/extensions";
import StarterKit from "@tiptap/starter-kit";
const editorExtensions = (placeholder) => [
  StarterKit.configure({ link: { openOnClick: false, defaultProtocol: "https", HTMLAttributes: { rel: "noopener noreferrer", target: "_blank" } } }),
  Image,
  // always, so an old picture survives even when the toolbar has no image button
  Placeholder.configure({ placeholder: placeholder ?? "" })
];
const editorHtml = (e) => e.isEmpty && !e.getHTML().includes("<img") ? "" : e.getHTML();
function syncEditor(e, html) {
  if (e && html !== editorHtml(e)) e.commands.setContent(html, { emitUpdate: false });
}
const mark = (name, run, active = name) => ({ name, run, active });
const editorTools = [
  [
    mark("bold", (e) => e.chain().focus().toggleBold().run()),
    mark("italic", (e) => e.chain().focus().toggleItalic().run()),
    mark("underline", (e) => e.chain().focus().toggleUnderline().run())
  ],
  [
    mark("list", (e) => e.chain().focus().toggleBulletList().run(), "bulletList"),
    mark("listOrdered", (e) => e.chain().focus().toggleOrderedList().run(), "orderedList"),
    mark("quote", (e) => e.chain().focus().toggleBlockquote().run(), "blockquote")
  ]
];
const blocks = ["paragraph", "heading", "subheading"];
const currentBlock = (e, top) => e.isActive("heading", { level: top + 1 }) || [3, 4, 5, 6].some((level) => level > top && e.isActive("heading", { level })) ? "subheading" : e.isActive("heading") ? "heading" : "paragraph";
function setBlock(e, block, top) {
  const c = e.chain().focus();
  if (block === "paragraph") c.setParagraph().run();
  else c.setHeading({ level: block === "heading" ? top : top + 1 }).run();
}
const fullUrl = (typed) => /^[\w-]+(\.[\w-]+)+([/?#:]|$)/.test(typed.trim()) ? `https://${typed.trim()}` : typed.trim();
function applyLink(e, typed) {
  const c = e.chain().focus().extendMarkRange("link");
  const href = fullUrl(typed);
  if (!href) return c.unsetLink().run();
  if (/^\s*(javascript|data|vbscript):/i.test(href)) return false;
  if (e.state.selection.empty && !e.isActive("link")) return c.insertContent({ type: "text", text: typed.trim(), marks: [{ type: "link", attrs: { href } }] }).run();
  return c.setLink({ href }).run();
}
function applyImage(e, typed, alt) {
  const src = fullUrl(typed);
  return /^https:\/\//i.test(src) && e.chain().focus().setImage({ src, alt }).run();
}
export {
  editorExtensions as a,
  setBlock as b,
  currentBlock as c,
  blocks as d,
  editorHtml as e,
  editorTools as f,
  applyLink as g,
  applyImage as h,
  syncEditor as s
};
