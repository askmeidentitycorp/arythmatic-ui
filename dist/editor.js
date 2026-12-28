import { defineComponent, useModel, watch, onBeforeUnmount, ref, openBlock, createElementBlock, normalizeClass, unref, createElementVNode, Fragment, renderList, toDisplayString, createCommentVNode, renderSlot, withKeys, withModifiers, withDirectives, vModelText, createVNode, mergeModels, nextTick } from "vue";
import { useEditor, EditorContent } from "@tiptap/vue-3";
import { e as editorHtml, a as editorExtensions, s as syncEditor, b as setBlock, c as currentBlock, d as blocks, f as editorTools, g as applyLink, h as applyImage } from "./chunks/editorTools.js";
import { b as useLabels } from "./chunks/locale.js";
import { s as sized, a as svg } from "./chunks/svg.js";
const _hoisted_1 = ["aria-label"];
const _hoisted_2 = ["aria-label", "value"];
const _hoisted_3 = ["value"];
const _hoisted_4 = ["title", "aria-label", "aria-pressed", "onClick", "innerHTML"];
const _hoisted_5 = ["title", "aria-label", "aria-pressed", "aria-expanded", "innerHTML"];
const _hoisted_6 = ["title", "aria-label", "aria-expanded", "innerHTML"];
const _hoisted_7 = ["aria-label"];
const _hoisted_8 = {
  value: "",
  selected: "",
  disabled: ""
};
const _hoisted_9 = ["value"];
const _hoisted_10 = { class: "ary-editor__end" };
const _hoisted_11 = ["title", "aria-label", "disabled", "onClick", "innerHTML"];
const _hoisted_12 = ["aria-label", "placeholder", "aria-invalid"];
const _hoisted_13 = ["aria-label", "placeholder"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "RichTextEditor",
  props: /* @__PURE__ */ mergeModels({
    label: {},
    placeholder: {},
    fields: {},
    images: { type: Boolean },
    topHeading: { default: 2 },
    disabled: { type: Boolean }
  }, {
    "modelValue": { required: true },
    "modelModifiers": {}
  }),
  emits: ["update:modelValue"],
  setup(__props) {
    const labels = useLabels();
    const props = __props;
    const model = useModel(__props, "modelValue");
    const editor = useEditor({
      content: model.value,
      editable: !props.disabled,
      extensions: editorExtensions(props.placeholder),
      editorProps: { attributes: { role: "textbox", "aria-multiline": "true", "aria-label": props.label } },
      onUpdate: ({ editor: e }) => {
        model.value = editorHtml(e);
      }
    });
    watch(model, (html) => syncEditor(editor.value, html));
    watch(() => props.disabled, (off) => editor.value?.setEditable(!off));
    onBeforeUnmount(() => editor.value?.destroy());
    const asking = ref(null);
    const address = ref("");
    const alt = ref("");
    const refused = ref(false);
    const input = ref();
    function ask(what) {
      asking.value = asking.value === what ? null : what;
      address.value = what === "link" ? editor.value?.getAttributes("link").href ?? "" : "";
      alt.value = "";
      refused.value = false;
      nextTick(() => input.value?.focus());
    }
    function apply(typed) {
      const e = editor.value;
      if (!e) return;
      refused.value = !(asking.value === "link" ? applyLink(e, typed) : applyImage(e, typed, alt.value));
      if (!refused.value) asking.value = null;
    }
    function insertField(e) {
      const select = e.target;
      editor.value?.chain().focus().insertContent(`{{${select.value}}}`).run();
      select.value = "";
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["ary-editor", { disabled: __props.disabled }])
      }, [
        unref(editor) && !__props.disabled ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "ary-editor__bar",
          role: "toolbar",
          "aria-label": unref(labels).formatting
        }, [
          createElementVNode("select", {
            class: "ary-editor__select",
            "aria-label": unref(labels).formatting,
            value: unref(currentBlock)(unref(editor), __props.topHeading),
            onChange: _cache[0] || (_cache[0] = ($event) => unref(setBlock)(unref(editor), $event.target.value, __props.topHeading))
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(blocks), (b) => {
              return openBlock(), createElementBlock("option", {
                key: b,
                value: b
              }, toDisplayString(unref(labels)[b]), 9, _hoisted_3);
            }), 128))
          ], 40, _hoisted_2),
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(editorTools), (group, i) => {
            return openBlock(), createElementBlock(Fragment, { key: i }, [
              _cache[10] || (_cache[10] = createElementVNode("span", { class: "ary-editor__sep" }, null, -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(group, (t) => {
                return openBlock(), createElementBlock("button", {
                  key: t.name,
                  type: "button",
                  class: "ary-editor__tool",
                  title: unref(labels)[t.name],
                  "aria-label": unref(labels)[t.name],
                  "aria-pressed": unref(editor).isActive(t.active),
                  onClick: ($event) => t.run(unref(editor)),
                  innerHTML: unref(sized)(unref(svg)[t.name])
                }, null, 8, _hoisted_4);
              }), 128))
            ], 64);
          }), 128)),
          _cache[11] || (_cache[11] = createElementVNode("span", { class: "ary-editor__sep" }, null, -1)),
          createElementVNode("button", {
            type: "button",
            class: "ary-editor__tool",
            title: unref(labels).link,
            "aria-label": unref(labels).link,
            "aria-pressed": unref(editor).isActive("link"),
            "aria-expanded": asking.value === "link",
            onClick: _cache[1] || (_cache[1] = ($event) => ask("link")),
            innerHTML: unref(sized)(unref(svg).link)
          }, null, 8, _hoisted_5),
          __props.images ? (openBlock(), createElementBlock("button", {
            key: 0,
            type: "button",
            class: "ary-editor__tool",
            title: unref(labels).image,
            "aria-label": unref(labels).image,
            "aria-expanded": asking.value === "image",
            onClick: _cache[2] || (_cache[2] = ($event) => ask("image")),
            innerHTML: unref(sized)(unref(svg).image)
          }, null, 8, _hoisted_6)) : createCommentVNode("", true),
          __props.fields?.length ? (openBlock(), createElementBlock("select", {
            key: 1,
            class: "ary-editor__select",
            "aria-label": unref(labels).insertField,
            onChange: insertField
          }, [
            createElementVNode("option", _hoisted_8, toDisplayString(unref(labels).insertField), 1),
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.fields, (f) => {
              return openBlock(), createElementBlock("option", {
                key: f.key,
                value: f.key
              }, toDisplayString(f.label), 9, _hoisted_9);
            }), 128))
          ], 40, _hoisted_7)) : createCommentVNode("", true),
          renderSlot(_ctx.$slots, "tools", { editor: unref(editor) }),
          createElementVNode("span", _hoisted_10, [
            (openBlock(), createElementBlock(Fragment, null, renderList(["undo", "redo"], (name) => {
              return createElementVNode("button", {
                key: name,
                type: "button",
                class: "ary-editor__tool",
                title: unref(labels)[name],
                "aria-label": unref(labels)[name],
                disabled: !unref(editor).can()[name](),
                onClick: ($event) => unref(editor).chain().focus()[name]().run(),
                innerHTML: unref(sized)(unref(svg)[name])
              }, null, 8, _hoisted_11);
            }), 64))
          ])
        ], 8, _hoisted_1)) : createCommentVNode("", true),
        asking.value ? (openBlock(), createElementBlock("div", {
          key: 1,
          class: "ary-editor__ask",
          onKeydown: _cache[9] || (_cache[9] = withKeys(withModifiers(($event) => asking.value = null, ["stop"]), ["esc"]))
        }, [
          withDirectives(createElementVNode("input", {
            ref_key: "input",
            ref: input,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => address.value = $event),
            class: "ary-input",
            inputmode: "url",
            "aria-label": asking.value === "link" ? unref(labels).webAddress : unref(labels).imageAddress,
            placeholder: asking.value === "link" ? unref(labels).webAddress : unref(labels).imageAddress,
            "aria-invalid": refused.value,
            onKeydown: _cache[4] || (_cache[4] = withKeys(withModifiers(($event) => apply(address.value), ["prevent"]), ["enter"]))
          }, null, 40, _hoisted_12), [
            [vModelText, address.value]
          ]),
          asking.value === "image" ? withDirectives((openBlock(), createElementBlock("input", {
            key: 0,
            "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => alt.value = $event),
            class: "ary-input",
            "aria-label": unref(labels).imageText,
            placeholder: unref(labels).imageText,
            onKeydown: _cache[6] || (_cache[6] = withKeys(withModifiers(($event) => apply(address.value), ["prevent"]), ["enter"]))
          }, null, 40, _hoisted_13)), [
            [vModelText, alt.value]
          ]) : createCommentVNode("", true),
          createElementVNode("button", {
            type: "button",
            class: "ary-btn primary",
            onClick: _cache[7] || (_cache[7] = ($event) => apply(address.value))
          }, toDisplayString(unref(labels).apply), 1),
          asking.value === "link" && unref(editor)?.isActive("link") ? (openBlock(), createElementBlock("button", {
            key: 1,
            type: "button",
            class: "ary-btn",
            onClick: _cache[8] || (_cache[8] = ($event) => apply(""))
          }, toDisplayString(unref(labels).remove), 1)) : createCommentVNode("", true)
        ], 32)) : createCommentVNode("", true),
        createVNode(unref(EditorContent), {
          editor: unref(editor),
          class: "ary-editor__content"
        }, null, 8, ["editor"])
      ], 2);
    };
  }
});
export {
  _sfc_main as RichTextEditor
};
