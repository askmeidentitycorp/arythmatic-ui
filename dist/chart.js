import { defineComponent, ref, onMounted, watch, onBeforeUnmount, openBlock, createElementBlock, Fragment, renderList, createElementVNode, normalizeStyle, unref, createTextVNode, toDisplayString, createCommentVNode } from "vue";
import { m as mountChart, p as plain } from "./chunks/chartOption.js";
import { b as useLabels } from "./chunks/locale.js";
import { u as useTheme } from "./chunks/useTheme.js";
import { g as chartColors } from "./chunks/theme.js";
const _hoisted_1 = { class: "ary-chart" };
const _hoisted_2 = {
  key: 0,
  class: "ary-dist__legend",
  "aria-hidden": "true"
};
const _hoisted_3 = ["aria-label"];
const _hoisted_4 = { class: "ary-chart__scroll" };
const _hoisted_5 = { class: "ary-sr" };
const _hoisted_6 = { scope: "row" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Chart",
  props: {
    label: {},
    type: { default: "bar" },
    categories: {},
    series: {},
    horizontal: { type: Boolean },
    stacked: { type: Boolean },
    height: { default: 260 },
    format: { type: Function, default: void 0 },
    integer: { type: Boolean }
  },
  setup(__props) {
    const labels = useLabels();
    const props = __props;
    const theme = useTheme();
    const el = ref();
    let chart;
    const draw = () => chart?.update(props, theme.dark);
    onMounted(() => {
      chart = mountChart(el.value);
      draw();
    });
    watch([() => ({ ...props }), () => theme.dark], draw, { deep: true });
    onBeforeUnmount(() => chart?.destroy());
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("figure", _hoisted_1, [
        __props.series.length > 1 ? (openBlock(), createElementBlock("ul", _hoisted_2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.series, (s, i) => {
            return openBlock(), createElementBlock("li", {
              key: s.name
            }, [
              createElementVNode("i", {
                style: normalizeStyle({ background: unref(chartColors)[unref(theme).dark ? "dark" : "light"][i] })
              }, null, 4),
              createTextVNode(toDisplayString(s.name), 1)
            ]);
          }), 128))
        ])) : createCommentVNode("", true),
        createElementVNode("div", {
          ref_key: "el",
          ref: el,
          role: "img",
          "aria-label": __props.label,
          style: normalizeStyle({ height: `${__props.height}px` })
        }, null, 12, _hoisted_3),
        createElementVNode("details", null, [
          createElementVNode("summary", null, toDisplayString(unref(labels).viewAsTable), 1),
          createElementVNode("div", _hoisted_4, [
            createElementVNode("table", null, [
              createElementVNode("caption", _hoisted_5, toDisplayString(__props.label), 1),
              createElementVNode("thead", null, [
                createElementVNode("tr", null, [
                  _cache[0] || (_cache[0] = createElementVNode("td", null, null, -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(__props.series, (s) => {
                    return openBlock(), createElementBlock("th", {
                      key: s.name,
                      scope: "col"
                    }, toDisplayString(s.name), 1);
                  }), 128))
                ])
              ]),
              createElementVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(__props.categories, (c, i) => {
                  return openBlock(), createElementBlock("tr", { key: i }, [
                    createElementVNode("th", _hoisted_6, toDisplayString(c), 1),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(__props.series, (s) => {
                      return openBlock(), createElementBlock("td", {
                        key: s.name
                      }, toDisplayString(s.data[i] == null ? "—" : (__props.format ?? unref(plain))(s.data[i])), 1);
                    }), 128))
                  ]);
                }), 128))
              ])
            ])
          ])
        ])
      ]);
    };
  }
});
export {
  _sfc_main as Chart,
  chartColors
};
