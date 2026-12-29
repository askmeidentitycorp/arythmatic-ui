import { h, defineComponent, openBlock, createElementBlock, unref, ref, watch, computed, normalizeStyle, toDisplayString } from "vue";
import { a as svg, s as sized } from "./svg.js";
import { l as logo } from "./logo.js";
import { a as personColor, i as initials } from "./focusTrap.js";
function svgIcon(raw) {
  const innerHTML = sized(raw);
  return () => h("span", { class: "anticon ary-icon", "aria-hidden": "true", innerHTML });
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
const _hoisted_1$1 = ["innerHTML"];
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ArythmaticLogo",
  props: {
    mark: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: "ary-logo-box",
        innerHTML: __props.mark ? unref(logo).mark : unref(logo).wordmark
      }, null, 8, _hoisted_1$1);
    };
  }
});
const _hoisted_1 = ["src"];
const _sfc_main = /* @__PURE__ */ defineComponent({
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
      }, null, 44, _hoisted_1)) : (openBlock(), createElementBlock("span", {
        key: 1,
        class: "ary-avatar",
        style: normalizeStyle([box.value, { background: unref(personColor)(__props.name) }]),
        "aria-hidden": "true"
      }, toDisplayString(unref(initials)(__props.name)), 5));
    };
  }
});
export {
  IconMenu as I,
  _sfc_main$1 as _,
  _sfc_main as a,
  IconPanelOpen as b,
  IconPanelClose as c,
  IconPalette as d,
  IconSearch as e,
  IconChevronDown as f,
  IconX as g,
  IconAlert as h,
  IconRefresh as i,
  IconEllipsis as j,
  IconInbox as k,
  svgIcon as s
};
