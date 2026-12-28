"use client";
import { jsxs, jsx } from "react/jsx-runtime";
import { useEditor, useEditorState, EditorContent } from "@tiptap/react";
import { useRef, useEffect, useState } from "react";
import { e as editorHtml, a as editorExtensions, s as syncEditor, c as currentBlock, f as editorTools, d as blocks, b as setBlock, g as applyLink, h as applyImage } from "../chunks/editorTools.js";
import { B as Button, c as cx, O as Own } from "../chunks/basics.js";
import { a as useLabels } from "../chunks/theme2.js";
function RichTextEditor({ value, onChange, label, placeholder, fields, images, topHeading = 2, disabled = false, tools }) {
  const change = useRef(onChange);
  useEffect(() => {
    change.current = onChange;
  });
  const known = useRef(value);
  const editor = useEditor({
    immediatelyRender: false,
    // drawn in the browser only, so the server's HTML matches
    content: value,
    editable: !disabled,
    extensions: editorExtensions(placeholder),
    editorProps: { attributes: { role: "textbox", "aria-multiline": "true", "aria-label": label } },
    onUpdate: ({ editor: e }) => change.current(known.current = editorHtml(e))
  });
  useEffect(() => {
    if (!editor || value === known.current) return;
    known.current = value;
    syncEditor(editor, value);
  }, [editor, value]);
  useEffect(() => {
    editor?.setEditable(!disabled);
  }, [editor, disabled]);
  const now = useEditorState({ editor, selector: ({ editor: e }) => e ? {
    active: [...editorTools.flat().map((t) => t.active), "link"].filter((n) => e.isActive(n)),
    block: currentBlock(e, topHeading),
    undo: e.can().undo(),
    redo: e.can().redo()
  } : null });
  const labels = useLabels();
  const [asking, setAsking] = useState(null);
  const [address, setAddress] = useState("");
  const [alt, setAlt] = useState("");
  const [refused, setRefused] = useState(false);
  function ask(what) {
    setAsking(asking === what ? null : what);
    setAddress(what === "link" ? editor?.getAttributes("link").href ?? "" : "");
    setAlt("");
    setRefused(false);
  }
  function apply(typed) {
    if (!editor) return;
    const ok = asking === "link" ? applyLink(editor, typed) : applyImage(editor, typed, alt);
    setRefused(!ok);
    if (ok) setAsking(null);
  }
  const onEnter = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      apply(address);
    }
  };
  const tool = (name, run, more) => /* @__PURE__ */ jsx("button", { type: "button", className: "ary-editor__tool", title: labels[name], "aria-label": labels[name], onClick: run, ...more, children: /* @__PURE__ */ jsx(Own, { name }) }, name);
  const addressLabel = asking === "link" ? labels.webAddress : labels.imageAddress;
  return /* @__PURE__ */ jsxs("div", { className: cx("ary-editor", disabled && "disabled"), children: [
    editor && now && !disabled && /* @__PURE__ */ jsxs("div", { className: "ary-editor__bar", role: "toolbar", "aria-label": labels.formatting, children: [
      /* @__PURE__ */ jsx("select", { className: "ary-editor__select", "aria-label": labels.formatting, value: now.block, onChange: (e) => setBlock(editor, e.target.value, topHeading), children: blocks.map((b) => /* @__PURE__ */ jsx("option", { value: b, children: labels[b] }, b)) }),
      editorTools.map((group, i) => /* @__PURE__ */ jsxs("span", { style: { display: "contents" }, children: [
        /* @__PURE__ */ jsx("span", { className: "ary-editor__sep" }),
        group.map((t) => tool(t.name, () => t.run(editor), { "aria-pressed": now.active.includes(t.active) }))
      ] }, i)),
      /* @__PURE__ */ jsx("span", { className: "ary-editor__sep" }),
      tool("link", () => ask("link"), { "aria-pressed": now.active.includes("link"), "aria-expanded": asking === "link" }),
      images && tool("image", () => ask("image"), { "aria-expanded": asking === "image" }),
      !!fields?.length && /* @__PURE__ */ jsxs("select", { className: "ary-editor__select", "aria-label": labels.insertField, value: "", onChange: (e) => editor.chain().focus().insertContent(`{{${e.target.value}}}`).run(), children: [
        /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: labels.insertField }),
        fields.map((f) => /* @__PURE__ */ jsx("option", { value: f.key, children: f.label }, f.key))
      ] }),
      tools?.(editor),
      /* @__PURE__ */ jsxs("span", { className: "ary-editor__end", children: [
        tool("undo", () => editor.chain().focus().undo().run(), { disabled: !now.undo }),
        tool("redo", () => editor.chain().focus().redo().run(), { disabled: !now.redo })
      ] })
    ] }),
    asking && /* @__PURE__ */ jsxs("div", { className: "ary-editor__ask", onKeyDown: (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setAsking(null);
      }
    }, children: [
      /* @__PURE__ */ jsx("input", { autoFocus: true, className: "ary-input", inputMode: "url", "aria-label": addressLabel, placeholder: addressLabel, "aria-invalid": refused, value: address, onChange: (e) => setAddress(e.target.value), onKeyDown: onEnter }, asking),
      asking === "image" && /* @__PURE__ */ jsx("input", { className: "ary-input", "aria-label": labels.imageText, placeholder: labels.imageText, value: alt, onChange: (e) => setAlt(e.target.value), onKeyDown: onEnter }),
      /* @__PURE__ */ jsx(Button, { variant: "primary", onClick: () => apply(address), children: labels.apply }),
      asking === "link" && now?.active.includes("link") && /* @__PURE__ */ jsx(Button, { onClick: () => apply(""), children: labels.remove })
    ] }),
    /* @__PURE__ */ jsx(EditorContent, { editor, className: "ary-editor__content" })
  ] });
}
export {
  RichTextEditor
};
