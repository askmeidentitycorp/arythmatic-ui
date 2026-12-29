import { applyTheme, antTheme, MODES, STYLES } from "./theme.js";
import { antTokens, readTheme, saveTheme } from "./theme.js";
import { s as syncGlass } from "./chunks/glass.js";
import { G, a } from "./chunks/glass.js";
import { u as useTheme } from "./chunks/useTheme.js";
import { s } from "./chunks/useTheme.js";
import { l as labels } from "./chunks/labels.js";
import { Modal, ConfigProvider, theme, Segmented, Tooltip, Popover, Dropdown, Input, Button, Menu, Table } from "ant-design-vue";
import { p as personColor, i as initials, c as compactCount, t as toneColor, a as tint, d as distParts, b as percent, m as money, e as toDate, f as exactDateTime, r as relativeTime } from "./chunks/format.js";
import { h, g } from "./chunks/format.js";
import { h as h2, defineComponent, computed, watchEffect, openBlock, createBlock, unref, withCtx, renderSlot, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createTextVNode, createVNode, resolveDynamicComponent, mergeProps, createCommentVNode, ref, watch, normalizeStyle, onBeforeUnmount, withKeys, useModel, mergeModels, useSlots, useAttrs, createSlots, normalizeProps, guardReactiveProps, withModifiers, withDirectives, vModelCheckbox } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { a as svg, s as sized } from "./chunks/svg.js";
import { l as logo } from "./chunks/logo.js";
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
      } catch (e) {
        console.error(e);
      }
    }
  });
}
const ACTIONS_KEY = "actions";
const actionsColumn = (width = 56) => ({
  key: ACTIONS_KEY,
  title: h2("span", { class: "ary-sr" }, labels.actions),
  width,
  align: "center",
  fixed: "right"
});
const _sfc_main$o = /* @__PURE__ */ defineComponent({
  __name: "ThemeProvider",
  props: {
    fixed: { type: Boolean }
  },
  setup(__props) {
    const props = __props;
    const theme$1 = useTheme();
    const style = computed(() => props.fixed ? "normal" : theme$1.style);
    const dark = computed(() => !props.fixed && theme$1.dark);
    watchEffect(() => {
      applyTheme(style.value, dark.value);
      syncGlass(style.value === "glass");
    });
    const config = computed(() => antTheme(style.value, dark.value, theme));
    const PICKERS = ["Select", "Cascader", "TreeSelect", "AutoComplete"];
    const renderEmpty = (name) => h2("div", { class: "ary-empty-quiet" }, PICKERS.includes(name ?? "") ? labels.noMatches : labels.nothingHere);
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(ConfigProvider), {
        theme: config.value,
        "render-empty": renderEmpty
      }, {
        default: withCtx(() => [
          renderSlot(_ctx.$slots, "default")
        ]),
        _: 3
      }, 8, ["theme"]);
    };
  }
});
function svgIcon(raw) {
  const innerHTML = sized(raw);
  return () => h2("span", { class: "anticon ary-icon", "aria-hidden": "true", innerHTML });
}
const IconAlert = svgIcon(svg.alertTriangle);
const IconChevronDown = svgIcon(svg.chevronDown);
const IconEllipsis = svgIcon(svg.ellipsisVertical);
const IconInbox = svgIcon(svg.inbox);
const IconMenu = svgIcon(svg.menu);
const IconPalette = svgIcon(svg.palette);
const IconPanelClose = svgIcon(svg.panelLeftClose);
const IconPanelOpen = svgIcon(svg.panelLeftOpen);
const IconRefresh = svgIcon(svg.refreshCw);
const IconSearch = svgIcon(svg.search);
const IconX = svgIcon(svg.x);
const _hoisted_1$j = { class: "ary-appearance" };
const _hoisted_2$g = { class: "ary-appearance__title" };
const _hoisted_3$b = { class: "ary-appearance__styles" };
const _hoisted_4$8 = ["aria-pressed", "onClick"];
const _sfc_main$n = /* @__PURE__ */ defineComponent({
  __name: "AppearancePicker",
  setup(__props) {
    const theme2 = useTheme();
    const modes = computed(() => MODES.map((m) => ({ value: m.value, label: labels[m.value] })));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$j, [
        createElementVNode("strong", _hoisted_2$g, toDisplayString(unref(labels).appearance), 1),
        createElementVNode("div", _hoisted_3$b, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(STYLES), (s2) => {
            return openBlock(), createElementBlock("button", {
              key: s2.value,
              type: "button",
              class: normalizeClass(["ary-appearance__card", { on: unref(theme2).style === s2.value }]),
              "aria-pressed": unref(theme2).style === s2.value,
              onClick: ($event) => unref(theme2).set({ style: s2.value })
            }, [
              createElementVNode("span", {
                class: normalizeClass(["ary-appearance__swatch", [s2.value, unref(theme2).dark ? "d" : "l"]])
              }, [..._cache[1] || (_cache[1] = [
                createElementVNode("i", null, null, -1),
                createElementVNode("i", null, null, -1),
                createElementVNode("i", null, null, -1)
              ])], 2),
              createTextVNode(" " + toDisplayString(unref(labels)[s2.value]), 1)
            ], 10, _hoisted_4$8);
          }), 128))
        ]),
        createVNode(unref(Segmented), {
          value: unref(theme2).mode,
          block: "",
          size: "small",
          options: modes.value,
          onChange: _cache[0] || (_cache[0] = (v) => unref(theme2).set({ mode: v }))
        }, null, 8, ["value", "options"])
      ]);
    };
  }
});
const _hoisted_1$i = ["innerHTML"];
const _sfc_main$m = /* @__PURE__ */ defineComponent({
  __name: "ArythmaticLogo",
  props: {
    mark: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: "ary-logo-box",
        innerHTML: __props.mark ? unref(logo).mark : unref(logo).wordmark
      }, null, 8, _hoisted_1$i);
    };
  }
});
const _hoisted_1$h = { class: "label ary-ellipsis" };
const _hoisted_2$f = {
  key: 0,
  class: "badge"
};
const _sfc_main$l = /* @__PURE__ */ defineComponent({
  __name: "NavLinks",
  props: {
    items: {},
    selected: {},
    collapsed: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (n) => {
        return openBlock(), createBlock(unref(Tooltip), {
          key: n.to ?? n.href,
          title: __props.collapsed ? n.label : "",
          placement: "right"
        }, {
          default: withCtx(() => [
            (openBlock(), createBlock(resolveDynamicComponent(n.to ? unref(RouterLink) : "a"), mergeProps({ ref_for: true }, n.to ? { to: n.to } : { href: n.href, target: "_blank", rel: "noopener" }, {
              class: ["item", { active: n.to && n.to === __props.selected }],
              "aria-current": n.to && n.to === __props.selected ? "page" : void 0,
              "aria-label": !__props.collapsed ? void 0 : n.badge ? `${n.label} (${n.badge})` : n.label
            }), {
              default: withCtx(() => [
                (openBlock(), createBlock(resolveDynamicComponent(n.icon), { class: "item-icon" })),
                createElementVNode("span", _hoisted_1$h, toDisplayString(n.label), 1),
                n.badge ? (openBlock(), createElementBlock("span", _hoisted_2$f, toDisplayString(n.badge > 99 ? "99+" : n.badge), 1)) : createCommentVNode("", true)
              ]),
              _: 2
            }, 1040, ["class", "aria-current", "aria-label"]))
          ]),
          _: 2
        }, 1032, ["title"]);
      }), 128);
    };
  }
});
const _hoisted_1$g = ["src"];
const _sfc_main$k = /* @__PURE__ */ defineComponent({
  __name: "PersonAvatar",
  props: {
    name: { default: "" },
    src: { default: null },
    size: { default: 28 }
  },
  setup(__props) {
    const props = __props;
    const broken = ref(false);
    watch(() => props.src, () => {
      broken.value = false;
    });
    const box = computed(() => ({ width: `${props.size}px`, height: `${props.size}px`, fontSize: `${Math.round(props.size * 0.4)}px` }));
    return (_ctx, _cache) => {
      return __props.src && !broken.value ? (openBlock(), createElementBlock("img", {
        key: 0,
        class: "ary-avatar",
        style: normalizeStyle(box.value),
        src: __props.src,
        alt: "",
        loading: "lazy",
        onError: _cache[0] || (_cache[0] = ($event) => broken.value = true)
      }, null, 44, _hoisted_1$g)) : (openBlock(), createElementBlock("span", {
        key: 1,
        class: "ary-avatar",
        style: normalizeStyle([box.value, { background: unref(personColor)(__props.name) }]),
        "aria-hidden": "true"
      }, toDisplayString(unref(initials)(__props.name)), 5));
    };
  }
});
const _hoisted_1$f = { class: "mobile-bar" };
const _hoisted_2$e = ["aria-label", "aria-expanded"];
const _hoisted_3$a = { class: "wordmark" };
const _hoisted_4$7 = ["aria-label"];
const _hoisted_5$4 = { class: "sidebar" };
const _hoisted_6$3 = { class: "top" };
const _hoisted_7$1 = ["aria-label"];
const _hoisted_8$1 = ["aria-label"];
const _hoisted_9$1 = {
  key: 0,
  class: "section"
};
const _hoisted_10$1 = { class: "label" };
const _hoisted_11$1 = { class: "bottom" };
const _hoisted_12$1 = ["aria-label", "title"];
const _hoisted_13 = { class: "label" };
const _hoisted_14 = ["aria-label"];
const _hoisted_15 = { class: "label me-text" };
const _hoisted_16 = { class: "ary-ellipsis" };
const _hoisted_17 = {
  key: 0,
  class: "ary-muted ary-small ary-ellipsis"
};
const _hoisted_18 = { class: "main" };
const _sfc_main$j = /* @__PURE__ */ defineComponent({
  __name: "AppShell",
  props: {
    appName: {},
    nav: {},
    bottomNav: {},
    user: {},
    storageKey: {}
  },
  setup(__props) {
    const props = __props;
    const route = useRoute();
    const selected = computed(() => {
      const hits = [...props.nav.flatMap((s2) => s2.items), ...props.bottomNav ?? []].flatMap((n) => n.to && (route.path === n.to || n.to !== "/" && route.path.startsWith(`${n.to}/`)) ? [n.to] : []);
      return hits.sort((a2, b) => b.length - a2.length)[0];
    });
    function stored() {
      try {
        return localStorage.getItem(props.storageKey) === "1";
      } catch {
        return false;
      }
    }
    const wantCollapsed = ref(stored());
    watch(wantCollapsed, (v) => {
      try {
        localStorage.setItem(props.storageKey, v ? "1" : "0");
      } catch {
      }
    });
    const mq = window.matchMedia?.("(max-width: 860px)");
    const narrow = ref(!!mq?.matches);
    const drawer = ref(false);
    const onMq = (e) => {
      narrow.value = e.matches;
      drawer.value = false;
    };
    mq?.addEventListener("change", onMq);
    onBeforeUnmount(() => mq?.removeEventListener("change", onMq));
    watch(() => route.fullPath, () => {
      drawer.value = false;
    });
    const collapsed = computed(() => wantCollapsed.value && !narrow.value);
    const appearanceOpen = ref(false);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["ary-shell", { collapsed: collapsed.value, open: drawer.value }]),
        onKeydown: _cache[4] || (_cache[4] = withKeys(($event) => drawer.value = false, ["esc"]))
      }, [
        createElementVNode("header", _hoisted_1$f, [
          createElementVNode("button", {
            type: "button",
            class: "icon-btn",
            "aria-label": unref(labels).openMenu,
            "aria-expanded": drawer.value,
            onClick: _cache[0] || (_cache[0] = ($event) => drawer.value = true)
          }, [
            createVNode(unref(IconMenu))
          ], 8, _hoisted_2$e),
          createVNode(unref(RouterLink), {
            to: "/",
            class: "brand",
            "aria-label": __props.appName
          }, {
            default: withCtx(() => [
              renderSlot(_ctx.$slots, "logo", { collapsed: false }, () => [
                createElementVNode("span", _hoisted_3$a, [
                  createVNode(_sfc_main$m)
                ])
              ])
            ]),
            _: 3
          }, 8, ["aria-label"])
        ]),
        drawer.value ? (openBlock(), createElementBlock("button", {
          key: 0,
          type: "button",
          class: "scrim",
          tabindex: "-1",
          "aria-label": unref(labels).closeMenu,
          onClick: _cache[1] || (_cache[1] = ($event) => drawer.value = false)
        }, null, 8, _hoisted_4$7)) : createCommentVNode("", true),
        createElementVNode("aside", _hoisted_5$4, [
          createElementVNode("div", _hoisted_6$3, [
            createVNode(unref(RouterLink), {
              to: "/",
              class: "brand",
              "aria-label": __props.appName
            }, {
              default: withCtx(() => [
                renderSlot(_ctx.$slots, "logo", { collapsed: collapsed.value }, () => [
                  createElementVNode("span", {
                    class: normalizeClass(collapsed.value ? "mark" : "wordmark")
                  }, [
                    createVNode(_sfc_main$m, { mark: collapsed.value }, null, 8, ["mark"])
                  ], 2)
                ])
              ]),
              _: 3
            }, 8, ["aria-label"]),
            createElementVNode("button", {
              type: "button",
              class: "icon-btn collapse",
              "aria-label": collapsed.value ? unref(labels).expandSidebar : unref(labels).collapseSidebar,
              onClick: _cache[2] || (_cache[2] = ($event) => wantCollapsed.value = !wantCollapsed.value)
            }, [
              (openBlock(), createBlock(resolveDynamicComponent(collapsed.value ? unref(IconPanelOpen) : unref(IconPanelClose))))
            ], 8, _hoisted_7$1)
          ]),
          createElementVNode("nav", {
            class: "nav",
            "aria-label": unref(labels).mainNavigation
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.nav, (s2, i) => {
              return openBlock(), createElementBlock(Fragment, { key: i }, [
                s2.title ? (openBlock(), createElementBlock("div", _hoisted_9$1, [
                  createElementVNode("span", _hoisted_10$1, toDisplayString(s2.title), 1)
                ])) : createCommentVNode("", true),
                createVNode(_sfc_main$l, {
                  items: s2.items,
                  selected: selected.value,
                  collapsed: collapsed.value
                }, null, 8, ["items", "selected", "collapsed"])
              ], 64);
            }), 128))
          ], 8, _hoisted_8$1),
          createElementVNode("div", _hoisted_11$1, [
            createVNode(unref(Popover), {
              open: appearanceOpen.value,
              "onUpdate:open": _cache[3] || (_cache[3] = ($event) => appearanceOpen.value = $event),
              trigger: "click",
              placement: "rightBottom",
              arrow: false
            }, {
              content: withCtx(() => [
                createVNode(_sfc_main$n)
              ]),
              default: withCtx(() => [
                createElementVNode("button", {
                  type: "button",
                  class: normalizeClass(["item", { active: appearanceOpen.value }]),
                  "aria-label": unref(labels).appearance,
                  title: collapsed.value ? unref(labels).appearance : void 0
                }, [
                  createVNode(unref(IconPalette), { class: "item-icon" }),
                  createElementVNode("span", _hoisted_13, toDisplayString(unref(labels).appearance), 1)
                ], 10, _hoisted_12$1)
              ]),
              _: 1
            }, 8, ["open"]),
            __props.bottomNav ? (openBlock(), createBlock(_sfc_main$l, {
              key: 0,
              items: __props.bottomNav,
              selected: selected.value,
              collapsed: collapsed.value
            }, null, 8, ["items", "selected", "collapsed"])) : createCommentVNode("", true),
            __props.user ? (openBlock(), createBlock(unref(Dropdown), {
              key: 1,
              trigger: ["click"],
              placement: "topLeft",
              disabled: !_ctx.$slots["user-menu"]
            }, {
              overlay: withCtx(() => [
                renderSlot(_ctx.$slots, "user-menu")
              ]),
              default: withCtx(() => [
                createElementVNode("button", {
                  type: "button",
                  class: "me",
                  "aria-label": collapsed.value ? __props.user.name : void 0
                }, [
                  createVNode(_sfc_main$k, {
                    name: __props.user.name,
                    src: __props.user.avatar,
                    size: 32
                  }, null, 8, ["name", "src"]),
                  createElementVNode("span", _hoisted_15, [
                    createElementVNode("strong", _hoisted_16, toDisplayString(__props.user.name), 1),
                    __props.user.sub ? (openBlock(), createElementBlock("span", _hoisted_17, toDisplayString(__props.user.sub), 1)) : createCommentVNode("", true)
                  ])
                ], 8, _hoisted_14)
              ]),
              _: 3
            }, 8, ["disabled"])) : createCommentVNode("", true)
          ])
        ]),
        createElementVNode("main", _hoisted_18, [
          renderSlot(_ctx.$slots, "default")
        ])
      ], 34);
    };
  }
});
const _hoisted_1$e = { class: "ary-header" };
const _hoisted_2$d = { class: "ary-header__text" };
const _hoisted_3$9 = {
  key: 0,
  class: "ary-header__line",
  "aria-label": "Breadcrumb"
};
const _hoisted_4$6 = { class: "ary-header__title" };
const _hoisted_5$3 = {
  key: 1,
  class: "ary-header__line"
};
const _hoisted_6$2 = {
  key: 0,
  class: "ary-header__actions"
};
const _sfc_main$i = /* @__PURE__ */ defineComponent({
  __name: "PageHeader",
  props: {
    title: {},
    summary: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("header", _hoisted_1$e, [
        createElementVNode("div", _hoisted_2$d, [
          _ctx.$slots.breadcrumb ? (openBlock(), createElementBlock("nav", _hoisted_3$9, [
            renderSlot(_ctx.$slots, "breadcrumb")
          ])) : createCommentVNode("", true),
          createElementVNode("h1", _hoisted_4$6, toDisplayString(__props.title), 1),
          __props.summary || _ctx.$slots.summary ? (openBlock(), createElementBlock("div", _hoisted_5$3, [
            renderSlot(_ctx.$slots, "summary", {}, () => [
              createTextVNode(toDisplayString(__props.summary), 1)
            ])
          ])) : createCommentVNode("", true)
        ]),
        _ctx.$slots.actions ? (openBlock(), createElementBlock("div", _hoisted_6$2, [
          renderSlot(_ctx.$slots, "actions")
        ])) : createCommentVNode("", true)
      ]);
    };
  }
});
const _hoisted_1$d = ["aria-busy"];
const _hoisted_2$c = { class: "ary-stats__top" };
const _hoisted_3$8 = { class: "ary-stats__label" };
const _hoisted_4$5 = {
  key: 0,
  class: "ary-stats__skeleton",
  "aria-hidden": "true"
};
const _hoisted_5$2 = {
  key: 1,
  class: "ary-stats__value"
};
const _hoisted_6$1 = {
  key: 2,
  class: "ary-muted ary-small"
};
const _sfc_main$h = /* @__PURE__ */ defineComponent({
  __name: "StatCards",
  props: {
    stats: {},
    loading: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "ary-stats",
        "aria-busy": __props.loading
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.stats, (s2) => {
          return openBlock(), createElementBlock("div", {
            key: s2.label,
            class: "ary-surface ary-stats__stat"
          }, [
            createElementVNode("div", _hoisted_2$c, [
              createElementVNode("span", _hoisted_3$8, toDisplayString(s2.label), 1),
              s2.trend && !__props.loading ? (openBlock(), createElementBlock("span", {
                key: 0,
                class: normalizeClass(["ary-delta", s2.trend.direction])
              }, toDisplayString(s2.trend.text), 3)) : createCommentVNode("", true)
            ]),
            __props.loading ? (openBlock(), createElementBlock("span", _hoisted_4$5)) : (openBlock(), createElementBlock("span", _hoisted_5$2, toDisplayString(s2.value), 1)),
            s2.hint && !__props.loading ? (openBlock(), createElementBlock("span", _hoisted_6$1, toDisplayString(s2.hint), 1)) : createCommentVNode("", true)
          ]);
        }), 128))
      ], 8, _hoisted_1$d);
    };
  }
});
const _hoisted_1$c = ["aria-label"];
const _hoisted_2$b = ["aria-selected", "tabindex", "onClick"];
const _hoisted_3$7 = {
  key: 0,
  class: "ary-tabs__n"
};
const _sfc_main$g = /* @__PURE__ */ defineComponent({
  __name: "StatusTabs",
  props: /* @__PURE__ */ mergeModels({
    tabs: {},
    label: {}
  }, {
    "modelValue": { required: true },
    "modelModifiers": {}
  }),
  emits: ["update:modelValue"],
  setup(__props) {
    const props = __props;
    const model = useModel(__props, "modelValue");
    function onKeydown(e) {
      const last = props.tabs.length - 1;
      const i = props.tabs.findIndex((t) => t.value === model.value);
      const forward = getComputedStyle(e.currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
      const next = e.key === "Home" ? 0 : e.key === "End" ? last : e.key === "ArrowRight" || e.key === "ArrowLeft" ? e.key === forward ? i >= last ? 0 : i + 1 : i <= 0 ? last : i - 1 : -1;
      if (next < 0 || !props.tabs[next]) return;
      e.preventDefault();
      model.value = props.tabs[next].value;
      e.currentTarget.querySelectorAll("[role=tab]")[next]?.focus();
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "ary-tabs",
        role: "tablist",
        "aria-label": __props.label,
        onKeydown
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.tabs, (t, i) => {
          return openBlock(), createElementBlock("button", {
            key: String(t.value),
            type: "button",
            role: "tab",
            class: "ary-tabs__tab",
            "aria-selected": t.value === model.value,
            tabindex: t.value === model.value || i === 0 && !__props.tabs.some((x) => x.value === model.value) ? 0 : -1,
            onClick: ($event) => model.value = t.value
          }, [
            createTextVNode(toDisplayString(t.label), 1),
            t.count !== void 0 ? (openBlock(), createElementBlock("span", _hoisted_3$7, toDisplayString(unref(compactCount)(t.count)), 1)) : createCommentVNode("", true)
          ], 8, _hoisted_2$b);
        }), 128))
      ], 40, _hoisted_1$c);
    };
  }
});
const _hoisted_1$b = { class: "ary-surface ary-filters" };
const _hoisted_2$a = {
  key: 2,
  class: "ary-filters__end"
};
const _sfc_main$f = /* @__PURE__ */ defineComponent({
  __name: "FilterBar",
  props: {
    search: { default: void 0 },
    searchLabel: { default: void 0 },
    activeFilters: { default: 0 }
  },
  emits: ["update:search", "clear"],
  setup(__props, { emit: __emit }) {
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
      return openBlock(), createElementBlock("div", _hoisted_1$b, [
        __props.search !== void 0 ? (openBlock(), createBlock(unref(Input), {
          key: 0,
          class: "ary-filters__search",
          value: text.value,
          "allow-clear": "",
          placeholder: __props.searchLabel ?? unref(labels).search,
          "aria-label": __props.searchLabel ?? unref(labels).search,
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
            createTextVNode(toDisplayString(unref(labels).clearFilters) + " (" + toDisplayString(__props.activeFilters) + ")", 1)
          ]),
          _: 1
        })) : createCommentVNode("", true),
        _ctx.$slots.end ? (openBlock(), createElementBlock("div", _hoisted_2$a, [
          renderSlot(_ctx.$slots, "end")
        ])) : createCommentVNode("", true)
      ]);
    };
  }
});
const _hoisted_1$a = {
  type: "button",
  class: "ary-filter__btn ary-filter__pick",
  "aria-haspopup": "menu"
};
const _hoisted_2$9 = ["aria-label"];
const _sfc_main$e = /* @__PURE__ */ defineComponent({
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
              onClick: _cache[0] || (_cache[0] = (e) => model.value = String(e.key))
            }, null, 8, ["items", "selected-keys"])
          ]),
          default: withCtx(() => [
            createElementVNode("button", _hoisted_1$a, [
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
          "aria-label": `${unref(labels).clear}: ${__props.label}`,
          onClick: _cache[1] || (_cache[1] = ($event) => model.value = null)
        }, [
          createVNode(unref(IconX))
        ], 8, _hoisted_2$9)) : createCommentVNode("", true)
      ], 2);
    };
  }
});
const _hoisted_1$9 = ["aria-label"];
const _hoisted_2$8 = { "aria-live": "polite" };
const _hoisted_3$6 = { class: "ary-bulk__count" };
const _sfc_main$d = /* @__PURE__ */ defineComponent({
  __name: "BulkActionBar",
  props: {
    count: {}
  },
  emits: ["clear"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    return (_ctx, _cache) => {
      return __props.count > 0 ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: "ary-surface ary-bulk",
        role: "region",
        "aria-label": unref(labels).actions
      }, [
        createElementVNode("span", _hoisted_2$8, [
          createElementVNode("b", _hoisted_3$6, toDisplayString(__props.count), 1),
          createTextVNode(" " + toDisplayString(unref(labels).selected), 1)
        ]),
        renderSlot(_ctx.$slots, "default"),
        createVNode(unref(Button), {
          type: "text",
          class: "ary-bulk__clear",
          onClick: _cache[0] || (_cache[0] = ($event) => emit("clear"))
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString(unref(labels).clearSelection), 1)
          ]),
          _: 1
        })
      ], 8, _hoisted_1$9)) : createCommentVNode("", true);
    };
  }
});
const _hoisted_1$8 = {
  class: "ary-empty__icon",
  "aria-hidden": "true"
};
const _hoisted_2$7 = { class: "ary-empty__title" };
const _hoisted_3$5 = {
  key: 0,
  class: "ary-muted"
};
const _hoisted_4$4 = {
  key: 1,
  class: "ary-empty__action"
};
const _sfc_main$c = /* @__PURE__ */ defineComponent({
  __name: "EmptyState",
  props: {
    title: {},
    description: {},
    icon: { type: [Object, Function] },
    compact: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["ary-empty", { compact: __props.compact }])
      }, [
        createElementVNode("span", _hoisted_1$8, [
          (openBlock(), createBlock(resolveDynamicComponent(__props.icon ?? unref(IconInbox))))
        ]),
        createElementVNode("strong", _hoisted_2$7, toDisplayString(__props.title), 1),
        __props.description ? (openBlock(), createElementBlock("span", _hoisted_3$5, toDisplayString(__props.description), 1)) : createCommentVNode("", true),
        _ctx.$slots.default ? (openBlock(), createElementBlock("div", _hoisted_4$4, [
          renderSlot(_ctx.$slots, "default")
        ])) : createCommentVNode("", true)
      ], 2);
    };
  }
});
const _hoisted_1$7 = {
  class: "ary-error",
  role: "alert"
};
const _hoisted_2$6 = { class: "ary-error__text" };
const _sfc_main$b = /* @__PURE__ */ defineComponent({
  __name: "ErrorState",
  props: {
    title: {},
    message: {},
    retrying: { type: Boolean },
    onRetry: { type: Function }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$7, [
        createVNode(unref(IconAlert), { class: "ary-error__icon" }),
        createElementVNode("div", _hoisted_2$6, [
          createElementVNode("strong", null, toDisplayString(__props.title ?? unref(labels).loadFailed), 1),
          createElementVNode("span", null, toDisplayString(__props.message ?? unref(labels).loadFailedHint), 1)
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
            createTextVNode(toDisplayString(unref(labels).retry), 1)
          ]),
          _: 1
        }, 8, ["loading"])) : createCommentVNode("", true)
      ]);
    };
  }
});
const _hoisted_1$6 = {
  key: 1,
  class: "ary-surface ary-table"
};
const _hoisted_2$5 = {
  key: 0,
  "aria-busy": "true"
};
const _hoisted_3$4 = { class: "ary-sr" };
const _sfc_main$a = /* @__PURE__ */ defineComponent({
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
    const props = __props;
    const slots = useSlots();
    const none = computed(() => !props.dataSource?.length);
    const attrs = useAttrs();
    const selection = computed(() => {
      const own = attrs.rowSelection ?? attrs["row-selection"];
      return own && { ...own, getCheckboxProps: (r) => ({ "aria-label": `${labels.select} ${props.rowLabel?.(r) ?? ""}`.trim(), ...own.getCheckboxProps?.(r) }) };
    });
    const passed = computed(() => Object.keys(slots).filter((n) => n !== "empty"));
    return (_ctx, _cache) => {
      return __props.error ? (openBlock(), createBlock(_sfc_main$b, {
        key: 0,
        title: __props.errorTitle,
        message: __props.error,
        retrying: __props.loading,
        "on-retry": __props.onRetry
      }, null, 8, ["title", "message", "retrying", "on-retry"])) : (openBlock(), createElementBlock("div", _hoisted_1$6, [
        none.value && __props.loading ? (openBlock(), createElementBlock("div", _hoisted_2$5, [
          createElementVNode("span", _hoisted_3$4, toDisplayString(unref(labels).loading), 1),
          (openBlock(), createElementBlock(Fragment, null, renderList(6, (i) => {
            return createElementVNode("div", {
              key: i,
              class: "ary-table__skeleton",
              "aria-hidden": "true"
            }, [..._cache[0] || (_cache[0] = [
              createElementVNode("i", { style: { "width": "32%" } }, null, -1),
              createElementVNode("i", { style: { "width": "18%" } }, null, -1),
              createElementVNode("i", { style: { "width": "14%" } }, null, -1)
            ])]);
          }), 64))
        ])) : none.value ? renderSlot(_ctx.$slots, "empty", {}, () => [
          createVNode(_sfc_main$c, {
            title: unref(labels).nothingHere
          }, null, 8, ["title"])
        ], void 0, 1) : (openBlock(), createBlock(unref(Table), mergeProps({
          key: 2,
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
      ]));
    };
  }
});
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "CardGrid",
  props: {
    min: { default: 280 }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "ary-cards",
        style: normalizeStyle({ "--ary-card-min": `${__props.min}px` })
      }, [
        renderSlot(_ctx.$slots, "default")
      ], 4);
    };
  }
});
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  ...{ inheritAttrs: false },
  __name: "IconButton",
  props: {
    label: {},
    icon: { type: [Object, Function] },
    tooltip: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(Tooltip), {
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
      }, 8, ["title"]);
    };
  }
});
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "RowActionsMenu",
  props: {
    actions: {},
    label: {}
  },
  setup(__props) {
    const props = __props;
    const shown = computed(() => props.actions.filter((a2) => !a2.hidden).sort((a2, b) => Number(!!a2.danger) - Number(!!b.danger)));
    const items = computed(() => shown.value.flatMap((a2, i) => {
      const item = { key: a2.key, label: a2.label, title: a2.title, disabled: a2.disabled, danger: a2.danger, icon: a2.icon && (() => h2(a2.icon)) };
      return a2.danger && i > 0 && !shown.value[i - 1].danger ? [{ type: "divider" }, item] : [item];
    }));
    function run(key) {
      const a2 = shown.value.find((x) => x.key === key);
      if (!a2 || a2.disabled) return;
      if (a2.confirm) confirmDanger({ ...a2.confirm, onConfirm: a2.onClick });
      else a2.onClick();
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
            onClick: _cache[1] || (_cache[1] = (e) => run(String(e.key)))
          }, null, 8, ["items"])
        ]),
        default: withCtx(() => [
          createVNode(_sfc_main$8, {
            label: __props.label,
            tooltip: unref(labels).moreActions,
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
const _hoisted_1$5 = { class: "ary-pill__text" };
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "StatusPill",
  props: {
    tone: { default: "neutral" },
    color: { default: void 0 }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: "ary-pill",
        style: normalizeStyle({ backgroundColor: __props.color ?? unref(toneColor)[__props.tone] })
      }, [
        createElementVNode("span", _hoisted_1$5, [
          renderSlot(_ctx.$slots, "default")
        ])
      ], 4);
    };
  }
});
const _hoisted_1$4 = ["src"];
const _hoisted_2$4 = {
  class: "ary-card__initials",
  "aria-hidden": "true"
};
const _hoisted_3$3 = {
  key: 0,
  class: "ary-card__cover-label ary-ellipsis"
};
const _hoisted_4$3 = { class: "ary-card__head" };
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
            __props.coverLabel ? (openBlock(), createElementBlock("span", _hoisted_3$3, toDisplayString(__props.coverLabel), 1)) : createCommentVNode("", true)
          ], 64))
        ], 4)) : createCommentVNode("", true),
        createElementVNode("div", _hoisted_4$3, [
          __props.variant === "file" ? (openBlock(), createElementBlock("span", {
            key: 0,
            class: "ary-card__tile",
            style: normalizeStyle(colors.value),
            "aria-hidden": "true"
          }, toDisplayString(__props.fileType), 5)) : createCommentVNode("", true),
          __props.status ? (openBlock(), createBlock(_sfc_main$6, {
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
                "aria-label": `${unref(labels).select}: ${__props.title}`
              }, null, 8, _hoisted_7), [
                [vModelCheckbox, selected.value]
              ])
            ])) : createCommentVNode("", true),
            createVNode(_sfc_main$7, {
              class: "ary-card__menu",
              actions: __props.actions,
              label: `${unref(labels).actions}: ${__props.title}`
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
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.meta.filter(Boolean), (m) => {
              return openBlock(), createElementBlock("span", {
                key: m
              }, toDisplayString(m), 1);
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
const _hoisted_1$3 = { class: "ary-dist" };
const _hoisted_2$3 = ["aria-label"];
const _hoisted_3$2 = ["title"];
const _hoisted_4$2 = {
  key: 0,
  class: "ary-dist__legend",
  "aria-hidden": "true"
};
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "DistBar",
  props: {
    label: {},
    parts: {},
    legend: { type: Boolean }
  },
  setup(__props) {
    const props = __props;
    const shown = computed(() => distParts(props.parts));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createElementVNode("div", {
          class: "ary-dist__bar",
          role: "img",
          "aria-label": `${__props.label}: ${shown.value.map((p) => `${p.label} ${p.share}`).join(", ")}`
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(shown.value, (p) => {
            return openBlock(), createElementBlock("span", {
              key: p.label,
              style: normalizeStyle({ flexGrow: p.value, background: p.color }),
              title: `${p.label}: ${p.value} (${p.share})`
            }, null, 12, _hoisted_3$2);
          }), 128))
        ], 8, _hoisted_2$3),
        __props.legend ? (openBlock(), createElementBlock("ul", _hoisted_4$2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(shown.value, (p) => {
            return openBlock(), createElementBlock("li", {
              key: p.label
            }, [
              createElementVNode("i", {
                style: normalizeStyle({ background: p.color })
              }, null, 4),
              createTextVNode(toDisplayString(p.label) + " ", 1),
              createElementVNode("b", null, toDisplayString(p.share), 1)
            ]);
          }), 128))
        ])) : createCommentVNode("", true)
      ]);
    };
  }
});
const _hoisted_1$2 = {
  key: 0,
  class: "ary-muted"
};
const _hoisted_2$2 = {
  key: 1,
  class: "ary-person"
};
const _hoisted_3$1 = { class: "ary-person__text" };
const _hoisted_4$1 = ["title"];
const _hoisted_5 = ["title"];
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "PersonCell",
  props: {
    name: {},
    avatar: {},
    sub: {},
    to: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return !__props.name ? (openBlock(), createElementBlock("span", _hoisted_1$2, "—")) : (openBlock(), createElementBlock("span", _hoisted_2$2, [
        createVNode(_sfc_main$k, {
          name: __props.name,
          src: __props.avatar
        }, null, 8, ["name", "src"]),
        createElementVNode("span", _hoisted_3$1, [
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
          }, toDisplayString(__props.name), 9, _hoisted_4$1)),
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
const _hoisted_1$1 = {
  key: 0,
  class: "ary-muted"
};
const _hoisted_2$1 = ["aria-label", "aria-valuenow"];
const _hoisted_3 = { class: "ary-progress__bar" };
const _hoisted_4 = { class: "ary-muted ary-small ary-progress__num" };
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "ProgressCell",
  props: {
    value: {},
    label: {}
  },
  setup(__props) {
    const props = __props;
    const pct = computed(() => percent(props.value));
    return (_ctx, _cache) => {
      return pct.value === null ? (openBlock(), createElementBlock("span", _hoisted_1$1, "—")) : (openBlock(), createElementBlock("span", {
        key: 1,
        class: "ary-progress",
        role: "progressbar",
        "aria-label": __props.label,
        "aria-valuenow": pct.value,
        "aria-valuemin": "0",
        "aria-valuemax": "100"
      }, [
        createElementVNode("span", _hoisted_3, [
          createElementVNode("i", {
            style: normalizeStyle({ width: `${pct.value}%` })
          }, null, 4)
        ]),
        createElementVNode("span", _hoisted_4, toDisplayString(pct.value) + "%", 1)
      ], 8, _hoisted_2$1));
    };
  }
});
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "MoneyCell",
  props: {
    amount: {},
    currency: {},
    muted: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: normalizeClass(["ary-money", { muted: __props.muted }])
      }, toDisplayString(unref(money)(__props.amount, __props.currency)), 3);
    };
  }
});
const _hoisted_1 = ["datetime", "title"];
const _hoisted_2 = {
  key: 1,
  class: "ary-muted"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "RelativeTime",
  props: {
    value: {}
  },
  setup(__props) {
    const props = __props;
    const date = computed(() => toDate(props.value));
    return (_ctx, _cache) => {
      return date.value ? (openBlock(), createElementBlock("time", {
        key: 0,
        datetime: date.value.toISOString(),
        title: unref(exactDateTime)(date.value)
      }, toDisplayString(unref(relativeTime)(date.value)), 9, _hoisted_1)) : (openBlock(), createElementBlock("span", _hoisted_2, "—"));
    };
  }
});
export {
  ACTIONS_KEY,
  _sfc_main$j as AppShell,
  _sfc_main$n as AppearancePicker,
  _sfc_main$m as ArythmaticLogo,
  _sfc_main$d as BulkActionBar,
  _sfc_main$9 as CardGrid,
  _sfc_main$a as DataTable,
  _sfc_main$4 as DistBar,
  _sfc_main$c as EmptyState,
  _sfc_main$5 as EntityCard,
  _sfc_main$b as ErrorState,
  _sfc_main$f as FilterBar,
  _sfc_main$e as FilterChip,
  G as GLASS_DEFAULTS,
  a as GLASS_SELECTOR,
  _sfc_main$8 as IconButton,
  MODES,
  _sfc_main$1 as MoneyCell,
  _sfc_main$i as PageHeader,
  _sfc_main$k as PersonAvatar,
  _sfc_main$3 as PersonCell,
  _sfc_main$2 as ProgressCell,
  _sfc_main as RelativeTime,
  _sfc_main$7 as RowActionsMenu,
  STYLES,
  _sfc_main$h as StatCards,
  _sfc_main$6 as StatusPill,
  _sfc_main$g as StatusTabs,
  _sfc_main$o as ThemeProvider,
  actionsColumn,
  antTheme,
  antTokens,
  applyTheme,
  compactCount,
  confirmDanger,
  distParts,
  exactDateTime,
  h as humanize,
  initials,
  labels,
  money,
  percent,
  personColor,
  readTheme,
  relativeTime,
  saveTheme,
  s as setupTheme,
  syncGlass,
  g as tagTone,
  tint,
  toDate,
  toneColor,
  useTheme
};
