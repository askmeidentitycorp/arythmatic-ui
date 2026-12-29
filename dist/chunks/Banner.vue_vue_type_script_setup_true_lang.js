import { defineComponent, openBlock, createElementBlock, createElementVNode, renderSlot, createCommentVNode, toDisplayString, createTextVNode, Fragment, renderList, normalizeClass, useModel, unref, mergeModels, normalizeStyle, computed, createBlock, resolveDynamicComponent, shallowRef, onMounted, onBeforeUnmount, createStaticVNode } from "vue";
import { c as compactCount, d as distParts, g as toneColor, p as percent, m as money, f as toDate, e as exactDateTime, r as relativeTime } from "./focusTrap.js";
import { k as IconInbox } from "./PersonAvatar.vue_vue_type_script_setup_true_lang.js";
import { g as getToastState, s as subscribeToasts, b as toastKeydown, r as resumeToasts, T as TOAST_LIMIT, p as pauseToasts, c as toneSvg, t as toast, d as closeSvg } from "./feedbackSvg.js";
import { b as useLabels } from "./locale.js";
const _hoisted_1$e = { class: "ary-header" };
const _hoisted_2$c = { class: "ary-header__text" };
const _hoisted_3$9 = {
  key: 0,
  class: "ary-header__line",
  "aria-label": "Breadcrumb"
};
const _hoisted_4$8 = { class: "ary-header__title" };
const _hoisted_5$3 = {
  key: 1,
  class: "ary-header__line"
};
const _hoisted_6$3 = {
  key: 0,
  class: "ary-header__actions"
};
const _sfc_main$g = /* @__PURE__ */ defineComponent({
  __name: "PageHeader",
  props: {
    title: {},
    summary: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("header", _hoisted_1$e, [
        createElementVNode("div", _hoisted_2$c, [
          _ctx.$slots.breadcrumb ? (openBlock(), createElementBlock("nav", _hoisted_3$9, [
            renderSlot(_ctx.$slots, "breadcrumb")
          ])) : createCommentVNode("", true),
          createElementVNode("h1", _hoisted_4$8, toDisplayString(__props.title), 1),
          __props.summary || _ctx.$slots.summary ? (openBlock(), createElementBlock("div", _hoisted_5$3, [
            renderSlot(_ctx.$slots, "summary", {}, () => [
              createTextVNode(toDisplayString(__props.summary), 1)
            ])
          ])) : createCommentVNode("", true)
        ]),
        _ctx.$slots.actions ? (openBlock(), createElementBlock("div", _hoisted_6$3, [
          renderSlot(_ctx.$slots, "actions")
        ])) : createCommentVNode("", true)
      ]);
    };
  }
});
const _hoisted_1$d = ["aria-busy"];
const _hoisted_2$b = { class: "ary-stats__top" };
const _hoisted_3$8 = { class: "ary-stats__label" };
const _hoisted_4$7 = {
  key: 0,
  class: "ary-stats__skeleton",
  "aria-hidden": "true"
};
const _hoisted_5$2 = {
  key: 1,
  class: "ary-stats__value"
};
const _hoisted_6$2 = {
  key: 2,
  class: "ary-muted ary-small"
};
const _sfc_main$f = /* @__PURE__ */ defineComponent({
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
            createElementVNode("div", _hoisted_2$b, [
              createElementVNode("span", _hoisted_3$8, toDisplayString(s.label), 1),
              s.trend && !__props.loading ? (openBlock(), createElementBlock("span", {
                key: 0,
                class: normalizeClass(["ary-delta", s.trend.direction])
              }, toDisplayString(s.trend.text), 3)) : createCommentVNode("", true)
            ]),
            __props.loading ? (openBlock(), createElementBlock("span", _hoisted_4$7)) : (openBlock(), createElementBlock("span", _hoisted_5$2, toDisplayString(s.value), 1)),
            s.hint && !__props.loading ? (openBlock(), createElementBlock("span", _hoisted_6$2, toDisplayString(s.hint), 1)) : createCommentVNode("", true)
          ]);
        }), 128))
      ], 8, _hoisted_1$d);
    };
  }
});
const _hoisted_1$c = ["aria-label"];
const _hoisted_2$a = ["aria-selected", "tabindex", "onClick"];
const _hoisted_3$7 = {
  key: 0,
  class: "ary-tabs__n"
};
const _sfc_main$e = /* @__PURE__ */ defineComponent({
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
          ], 8, _hoisted_2$a);
        }), 128))
      ], 40, _hoisted_1$c);
    };
  }
});
const _sfc_main$d = /* @__PURE__ */ defineComponent({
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
const _hoisted_1$b = { class: "ary-dist" };
const _hoisted_2$9 = ["aria-label"];
const _hoisted_3$6 = ["title"];
const _hoisted_4$6 = {
  key: 0,
  class: "ary-dist__legend",
  "aria-hidden": "true"
};
const _sfc_main$c = /* @__PURE__ */ defineComponent({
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
      return openBlock(), createElementBlock("div", _hoisted_1$b, [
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
            }, null, 12, _hoisted_3$6);
          }), 128))
        ], 8, _hoisted_2$9),
        __props.legend ? (openBlock(), createElementBlock("ul", _hoisted_4$6, [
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
const _hoisted_1$a = {
  class: "ary-empty__icon",
  "aria-hidden": "true"
};
const _hoisted_2$8 = { class: "ary-empty__title" };
const _hoisted_3$5 = {
  key: 0,
  class: "ary-muted"
};
const _hoisted_4$5 = {
  key: 1,
  class: "ary-empty__action"
};
const _sfc_main$b = /* @__PURE__ */ defineComponent({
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
        createElementVNode("span", _hoisted_1$a, [
          (openBlock(), createBlock(resolveDynamicComponent(__props.icon ?? unref(IconInbox))))
        ]),
        createElementVNode("strong", _hoisted_2$8, toDisplayString(__props.title), 1),
        __props.description ? (openBlock(), createElementBlock("span", _hoisted_3$5, toDisplayString(__props.description), 1)) : createCommentVNode("", true),
        _ctx.$slots.default ? (openBlock(), createElementBlock("div", _hoisted_4$5, [
          renderSlot(_ctx.$slots, "default")
        ])) : createCommentVNode("", true)
      ], 2);
    };
  }
});
const _hoisted_1$9 = { class: "ary-pill__text" };
const _sfc_main$a = /* @__PURE__ */ defineComponent({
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
        createElementVNode("span", _hoisted_1$9, [
          renderSlot(_ctx.$slots, "default")
        ])
      ], 6);
    };
  }
});
const _hoisted_1$8 = {
  key: 0,
  class: "ary-muted"
};
const _hoisted_2$7 = ["aria-label", "aria-valuenow"];
const _hoisted_3$4 = { class: "ary-progress__bar" };
const _hoisted_4$4 = { class: "ary-muted ary-small ary-progress__num" };
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "ProgressCell",
  props: {
    value: {},
    label: {}
  },
  setup(__props) {
    const props = __props;
    const pct = computed(() => percent(props.value));
    return (_ctx, _cache) => {
      return pct.value === null ? (openBlock(), createElementBlock("span", _hoisted_1$8, "—")) : (openBlock(), createElementBlock("span", {
        key: 1,
        class: "ary-progress",
        role: "progressbar",
        "aria-label": __props.label,
        "aria-valuenow": pct.value,
        "aria-valuemin": "0",
        "aria-valuemax": "100"
      }, [
        createElementVNode("span", _hoisted_3$4, [
          createElementVNode("i", {
            style: normalizeStyle({ width: `${pct.value}%` })
          }, null, 4)
        ]),
        createElementVNode("span", _hoisted_4$4, toDisplayString(pct.value) + "%", 1)
      ], 8, _hoisted_2$7));
    };
  }
});
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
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
const _hoisted_1$7 = ["datetime", "title"];
const _hoisted_2$6 = {
  key: 1,
  class: "ary-muted"
};
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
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
      }, toDisplayString(unref(relativeTime)(date.value)), 9, _hoisted_1$7)) : (openBlock(), createElementBlock("span", _hoisted_2$6, "—"));
    };
  }
});
const _hoisted_1$6 = ["aria-label"];
const _hoisted_2$5 = { class: "ary-toasts__list" };
const _hoisted_3$3 = {
  key: 0,
  class: "ary-toast__icon",
  "aria-hidden": "true"
};
const _hoisted_4$3 = ["innerHTML"];
const _hoisted_5$1 = { class: "ary-toast__text" };
const _hoisted_6$1 = { class: "ary-toast__title" };
const _hoisted_7$1 = {
  key: 0,
  class: "ary-toast__desc"
};
const _hoisted_8 = ["onClick"];
const _hoisted_9 = ["aria-label", "onClick"];
const _hoisted_10 = ["innerHTML"];
const _hoisted_11 = {
  class: "ary-sr",
  role: "status",
  "aria-live": "polite"
};
const _hoisted_12 = {
  class: "ary-sr",
  role: "alert"
};
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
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
    function act(t) {
      toast.dismiss(t.id);
      t.action?.onClick();
    }
    function left(e) {
      if (!e.currentTarget.contains(e.relatedTarget)) resumeToasts("focus");
    }
    const labels = useLabels();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", {
        class: "ary-toasts",
        "aria-label": unref(labels).notifications,
        onMouseenter: _cache[0] || (_cache[0] = ($event) => unref(pauseToasts)("hover")),
        onMouseleave: _cache[1] || (_cache[1] = ($event) => unref(resumeToasts)("hover")),
        onFocusin: _cache[2] || (_cache[2] = ($event) => unref(pauseToasts)("focus")),
        onFocusout: left
      }, [
        createElementVNode("ol", _hoisted_2$5, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(shown.value, (t) => {
            return openBlock(), createElementBlock("li", {
              key: t.id,
              class: normalizeClass(["ary-toast", t.tone])
            }, [
              t.tone === "loading" ? (openBlock(), createElementBlock("span", _hoisted_3$3, [..._cache[3] || (_cache[3] = [
                createElementVNode("span", { class: "ary-spin sm" }, [
                  createElementVNode("span", { class: "ary-spin__ring" })
                ], -1)
              ])])) : (openBlock(), createElementBlock("span", {
                key: 1,
                class: "ary-toast__icon ary-icon",
                "aria-hidden": "true",
                innerHTML: unref(toneSvg)[t.tone]
              }, null, 8, _hoisted_4$3)),
              createElementVNode("div", _hoisted_5$1, [
                createElementVNode("strong", _hoisted_6$1, toDisplayString(t.message), 1),
                t.description ? (openBlock(), createElementBlock("span", _hoisted_7$1, toDisplayString(t.description), 1)) : createCommentVNode("", true)
              ]),
              t.action ? (openBlock(), createElementBlock("button", {
                key: 2,
                type: "button",
                class: "ary-btn small ary-toast__action",
                onClick: ($event) => act(t)
              }, toDisplayString(t.action.label), 9, _hoisted_8)) : createCommentVNode("", true),
              createElementVNode("button", {
                type: "button",
                class: "ary-dismiss",
                "aria-label": unref(labels).dismiss,
                onClick: ($event) => unref(toast).dismiss(t.id)
              }, [
                createElementVNode("span", {
                  class: "ary-icon",
                  "aria-hidden": "true",
                  innerHTML: unref(closeSvg)
                }, null, 8, _hoisted_10)
              ], 8, _hoisted_9)
            ], 2);
          }), 128))
        ]),
        createElementVNode("div", _hoisted_11, toDisplayString(state.value.polite), 1),
        createElementVNode("div", _hoisted_12, toDisplayString(state.value.alert), 1)
      ], 40, _hoisted_1$6);
    };
  }
});
const _hoisted_1$5 = { class: "ary-sr" };
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "Spinner",
  props: {
    size: { default: "md" },
    label: { default: void 0 }
  },
  setup(__props) {
    const labels = useLabels();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: normalizeClass(["ary-spin", __props.size]),
        role: "status"
      }, [
        _cache[0] || (_cache[0] = createElementVNode("span", {
          class: "ary-spin__ring",
          "aria-hidden": "true"
        }, null, -1)),
        createElementVNode("span", _hoisted_1$5, toDisplayString(__props.label ?? unref(labels).loading), 1)
      ], 2);
    };
  }
});
const _hoisted_1$4 = {
  class: "ary-skel-text",
  "aria-busy": "true"
};
const _hoisted_2$4 = { class: "ary-sr" };
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "SkeletonText",
  props: {
    lines: { default: 3 },
    label: { default: void 0 }
  },
  setup(__props) {
    const labels = useLabels();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$4, [
        createElementVNode("span", _hoisted_2$4, toDisplayString(__props.label ?? unref(labels).loading), 1),
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.lines, (i) => {
          return openBlock(), createElementBlock("i", {
            key: i,
            class: "ary-skel",
            style: normalizeStyle(i === __props.lines && __props.lines > 1 ? { width: "60%" } : void 0),
            "aria-hidden": "true"
          }, null, 4);
        }), 128))
      ]);
    };
  }
});
const _hoisted_1$3 = {
  class: "ary-surface ary-table ary-skel-table",
  "aria-busy": "true"
};
const _hoisted_2$3 = { class: "ary-sr" };
const _hoisted_3$2 = {
  class: "ary-skel-table__row head",
  "aria-hidden": "true"
};
const _hoisted_4$2 = {
  key: 0,
  class: "ary-skel round"
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "SkeletonTable",
  props: {
    rows: { default: 6 },
    columns: { default: 4 },
    label: { default: void 0 }
  },
  setup(__props) {
    const WIDTHS = ["70%", "45%", "55%", "35%", "60%"];
    const labels = useLabels();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createElementVNode("span", _hoisted_2$3, toDisplayString(__props.label ?? unref(labels).loading), 1),
        createElementVNode("div", _hoisted_3$2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.columns, (c) => {
            return openBlock(), createElementBlock("span", {
              key: c,
              class: "ary-skel-table__cell"
            }, [..._cache[0] || (_cache[0] = [
              createElementVNode("i", {
                class: "ary-skel",
                style: { "width": "40%" }
              }, null, -1)
            ])]);
          }), 128))
        ]),
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.rows, (r) => {
          return openBlock(), createElementBlock("div", {
            key: r,
            class: "ary-skel-table__row",
            "aria-hidden": "true"
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.columns, (c) => {
              return openBlock(), createElementBlock("span", {
                key: c,
                class: "ary-skel-table__cell"
              }, [
                c === 1 ? (openBlock(), createElementBlock("i", _hoisted_4$2)) : createCommentVNode("", true),
                createElementVNode("i", {
                  class: "ary-skel",
                  style: normalizeStyle({ width: WIDTHS[(r + c) % WIDTHS.length] })
                }, null, 4)
              ]);
            }), 128))
          ]);
        }), 128))
      ]);
    };
  }
});
const _hoisted_1$2 = { class: "ary-sr" };
const _hoisted_2$2 = {
  key: 0,
  class: "ary-card__cover ary-skel block"
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "SkeletonCards",
  props: {
    count: { default: 6 },
    min: { default: 280 },
    variant: { default: "cover" },
    label: { default: void 0 }
  },
  setup(__props) {
    const labels = useLabels();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "ary-cards",
        style: normalizeStyle({ "--ary-card-min": `${__props.min}px` }),
        "aria-busy": "true"
      }, [
        createElementVNode("span", _hoisted_1$2, toDisplayString(__props.label ?? unref(labels).loading), 1),
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.count, (i) => {
          return openBlock(), createElementBlock("div", {
            key: i,
            class: normalizeClass(["ary-surface ary-card ary-skel-card", __props.variant]),
            "aria-hidden": "true"
          }, [
            __props.variant === "cover" ? (openBlock(), createElementBlock("div", _hoisted_2$2)) : createCommentVNode("", true),
            _cache[0] || (_cache[0] = createStaticVNode('<div class="ary-card__body"><i class="ary-skel title" style="width:75%;"></i><i class="ary-skel" style="width:45%;"></i><div class="ary-card__foot"><span class="ary-skel-row"><i class="ary-skel round"></i><i class="ary-skel" style="width:6em;"></i></span><i class="ary-skel" style="width:4em;"></i></div></div>', 1))
          ], 2);
        }), 128))
      ], 4);
    };
  }
});
const _hoisted_1$1 = {
  class: "ary-skel-list",
  "aria-busy": "true"
};
const _hoisted_2$1 = { class: "ary-sr" };
const _hoisted_3$1 = {
  key: 0,
  class: "ary-skel round lg"
};
const _hoisted_4$1 = { class: "ary-skel-list__text" };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "SkeletonList",
  props: {
    rows: { default: 5 },
    avatar: { type: Boolean, default: true },
    label: { default: void 0 }
  },
  setup(__props) {
    const labels = useLabels();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createElementVNode("span", _hoisted_2$1, toDisplayString(__props.label ?? unref(labels).loading), 1),
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.rows, (i) => {
          return openBlock(), createElementBlock("div", {
            key: i,
            class: "ary-skel-list__row",
            "aria-hidden": "true"
          }, [
            __props.avatar ? (openBlock(), createElementBlock("i", _hoisted_3$1)) : createCommentVNode("", true),
            createElementVNode("span", _hoisted_4$1, [
              createElementVNode("i", {
                class: "ary-skel",
                style: normalizeStyle({ width: i % 2 ? "55%" : "40%" })
              }, null, 4),
              createElementVNode("i", {
                class: "ary-skel",
                style: normalizeStyle({ width: i % 2 ? "30%" : "45%" })
              }, null, 4)
            ])
          ]);
        }), 128))
      ]);
    };
  }
});
const _hoisted_1 = ["role"];
const _hoisted_2 = { class: "ary-banner__inner" };
const _hoisted_3 = ["innerHTML"];
const _hoisted_4 = { class: "ary-banner__text" };
const _hoisted_5 = {
  key: 0,
  class: "ary-banner__action"
};
const _hoisted_6 = ["aria-label"];
const _hoisted_7 = ["innerHTML"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Banner",
  props: {
    tone: { default: "info" },
    onDismiss: { type: Function, default: void 0 }
  },
  setup(__props) {
    const labels = useLabels();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["ary-banner", __props.tone]),
        role: __props.tone === "error" ? "alert" : "status"
      }, [
        createElementVNode("div", _hoisted_2, [
          createElementVNode("span", {
            class: "ary-banner__icon ary-icon",
            "aria-hidden": "true",
            innerHTML: unref(toneSvg)[__props.tone]
          }, null, 8, _hoisted_3),
          createElementVNode("span", _hoisted_4, [
            renderSlot(_ctx.$slots, "default")
          ]),
          _ctx.$slots.action ? (openBlock(), createElementBlock("span", _hoisted_5, [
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
          }, null, 8, _hoisted_7)
        ], 8, _hoisted_6)) : createCommentVNode("", true)
      ], 10, _hoisted_1);
    };
  }
});
export {
  _sfc_main as _,
  _sfc_main$d as a,
  _sfc_main$c as b,
  _sfc_main$b as c,
  _sfc_main$8 as d,
  _sfc_main$g as e,
  _sfc_main$9 as f,
  _sfc_main$7 as g,
  _sfc_main$2 as h,
  _sfc_main$1 as i,
  _sfc_main$3 as j,
  _sfc_main$4 as k,
  _sfc_main$5 as l,
  _sfc_main$f as m,
  _sfc_main$a as n,
  _sfc_main$e as o,
  _sfc_main$6 as p
};
