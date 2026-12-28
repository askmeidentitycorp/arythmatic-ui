import { Modal, theme, ConfigProvider, Input, Button, Dropdown, Menu, Table, Tooltip, Select, Drawer } from "ant-design-vue";
import { l as labels, a as provideMessages, p as provideDirection, b as useLabels } from "./chunks/locale.js";
import { u } from "./chunks/locale.js";
import { h, defineComponent, computed, watchEffect, openBlock, createBlock, unref, withCtx, renderSlot, ref, watch, onBeforeUnmount, createElementBlock, createVNode, createCommentVNode, createTextVNode, toDisplayString, useModel, normalizeClass, createElementVNode, Fragment, mergeModels, renderList, normalizeStyle, useSlots, useAttrs, mergeProps, createSlots, normalizeProps, guardReactiveProps, resolveDynamicComponent, withModifiers, withDirectives, vModelCheckbox, shallowRef, onMounted, createStaticVNode, useId, nextTick, vModelText } from "vue";
import { s as syncGlass } from "./chunks/glass.js";
import { G, a } from "./chunks/glass.js";
import { d as applyTheme, e as setAccent, b as antTheme } from "./chunks/theme.js";
import { M, S, a as a2, c, r, s, t } from "./chunks/theme.js";
import { u as useTheme } from "./chunks/useTheme.js";
import { s as s2 } from "./chunks/useTheme.js";
import { _, a as a3 } from "./chunks/AppShell.vue_vue_type_script_setup_true_lang.js";
import { f as IconSearch, g as IconChevronDown, h as IconX, i as IconAlert, j as IconRefresh, k as IconEllipsis, a as _sfc_main$n, s as svgIcon } from "./chunks/PersonAvatar.vue_vue_type_script_setup_true_lang.js";
import { _ as _2 } from "./chunks/PersonAvatar.vue_vue_type_script_setup_true_lang.js";
import { b as _sfc_main$l, h as _sfc_main$m } from "./chunks/RelativeTime.vue_vue_type_script_setup_true_lang.js";
import { _ as _3, a as a4, c as c2, d, e, f, g, i } from "./chunks/RelativeTime.vue_vue_type_script_setup_true_lang.js";
import { RouterLink } from "vue-router";
import { b as tint, i as initials } from "./chunks/focusTrap.js";
import { c as c3, d as d2, e as e2, h as h2, m, p, a as a5, r as r2, t as t2, f as f2, g as g2, j } from "./chunks/focusTrap.js";
import { g as getToastState, s as subscribeToasts, t as toastKeydown, d as resumeToasts, T as TOAST_LIMIT, j as pauseToasts, e as toneSvg, i as toast, h as closeSvg, l as groupCommands, m as moveActive, n as hotkeyMatches, k as readRecent, o as saveRecent } from "./chunks/paging.js";
import { c as c4, q, a as a6, p as p2, r as r3 } from "./chunks/paging.js";
import { n as navSvg } from "./chunks/navIcons.js";
import { d as d3, f as f3, p as p3 } from "./chunks/dates.js";
function confirmDanger({ onConfirm, ...options }) {
  Modal.confirm({
    ...options,
    okButtonProps: { danger: true },
    cancelText: labels.cancel,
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
const actionsColumn = (width = 56) => ({
  key: ACTIONS_KEY,
  title: h("span", { class: "ary-sr" }, labels.actions),
  width,
  align: "center",
  fixed: "right"
});
const _sfc_main$k = /* @__PURE__ */ defineComponent({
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
    watchEffect(() => {
      if (props.direction) document.documentElement.dir = props.direction;
    });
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
const _hoisted_1$f = { class: "ary-surface ary-filters" };
const _hoisted_2$e = {
  key: 2,
  class: "ary-filters__end"
};
const _sfc_main$j = /* @__PURE__ */ defineComponent({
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
      return openBlock(), createElementBlock("div", _hoisted_1$f, [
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
        _ctx.$slots.end ? (openBlock(), createElementBlock("div", _hoisted_2$e, [
          renderSlot(_ctx.$slots, "end")
        ])) : createCommentVNode("", true)
      ]);
    };
  }
});
const _hoisted_1$e = {
  type: "button",
  class: "ary-filter__btn ary-filter__pick",
  "aria-haspopup": "menu"
};
const _hoisted_2$d = ["aria-label"];
const _sfc_main$i = /* @__PURE__ */ defineComponent({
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
    const current = computed(() => props.options.find((o) => o.value === model.value));
    const items = computed(() => props.options.map((o) => ({ key: o.value, label: o.label })));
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
            createElementVNode("button", _hoisted_1$e, [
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
        ], 8, _hoisted_2$d)) : createCommentVNode("", true)
      ], 2);
    };
  }
});
const _hoisted_1$d = ["aria-label"];
const _hoisted_2$c = { "aria-live": "polite" };
const _hoisted_3$9 = { class: "ary-bulk__count" };
const _sfc_main$h = /* @__PURE__ */ defineComponent({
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
        createElementVNode("span", _hoisted_2$c, [
          createElementVNode("b", _hoisted_3$9, toDisplayString(__props.count), 1),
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
      ], 8, _hoisted_1$d)) : createCommentVNode("", true);
    };
  }
});
const _hoisted_1$c = {
  class: "ary-error",
  role: "alert"
};
const _hoisted_2$b = { class: "ary-error__text" };
const _sfc_main$g = /* @__PURE__ */ defineComponent({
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
      return openBlock(), createElementBlock("div", _hoisted_1$c, [
        createVNode(unref(IconAlert), { class: "ary-error__icon" }),
        createElementVNode("div", _hoisted_2$b, [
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
const _hoisted_1$b = {
  class: "ary-surface ary-table ary-skel-table",
  "aria-busy": "true"
};
const _hoisted_2$a = { class: "ary-sr" };
const _hoisted_3$8 = {
  class: "ary-skel-table__row head",
  "aria-hidden": "true"
};
const _hoisted_4$7 = {
  key: 0,
  class: "ary-skel round"
};
const _sfc_main$f = /* @__PURE__ */ defineComponent({
  __name: "SkeletonTable",
  props: {
    rows: { default: 6 },
    columns: { default: 4 },
    label: { default: void 0 }
  },
  setup(__props) {
    const WIDTHS = ["70%", "45%", "55%", "35%", "60%"];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$b, [
        createElementVNode("span", _hoisted_2$a, toDisplayString(__props.label ?? unref(labels).loading), 1),
        createElementVNode("div", _hoisted_3$8, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.columns, (c5) => {
            return openBlock(), createElementBlock("span", {
              key: c5,
              class: "ary-skel-table__cell"
            }, [..._cache[0] || (_cache[0] = [
              createElementVNode("i", {
                class: "ary-skel",
                style: { "width": "40%" }
              }, null, -1)
            ])]);
          }), 128))
        ]),
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.rows, (r4) => {
          return openBlock(), createElementBlock("div", {
            key: r4,
            class: "ary-skel-table__row",
            "aria-hidden": "true"
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.columns, (c5) => {
              return openBlock(), createElementBlock("span", {
                key: c5,
                class: "ary-skel-table__cell"
              }, [
                c5 === 1 ? (openBlock(), createElementBlock("i", _hoisted_4$7)) : createCommentVNode("", true),
                createElementVNode("i", {
                  class: "ary-skel",
                  style: normalizeStyle({ width: WIDTHS[(r4 + c5) % WIDTHS.length] })
                }, null, 4)
              ]);
            }), 128))
          ]);
        }), 128))
      ]);
    };
  }
});
const _sfc_main$e = /* @__PURE__ */ defineComponent({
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
      return own && { ...own, getCheckboxProps: (r4) => ({ "aria-label": `${labels2.select} ${props.rowLabel?.(r4) ?? ""}`.trim(), ...own.getCheckboxProps?.(r4) }) };
    });
    const skeletonColumns = computed(() => Math.min(6, Math.max(1, attrs.columns?.length ?? 4)));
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
      return __props.error ? (openBlock(), createBlock(_sfc_main$g, {
        key: 0,
        title: __props.errorTitle,
        message: __props.error,
        retrying: __props.loading,
        "on-retry": __props.onRetry
      }, null, 8, ["title", "message", "retrying", "on-retry"])) : none.value && __props.loading ? (openBlock(), createBlock(_sfc_main$f, {
        key: 1,
        columns: skeletonColumns.value
      }, null, 8, ["columns"])) : (openBlock(), createElementBlock("div", {
        key: 2,
        ref_key: "box",
        ref: box,
        class: "ary-surface ary-table"
      }, [
        none.value ? renderSlot(_ctx.$slots, "empty", {}, () => [
          createVNode(_sfc_main$l, {
            title: unref(labels2).nothingHere
          }, null, 8, ["title"])
        ], void 0, 0) : (openBlock(), createBlock(unref(Table), mergeProps({
          key: 1,
          pagination: false
        }, _ctx.$attrs, {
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
        ]), 1040, ["row-selection", "data-source", "loading"]))
      ], 512));
    };
  }
});
const _sfc_main$d = /* @__PURE__ */ defineComponent({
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
const _sfc_main$c = /* @__PURE__ */ defineComponent({
  __name: "RowActionsMenu",
  props: {
    actions: {},
    label: {}
  },
  setup(__props) {
    const labels2 = useLabels();
    const props = __props;
    const shown = computed(() => props.actions.filter((a7) => !a7.hidden).sort((a7, b) => Number(!!a7.danger) - Number(!!b.danger)));
    const items = computed(() => shown.value.flatMap((a7, i2) => {
      const item = { key: a7.key, label: a7.label, title: a7.title, disabled: a7.disabled, danger: a7.danger, icon: a7.icon && (() => h(a7.icon)) };
      return a7.danger && i2 > 0 && !shown.value[i2 - 1].danger ? [{ type: "divider" }, item] : [item];
    }));
    function run(key) {
      const a7 = shown.value.find((x) => x.key === key);
      if (!a7 || a7.disabled) return;
      if (a7.confirm) confirmDanger({ ...a7.confirm, onConfirm: a7.onClick });
      else a7.onClick();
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
          createVNode(_sfc_main$d, {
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
const _hoisted_1$a = ["src"];
const _hoisted_2$9 = {
  class: "ary-card__initials",
  "aria-hidden": "true"
};
const _hoisted_3$7 = {
  key: 0,
  class: "ary-card__cover-label ary-ellipsis"
};
const _hoisted_4$6 = { class: "ary-card__head" };
const _hoisted_5$5 = { class: "ary-card__tools" };
const _hoisted_6$4 = {
  key: 0,
  class: "ary-card__check"
};
const _hoisted_7$4 = ["aria-label"];
const _hoisted_8$2 = { class: "ary-card__body" };
const _hoisted_9$2 = ["title"];
const _hoisted_10$2 = {
  key: 0,
  class: "ary-card__meta"
};
const _hoisted_11$2 = {
  key: 1,
  class: "ary-card__state"
};
const _hoisted_12$2 = {
  key: 2,
  class: "ary-card__foot"
};
const _sfc_main$b = /* @__PURE__ */ defineComponent({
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
          }, null, 40, _hoisted_1$a)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
            createElementVNode("span", _hoisted_2$9, toDisplayString(unref(initials)(__props.title)), 1),
            __props.coverLabel ? (openBlock(), createElementBlock("span", _hoisted_3$7, toDisplayString(__props.coverLabel), 1)) : createCommentVNode("", true)
          ], 64))
        ], 4)) : createCommentVNode("", true),
        createElementVNode("div", _hoisted_4$6, [
          __props.variant === "file" ? (openBlock(), createElementBlock("span", {
            key: 0,
            class: "ary-card__tile",
            style: normalizeStyle(colors.value),
            "aria-hidden": "true"
          }, toDisplayString(__props.fileType), 5)) : createCommentVNode("", true),
          __props.status ? (openBlock(), createBlock(_sfc_main$m, {
            key: 1,
            tone: __props.status.tone,
            color: __props.status.color
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(__props.status.label), 1)
            ]),
            _: 1
          }, 8, ["tone", "color"])) : createCommentVNode("", true),
          createElementVNode("span", _hoisted_5$5, [
            __props.selectable ? (openBlock(), createElementBlock("label", _hoisted_6$4, [
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selected.value = $event),
                type: "checkbox",
                "aria-label": `${unref(labels2).select}: ${__props.title}`
              }, null, 8, _hoisted_7$4), [
                [vModelCheckbox, selected.value]
              ])
            ])) : createCommentVNode("", true),
            createVNode(_sfc_main$c, {
              class: "ary-card__menu",
              actions: __props.actions,
              label: `${unref(labels2).actions}: ${__props.title}`
            }, null, 8, ["actions", "label"])
          ])
        ]),
        createElementVNode("div", _hoisted_8$2, [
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
          ], 8, _hoisted_9$2),
          __props.meta?.some(Boolean) ? (openBlock(), createElementBlock("p", _hoisted_10$2, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.meta.filter(Boolean), (m2) => {
              return openBlock(), createElementBlock("span", {
                key: m2
              }, toDisplayString(m2), 1);
            }), 128))
          ])) : createCommentVNode("", true),
          _ctx.$slots.state ? (openBlock(), createElementBlock("div", _hoisted_11$2, [
            renderSlot(_ctx.$slots, "state")
          ])) : createCommentVNode("", true),
          _ctx.$slots.footer ? (openBlock(), createElementBlock("div", _hoisted_12$2, [
            renderSlot(_ctx.$slots, "footer")
          ])) : createCommentVNode("", true)
        ])
      ], 2);
    };
  }
});
const _hoisted_1$9 = {
  key: 0,
  class: "ary-muted"
};
const _hoisted_2$8 = {
  key: 1,
  class: "ary-person"
};
const _hoisted_3$6 = { class: "ary-person__text" };
const _hoisted_4$5 = ["title"];
const _hoisted_5$4 = ["title"];
const _sfc_main$a = /* @__PURE__ */ defineComponent({
  __name: "PersonCell",
  props: {
    name: {},
    avatar: {},
    sub: {},
    to: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return !__props.name ? (openBlock(), createElementBlock("span", _hoisted_1$9, "—")) : (openBlock(), createElementBlock("span", _hoisted_2$8, [
        createVNode(_sfc_main$n, {
          name: __props.name,
          src: __props.avatar
        }, null, 8, ["name", "src"]),
        createElementVNode("span", _hoisted_3$6, [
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
          }, toDisplayString(__props.name), 9, _hoisted_4$5)),
          __props.sub ? (openBlock(), createElementBlock("span", {
            key: 2,
            class: "ary-muted ary-small ary-ellipsis",
            title: __props.sub
          }, toDisplayString(__props.sub), 9, _hoisted_5$4)) : createCommentVNode("", true)
        ])
      ]));
    };
  }
});
const _hoisted_1$8 = ["aria-label"];
const _hoisted_2$7 = { class: "ary-toasts__list" };
const _hoisted_3$5 = {
  key: 0,
  class: "ary-toast__icon",
  "aria-hidden": "true"
};
const _hoisted_4$4 = ["innerHTML"];
const _hoisted_5$3 = { class: "ary-toast__text" };
const _hoisted_6$3 = { class: "ary-toast__title" };
const _hoisted_7$3 = {
  key: 0,
  class: "ary-toast__desc"
};
const _hoisted_8$1 = ["onClick"];
const _hoisted_9$1 = ["aria-label", "onClick"];
const _hoisted_10$1 = ["innerHTML"];
const _hoisted_11$1 = {
  class: "ary-sr",
  role: "status",
  "aria-live": "polite"
};
const _hoisted_12$1 = {
  class: "ary-sr",
  role: "alert"
};
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "ToastHost",
  setup(__props) {
    const state = shallowRef(getToastState());
    let off;
    onMounted(() => {
      off = subscribeToasts(() => {
        state.value = getToastState();
      });
      state.value = getToastState();
      document.addEventListener("keydown", toastKeydown);
    });
    onBeforeUnmount(() => {
      off?.();
      document.removeEventListener("keydown", toastKeydown);
      resumeToasts("hover");
      resumeToasts("focus");
    });
    const shown = computed(() => state.value.items.slice(-TOAST_LIMIT));
    function act(t3) {
      toast.dismiss(t3.id);
      t3.action?.onClick();
    }
    function left(e3) {
      if (!e3.currentTarget.contains(e3.relatedTarget)) resumeToasts("focus");
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", {
        class: "ary-toasts",
        "aria-label": unref(labels).notifications,
        onMouseenter: _cache[0] || (_cache[0] = ($event) => unref(pauseToasts)("hover")),
        onMouseleave: _cache[1] || (_cache[1] = ($event) => unref(resumeToasts)("hover")),
        onFocusin: _cache[2] || (_cache[2] = ($event) => unref(pauseToasts)("focus")),
        onFocusout: left
      }, [
        createElementVNode("ol", _hoisted_2$7, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(shown.value, (t3) => {
            return openBlock(), createElementBlock("li", {
              key: t3.id,
              class: normalizeClass(["ary-toast", t3.tone])
            }, [
              t3.tone === "loading" ? (openBlock(), createElementBlock("span", _hoisted_3$5, [..._cache[3] || (_cache[3] = [
                createElementVNode("span", { class: "ary-spin sm" }, [
                  createElementVNode("span", { class: "ary-spin__ring" })
                ], -1)
              ])])) : (openBlock(), createElementBlock("span", {
                key: 1,
                class: "ary-toast__icon ary-icon",
                "aria-hidden": "true",
                innerHTML: unref(toneSvg)[t3.tone]
              }, null, 8, _hoisted_4$4)),
              createElementVNode("div", _hoisted_5$3, [
                createElementVNode("strong", _hoisted_6$3, toDisplayString(t3.message), 1),
                t3.description ? (openBlock(), createElementBlock("span", _hoisted_7$3, toDisplayString(t3.description), 1)) : createCommentVNode("", true)
              ]),
              t3.action ? (openBlock(), createElementBlock("button", {
                key: 2,
                type: "button",
                class: "ary-btn small ary-toast__action",
                onClick: ($event) => act(t3)
              }, toDisplayString(t3.action.label), 9, _hoisted_8$1)) : createCommentVNode("", true),
              createElementVNode("button", {
                type: "button",
                class: "ary-dismiss",
                "aria-label": unref(labels).dismiss,
                onClick: ($event) => unref(toast).dismiss(t3.id)
              }, [
                createElementVNode("span", {
                  class: "ary-icon",
                  "aria-hidden": "true",
                  innerHTML: unref(closeSvg)
                }, null, 8, _hoisted_10$1)
              ], 8, _hoisted_9$1)
            ], 2);
          }), 128))
        ]),
        createElementVNode("div", _hoisted_11$1, toDisplayString(state.value.polite), 1),
        createElementVNode("div", _hoisted_12$1, toDisplayString(state.value.alert), 1)
      ], 40, _hoisted_1$8);
    };
  }
});
const _hoisted_1$7 = { class: "ary-sr" };
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "Spinner",
  props: {
    size: { default: "md" },
    label: { default: void 0 }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: normalizeClass(["ary-spin", __props.size]),
        role: "status"
      }, [
        _cache[0] || (_cache[0] = createElementVNode("span", {
          class: "ary-spin__ring",
          "aria-hidden": "true"
        }, null, -1)),
        createElementVNode("span", _hoisted_1$7, toDisplayString(__props.label ?? unref(labels).loading), 1)
      ], 2);
    };
  }
});
const _hoisted_1$6 = {
  class: "ary-skel-text",
  "aria-busy": "true"
};
const _hoisted_2$6 = { class: "ary-sr" };
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "SkeletonText",
  props: {
    lines: { default: 3 },
    label: { default: void 0 }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$6, [
        createElementVNode("span", _hoisted_2$6, toDisplayString(__props.label ?? unref(labels).loading), 1),
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.lines, (i2) => {
          return openBlock(), createElementBlock("i", {
            key: i2,
            class: "ary-skel",
            style: normalizeStyle(i2 === __props.lines && __props.lines > 1 ? { width: "60%" } : void 0),
            "aria-hidden": "true"
          }, null, 4);
        }), 128))
      ]);
    };
  }
});
const _hoisted_1$5 = { class: "ary-sr" };
const _hoisted_2$5 = {
  key: 0,
  class: "ary-card__cover ary-skel block"
};
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "SkeletonCards",
  props: {
    count: { default: 6 },
    min: { default: 280 },
    variant: { default: "cover" },
    label: { default: void 0 }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "ary-cards",
        style: normalizeStyle({ "--ary-card-min": `${__props.min}px` }),
        "aria-busy": "true"
      }, [
        createElementVNode("span", _hoisted_1$5, toDisplayString(__props.label ?? unref(labels).loading), 1),
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.count, (i2) => {
          return openBlock(), createElementBlock("div", {
            key: i2,
            class: normalizeClass(["ary-surface ary-card ary-skel-card", __props.variant]),
            "aria-hidden": "true"
          }, [
            __props.variant === "cover" ? (openBlock(), createElementBlock("div", _hoisted_2$5)) : createCommentVNode("", true),
            _cache[0] || (_cache[0] = createStaticVNode('<div class="ary-card__body"><i class="ary-skel title" style="width:75%;"></i><i class="ary-skel" style="width:45%;"></i><div class="ary-card__foot"><span class="ary-skel-row"><i class="ary-skel round"></i><i class="ary-skel" style="width:6em;"></i></span><i class="ary-skel" style="width:4em;"></i></div></div>', 1))
          ], 2);
        }), 128))
      ], 4);
    };
  }
});
const _hoisted_1$4 = {
  class: "ary-skel-list",
  "aria-busy": "true"
};
const _hoisted_2$4 = { class: "ary-sr" };
const _hoisted_3$4 = {
  key: 0,
  class: "ary-skel round lg"
};
const _hoisted_4$3 = { class: "ary-skel-list__text" };
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "SkeletonList",
  props: {
    rows: { default: 5 },
    avatar: { type: Boolean, default: true },
    label: { default: void 0 }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$4, [
        createElementVNode("span", _hoisted_2$4, toDisplayString(__props.label ?? unref(labels).loading), 1),
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.rows, (i2) => {
          return openBlock(), createElementBlock("div", {
            key: i2,
            class: "ary-skel-list__row",
            "aria-hidden": "true"
          }, [
            __props.avatar ? (openBlock(), createElementBlock("i", _hoisted_3$4)) : createCommentVNode("", true),
            createElementVNode("span", _hoisted_4$3, [
              createElementVNode("i", {
                class: "ary-skel",
                style: normalizeStyle({ width: i2 % 2 ? "55%" : "40%" })
              }, null, 4),
              createElementVNode("i", {
                class: "ary-skel",
                style: normalizeStyle({ width: i2 % 2 ? "30%" : "45%" })
              }, null, 4)
            ])
          ]);
        }), 128))
      ]);
    };
  }
});
const _hoisted_1$3 = ["role"];
const _hoisted_2$3 = { class: "ary-banner__inner" };
const _hoisted_3$3 = ["innerHTML"];
const _hoisted_4$2 = { class: "ary-banner__text" };
const _hoisted_5$2 = {
  key: 0,
  class: "ary-banner__action"
};
const _hoisted_6$2 = ["aria-label"];
const _hoisted_7$2 = ["innerHTML"];
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "Banner",
  props: {
    tone: { default: "info" },
    onDismiss: { type: Function, default: void 0 }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["ary-banner", __props.tone]),
        role: __props.tone === "error" ? "alert" : "status"
      }, [
        createElementVNode("div", _hoisted_2$3, [
          createElementVNode("span", {
            class: "ary-banner__icon ary-icon",
            "aria-hidden": "true",
            innerHTML: unref(toneSvg)[__props.tone]
          }, null, 8, _hoisted_3$3),
          createElementVNode("span", _hoisted_4$2, [
            renderSlot(_ctx.$slots, "default")
          ]),
          _ctx.$slots.action ? (openBlock(), createElementBlock("span", _hoisted_5$2, [
            renderSlot(_ctx.$slots, "action")
          ])) : createCommentVNode("", true)
        ]),
        __props.onDismiss ? (openBlock(), createElementBlock("button", {
          key: 0,
          type: "button",
          class: "ary-dismiss",
          "aria-label": unref(labels).dismiss,
          onClick: _cache[0] || (_cache[0] = //@ts-ignore
          (...args) => __props.onDismiss && __props.onDismiss(...args))
        }, [
          createElementVNode("span", {
            class: "ary-icon",
            "aria-hidden": "true",
            innerHTML: unref(closeSvg)
          }, null, 8, _hoisted_7$2)
        ], 8, _hoisted_6$2)) : createCommentVNode("", true)
      ], 10, _hoisted_1$3);
    };
  }
});
const _hoisted_1$2 = ["for"];
const _hoisted_2$2 = {
  key: 0,
  class: "ary-field__required",
  "aria-hidden": "true"
};
const _hoisted_3$2 = ["id"];
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "Field",
  props: {
    label: {},
    hint: {},
    error: {},
    required: { type: Boolean },
    id: {}
  },
  setup(__props) {
    const props = __props;
    const auto = useId();
    const control = computed(() => props.id ?? `ary-field-${auto}`);
    const note = computed(() => props.error || props.hint ? `${control.value}-note` : void 0);
    const attrs = computed(() => ({
      id: control.value,
      "aria-describedby": note.value,
      "aria-invalid": props.error ? "true" : void 0,
      "aria-required": props.required ? "true" : void 0,
      status: props.error ? "error" : void 0
    }));
    const root = ref();
    function fix() {
      const el = root.value?.querySelector(`[id="${control.value}"]`);
      if (!el) return;
      for (const name of ["aria-describedby", "aria-invalid", "aria-required"]) {
        const v = attrs.value[name];
        if (v === void 0) {
          if (el.hasAttribute(name)) el.removeAttribute(name);
        } else if (el.getAttribute(name) !== v) el.setAttribute(name, v);
      }
    }
    let watcher;
    onMounted(() => {
      fix();
      watcher = new MutationObserver(fix);
      if (root.value) watcher.observe(root.value, { subtree: true, childList: true, attributes: true, attributeFilter: ["id", "aria-describedby", "aria-invalid", "aria-required"] });
    });
    onBeforeUnmount(() => watcher?.disconnect());
    watch(attrs, fix, { flush: "post" });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "root",
        ref: root,
        class: normalizeClass(["ary-field", { invalid: !!__props.error }])
      }, [
        createElementVNode("label", { for: control.value }, [
          createTextVNode(toDisplayString(__props.label), 1),
          __props.required ? (openBlock(), createElementBlock("span", _hoisted_2$2, "*")) : createCommentVNode("", true)
        ], 8, _hoisted_1$2),
        renderSlot(_ctx.$slots, "default", normalizeProps(guardReactiveProps(attrs.value))),
        note.value ? (openBlock(), createElementBlock("span", {
          key: 0,
          id: note.value,
          class: normalizeClass({ error: !!__props.error })
        }, toDisplayString(__props.error || __props.hint), 11, _hoisted_3$2)) : createCommentVNode("", true)
      ], 2);
    };
  }
});
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...{ inheritAttrs: false },
  __name: "SelectField",
  props: /* @__PURE__ */ mergeModels({
    label: {},
    hint: {},
    error: {},
    required: { type: Boolean },
    id: {}
  }, {
    "value": {},
    "valueModifiers": {}
  }),
  emits: ["update:value"],
  setup(__props) {
    const props = __props;
    const value = useModel(__props, "value");
    const open = ref(false);
    const box = ref();
    function set(el, name, v) {
      if (v === void 0) {
        if (el.hasAttribute(name)) el.removeAttribute(name);
      } else if (el.getAttribute(name) !== v) el.setAttribute(name, v);
    }
    function fix() {
      const input = box.value?.querySelector('[role="combobox"]');
      if (!input) return;
      set(input, "aria-expanded", String(open.value));
      const list = document.getElementById(input.getAttribute("aria-controls") ?? "");
      if (!open.value || !list) {
        set(input, "aria-owns", void 0);
        set(input, "aria-activedescendant", void 0);
      }
    }
    let watcher;
    onMounted(() => {
      fix();
      watcher = new MutationObserver(fix);
      if (box.value) watcher.observe(box.value, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-owns", "aria-activedescendant", "aria-expanded"] });
    });
    onBeforeUnmount(() => watcher?.disconnect());
    watch(open, fix, { flush: "post" });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(_sfc_main$3, normalizeProps(guardReactiveProps(props)), {
        default: withCtx((f4) => [
          createElementVNode("div", {
            ref_key: "box",
            ref: box,
            class: "ary-select-field"
          }, [
            createVNode(unref(Select), mergeProps(_ctx.$attrs, {
              id: f4.id,
              status: f4.status,
              value: value.value,
              "onUpdate:value": _cache[0] || (_cache[0] = ($event) => value.value = $event),
              onDropdownVisibleChange: _cache[1] || (_cache[1] = ($event) => open.value = $event)
            }), null, 16, ["id", "status", "value"])
          ], 512)
        ]),
        _: 1
      }, 16);
    };
  }
});
const _hoisted_1$1 = ["aria-labelledby", "aria-describedby"];
const _hoisted_2$1 = { class: "ary-drawer__head" };
const _hoisted_3$1 = { class: "ary-dialog__titles" };
const _hoisted_4$1 = ["id"];
const _hoisted_5$1 = ["id"];
const _hoisted_6$1 = { class: "ary-drawer__body" };
const _hoisted_7$1 = {
  key: 0,
  class: "ary-drawer__foot"
};
const stack = [];
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...{ inheritAttrs: false },
  __name: "Drawer",
  props: /* @__PURE__ */ mergeModels({
    title: {},
    description: {},
    side: { default: "right" },
    size: { default: "middle" },
    phoneSheet: { type: Boolean, default: true },
    initialFocus: {},
    closeOnBackdrop: { type: Boolean, default: true }
  }, {
    "open": { type: Boolean, ...{ required: true } },
    "openModifiers": {}
  }),
  emits: ["update:open"],
  setup(__props) {
    const props = __props;
    const open = useModel(__props, "open");
    const SIZES = { small: "22.5rem", middle: "30rem", large: "45rem" };
    const id = `ary-drawer-${useId()}`;
    const panel = ref();
    const phoneQuery = typeof window !== "undefined" ? window.matchMedia?.("(max-width: 640px)") : void 0;
    const phone = ref(!!phoneQuery?.matches);
    const onPhone = (e3) => {
      phone.value = e3.matches;
    };
    phoneQuery?.addEventListener("change", onPhone);
    const placement = computed(() => props.phoneSheet && phone.value ? "bottom" : props.side);
    const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';
    const FIRST_FIELD = "[data-first], input:not(:disabled), select:not(:disabled), textarea:not(:disabled)";
    let before = null;
    function focusIn(el, tries = 30) {
      if (!open.value || el.contains(document.activeElement)) return;
      const first = props.initialFocus && el.querySelector(props.initialFocus) || el.querySelector(FIRST_FIELD) || el;
      first.focus();
      if (!el.contains(document.activeElement) && tries > 0) requestAnimationFrame(() => focusIn(el, tries - 1));
    }
    watch([open, panel], ([isOpen, el], [wasOpen]) => {
      if (isOpen && el && (!wasOpen || !before)) {
        before ??= document.activeElement;
        nextTick(() => focusIn(el));
      } else if (!isOpen && wasOpen) {
        const back = before;
        before = null;
        if (back?.isConnected) back.focus();
      }
    }, { flush: "post" });
    const me = Symbol(id);
    function onEscape(e3) {
      if (e3.key !== "Escape" || e3.defaultPrevented || stack[stack.length - 1] !== me) return;
      const t3 = e3.target;
      if (t3?.getAttribute?.("aria-expanded") === "true") return;
      if (t3?.closest?.(".ant-modal-wrap")) return;
      open.value = false;
    }
    watch(open, (isOpen) => {
      const i2 = stack.indexOf(me);
      if (isOpen && i2 < 0) {
        stack.push(me);
        document.addEventListener("keydown", onEscape);
      }
      if (!isOpen && i2 >= 0) {
        stack.splice(i2, 1);
        document.removeEventListener("keydown", onEscape);
      }
    }, { immediate: true });
    onBeforeUnmount(() => {
      const i2 = stack.indexOf(me);
      if (i2 >= 0) stack.splice(i2, 1);
      document.removeEventListener("keydown", onEscape);
      phoneQuery?.removeEventListener("change", onPhone);
    });
    function onKeydown(e3) {
      const box = e3.currentTarget;
      if (e3.key !== "Tab") return;
      const all = [...box.querySelectorAll(FOCUSABLE)].filter((el) => el.checkVisibility?.() ?? true).sort((a7, b) => a7.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
      if (!all.length) {
        e3.preventDefault();
        return;
      }
      const first = all[0], last = all[all.length - 1];
      if (e3.shiftKey && (document.activeElement === first || document.activeElement === box)) {
        e3.preventDefault();
        last.focus();
      } else if (!e3.shiftKey && document.activeElement === last) {
        e3.preventDefault();
        first.focus();
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(Drawer), mergeProps(_ctx.$attrs, {
        open: open.value,
        placement: placement.value,
        width: placement.value === "bottom" ? void 0 : `min(${SIZES[__props.size]}, 100vw)`,
        height: placement.value === "bottom" ? "auto" : void 0,
        closable: false,
        keyboard: false,
        autofocus: false,
        "mask-closable": __props.closeOnBackdrop,
        "root-class-name": `ary-drawer-ant${placement.value === "bottom" ? " sheet" : ""}`,
        onClose: _cache[1] || (_cache[1] = ($event) => open.value = false)
      }), {
        default: withCtx(() => [
          createElementVNode("div", {
            ref_key: "panel",
            ref: panel,
            class: "ary-drawer__panel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": `${id}-title`,
            "aria-describedby": __props.description ? `${id}-description` : void 0,
            tabindex: "-1",
            onKeydown
          }, [
            createElementVNode("div", _hoisted_2$1, [
              createElementVNode("div", _hoisted_3$1, [
                createElementVNode("h2", {
                  id: `${id}-title`
                }, toDisplayString(__props.title), 9, _hoisted_4$1),
                __props.description ? (openBlock(), createElementBlock("p", {
                  key: 0,
                  id: `${id}-description`,
                  class: "ary-dialog__description"
                }, toDisplayString(__props.description), 9, _hoisted_5$1)) : createCommentVNode("", true)
              ]),
              renderSlot(_ctx.$slots, "extra"),
              createVNode(_sfc_main$d, {
                label: unref(labels).close,
                icon: unref(IconX),
                type: "text",
                size: "small",
                onClick: _cache[0] || (_cache[0] = ($event) => open.value = false)
              }, null, 8, ["label", "icon"])
            ]),
            createElementVNode("div", _hoisted_6$1, [
              renderSlot(_ctx.$slots, "default")
            ]),
            _ctx.$slots.footer ? (openBlock(), createElementBlock("div", _hoisted_7$1, [
              renderSlot(_ctx.$slots, "footer")
            ])) : createCommentVNode("", true)
          ], 40, _hoisted_1$1)
        ]),
        _: 3
      }, 16, ["open", "placement", "width", "height", "mask-closable", "root-class-name"]);
    };
  }
});
const _hoisted_1 = ["aria-label"];
const _hoisted_2 = {
  key: 0,
  class: "ary-cmdk__box"
};
const _hoisted_3 = { class: "ary-cmdk__search" };
const _hoisted_4 = ["aria-label", "placeholder", "aria-expanded", "aria-controls", "aria-activedescendant"];
const _hoisted_5 = ["aria-label"];
const _hoisted_6 = ["id", "aria-label"];
const _hoisted_7 = ["aria-labelledby"];
const _hoisted_8 = ["id"];
const _hoisted_9 = ["id", "aria-selected", "aria-disabled", "onMousemove", "onClick"];
const _hoisted_10 = {
  key: 0,
  class: "ary-cmdk__icon",
  "aria-hidden": "true"
};
const _hoisted_11 = { class: "ary-cmdk__text" };
const _hoisted_12 = { class: "ary-cmdk__label" };
const _hoisted_13 = {
  key: 0,
  class: "ary-cmdk__desc"
};
const _hoisted_14 = {
  key: 1,
  class: "ary-menu__keys",
  "aria-hidden": "true"
};
const _hoisted_15 = {
  key: 1,
  class: "ary-cmdk__empty",
  role: "status"
};
const _hoisted_16 = {
  class: "ary-cmdk__foot",
  "aria-hidden": "true"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "CommandPalette",
  props: /* @__PURE__ */ mergeModels({
    commands: {},
    hotkey: { default: "mod+k" },
    placeholder: {},
    recentKey: {},
    maxRecent: { default: 5 },
    loading: { type: Boolean },
    filter: { type: Boolean, default: true },
    emptyText: {}
  }, {
    "open": { type: Boolean, ...{ default: false } },
    "openModifiers": {},
    "query": { default: "" },
    "queryModifiers": {}
  }),
  emits: ["update:open", "update:query"],
  setup(__props) {
    const props = __props;
    const open = useModel(__props, "open");
    const query = useModel(__props, "query");
    const IconSearch2 = svgIcon(navSvg.search);
    const id = useId();
    const dialog = ref();
    const input = ref();
    const recent = ref([]);
    const active = ref(0);
    let before = null;
    const groups = computed(() => groupCommands(props.commands, query.value, { recent: recent.value, recentLabel: labels.recent, filter: props.filter }));
    const flat = computed(() => groups.value.flatMap((g3) => g3.items));
    const at = computed(() => Math.min(active.value, flat.value.length - 1));
    const any = computed(() => flat.value.length > 0);
    const optionId = (i2) => `${id}-o${i2}`;
    const place = computed(() => new Map(flat.value.map((c5, i2) => [c5, i2])));
    function onKey(e3) {
      if (props.hotkey && hotkeyMatches(e3, props.hotkey)) {
        e3.preventDefault();
        open.value = true;
      }
    }
    onBeforeUnmount(() => {
      removeEventListener("keydown", onKey);
      if (open.value) dialog.value?.close();
    });
    async function show(v) {
      const d4 = dialog.value;
      if (!d4) return;
      if (v) {
        before = document.activeElement;
        query.value = "";
        recent.value = readRecent(props.recentKey);
        if (!d4.open) d4.showModal();
        await nextTick();
        input.value?.focus();
      } else {
        d4.close();
        before?.focus();
      }
    }
    watch(open, show, { flush: "post" });
    onMounted(() => {
      addEventListener("keydown", onKey);
      if (open.value) show(true);
    });
    watch([query, recent, () => props.commands], () => {
      active.value = moveActive(flat.value, -1, "first");
    }, { immediate: true });
    watch(at, async (i2) => {
      await nextTick();
      document.getElementById(optionId(i2))?.scrollIntoView?.({ block: "nearest" });
    });
    function choose(c5) {
      if (!c5 || c5.disabled) return;
      recent.value = saveRecent(props.recentKey, c5.id, props.maxRecent);
      open.value = false;
      c5.onSelect();
    }
    function onKeydown(e3) {
      const step = e3.key === "ArrowDown" ? 1 : e3.key === "ArrowUp" ? -1 : e3.key === "PageDown" ? "last" : e3.key === "PageUp" ? "first" : null;
      if (step !== null) {
        e3.preventDefault();
        active.value = moveActive(flat.value, at.value, step);
      } else if (e3.key === "Enter" && !e3.isComposing) {
        e3.preventDefault();
        choose(flat.value[at.value]);
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("dialog", {
        ref_key: "dialog",
        ref: dialog,
        class: "ary-cmdk",
        role: "dialog",
        "aria-label": unref(labels).commandPalette,
        onCancel: _cache[2] || (_cache[2] = withModifiers(($event) => open.value = false, ["prevent"])),
        onMousedown: _cache[3] || (_cache[3] = (e3) => {
          if (e3.target === e3.currentTarget) open.value = false;
        })
      }, [
        open.value ? (openBlock(), createElementBlock("div", _hoisted_2, [
          createElementVNode("div", _hoisted_3, [
            createVNode(unref(IconSearch2), { class: "ary-cmdk__glass" }),
            withDirectives(createElementVNode("input", {
              ref_key: "input",
              ref: input,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => query.value = $event),
              type: "text",
              role: "combobox",
              "aria-label": __props.placeholder ?? unref(labels).searchCommands,
              placeholder: __props.placeholder ?? unref(labels).searchCommands,
              autocomplete: "off",
              spellcheck: "false",
              "aria-autocomplete": "list",
              "aria-expanded": any.value,
              "aria-controls": any.value ? `${unref(id)}-list` : void 0,
              "aria-activedescendant": any.value && at.value >= 0 ? optionId(at.value) : void 0,
              onKeydown
            }, null, 40, _hoisted_4), [
              [vModelText, query.value]
            ]),
            __props.loading ? (openBlock(), createElementBlock("span", {
              key: 0,
              class: "ary-spinner",
              role: "status",
              "aria-label": unref(labels).loading
            }, null, 8, _hoisted_5)) : createCommentVNode("", true)
          ]),
          any.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            id: `${unref(id)}-list`,
            class: "ary-cmdk__list",
            role: "listbox",
            "aria-label": unref(labels).commandPalette
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(groups.value, (g3) => {
              return openBlock(), createElementBlock("div", {
                key: g3.id,
                role: "group",
                "aria-labelledby": g3.label ? `${unref(id)}-${g3.id}` : void 0
              }, [
                g3.label ? (openBlock(), createElementBlock("div", {
                  key: 0,
                  id: `${unref(id)}-${g3.id}`,
                  class: "ary-cmdk__group"
                }, toDisplayString(g3.label), 9, _hoisted_8)) : createCommentVNode("", true),
                (openBlock(true), createElementBlock(Fragment, null, renderList(g3.items, (c5) => {
                  return openBlock(), createElementBlock("div", {
                    id: optionId(place.value.get(c5)),
                    key: c5.id,
                    role: "option",
                    "aria-selected": place.value.get(c5) === at.value,
                    "aria-disabled": c5.disabled || void 0,
                    class: normalizeClass(["ary-cmdk__item", { active: place.value.get(c5) === at.value }]),
                    onMousemove: () => {
                      if (place.value.get(c5) !== at.value && !c5.disabled) active.value = place.value.get(c5);
                    },
                    onMousedown: _cache[1] || (_cache[1] = withModifiers(() => {
                    }, ["prevent"])),
                    onClick: ($event) => choose(c5)
                  }, [
                    c5.icon ? (openBlock(), createElementBlock("span", _hoisted_10, [
                      (openBlock(), createBlock(resolveDynamicComponent(c5.icon)))
                    ])) : createCommentVNode("", true),
                    createElementVNode("span", _hoisted_11, [
                      createElementVNode("span", _hoisted_12, toDisplayString(c5.label), 1),
                      c5.description ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(c5.description), 1)) : createCommentVNode("", true)
                    ]),
                    c5.shortcut ? (openBlock(), createElementBlock("span", _hoisted_14, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(c5.shortcut, (k) => {
                        return openBlock(), createElementBlock("kbd", { key: k }, toDisplayString(k), 1);
                      }), 128))
                    ])) : createCommentVNode("", true)
                  ], 42, _hoisted_9);
                }), 128))
              ], 8, _hoisted_7);
            }), 128))
          ], 8, _hoisted_6)) : (openBlock(), createElementBlock("div", _hoisted_15, toDisplayString(__props.loading ? unref(labels).loading : __props.emptyText ?? unref(labels).noResults), 1)),
          createElementVNode("div", _hoisted_16, [
            createElementVNode("span", null, [
              _cache[4] || (_cache[4] = createElementVNode("kbd", null, "↑", -1)),
              _cache[5] || (_cache[5] = createElementVNode("kbd", null, "↓", -1)),
              createTextVNode(" " + toDisplayString(unref(labels).toMove), 1)
            ]),
            createElementVNode("span", null, [
              _cache[6] || (_cache[6] = createElementVNode("kbd", null, "↵", -1)),
              createTextVNode(" " + toDisplayString(unref(labels).toChoose), 1)
            ]),
            createElementVNode("span", null, [
              _cache[7] || (_cache[7] = createElementVNode("kbd", null, "Esc", -1)),
              createTextVNode(" " + toDisplayString(unref(labels).toClose), 1)
            ])
          ])
        ])) : createCommentVNode("", true)
      ], 40, _hoisted_1);
    };
  }
});
export {
  ACTIONS_KEY,
  _ as AppShell,
  a3 as AppearancePicker,
  _2 as ArythmaticLogo,
  _sfc_main$4 as Banner,
  _sfc_main$h as BulkActionBar,
  _3 as CardGrid,
  _sfc_main as CommandPalette,
  _sfc_main$e as DataTable,
  a4 as DistBar,
  _sfc_main$1 as Drawer,
  _sfc_main$l as EmptyState,
  _sfc_main$b as EntityCard,
  _sfc_main$g as ErrorState,
  _sfc_main$3 as Field,
  _sfc_main$j as FilterBar,
  _sfc_main$i as FilterChip,
  G as GLASS_DEFAULTS,
  a as GLASS_SELECTOR,
  _sfc_main$d as IconButton,
  M as MODES,
  c2 as MoneyCell,
  d as PageHeader,
  _sfc_main$n as PersonAvatar,
  _sfc_main$a as PersonCell,
  e as ProgressCell,
  f as RelativeTime,
  _sfc_main$c as RowActionsMenu,
  S as STYLES,
  _sfc_main$2 as SelectField,
  _sfc_main$6 as SkeletonCards,
  _sfc_main$5 as SkeletonList,
  _sfc_main$f as SkeletonTable,
  _sfc_main$7 as SkeletonText,
  _sfc_main$8 as Spinner,
  g as StatCards,
  _sfc_main$m as StatusPill,
  i as StatusTabs,
  TOAST_LIMIT,
  _sfc_main$k as ThemeProvider,
  _sfc_main$9 as ToastHost,
  a2 as accentTokens,
  actionsColumn,
  antTheme,
  c as antTokens,
  applyTheme,
  c4 as clampPage,
  c3 as compactCount,
  confirmDanger,
  d3 as datePattern,
  d2 as distParts,
  e2 as exactDateTime,
  f3 as formatDay,
  groupCommands,
  q as hotkeyKeys,
  hotkeyMatches,
  h2 as humanize,
  initials,
  labels,
  m as money,
  a6 as pageCount,
  p2 as pageItems,
  p3 as parseDay,
  p as percent,
  a5 as personColor,
  provideDirection,
  provideMessages,
  r3 as rangeText,
  r as readTheme,
  r2 as relativeTime,
  s as saveTheme,
  setAccent,
  s2 as setupTheme,
  svgIcon,
  syncGlass,
  t2 as tagTone,
  tint,
  f2 as toDate,
  t as toStyle,
  toast,
  g2 as toneColor,
  j as trapFocus,
  u as useDirection,
  useLabels,
  useTheme
};
