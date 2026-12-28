import { defineComponent, computed, openBlock, createElementBlock, createElementVNode, toDisplayString, unref, Fragment, renderList, normalizeClass, createTextVNode, createVNode, createBlock, withCtx, resolveDynamicComponent, mergeProps, createCommentVNode, ref, watch, onBeforeUnmount, nextTick, withKeys, renderSlot } from "vue";
import { Segmented, Tooltip, Popover, Dropdown } from "ant-design-vue";
import { RouterLink, useRoute } from "vue-router";
import { j as trapFocus } from "./focusTrap.js";
import { I as IconMenu, _ as _sfc_main$3, b as IconPanelOpen, c as IconPanelClose, d as IconPalette, a as _sfc_main$4 } from "./PersonAvatar.vue_vue_type_script_setup_true_lang.js";
import { b as useLabels, u as useDirection, p as provideDirection } from "./locale.js";
import { M as MODES, S as STYLES } from "./theme.js";
import { u as useTheme } from "./useTheme.js";
const _hoisted_1$2 = { class: "ary-appearance" };
const _hoisted_2$2 = { class: "ary-appearance__title" };
const _hoisted_3$1 = { class: "ary-appearance__styles" };
const _hoisted_4$1 = ["aria-pressed", "onClick"];
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "AppearancePicker",
  setup(__props) {
    const labels = useLabels();
    const theme = useTheme();
    const modes = computed(() => MODES.map((m) => ({ value: m.value, label: labels[m.value] })));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$2, [
        createElementVNode("strong", _hoisted_2$2, toDisplayString(unref(labels).appearance), 1),
        createElementVNode("div", _hoisted_3$1, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(STYLES), (s) => {
            return openBlock(), createElementBlock("button", {
              key: s.value,
              type: "button",
              class: normalizeClass(["ary-appearance__card", { on: unref(theme).style === s.value }]),
              "aria-pressed": unref(theme).style === s.value,
              onClick: ($event) => unref(theme).set({ style: s.value })
            }, [
              createElementVNode("span", {
                class: normalizeClass(["ary-appearance__swatch", [s.value, unref(theme).dark ? "d" : "l"]])
              }, [..._cache[1] || (_cache[1] = [
                createElementVNode("i", null, null, -1),
                createElementVNode("i", null, null, -1),
                createElementVNode("i", null, null, -1)
              ])], 2),
              createTextVNode(" " + toDisplayString(unref(labels)[s.value]), 1)
            ], 10, _hoisted_4$1);
          }), 128))
        ]),
        createVNode(unref(Segmented), {
          value: unref(theme).mode,
          block: "",
          size: "small",
          options: modes.value,
          onChange: _cache[0] || (_cache[0] = (v) => unref(theme).set({ mode: v }))
        }, null, 8, ["value", "options"])
      ]);
    };
  }
});
const _hoisted_1$1 = { class: "label ary-ellipsis" };
const _hoisted_2$1 = {
  key: 0,
  class: "badge"
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "NavLinks",
  props: {
    items: {},
    selected: {},
    collapsed: { type: Boolean }
  },
  setup(__props) {
    const dir = useDirection();
    return (_ctx, _cache) => {
      return openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (n) => {
        return openBlock(), createBlock(unref(Tooltip), {
          key: n.to ?? n.href,
          title: __props.collapsed ? n.label : "",
          placement: unref(dir) === "rtl" ? "left" : "right"
        }, {
          default: withCtx(() => [
            (openBlock(), createBlock(resolveDynamicComponent(n.to ? unref(RouterLink) : "a"), mergeProps({ ref_for: true }, n.to ? { to: n.to } : { href: n.href, target: "_blank", rel: "noopener" }, {
              class: ["item", { active: n.to && n.to === __props.selected }],
              "aria-current": n.to && n.to === __props.selected ? "page" : void 0,
              "aria-label": !__props.collapsed ? void 0 : n.badge ? `${n.label} (${n.badge})` : n.label
            }), {
              default: withCtx(() => [
                (openBlock(), createBlock(resolveDynamicComponent(n.icon), { class: "item-icon" })),
                createElementVNode("span", _hoisted_1$1, toDisplayString(n.label), 1),
                n.badge ? (openBlock(), createElementBlock("span", _hoisted_2$1, toDisplayString(n.badge > 99 ? "99+" : n.badge), 1)) : createCommentVNode("", true)
              ]),
              _: 2
            }, 1040, ["class", "aria-current", "aria-label"]))
          ]),
          _: 2
        }, 1032, ["title", "placement"]);
      }), 128);
    };
  }
});
const _hoisted_1 = ["dir"];
const _hoisted_2 = { class: "mobile-bar" };
const _hoisted_3 = ["aria-label", "aria-expanded"];
const _hoisted_4 = { class: "wordmark" };
const _hoisted_5 = ["aria-label"];
const _hoisted_6 = { class: "top" };
const _hoisted_7 = ["aria-label"];
const _hoisted_8 = ["aria-label"];
const _hoisted_9 = {
  key: 0,
  class: "section"
};
const _hoisted_10 = { class: "label" };
const _hoisted_11 = { class: "bottom" };
const _hoisted_12 = ["aria-label", "title"];
const _hoisted_13 = { class: "label" };
const _hoisted_14 = ["aria-label"];
const _hoisted_15 = { class: "label me-text" };
const _hoisted_16 = { class: "ary-ellipsis" };
const _hoisted_17 = {
  key: 0,
  class: "ary-muted ary-small ary-ellipsis"
};
const _hoisted_18 = { class: "main" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AppShell",
  props: {
    appName: {},
    nav: {},
    bottomNav: {},
    user: {},
    storageKey: {},
    direction: {}
  },
  setup(__props) {
    const labels = useLabels();
    const props = __props;
    const inherited = useDirection();
    const dir = computed(() => props.direction ?? inherited.value);
    provideDirection(dir);
    const route = useRoute();
    const selected = computed(() => {
      const hits = [...props.nav.flatMap((s) => s.items), ...props.bottomNav ?? []].flatMap((n) => n.to && (route.path === n.to || n.to !== "/" && route.path.startsWith(`${n.to}/`)) ? [n.to] : []);
      return hits.sort((a, b) => b.length - a.length)[0];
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
    const menuButton = ref();
    const sidebar = ref();
    let release;
    watch(drawer, async (open) => {
      release?.();
      release = void 0;
      if (!open) return;
      await nextTick();
      if (drawer.value && sidebar.value) release = trapFocus(sidebar.value, { onEscape: () => {
        drawer.value = false;
      }, returnTo: menuButton.value });
    });
    onBeforeUnmount(() => release?.());
    const appearanceOpen = ref(false);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["ary-shell", { collapsed: collapsed.value, open: drawer.value }]),
        dir: dir.value,
        onKeydown: _cache[4] || (_cache[4] = withKeys(($event) => drawer.value = false, ["esc"]))
      }, [
        createElementVNode("header", _hoisted_2, [
          createElementVNode("button", {
            ref_key: "menuButton",
            ref: menuButton,
            type: "button",
            class: "icon-btn",
            "aria-label": unref(labels).openMenu,
            "aria-expanded": drawer.value,
            onClick: _cache[0] || (_cache[0] = ($event) => drawer.value = true)
          }, [
            createVNode(unref(IconMenu))
          ], 8, _hoisted_3),
          createVNode(unref(RouterLink), {
            to: "/",
            class: "brand",
            "aria-label": __props.appName
          }, {
            default: withCtx(() => [
              renderSlot(_ctx.$slots, "logo", { collapsed: false }, () => [
                createElementVNode("span", _hoisted_4, [
                  createVNode(_sfc_main$3)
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
        }, null, 8, _hoisted_5)) : createCommentVNode("", true),
        createElementVNode("aside", {
          ref_key: "sidebar",
          ref: sidebar,
          class: "sidebar"
        }, [
          createElementVNode("div", _hoisted_6, [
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
                    createVNode(_sfc_main$3, { mark: collapsed.value }, null, 8, ["mark"])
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
            ], 8, _hoisted_7)
          ]),
          createElementVNode("nav", {
            class: "nav",
            "aria-label": unref(labels).mainNavigation
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.nav, (s, i) => {
              return openBlock(), createElementBlock(Fragment, { key: i }, [
                s.title ? (openBlock(), createElementBlock("div", _hoisted_9, [
                  createElementVNode("span", _hoisted_10, toDisplayString(s.title), 1)
                ])) : createCommentVNode("", true),
                createVNode(_sfc_main$1, {
                  items: s.items,
                  selected: selected.value,
                  collapsed: collapsed.value
                }, null, 8, ["items", "selected", "collapsed"])
              ], 64);
            }), 128))
          ], 8, _hoisted_8),
          createElementVNode("div", _hoisted_11, [
            createVNode(unref(Popover), {
              open: appearanceOpen.value,
              "onUpdate:open": _cache[3] || (_cache[3] = ($event) => appearanceOpen.value = $event),
              trigger: "click",
              placement: dir.value === "rtl" ? "leftBottom" : "rightBottom",
              arrow: false
            }, {
              content: withCtx(() => [
                createVNode(_sfc_main$2)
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
                ], 10, _hoisted_12)
              ]),
              _: 1
            }, 8, ["open", "placement"]),
            __props.bottomNav ? (openBlock(), createBlock(_sfc_main$1, {
              key: 0,
              items: __props.bottomNav,
              selected: selected.value,
              collapsed: collapsed.value
            }, null, 8, ["items", "selected", "collapsed"])) : createCommentVNode("", true),
            __props.user ? (openBlock(), createBlock(unref(Dropdown), {
              key: 1,
              trigger: ["click"],
              placement: dir.value === "rtl" ? "topRight" : "topLeft",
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
                  createVNode(_sfc_main$4, {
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
            }, 8, ["placement", "disabled"])) : createCommentVNode("", true)
          ])
        ], 512),
        createElementVNode("main", _hoisted_18, [
          renderSlot(_ctx.$slots, "default")
        ])
      ], 42, _hoisted_1);
    };
  }
});
export {
  _sfc_main as _,
  _sfc_main$2 as a
};
