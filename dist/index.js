import { Modal, theme, ConfigProvider, Input, Button, Dropdown, Menu, Table, Tooltip } from "ant-design-vue";
import { l as labels, a as provideMessages, p as provideDirection, b as useLabels } from "./chunks/locale.js";
import { u } from "./chunks/locale.js";
import { h, defineComponent, computed, watchEffect, openBlock, createBlock, unref, withCtx, renderSlot, ref, watch, onBeforeUnmount, createElementBlock, createVNode, createCommentVNode, createTextVNode, toDisplayString, useModel, normalizeClass, createElementVNode, Fragment, mergeModels, useSlots, useAttrs, mergeProps, createSlots, renderList, normalizeProps, guardReactiveProps, resolveDynamicComponent, withModifiers, normalizeStyle, withDirectives, vModelCheckbox } from "vue";
import { s as syncGlass } from "./chunks/glass.js";
import { G, a } from "./chunks/glass.js";
import { e as applyTheme, d as applyDirection, f as setAccent, b as antTheme } from "./chunks/theme.js";
import { M, S, a as a2, c, r, s, t } from "./chunks/theme.js";
import { u as useTheme } from "./chunks/useTheme.js";
import { s as s2 } from "./chunks/useTheme.js";
import { _, a as a3 } from "./chunks/AppShell.vue_vue_type_script_setup_true_lang.js";
import { e as IconSearch, f as IconChevronDown, g as IconX, h as IconAlert, i as IconRefresh, j as IconEllipsis, a as _sfc_main$d } from "./chunks/PersonAvatar.vue_vue_type_script_setup_true_lang.js";
import { _ as _2, s as s3 } from "./chunks/PersonAvatar.vue_vue_type_script_setup_true_lang.js";
import { j as _sfc_main$a, c as _sfc_main$b, n as _sfc_main$c } from "./chunks/Banner.vue_vue_type_script_setup_true_lang.js";
import { _ as _3, a as a4, b, d, e, f, g, h as h2, i, k, l, m, o, p } from "./chunks/Banner.vue_vue_type_script_setup_true_lang.js";
import { RouterLink } from "vue-router";
import { b as tint, i as initials } from "./chunks/focusTrap.js";
import { c as c2, d as d2, e as e2, h as h3, m as m2, p as p2, a as a5, r as r2, t as t2, f as f2, g as g2, j } from "./chunks/focusTrap.js";
import { T, t as t3 } from "./chunks/feedbackSvg.js";
function confirmDanger({ onConfirm, ...options }) {
  Modal.confirm({
    ...options,
    okButtonProps: { danger: true },
    cancelText: options.cancelText ?? labels.cancel,
    autoFocusButton: "cancel",
    centered: true,
    async onOk() {
      try {
        await onConfirm();
      } catch (e3) {
        console.error(e3);
      }
    }
  });
}
const ACTIONS_KEY = "actions";
const actionsColumn = (width = 56, title = labels.actions) => ({
  key: ACTIONS_KEY,
  title: h("span", { class: "ary-sr" }, title),
  width,
  align: "center",
  fixed: "right"
});
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "ThemeProvider",
  props: {
    fixed: { type: Boolean },
    messages: {},
    direction: {},
    accent: {},
    darkClass: {},
    lightClass: {},
    themeAttr: {},
    styleAttr: {},
    normalName: {}
  },
  setup(__props) {
    const props = __props;
    provideMessages(() => props.messages);
    provideDirection(() => props.direction);
    const outer = useLabels();
    const labels2 = new Proxy(outer, { get: (all, key) => props.messages?.[key] ?? Reflect.get(all, key) });
    const theme$1 = useTheme();
    const style = computed(() => props.fixed ? "normal" : theme$1.style);
    const dark = computed(() => !props.fixed && theme$1.dark);
    watchEffect(() => {
      const { darkClass, lightClass, themeAttr, styleAttr, normalName } = props;
      applyTheme(style.value, dark.value, { darkClass, lightClass, themeAttr, styleAttr, normalName });
      syncGlass(style.value === "glass");
    });
    watchEffect(() => applyDirection(props.direction));
    watchEffect(() => {
      if (props.accent !== void 0) setAccent(props.accent);
    });
    const config = computed(() => antTheme(style.value, dark.value, theme, props.accent));
    const PICKERS = ["Select", "Cascader", "TreeSelect", "AutoComplete"];
    const renderEmpty = (name) => h("div", { class: "ary-empty-quiet" }, PICKERS.includes(name ?? "") ? labels2.noMatches : labels2.nothingHere);
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(ConfigProvider), {
        theme: config.value,
        "render-empty": renderEmpty,
        direction: __props.direction
      }, {
        default: withCtx(() => [
          renderSlot(_ctx.$slots, "default")
        ]),
        _: 3
      }, 8, ["theme", "direction"]);
    };
  }
});
const _hoisted_1$5 = { class: "ary-surface ary-filters" };
const _hoisted_2$5 = {
  key: 2,
  class: "ary-filters__end"
};
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "FilterBar",
  props: {
    search: { default: void 0 },
    searchLabel: { default: void 0 },
    activeFilters: { default: 0 }
  },
  emits: ["update:search", "clear"],
  setup(__props, { emit: __emit }) {
    const labels2 = useLabels();
    const props = __props;
    const emit = __emit;
    const text = ref(props.search ?? "");
    let timer;
    watch(() => props.search, (v) => {
      clearTimeout(timer);
      text.value = v ?? "";
    });
    function send() {
      clearTimeout(timer);
      if (text.value !== props.search) emit("update:search", text.value);
    }
    function onType(v) {
      text.value = v;
      clearTimeout(timer);
      timer = setTimeout(send, 300);
    }
    onBeforeUnmount(() => clearTimeout(timer));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$5, [
        __props.search !== void 0 ? (openBlock(), createBlock(unref(Input), {
          key: 0,
          class: "ary-filters__search",
          value: text.value,
          "allow-clear": "",
          placeholder: __props.searchLabel ?? unref(labels2).search,
          "aria-label": __props.searchLabel ?? unref(labels2).search,
          "onUpdate:value": onType,
          onPressEnter: send
        }, {
          prefix: withCtx(() => [
            createVNode(unref(IconSearch), { class: "ary-muted" })
          ]),
          _: 1
        }, 8, ["value", "placeholder", "aria-label"])) : createCommentVNode("", true),
        renderSlot(_ctx.$slots, "default"),
        __props.activeFilters ? (openBlock(), createBlock(unref(Button), {
          key: 1,
          type: "link",
          size: "small",
          onClick: _cache[0] || (_cache[0] = ($event) => emit("clear"))
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString(unref(labels2).clearFilters) + " (" + toDisplayString(__props.activeFilters) + ")", 1)
          ]),
          _: 1
        })) : createCommentVNode("", true),
        _ctx.$slots.end ? (openBlock(), createElementBlock("div", _hoisted_2$5, [
          renderSlot(_ctx.$slots, "end")
        ])) : createCommentVNode("", true)
      ]);
    };
  }
});
const _hoisted_1$4 = {
  type: "button",
  class: "ary-filter__btn ary-filter__pick",
  "aria-haspopup": "menu"
};
const _hoisted_2$4 = ["aria-label"];
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "FilterChip",
  props: /* @__PURE__ */ mergeModels({
    label: {},
    options: {}
  }, {
    "modelValue": { default: null },
    "modelModifiers": {}
  }),
  emits: ["update:modelValue"],
  setup(__props) {
    const labels2 = useLabels();
    const props = __props;
    const model = useModel(__props, "modelValue");
    const current = computed(() => props.options.find((o2) => o2.value === model.value));
    const items = computed(() => props.options.map((o2) => ({ key: o2.value, label: o2.label })));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: normalizeClass(["ary-filter", { on: current.value }])
      }, [
        createVNode(unref(Dropdown), { trigger: ["click"] }, {
          overlay: withCtx(() => [
            createVNode(unref(Menu), {
              class: "ary-filter-menu",
              items: items.value,
              "selected-keys": current.value ? [current.value.value] : [],
              onClick: _cache[0] || (_cache[0] = (e3) => model.value = String(e3.key))
            }, null, 8, ["items", "selected-keys"])
          ]),
          default: withCtx(() => [
            createElementVNode("button", _hoisted_1$4, [
              createTextVNode(toDisplayString(__props.label), 1),
              current.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                _cache[2] || (_cache[2] = createTextVNode(": ", -1)),
                createElementVNode("strong", null, toDisplayString(current.value.label), 1)
              ], 64)) : (openBlock(), createBlock(unref(IconChevronDown), { key: 1 }))
            ])
          ]),
          _: 1
        }),
        current.value ? (openBlock(), createElementBlock("button", {
          key: 0,
          type: "button",
          class: "ary-filter__btn ary-filter__clear",
          "aria-label": `${unref(labels2).clear}: ${__props.label}`,
          onClick: _cache[1] || (_cache[1] = ($event) => model.value = null)
        }, [
          createVNode(unref(IconX))
        ], 8, _hoisted_2$4)) : createCommentVNode("", true)
      ], 2);
    };
  }
});
const _hoisted_1$3 = ["aria-label"];
const _hoisted_2$3 = { "aria-live": "polite" };
const _hoisted_3$2 = { class: "ary-bulk__count" };
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "BulkActionBar",
  props: {
    count: {}
  },
  emits: ["clear"],
  setup(__props, { emit: __emit }) {
    const labels2 = useLabels();
    const emit = __emit;
    return (_ctx, _cache) => {
      return __props.count > 0 ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: "ary-surface ary-bulk",
        role: "region",
        "aria-label": unref(labels2).actions
      }, [
        createElementVNode("span", _hoisted_2$3, [
          createElementVNode("b", _hoisted_3$2, toDisplayString(__props.count), 1),
          createTextVNode(" " + toDisplayString(unref(labels2).selected), 1)
        ]),
        renderSlot(_ctx.$slots, "default"),
        createVNode(unref(Button), {
          type: "text",
          class: "ary-bulk__clear",
          onClick: _cache[0] || (_cache[0] = ($event) => emit("clear"))
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString(unref(labels2).clearSelection), 1)
          ]),
          _: 1
        })
      ], 8, _hoisted_1$3)) : createCommentVNode("", true);
    };
  }
});
const _hoisted_1$2 = {
  class: "ary-error",
  role: "alert"
};
const _hoisted_2$2 = { class: "ary-error__text" };
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "ErrorState",
  props: {
    title: {},
    message: {},
    retrying: { type: Boolean },
    onRetry: { type: Function }
  },
  setup(__props) {
    const labels2 = useLabels();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$2, [
        createVNode(unref(IconAlert), { class: "ary-error__icon" }),
        createElementVNode("div", _hoisted_2$2, [
          createElementVNode("strong", null, toDisplayString(__props.title ?? unref(labels2).loadFailed), 1),
          createElementVNode("span", null, toDisplayString(__props.message ?? unref(labels2).loadFailedHint), 1)
        ]),
        __props.onRetry ? (openBlock(), createBlock(unref(Button), {
          key: 0,
          loading: __props.retrying,
          onClick: _cache[0] || (_cache[0] = ($event) => __props.onRetry())
        }, {
          icon: withCtx(() => [
            createVNode(unref(IconRefresh))
          ]),
          default: withCtx(() => [
            createTextVNode(toDisplayString(unref(labels2).retry), 1)
          ]),
          _: 1
        }, 8, ["loading"])) : createCommentVNode("", true)
      ]);
    };
  }
});
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  ...{ inheritAttrs: false },
  __name: "DataTable",
  props: {
    dataSource: {},
    loading: { type: Boolean },
    error: {},
    errorTitle: {},
    onRetry: { type: Function },
    rowLabel: { type: Function }
  },
  setup(__props) {
    const labels2 = useLabels();
    const props = __props;
    const slots = useSlots();
    const none = computed(() => !props.dataSource?.length);
    const attrs = useAttrs();
    const selection = computed(() => {
      const own = attrs.rowSelection ?? attrs["row-selection"];
      return own && { ...own, getCheckboxProps: (r3) => ({ "aria-label": `${labels2.select} ${props.rowLabel?.(r3) ?? ""}`.trim(), ...own.getCheckboxProps?.(r3) }) };
    });
    const skeletonColumns = computed(() => Math.min(6, Math.max(1, attrs.columns?.length ?? 4)));
    const columns = computed(() => attrs.columns?.map((c3) => c3?.key === ACTIONS_KEY ? { ...c3, title: h("span", { class: "ary-sr" }, labels2.actions) } : c3));
    const passed = computed(() => Object.keys(slots).filter((n) => n !== "empty"));
    const box = ref();
    function nativeMixed(root) {
      for (const el of root.querySelectorAll("input.ant-checkbox-input")) {
        el.removeAttribute("aria-checked");
        const mixed = !!el.closest(".ant-checkbox-indeterminate");
        if (el.indeterminate !== mixed) el.indeterminate = mixed;
      }
    }
    watch(box, (el, _4, onCleanup) => {
      if (!el) return;
      nativeMixed(el);
      const watcher = new MutationObserver(() => nativeMixed(el));
      watcher.observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-checked", "class"] });
      onCleanup(() => watcher.disconnect());
    }, { flush: "post" });
    return (_ctx, _cache) => {
      return __props.error ? (openBlock(), createBlock(_sfc_main$5, {
        key: 0,
        title: __props.errorTitle,
        message: __props.error,
        retrying: __props.loading,
        "on-retry": __props.onRetry
      }, null, 8, ["title", "message", "retrying", "on-retry"])) : none.value && __props.loading ? (openBlock(), createBlock(_sfc_main$a, {
        key: 1,
        columns: skeletonColumns.value
      }, null, 8, ["columns"])) : (openBlock(), createElementBlock("div", {
        key: 2,
        ref_key: "box",
        ref: box,
        class: "ary-surface ary-table"
      }, [
        none.value ? renderSlot(_ctx.$slots, "empty", {}, () => [
          createVNode(_sfc_main$b, {
            title: unref(labels2).nothingHere
          }, null, 8, ["title"])
        ], void 0, 0) : (openBlock(), createBlock(unref(Table), mergeProps({
          key: 1,
          pagination: false
        }, _ctx.$attrs, {
          columns: columns.value,
          "row-selection": selection.value,
          "data-source": __props.dataSource,
          loading: __props.loading
        }), createSlots({ _: 2 }, [
          renderList(passed.value, (n) => {
            return {
              name: n,
              fn: withCtx((scope) => [
                renderSlot(_ctx.$slots, n, normalizeProps(guardReactiveProps(scope ?? {})))
              ])
            };
          })
        ]), 1040, ["columns", "row-selection", "data-source", "loading"]))
      ], 512));
    };
  }
});
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  ...{ inheritAttrs: false },
  __name: "IconButton",
  props: {
    label: {},
    icon: { type: [Object, Function] },
    tooltip: {},
    noTooltip: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return __props.noTooltip ? (openBlock(), createBlock(unref(Button), mergeProps({ key: 0 }, _ctx.$attrs, { "aria-label": __props.label }), {
        icon: withCtx(() => [
          (openBlock(), createBlock(resolveDynamicComponent(__props.icon)))
        ]),
        _: 1
      }, 16, ["aria-label"])) : (openBlock(), createBlock(unref(Tooltip), {
        key: 1,
        title: __props.tooltip ?? __props.label
      }, {
        default: withCtx(() => [
          createVNode(unref(Button), mergeProps(_ctx.$attrs, { "aria-label": __props.label }), {
            icon: withCtx(() => [
              (openBlock(), createBlock(resolveDynamicComponent(__props.icon)))
            ]),
            _: 1
          }, 16, ["aria-label"])
        ]),
        _: 1
      }, 8, ["title"]));
    };
  }
});
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "RowActionsMenu",
  props: {
    actions: {},
    label: {}
  },
  setup(__props) {
    const labels2 = useLabels();
    const props = __props;
    const shown = computed(() => props.actions.filter((a6) => !a6.hidden).sort((a6, b2) => Number(!!a6.danger) - Number(!!b2.danger)));
    const items = computed(() => shown.value.flatMap((a6, i2) => {
      const item = { key: a6.key, label: a6.label, title: a6.title, disabled: a6.disabled, danger: a6.danger, icon: a6.icon && (() => h(a6.icon)) };
      return a6.danger && i2 > 0 && !shown.value[i2 - 1].danger ? [{ type: "divider" }, item] : [item];
    }));
    function run(key) {
      const a6 = shown.value.find((x) => x.key === key);
      if (!a6 || a6.disabled) return;
      if (a6.confirm) confirmDanger({ cancelText: labels2.cancel, ...a6.confirm, onConfirm: a6.onClick });
      else a6.onClick();
    }
    return (_ctx, _cache) => {
      return shown.value.length ? (openBlock(), createBlock(unref(Dropdown), {
        key: 0,
        trigger: ["click"],
        placement: "bottomRight"
      }, {
        overlay: withCtx(() => [
          createVNode(unref(Menu), {
            style: { "min-width": "168px" },
            items: items.value,
            onClick: _cache[1] || (_cache[1] = (e3) => run(String(e3.key)))
          }, null, 8, ["items"])
        ]),
        default: withCtx(() => [
          createVNode(_sfc_main$3, {
            label: __props.label,
            tooltip: unref(labels2).moreActions,
            icon: unref(IconEllipsis),
            type: "text",
            shape: "circle",
            "aria-haspopup": "menu",
            onClick: _cache[0] || (_cache[0] = withModifiers(() => {
            }, ["stop"]))
          }, null, 8, ["label", "tooltip", "icon"])
        ]),
        _: 1
      })) : createCommentVNode("", true);
    };
  }
});
const _hoisted_1$1 = ["src"];
const _hoisted_2$1 = {
  class: "ary-card__initials",
  "aria-hidden": "true"
};
const _hoisted_3$1 = {
  key: 0,
  class: "ary-card__cover-label ary-ellipsis"
};
const _hoisted_4$1 = { class: "ary-card__head" };
const _hoisted_5$1 = { class: "ary-card__tools" };
const _hoisted_6 = {
  key: 0,
  class: "ary-card__check"
};
const _hoisted_7 = ["aria-label"];
const _hoisted_8 = { class: "ary-card__body" };
const _hoisted_9 = ["title"];
const _hoisted_10 = {
  key: 0,
  class: "ary-card__meta"
};
const _hoisted_11 = {
  key: 1,
  class: "ary-card__state"
};
const _hoisted_12 = {
  key: 2,
  class: "ary-card__foot"
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "EntityCard",
  props: /* @__PURE__ */ mergeModels({
    title: {},
    to: {},
    variant: { default: "cover" },
    image: {},
    tintKey: {},
    coverLabel: {},
    status: {},
    meta: {},
    fileType: {},
    selectable: { type: Boolean },
    selecting: { type: Boolean },
    actions: { default: () => [] }
  }, {
    "selected": { type: Boolean, ...{ default: false } },
    "selectedModifiers": {}
  }),
  emits: ["update:selected"],
  setup(__props) {
    const labels2 = useLabels();
    const props = __props;
    const selected = useModel(__props, "selected");
    const broken = ref(false);
    watch(() => props.image, () => {
      broken.value = false;
    });
    const picture = computed(() => props.variant === "cover" && !!props.image && !broken.value);
    const colors = computed(() => tint(props.tintKey ?? props.title));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("article", {
        class: normalizeClass(["ary-surface ary-card", [__props.variant, { selected: selected.value, selecting: __props.selecting || selected.value }]])
      }, [
        __props.variant === "cover" ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "ary-card__cover",
          style: normalizeStyle(picture.value ? void 0 : colors.value)
        }, [
          picture.value ? (openBlock(), createElementBlock("img", {
            key: 0,
            src: __props.image,
            alt: "",
            loading: "lazy",
            onError: _cache[0] || (_cache[0] = ($event) => broken.value = true)
          }, null, 40, _hoisted_1$1)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
            createElementVNode("span", _hoisted_2$1, toDisplayString(unref(initials)(__props.title)), 1),
            __props.coverLabel ? (openBlock(), createElementBlock("span", _hoisted_3$1, toDisplayString(__props.coverLabel), 1)) : createCommentVNode("", true)
          ], 64))
        ], 4)) : createCommentVNode("", true),
        createElementVNode("div", _hoisted_4$1, [
          __props.variant === "file" ? (openBlock(), createElementBlock("span", {
            key: 0,
            class: "ary-card__tile",
            style: normalizeStyle(colors.value),
            "aria-hidden": "true"
          }, toDisplayString(__props.fileType), 5)) : createCommentVNode("", true),
          __props.status ? (openBlock(), createBlock(_sfc_main$c, {
            key: 1,
            tone: __props.status.tone,
            color: __props.status.color
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(__props.status.label), 1)
            ]),
            _: 1
          }, 8, ["tone", "color"])) : createCommentVNode("", true),
          createElementVNode("span", _hoisted_5$1, [
            __props.selectable ? (openBlock(), createElementBlock("label", _hoisted_6, [
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selected.value = $event),
                type: "checkbox",
                "aria-label": `${unref(labels2).select}: ${__props.title}`
              }, null, 8, _hoisted_7), [
                [vModelCheckbox, selected.value]
              ])
            ])) : createCommentVNode("", true),
            createVNode(_sfc_main$2, {
              class: "ary-card__menu",
              actions: __props.actions,
              label: `${unref(labels2).actions}: ${__props.title}`
            }, null, 8, ["actions", "label"])
          ])
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("h2", {
            class: "ary-card__title",
            title: __props.title
          }, [
            __props.to ? (openBlock(), createBlock(unref(RouterLink), {
              key: 0,
              to: __props.to
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(__props.title), 1)
              ]),
              _: 1
            }, 8, ["to"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createTextVNode(toDisplayString(__props.title), 1)
            ], 64))
          ], 8, _hoisted_9),
          __props.meta?.some(Boolean) ? (openBlock(), createElementBlock("p", _hoisted_10, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.meta.filter(Boolean), (m3) => {
              return openBlock(), createElementBlock("span", {
                key: m3
              }, toDisplayString(m3), 1);
            }), 128))
          ])) : createCommentVNode("", true),
          _ctx.$slots.state ? (openBlock(), createElementBlock("div", _hoisted_11, [
            renderSlot(_ctx.$slots, "state")
          ])) : createCommentVNode("", true),
          _ctx.$slots.footer ? (openBlock(), createElementBlock("div", _hoisted_12, [
            renderSlot(_ctx.$slots, "footer")
          ])) : createCommentVNode("", true)
        ])
      ], 2);
    };
  }
});
const _hoisted_1 = {
  key: 0,
  class: "ary-muted"
};
const _hoisted_2 = {
  key: 1,
  class: "ary-person"
};
const _hoisted_3 = { class: "ary-person__text" };
const _hoisted_4 = ["title"];
const _hoisted_5 = ["title"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "PersonCell",
  props: {
    name: {},
    avatar: {},
    sub: {},
    to: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return !__props.name ? (openBlock(), createElementBlock("span", _hoisted_1, "—")) : (openBlock(), createElementBlock("span", _hoisted_2, [
        createVNode(_sfc_main$d, {
          name: __props.name,
          src: __props.avatar
        }, null, 8, ["name", "src"]),
        createElementVNode("span", _hoisted_3, [
          __props.to ? (openBlock(), createBlock(unref(RouterLink), {
            key: 0,
            to: __props.to,
            class: "ary-person__name ary-ellipsis",
            title: __props.name
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(__props.name), 1)
            ]),
            _: 1
          }, 8, ["to", "title"])) : (openBlock(), createElementBlock("span", {
            key: 1,
            class: "ary-person__name ary-ellipsis",
            title: __props.name
          }, toDisplayString(__props.name), 9, _hoisted_4)),
          __props.sub ? (openBlock(), createElementBlock("span", {
            key: 2,
            class: "ary-muted ary-small ary-ellipsis",
            title: __props.sub
          }, toDisplayString(__props.sub), 9, _hoisted_5)) : createCommentVNode("", true)
        ])
      ]));
    };
  }
});
export {
  ACTIONS_KEY,
  _ as AppShell,
  a3 as AppearancePicker,
  _2 as ArythmaticLogo,
  _3 as Banner,
  _sfc_main$6 as BulkActionBar,
  a4 as CardGrid,
  _sfc_main$4 as DataTable,
  b as DistBar,
  _sfc_main$b as EmptyState,
  _sfc_main$1 as EntityCard,
  _sfc_main$5 as ErrorState,
  _sfc_main$8 as FilterBar,
  _sfc_main$7 as FilterChip,
  G as GLASS_DEFAULTS,
  a as GLASS_SELECTOR,
  _sfc_main$3 as IconButton,
  M as MODES,
  d as MoneyCell,
  e as PageHeader,
  _sfc_main$d as PersonAvatar,
  _sfc_main as PersonCell,
  f as ProgressCell,
  g as RelativeTime,
  _sfc_main$2 as RowActionsMenu,
  S as STYLES,
  h2 as SkeletonCards,
  i as SkeletonList,
  _sfc_main$a as SkeletonTable,
  k as SkeletonText,
  l as Spinner,
  m as StatCards,
  _sfc_main$c as StatusPill,
  o as StatusTabs,
  T as TOAST_LIMIT,
  _sfc_main$9 as ThemeProvider,
  p as ToastHost,
  a2 as accentTokens,
  actionsColumn,
  antTheme,
  c as antTokens,
  applyDirection,
  applyTheme,
  c2 as compactCount,
  confirmDanger,
  d2 as distParts,
  e2 as exactDateTime,
  h3 as humanize,
  initials,
  labels,
  m2 as money,
  p2 as percent,
  a5 as personColor,
  provideDirection,
  provideMessages,
  r as readTheme,
  r2 as relativeTime,
  s as saveTheme,
  setAccent,
  s2 as setupTheme,
  s3 as svgIcon,
  syncGlass,
  t2 as tagTone,
  tint,
  f2 as toDate,
  t as toStyle,
  t3 as toast,
  g2 as toneColor,
  j as trapFocus,
  u as useDirection,
  useLabels,
  useTheme
};
