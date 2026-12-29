import { e as applyTheme, d as applyDirection, f as setAccent, b as antTheme } from "./chunks/theme.js";
import { M, S, a, c, r, s, t } from "./chunks/theme.js";
import { s as syncGlass } from "./chunks/glass.js";
import { G, a as a2 } from "./chunks/glass.js";
import { u as useTheme } from "./chunks/useTheme.js";
import { s as s2 } from "./chunks/useTheme.js";
import { l as labels, a as provideMessages, p as provideDirection, b as useLabels } from "./chunks/locale.js";
import { u } from "./chunks/locale.js";
import { b as tint, i as initials } from "./chunks/focusTrap.js";
import { c as c2, d, e, h, m, p, a as a3, r as r2, t as t2, f, g, j } from "./chunks/focusTrap.js";
import { e as IconSearch, f as IconChevronDown, g as IconX, h as IconAlert, i as IconRefresh, j as IconEllipsis, a as _sfc_main$h, s as svgIcon } from "./chunks/PersonAvatar.vue_vue_type_script_setup_true_lang.js";
import { _ } from "./chunks/PersonAvatar.vue_vue_type_script_setup_true_lang.js";
import { j as _sfc_main$e, c as _sfc_main$f, n as _sfc_main$g } from "./chunks/Banner.vue_vue_type_script_setup_true_lang.js";
import { _ as _2, a as a4, b, d as d2, e as e2, f as f2, g as g2, h as h2, i, k, l, m as m2, o, p as p2 } from "./chunks/Banner.vue_vue_type_script_setup_true_lang.js";
import { e as anyShown } from "./chunks/feedbackSvg.js";
import { T, t as t3 } from "./chunks/feedbackSvg.js";
import { _ as _3, a as a5 } from "./chunks/AppShell.vue_vue_type_script_setup_true_lang.js";
import { Modal, theme, ConfigProvider, Input, Button, Dropdown, Menu, Table, Tooltip, Select, Drawer } from "ant-design-vue";
import { h as h3, defineComponent, computed, watchEffect, onMounted, onBeforeUnmount, openBlock, createBlock, unref, withCtx, renderSlot, ref, watch, createElementBlock, createVNode, createCommentVNode, createTextVNode, toDisplayString, useModel, normalizeClass, createElementVNode, Fragment, mergeModels, useSlots, useAttrs, mergeProps, createSlots, renderList, normalizeProps, guardReactiveProps, resolveDynamicComponent, withModifiers, normalizeStyle, withDirectives, vModelCheckbox, useId, nextTick, vModelText } from "vue";
import { RouterLink } from "vue-router";
import { g as groupCommands, m as moveActive, h as hotkeyMatches, b as readRecent, s as saveRecent } from "./chunks/paging.js";
import { c as c3, d as d3, a as a6, p as p3, r as r3 } from "./chunks/paging.js";
import { n as navSvg } from "./chunks/navIcons.js";
import { d as d4, f as f3, p as p4 } from "./chunks/dates.js";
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
  title: h3("span", { class: "ary-sr" }, title),
  width,
  align: "center",
  fixed: "right"
});
function set(el, name, v) {
  if (el.getAttribute(name) === v) return;
  if (v === null) el.removeAttribute(name);
  else el.setAttribute(name, v);
}
function fixAnt(root, words) {
  for (const icon of root.querySelectorAll(".ant-table-column-sorter .anticon")) {
    set(icon, "aria-label", null);
    set(icon, "aria-hidden", "true");
  }
  for (const input of root.querySelectorAll(".ant-pagination-options .ant-select-selection-search-input")) {
    const open = !!input.closest(".ant-select-open");
    set(input, "aria-expanded", String(open));
    if (!input.hasAttribute("aria-label") || input.getAttribute("aria-label") === "") set(input, "aria-label", words.rowsPerPage);
    const list = document.getElementById(input.getAttribute("aria-controls") ?? "");
    if (!open || !list) {
      set(input, "aria-owns", null);
      set(input, "aria-activedescendant", null);
    }
  }
  for (const input of root.querySelectorAll(".ant-pagination-simple-pager input, .ant-pagination-options-quick-jumper input"))
    if (!input.getAttribute("aria-label")) set(input, "aria-label", words.page);
}
function watchAnt(words) {
  if (typeof document === "undefined" || typeof MutationObserver === "undefined") return () => {
  };
  let pending = 0;
  const run = () => {
    pending = 0;
    fixAnt(document, words());
  };
  const schedule = () => {
    if (!pending) pending = requestAnimationFrame(run);
  };
  const watcher = new MutationObserver(schedule);
  watcher.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "aria-label", "aria-owns", "aria-activedescendant", "aria-expanded"] });
  run();
  return () => {
    watcher.disconnect();
    if (pending) cancelAnimationFrame(pending);
  };
}
const _sfc_main$d = /* @__PURE__ */ defineComponent({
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
    let stopAnt = () => {
    };
    onMounted(() => {
      stopAnt = watchAnt(() => labels2);
    });
    onBeforeUnmount(() => stopAnt());
    const PICKERS = ["Select", "Cascader", "TreeSelect", "AutoComplete"];
    const renderEmpty = (name) => h3("div", { class: "ary-empty-quiet" }, PICKERS.includes(name ?? "") ? labels2.noMatches : labels2.nothingHere);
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
const _hoisted_1$8 = { class: "ary-surface ary-filters" };
const _hoisted_2$8 = {
  key: 2,
  class: "ary-filters__end"
};
const _sfc_main$c = /* @__PURE__ */ defineComponent({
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
      return openBlock(), createElementBlock("div", _hoisted_1$8, [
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
        _ctx.$slots.end ? (openBlock(), createElementBlock("div", _hoisted_2$8, [
          renderSlot(_ctx.$slots, "end")
        ])) : createCommentVNode("", true)
      ]);
    };
  }
});
const _hoisted_1$7 = {
  type: "button",
  class: "ary-filter__btn ary-filter__pick",
  "aria-haspopup": "menu"
};
const _hoisted_2$7 = ["aria-label"];
const _sfc_main$b = /* @__PURE__ */ defineComponent({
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
            createElementVNode("button", _hoisted_1$7, [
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
        ], 8, _hoisted_2$7)) : createCommentVNode("", true)
      ], 2);
    };
  }
});
const _hoisted_1$6 = ["aria-label"];
const _hoisted_2$6 = { "aria-live": "polite" };
const _hoisted_3$5 = { class: "ary-bulk__count" };
const _sfc_main$a = /* @__PURE__ */ defineComponent({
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
        createElementVNode("span", _hoisted_2$6, [
          createElementVNode("b", _hoisted_3$5, toDisplayString(__props.count), 1),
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
      ], 8, _hoisted_1$6)) : createCommentVNode("", true);
    };
  }
});
const _hoisted_1$5 = {
  class: "ary-error",
  role: "alert"
};
const _hoisted_2$5 = { class: "ary-error__text" };
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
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
      return openBlock(), createElementBlock("div", _hoisted_1$5, [
        createVNode(unref(IconAlert), { class: "ary-error__icon" }),
        createElementVNode("div", _hoisted_2$5, [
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
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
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
    const columns = computed(() => attrs.columns?.map((c4) => c4?.key === ACTIONS_KEY ? { ...c4, title: h3("span", { class: "ary-sr" }, labels2.actions) } : c4));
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
      return __props.error ? (openBlock(), createBlock(_sfc_main$9, {
        key: 0,
        title: __props.errorTitle,
        message: __props.error,
        retrying: __props.loading,
        "on-retry": __props.onRetry
      }, null, 8, ["title", "message", "retrying", "on-retry"])) : none.value && __props.loading ? (openBlock(), createBlock(_sfc_main$e, {
        key: 1,
        columns: skeletonColumns.value
      }, null, 8, ["columns"])) : (openBlock(), createElementBlock("div", {
        key: 2,
        ref_key: "box",
        ref: box,
        class: "ary-surface ary-table"
      }, [
        none.value ? renderSlot(_ctx.$slots, "empty", {}, () => [
          createVNode(_sfc_main$f, {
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
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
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
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "RowActionsMenu",
  props: {
    actions: {},
    label: {}
  },
  setup(__props) {
    const labels2 = useLabels();
    const props = __props;
    const shown = computed(() => props.actions.filter((a7) => !a7.hidden).sort((a7, b2) => Number(!!a7.danger) - Number(!!b2.danger)));
    const items = computed(() => shown.value.flatMap((a7, i2) => {
      const item = { key: a7.key, label: a7.label, title: a7.title, disabled: a7.disabled, danger: a7.danger, icon: a7.icon && (() => h3(a7.icon)) };
      return a7.danger && i2 > 0 && !shown.value[i2 - 1].danger ? [{ type: "divider" }, item] : [item];
    }));
    function run(key) {
      const a7 = shown.value.find((x) => x.key === key);
      if (!a7 || a7.disabled) return;
      if (a7.confirm) confirmDanger({ cancelText: labels2.cancel, ...a7.confirm, onConfirm: a7.onClick });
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
          createVNode(_sfc_main$7, {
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
const _hoisted_1$4 = ["src"];
const _hoisted_2$4 = {
  class: "ary-card__initials",
  "aria-hidden": "true"
};
const _hoisted_3$4 = {
  key: 0,
  class: "ary-card__cover-label ary-ellipsis"
};
const _hoisted_4$3 = { class: "ary-card__head" };
const _hoisted_5$3 = { class: "ary-card__tools" };
const _hoisted_6$2 = {
  key: 0,
  class: "ary-card__check"
};
const _hoisted_7$2 = ["aria-label"];
const _hoisted_8$1 = { class: "ary-card__body" };
const _hoisted_9$1 = ["title"];
const _hoisted_10$1 = {
  key: 0,
  class: "ary-card__meta"
};
const _hoisted_11$1 = {
  key: 1,
  class: "ary-card__state"
};
const _hoisted_12$1 = {
  key: 2,
  class: "ary-card__foot"
};
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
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
          }, null, 40, _hoisted_1$4)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
            createElementVNode("span", _hoisted_2$4, toDisplayString(unref(initials)(__props.title)), 1),
            __props.coverLabel ? (openBlock(), createElementBlock("span", _hoisted_3$4, toDisplayString(__props.coverLabel), 1)) : createCommentVNode("", true)
          ], 64))
        ], 4)) : createCommentVNode("", true),
        createElementVNode("div", _hoisted_4$3, [
          __props.variant === "file" ? (openBlock(), createElementBlock("span", {
            key: 0,
            class: "ary-card__tile",
            style: normalizeStyle(colors.value),
            "aria-hidden": "true"
          }, toDisplayString(__props.fileType), 5)) : createCommentVNode("", true),
          __props.status ? (openBlock(), createBlock(_sfc_main$g, {
            key: 1,
            tone: __props.status.tone,
            color: __props.status.color
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(__props.status.label), 1)
            ]),
            _: 1
          }, 8, ["tone", "color"])) : createCommentVNode("", true),
          createElementVNode("span", _hoisted_5$3, [
            __props.selectable ? (openBlock(), createElementBlock("label", _hoisted_6$2, [
              withDirectives(createElementVNode("input", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selected.value = $event),
                type: "checkbox",
                "aria-label": `${unref(labels2).select}: ${__props.title}`
              }, null, 8, _hoisted_7$2), [
                [vModelCheckbox, selected.value]
              ])
            ])) : createCommentVNode("", true),
            createVNode(_sfc_main$6, {
              class: "ary-card__menu",
              actions: __props.actions,
              label: `${unref(labels2).actions}: ${__props.title}`
            }, null, 8, ["actions", "label"])
          ])
        ]),
        createElementVNode("div", _hoisted_8$1, [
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
          ], 8, _hoisted_9$1),
          __props.meta?.some(Boolean) ? (openBlock(), createElementBlock("p", _hoisted_10$1, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.meta.filter(Boolean), (m3) => {
              return openBlock(), createElementBlock("span", {
                key: m3
              }, toDisplayString(m3), 1);
            }), 128))
          ])) : createCommentVNode("", true),
          _ctx.$slots.state ? (openBlock(), createElementBlock("div", _hoisted_11$1, [
            renderSlot(_ctx.$slots, "state")
          ])) : createCommentVNode("", true),
          _ctx.$slots.footer ? (openBlock(), createElementBlock("div", _hoisted_12$1, [
            renderSlot(_ctx.$slots, "footer")
          ])) : createCommentVNode("", true)
        ])
      ], 2);
    };
  }
});
const _hoisted_1$3 = {
  key: 0,
  class: "ary-muted"
};
const _hoisted_2$3 = {
  key: 1,
  class: "ary-person"
};
const _hoisted_3$3 = { class: "ary-person__text" };
const _hoisted_4$2 = ["title"];
const _hoisted_5$2 = ["title"];
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "PersonCell",
  props: {
    name: {},
    avatar: {},
    sub: {},
    to: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return !__props.name ? (openBlock(), createElementBlock("span", _hoisted_1$3, "—")) : (openBlock(), createElementBlock("span", _hoisted_2$3, [
        createVNode(_sfc_main$h, {
          name: __props.name,
          src: __props.avatar
        }, null, 8, ["name", "src"]),
        createElementVNode("span", _hoisted_3$3, [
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
          }, toDisplayString(__props.name), 9, _hoisted_4$2)),
          __props.sub ? (openBlock(), createElementBlock("span", {
            key: 2,
            class: "ary-muted ary-small ary-ellipsis",
            title: __props.sub
          }, toDisplayString(__props.sub), 9, _hoisted_5$2)) : createCommentVNode("", true)
        ])
      ]));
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
    function set2(el, name, v) {
      if (v === void 0) {
        if (el.hasAttribute(name)) el.removeAttribute(name);
      } else if (el.getAttribute(name) !== v) el.setAttribute(name, v);
    }
    function fix() {
      const input = box.value?.querySelector('[role="combobox"]');
      if (!input) return;
      set2(input, "aria-expanded", String(open.value));
      const list = document.getElementById(input.getAttribute("aria-controls") ?? "");
      if (!open.value || !list) {
        set2(input, "aria-owns", void 0);
        set2(input, "aria-activedescendant", void 0);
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
const _hoisted_1$1 = ["aria-modal", "aria-labelledby", "aria-describedby"];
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
    const labels2 = useLabels();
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
      const t4 = e3.target;
      if (t4?.getAttribute?.("aria-expanded") === "true") return;
      if (t4?.closest?.(".ant-modal-wrap")) return;
      if (anyShown(".ant-picker-dropdown")) return;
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
      const all = [...box.querySelectorAll(FOCUSABLE)].filter((el) => el.checkVisibility?.() ?? true).sort((a7, b2) => a7.compareDocumentPosition(b2) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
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
            "aria-modal": open.value || void 0,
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
              createVNode(_sfc_main$7, {
                label: unref(labels2).close,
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
    const labels2 = useLabels();
    const groups = computed(() => groupCommands(props.commands, query.value, { recent: recent.value, recentLabel: labels2.recent, filter: props.filter }));
    const flat = computed(() => groups.value.flatMap((g3) => g3.items));
    const at = computed(() => Math.min(active.value, flat.value.length - 1));
    const any = computed(() => flat.value.length > 0);
    const optionId = (i2) => `${id}-o${i2}`;
    const place = computed(() => new Map(flat.value.map((c4, i2) => [c4, i2])));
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
      const d5 = dialog.value;
      if (!d5) return;
      if (v) {
        before = document.activeElement;
        query.value = "";
        recent.value = readRecent(props.recentKey);
        if (!d5.open) d5.showModal();
        await nextTick();
        input.value?.focus();
      } else {
        d5.close();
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
    function choose(c4) {
      if (!c4 || c4.disabled) return;
      recent.value = saveRecent(props.recentKey, c4.id, props.maxRecent);
      open.value = false;
      c4.onSelect();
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
        "aria-label": unref(labels2).commandPalette,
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
              "aria-label": __props.placeholder ?? unref(labels2).searchCommands,
              placeholder: __props.placeholder ?? unref(labels2).searchCommands,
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
              "aria-label": unref(labels2).loading
            }, null, 8, _hoisted_5)) : createCommentVNode("", true)
          ]),
          any.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            id: `${unref(id)}-list`,
            class: "ary-cmdk__list",
            role: "listbox",
            "aria-label": unref(labels2).commandPalette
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
                (openBlock(true), createElementBlock(Fragment, null, renderList(g3.items, (c4) => {
                  return openBlock(), createElementBlock("div", {
                    id: optionId(place.value.get(c4)),
                    key: c4.id,
                    role: "option",
                    "aria-selected": place.value.get(c4) === at.value,
                    "aria-disabled": c4.disabled || void 0,
                    class: normalizeClass(["ary-cmdk__item", { active: place.value.get(c4) === at.value }]),
                    onMousemove: () => {
                      if (place.value.get(c4) !== at.value && !c4.disabled) active.value = place.value.get(c4);
                    },
                    onMousedown: _cache[1] || (_cache[1] = withModifiers(() => {
                    }, ["prevent"])),
                    onClick: ($event) => choose(c4)
                  }, [
                    c4.icon ? (openBlock(), createElementBlock("span", _hoisted_10, [
                      (openBlock(), createBlock(resolveDynamicComponent(c4.icon)))
                    ])) : createCommentVNode("", true),
                    createElementVNode("span", _hoisted_11, [
                      createElementVNode("span", _hoisted_12, toDisplayString(c4.label), 1),
                      c4.description ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(c4.description), 1)) : createCommentVNode("", true)
                    ]),
                    c4.shortcut ? (openBlock(), createElementBlock("span", _hoisted_14, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(c4.shortcut, (k2) => {
                        return openBlock(), createElementBlock("kbd", { key: k2 }, toDisplayString(k2), 1);
                      }), 128))
                    ])) : createCommentVNode("", true)
                  ], 42, _hoisted_9);
                }), 128))
              ], 8, _hoisted_7);
            }), 128))
          ], 8, _hoisted_6)) : (openBlock(), createElementBlock("div", _hoisted_15, toDisplayString(__props.loading ? unref(labels2).loading : __props.emptyText ?? unref(labels2).noResults), 1)),
          createElementVNode("div", _hoisted_16, [
            createElementVNode("span", null, [
              _cache[4] || (_cache[4] = createElementVNode("kbd", null, "↑", -1)),
              _cache[5] || (_cache[5] = createElementVNode("kbd", null, "↓", -1)),
              createTextVNode(" " + toDisplayString(unref(labels2).toMove), 1)
            ]),
            createElementVNode("span", null, [
              _cache[6] || (_cache[6] = createElementVNode("kbd", null, "↵", -1)),
              createTextVNode(" " + toDisplayString(unref(labels2).toChoose), 1)
            ]),
            createElementVNode("span", null, [
              _cache[7] || (_cache[7] = createElementVNode("kbd", null, "Esc", -1)),
              createTextVNode(" " + toDisplayString(unref(labels2).toClose), 1)
            ])
          ])
        ])) : createCommentVNode("", true)
      ], 40, _hoisted_1);
    };
  }
});
export {
  ACTIONS_KEY,
  _3 as AppShell,
  a5 as AppearancePicker,
  _ as ArythmaticLogo,
  _2 as Banner,
  _sfc_main$a as BulkActionBar,
  a4 as CardGrid,
  _sfc_main as CommandPalette,
  _sfc_main$8 as DataTable,
  b as DistBar,
  _sfc_main$1 as Drawer,
  _sfc_main$f as EmptyState,
  _sfc_main$5 as EntityCard,
  _sfc_main$9 as ErrorState,
  _sfc_main$3 as Field,
  _sfc_main$c as FilterBar,
  _sfc_main$b as FilterChip,
  G as GLASS_DEFAULTS,
  a2 as GLASS_SELECTOR,
  _sfc_main$7 as IconButton,
  M as MODES,
  d2 as MoneyCell,
  e2 as PageHeader,
  _sfc_main$h as PersonAvatar,
  _sfc_main$4 as PersonCell,
  f2 as ProgressCell,
  g2 as RelativeTime,
  _sfc_main$6 as RowActionsMenu,
  S as STYLES,
  _sfc_main$2 as SelectField,
  h2 as SkeletonCards,
  i as SkeletonList,
  _sfc_main$e as SkeletonTable,
  k as SkeletonText,
  l as Spinner,
  m2 as StatCards,
  _sfc_main$g as StatusPill,
  o as StatusTabs,
  T as TOAST_LIMIT,
  _sfc_main$d as ThemeProvider,
  p2 as ToastHost,
  a as accentTokens,
  actionsColumn,
  antTheme,
  c as antTokens,
  applyDirection,
  applyTheme,
  c3 as clampPage,
  c2 as compactCount,
  confirmDanger,
  d4 as datePattern,
  d as distParts,
  e as exactDateTime,
  fixAnt,
  f3 as formatDay,
  groupCommands,
  d3 as hotkeyKeys,
  hotkeyMatches,
  h as humanize,
  initials,
  labels,
  m as money,
  a6 as pageCount,
  p3 as pageItems,
  p4 as parseDay,
  p as percent,
  a3 as personColor,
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
  f as toDate,
  t as toStyle,
  t3 as toast,
  g as toneColor,
  j as trapFocus,
  u as useDirection,
  useLabels,
  useTheme,
  watchAnt
};
