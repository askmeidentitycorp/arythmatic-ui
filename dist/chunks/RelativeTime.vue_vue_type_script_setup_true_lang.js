import { defineComponent, openBlock, createElementBlock, createElementVNode, renderSlot, createCommentVNode, toDisplayString, createTextVNode, Fragment, renderList, normalizeClass, useModel, unref, mergeModels, normalizeStyle, computed, createBlock, resolveDynamicComponent } from "vue";
import { c as compactCount, d as distParts, g as toneColor, p as percent, m as money, f as toDate, e as exactDateTime, r as relativeTime } from "./focusTrap.js";
import { e as IconInbox } from "./PersonAvatar.vue_vue_type_script_setup_true_lang.js";
const _hoisted_1$7 = { class: "ary-header" };
const _hoisted_2$6 = { class: "ary-header__text" };
const _hoisted_3$5 = {
  key: 0,
  class: "ary-header__line",
  "aria-label": "Breadcrumb"
};
const _hoisted_4$4 = { class: "ary-header__title" };
const _hoisted_5$1 = {
  key: 1,
  class: "ary-header__line"
};
const _hoisted_6$1 = {
  key: 0,
  class: "ary-header__actions"
};
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "PageHeader",
  props: {
    title: {},
    summary: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("header", _hoisted_1$7, [
        createElementVNode("div", _hoisted_2$6, [
          _ctx.$slots.breadcrumb ? (openBlock(), createElementBlock("nav", _hoisted_3$5, [
            renderSlot(_ctx.$slots, "breadcrumb")
          ])) : createCommentVNode("", true),
          createElementVNode("h1", _hoisted_4$4, toDisplayString(__props.title), 1),
          __props.summary || _ctx.$slots.summary ? (openBlock(), createElementBlock("div", _hoisted_5$1, [
            renderSlot(_ctx.$slots, "summary", {}, () => [
              createTextVNode(toDisplayString(__props.summary), 1)
            ])
          ])) : createCommentVNode("", true)
        ]),
        _ctx.$slots.actions ? (openBlock(), createElementBlock("div", _hoisted_6$1, [
          renderSlot(_ctx.$slots, "actions")
        ])) : createCommentVNode("", true)
      ]);
    };
  }
});
const _hoisted_1$6 = ["aria-busy"];
const _hoisted_2$5 = { class: "ary-stats__top" };
const _hoisted_3$4 = { class: "ary-stats__label" };
const _hoisted_4$3 = {
  key: 0,
  class: "ary-stats__skeleton",
  "aria-hidden": "true"
};
const _hoisted_5 = {
  key: 1,
  class: "ary-stats__value"
};
const _hoisted_6 = {
  key: 2,
  class: "ary-muted ary-small"
};
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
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
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.stats, (s) => {
          return openBlock(), createElementBlock("div", {
            key: s.label,
            class: "ary-surface ary-stats__stat"
          }, [
            createElementVNode("div", _hoisted_2$5, [
              createElementVNode("span", _hoisted_3$4, toDisplayString(s.label), 1),
              s.trend && !__props.loading ? (openBlock(), createElementBlock("span", {
                key: 0,
                class: normalizeClass(["ary-delta", s.trend.direction])
              }, toDisplayString(s.trend.text), 3)) : createCommentVNode("", true)
            ]),
            __props.loading ? (openBlock(), createElementBlock("span", _hoisted_4$3)) : (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(s.value), 1)),
            s.hint && !__props.loading ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(s.hint), 1)) : createCommentVNode("", true)
          ]);
        }), 128))
      ], 8, _hoisted_1$6);
    };
  }
});
const _hoisted_1$5 = ["aria-label"];
const _hoisted_2$4 = ["aria-selected", "tabindex", "onClick"];
const _hoisted_3$3 = {
  key: 0,
  class: "ary-tabs__n"
};
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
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
            t.count !== void 0 ? (openBlock(), createElementBlock("span", _hoisted_3$3, toDisplayString(unref(compactCount)(t.count)), 1)) : createCommentVNode("", true)
          ], 8, _hoisted_2$4);
        }), 128))
      ], 40, _hoisted_1$5);
    };
  }
});
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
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
const _hoisted_1$4 = { class: "ary-dist" };
const _hoisted_2$3 = ["aria-label"];
const _hoisted_3$2 = ["title"];
const _hoisted_4$2 = {
  key: 0,
  class: "ary-dist__legend",
  "aria-hidden": "true"
};
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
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
      return openBlock(), createElementBlock("div", _hoisted_1$4, [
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
const _hoisted_1$3 = {
  class: "ary-empty__icon",
  "aria-hidden": "true"
};
const _hoisted_2$2 = { class: "ary-empty__title" };
const _hoisted_3$1 = {
  key: 0,
  class: "ary-muted"
};
const _hoisted_4$1 = {
  key: 1,
  class: "ary-empty__action"
};
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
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
        createElementVNode("span", _hoisted_1$3, [
          (openBlock(), createBlock(resolveDynamicComponent(__props.icon ?? unref(IconInbox))))
        ]),
        createElementVNode("strong", _hoisted_2$2, toDisplayString(__props.title), 1),
        __props.description ? (openBlock(), createElementBlock("span", _hoisted_3$1, toDisplayString(__props.description), 1)) : createCommentVNode("", true),
        _ctx.$slots.default ? (openBlock(), createElementBlock("div", _hoisted_4$1, [
          renderSlot(_ctx.$slots, "default")
        ])) : createCommentVNode("", true)
      ], 2);
    };
  }
});
const _hoisted_1$2 = { class: "ary-pill__text" };
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "StatusPill",
  props: {
    tone: { default: "neutral" },
    color: { default: void 0 }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: normalizeClass(["ary-pill", { live: __props.tone === "live" }]),
        style: normalizeStyle({ backgroundColor: __props.color ?? unref(toneColor)[__props.tone] })
      }, [
        createElementVNode("span", _hoisted_1$2, [
          renderSlot(_ctx.$slots, "default")
        ])
      ], 6);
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
  _sfc_main$6 as _,
  _sfc_main$5 as a,
  _sfc_main$4 as b,
  _sfc_main$1 as c,
  _sfc_main$9 as d,
  _sfc_main$2 as e,
  _sfc_main as f,
  _sfc_main$8 as g,
  _sfc_main$3 as h,
  _sfc_main$7 as i
};
