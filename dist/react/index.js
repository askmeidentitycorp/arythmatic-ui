"use client";
import { M, S, a, b, c, d, e, r, s, f, t } from "../chunks/theme.js";
import { G, a as a2, s as s2 } from "../chunks/glass.js";
import { d as distParts, b as tint, i as initials, m as money, a as personColor, f as toDate, r as relativeTime, e as exactDateTime, g as toneColor, c as compactCount, p as percent, j as trapFocus } from "../chunks/focusTrap.js";
import { h, t as t2 } from "../chunks/focusTrap.js";
import { a as useLabels, b as useLink, c as useDirection, A as AppearancePicker } from "../chunks/theme2.js";
import { M as M2, T, l, u } from "../chunks/theme2.js";
import { a as IconButton, O as Own, C as ConfirmDanger, c as cx, I as Icon, B as Button, P as Popover, M as MenuItems, A as ArythmaticLogo, D as DialogTitles, u as useDialogContent } from "../chunks/basics.js";
import { b as b2, S as S2, T as T2, d as d2, e as e2 } from "../chunks/basics.js";
import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useState, useRef, useEffect, useId, isValidElement, useSyncExternalStore, useMemo } from "react";
import { r as rangeText, p as pageItems, f as fill, c as clampPage, a as pageCount, b as readRecent, g as groupCommands, m as moveActive, h as hotkeyMatches, s as saveRecent } from "../chunks/paging.js";
import { d as d3 } from "../chunks/paging.js";
import * as Menu from "@radix-ui/react-dropdown-menu";
import { n as navSvg } from "../chunks/navIcons.js";
import { s as subscribeToasts, g as getToastState, a as getServerToastState, b as toastKeydown, r as resumeToasts, T as TOAST_LIMIT, c as toneSvg, d as closeSvg, t as toast, p as pauseToasts } from "../chunks/feedbackSvg.js";
import * as Dialog from "@radix-ui/react-dialog";
import * as RCheckbox from "@radix-ui/react-checkbox";
import * as RRadio from "@radix-ui/react-radio-group";
import * as RSwitch from "@radix-ui/react-switch";
import * as RTabs from "@radix-ui/react-tabs";
const Keys = ({ keys }) => keys?.length ? /* @__PURE__ */ jsx("span", { className: "ary-menu__keys", "aria-hidden": true, children: keys.map((k) => /* @__PURE__ */ jsx("kbd", { children: k }, k)) }) : null;
function Rows({ items }) {
  return /* @__PURE__ */ jsx(Fragment, { children: items.map((m, i) => {
    switch (m.type) {
      case "separator":
        return /* @__PURE__ */ jsx(Menu.Separator, { className: "ary-menu__sep" }, m.key ?? `sep${i}`);
      case "group":
        return /* @__PURE__ */ jsxs(Menu.Group, { className: "ary-menu__group", children: [
          m.label && /* @__PURE__ */ jsx(Menu.Label, { className: "ary-menu__label", children: m.label }),
          /* @__PURE__ */ jsx(Rows, { items: m.items })
        ] }, m.key);
      case "checkbox":
        return /* @__PURE__ */ jsxs(Menu.CheckboxItem, { className: "ary-menu__item", checked: m.checked, disabled: m.disabled, onCheckedChange: (v) => m.onCheckedChange(v === true), onSelect: (e3) => e3.preventDefault(), children: [
          /* @__PURE__ */ jsx("span", { className: "ary-menu__tick", children: /* @__PURE__ */ jsx(Menu.ItemIndicator, { children: /* @__PURE__ */ jsx(Icon, { svg: navSvg.check }) }) }),
          m.label
        ] }, m.key);
      case "submenu":
        return /* @__PURE__ */ jsxs(Menu.Sub, { children: [
          /* @__PURE__ */ jsxs(Menu.SubTrigger, { className: "ary-menu__item", disabled: m.disabled, children: [
            m.icon,
            m.label,
            /* @__PURE__ */ jsx(Icon, { svg: navSvg.chevronRight, className: "ary-menu__more ary-flip" })
          ] }),
          /* @__PURE__ */ jsx(Menu.Portal, { children: /* @__PURE__ */ jsx(Menu.SubContent, { className: "ary-menu", sideOffset: 4, alignOffset: -6, collisionPadding: 8, children: /* @__PURE__ */ jsx(Rows, { items: m.items }) }) })
        ] }, m.key);
      default:
        return /* @__PURE__ */ jsxs(Menu.Item, { className: cx("ary-menu__item", m.danger && "danger"), disabled: m.disabled, title: m.title, onSelect: () => {
          m.onSelect();
        }, children: [
          m.icon,
          /* @__PURE__ */ jsx("span", { className: "ary-menu__text", children: m.label }),
          /* @__PURE__ */ jsx(Keys, { keys: m.shortcut })
        ] }, m.key);
    }
  }) });
}
function DropdownMenu({ trigger, items, align = "start", side = "bottom", open, onOpenChange, label }) {
  return /* @__PURE__ */ jsxs(Menu.Root, { modal: false, open, onOpenChange, children: [
    /* @__PURE__ */ jsx(Menu.Trigger, { asChild: true, children: trigger }),
    /* @__PURE__ */ jsx(Menu.Portal, { children: /* @__PURE__ */ jsx(Menu.Content, { className: "ary-menu", align, side, sideOffset: 6, collisionPadding: 8, "aria-label": label, children: /* @__PURE__ */ jsx(Rows, { items }) }) })
  ] });
}
function RowActionsMenu({ actions, label, className }) {
  const [asking, setAsking] = useState(null);
  const button = useRef(null);
  const asked = useRef(false);
  useEffect(() => {
    if (asking) asked.current = true;
    else if (asked.current) {
      asked.current = false;
      button.current?.focus();
    }
  }, [asking]);
  const shown = actions.filter((a3) => !a3.hidden).sort((a3, b3) => Number(!!a3.danger) - Number(!!b3.danger));
  if (!shown.length) return null;
  const items = shown.flatMap((a3, i) => {
    const row = { key: a3.key, label: a3.label, icon: a3.icon, danger: a3.danger, disabled: a3.disabled, title: a3.title, onSelect: () => a3.confirm ? setAsking(a3) : a3.onClick() };
    return a3.danger && i > 0 && !shown[i - 1].danger ? [{ type: "separator", key: `sep-${a3.key}` }, row] : [row];
  });
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(DropdownMenu, { align: "end", label, items, trigger: /* @__PURE__ */ jsx(IconButton, { ref: button, label, className, icon: /* @__PURE__ */ jsx(Own, { name: "ellipsisVertical" }) }) }),
    asking && /* @__PURE__ */ jsx(ConfirmDanger, { ...asking.confirm, onConfirm: asking.onClick, onClose: () => setAsking(null) })
  ] });
}
function Breadcrumb({ items, label }) {
  const labels = useLabels();
  label ??= labels.breadcrumb;
  const Link = useLink();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const unfold = () => {
    setOpen(true);
    requestAnimationFrame(() => box.current?.querySelector(".mid a")?.focus());
  };
  const folds = !open && items.length > 3;
  return /* @__PURE__ */ jsx("nav", { ref: box, className: cx("ary-crumbs", folds && "folds"), "aria-label": label, children: /* @__PURE__ */ jsx("ol", { children: items.map((it, i) => {
    const last = i === items.length - 1;
    const mid = i > 0 && !last;
    return [
      i === 1 && folds && /* @__PURE__ */ jsxs("li", { className: "ary-crumbs__fold", children: [
        /* @__PURE__ */ jsx("button", { type: "button", "aria-label": labels.showFullPath, title: labels.showFullPath, "aria-expanded": false, onClick: unfold, children: "…" }),
        /* @__PURE__ */ jsx(Icon, { svg: navSvg.chevronRight, className: "ary-crumbs__sep ary-flip" })
      ] }, "fold"),
      /* @__PURE__ */ jsxs("li", { className: cx(mid && "mid"), children: [
        last || !it.href ? /* @__PURE__ */ jsx("span", { "aria-current": last ? "page" : void 0, children: it.label }) : /* @__PURE__ */ jsx(Link, { href: it.href, children: it.label }),
        !last && /* @__PURE__ */ jsx(Icon, { svg: navSvg.chevronRight, className: "ary-crumbs__sep ary-flip" })
      ] }, i)
    ];
  }) }) });
}
function Badge({ count, max = 99, dot, tone = "danger", showZero, label, children }) {
  const hidden = !dot && (count === void 0 || count <= 0 && !showZero);
  const text = count !== void 0 && count > max ? `${new Intl.NumberFormat().format(max)}+` : new Intl.NumberFormat().format(count ?? 0);
  const mark = hidden ? null : /* @__PURE__ */ jsx("span", { className: cx("ary-badge", tone, dot && "dot", children != null && "over"), "aria-hidden": label ? true : void 0, children: dot ? null : text });
  return /* @__PURE__ */ jsxs("span", { className: cx("ary-badge-box", children == null && "alone"), children: [
    children,
    mark,
    label && !hidden && /* @__PURE__ */ jsx("span", { className: "ary-sr", children: label })
  ] });
}
function Pagination({ page, total, pageSize, onChange, pageSizes, around = 1, hideSummary, label, className }) {
  const labels = useLabels();
  label ??= labels.pagination;
  const sizeId = useId();
  const count = pageCount(total, pageSize);
  const at = clampPage(page, total, pageSize);
  const go = (p) => {
    if (p !== at && p >= 1 && p <= count) onChange(p, pageSize);
  };
  const summary = hideSummary ? "" : rangeText(at, pageSize, total, labels.rangeOf);
  return /* @__PURE__ */ jsxs("nav", { className: cx("ary-pager", className), "aria-label": label, children: [
    summary && /* @__PURE__ */ jsx("span", { className: "ary-pager__summary", "aria-live": "polite", children: summary }),
    /* @__PURE__ */ jsxs("div", { className: "ary-pager__pages", children: [
      /* @__PURE__ */ jsx("button", { type: "button", className: "ary-pager__btn ary-pager__step", "aria-label": labels.previousPage, title: labels.previousPage, disabled: at <= 1, onClick: () => go(at - 1), children: /* @__PURE__ */ jsx(Icon, { svg: navSvg.chevronLeft, className: "ary-flip" }) }),
      /* @__PURE__ */ jsx("ol", { className: "ary-pager__list", children: pageItems(at, count, around).map((p, i) => p === "gap" ? /* @__PURE__ */ jsx("li", { className: "ary-pager__gap", "aria-hidden": true, children: "…" }, `gap${i}`) : /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", { type: "button", className: "ary-pager__btn", "aria-label": `${labels.page} ${p}`, "aria-current": p === at ? "page" : void 0, onClick: () => go(p), children: p }) }, p)) }),
      /* @__PURE__ */ jsx("span", { className: "ary-pager__compact", children: fill(labels.pageOf, { page: at, count }) }),
      /* @__PURE__ */ jsx("button", { type: "button", className: "ary-pager__btn ary-pager__step", "aria-label": labels.nextPage, title: labels.nextPage, disabled: at >= count, onClick: () => go(at + 1), children: /* @__PURE__ */ jsx(Icon, { svg: navSvg.chevronRight, className: "ary-flip" }) })
    ] }),
    pageSizes && pageSizes.length > 1 && /* @__PURE__ */ jsxs("span", { className: "ary-pager__size", children: [
      /* @__PURE__ */ jsx("label", { className: "ary-sr", htmlFor: sizeId, children: labels.rowsPerPage }),
      /* @__PURE__ */ jsx("select", { id: sizeId, className: "ary-input", value: pageSize, onChange: (e3) => {
        const size = Number(e3.target.value);
        onChange(Math.floor((at - 1) * pageSize / size) + 1, size);
      }, children: pageSizes.map((s3) => /* @__PURE__ */ jsx("option", { value: s3, children: fill(labels.perPage, { size: s3 }) }, s3)) })
    ] })
  ] });
}
function Spinner({ size = "md", label, className }) {
  const labels = useLabels();
  return /* @__PURE__ */ jsxs("span", { className: cx("ary-spin", size, className), role: "status", children: [
    /* @__PURE__ */ jsx("span", { className: "ary-spin__ring", "aria-hidden": true }),
    /* @__PURE__ */ jsx("span", { className: "ary-sr", children: label ?? labels.loading })
  ] });
}
function Busy({ label, className, style, children }) {
  const labels = useLabels();
  return /* @__PURE__ */ jsxs("div", { className, style, "aria-busy": true, children: [
    /* @__PURE__ */ jsx("span", { className: "ary-sr", children: label ?? labels.loading }),
    children
  ] });
}
const range = (n) => Array.from({ length: n }, (_, i) => i + 1);
const SkeletonText = ({ lines = 3, label }) => /* @__PURE__ */ jsx(Busy, { label, className: "ary-skel-text", children: range(lines).map((i) => /* @__PURE__ */ jsx("i", { className: "ary-skel", style: i === lines && lines > 1 ? { width: "60%" } : void 0, "aria-hidden": true }, i)) });
const WIDTHS = ["70%", "45%", "55%", "35%", "60%"];
const SkeletonTable = ({ rows = 6, columns = 4, label }) => /* @__PURE__ */ jsxs(Busy, { label, className: "ary-surface ary-table ary-skel-table", children: [
  /* @__PURE__ */ jsx("div", { className: "ary-skel-table__row head", "aria-hidden": true, children: range(columns).map((c2) => /* @__PURE__ */ jsx("span", { className: "ary-skel-table__cell", children: /* @__PURE__ */ jsx("i", { className: "ary-skel", style: { width: "40%" } }) }, c2)) }),
  range(rows).map((r2) => /* @__PURE__ */ jsx("div", { className: "ary-skel-table__row", "aria-hidden": true, children: range(columns).map((c2) => /* @__PURE__ */ jsxs("span", { className: "ary-skel-table__cell", children: [
    c2 === 1 && /* @__PURE__ */ jsx("i", { className: "ary-skel round" }),
    /* @__PURE__ */ jsx("i", { className: "ary-skel", style: { width: WIDTHS[(r2 + c2) % WIDTHS.length] } })
  ] }, c2)) }, r2))
] });
const SkeletonCards = ({ count = 6, min = 280, variant = "cover", label }) => /* @__PURE__ */ jsx(Busy, { label, className: "ary-cards", style: { "--ary-card-min": `${min}px` }, children: range(count).map((i) => /* @__PURE__ */ jsxs("div", { className: cx("ary-surface ary-card ary-skel-card", variant), "aria-hidden": true, children: [
  variant === "cover" && /* @__PURE__ */ jsx("div", { className: "ary-card__cover ary-skel block" }),
  /* @__PURE__ */ jsxs("div", { className: "ary-card__body", children: [
    /* @__PURE__ */ jsx("i", { className: "ary-skel title", style: { width: "75%" } }),
    /* @__PURE__ */ jsx("i", { className: "ary-skel", style: { width: "45%" } }),
    /* @__PURE__ */ jsxs("div", { className: "ary-card__foot", children: [
      /* @__PURE__ */ jsxs("span", { className: "ary-skel-row", children: [
        /* @__PURE__ */ jsx("i", { className: "ary-skel round" }),
        /* @__PURE__ */ jsx("i", { className: "ary-skel", style: { width: "6em" } })
      ] }),
      /* @__PURE__ */ jsx("i", { className: "ary-skel", style: { width: "4em" } })
    ] })
  ] })
] }, i)) });
const SkeletonList = ({ rows = 5, avatar = true, label }) => /* @__PURE__ */ jsx(Busy, { label, className: "ary-skel-list", children: range(rows).map((i) => /* @__PURE__ */ jsxs("div", { className: "ary-skel-list__row", "aria-hidden": true, children: [
  avatar && /* @__PURE__ */ jsx("i", { className: "ary-skel round lg" }),
  /* @__PURE__ */ jsxs("span", { className: "ary-skel-list__text", children: [
    /* @__PURE__ */ jsx("i", { className: "ary-skel", style: { width: i % 2 ? "55%" : "40%" } }),
    /* @__PURE__ */ jsx("i", { className: "ary-skel", style: { width: i % 2 ? "30%" : "45%" } })
  ] })
] }, i)) });
function PageHeader({ title, summary, breadcrumb, actions }) {
  const labels = useLabels();
  return /* @__PURE__ */ jsxs("header", { className: "ary-header", children: [
    /* @__PURE__ */ jsxs("div", { className: "ary-header__text", children: [
      breadcrumb && (isValidElement(breadcrumb) && breadcrumb.type === Breadcrumb ? /* @__PURE__ */ jsx("div", { className: "ary-header__line", children: breadcrumb }) : /* @__PURE__ */ jsx("nav", { className: "ary-header__line", "aria-label": labels.breadcrumb, children: breadcrumb })),
      /* @__PURE__ */ jsx("h1", { className: "ary-header__title", children: title }),
      summary && /* @__PURE__ */ jsx("div", { className: "ary-header__line", children: summary })
    ] }),
    actions && /* @__PURE__ */ jsx("div", { className: "ary-header__actions", children: actions })
  ] });
}
const StatusPill = ({ tone = "neutral", color, children }) => /* @__PURE__ */ jsx("span", { className: cx("ary-pill", tone === "live" && "live"), style: { backgroundColor: color ?? toneColor[tone] }, children: /* @__PURE__ */ jsx("span", { className: "ary-pill__text", children }) });
const StatCards = ({ stats, loading }) => /* @__PURE__ */ jsx("div", { className: "ary-stats", "aria-busy": loading, children: stats.map((s3) => /* @__PURE__ */ jsxs("div", { className: "ary-surface ary-stats__stat", children: [
  /* @__PURE__ */ jsxs("div", { className: "ary-stats__top", children: [
    /* @__PURE__ */ jsx("span", { className: "ary-stats__label", children: s3.label }),
    s3.trend && !loading && /* @__PURE__ */ jsx("span", { className: `ary-delta ${s3.trend.direction}`, children: s3.trend.text })
  ] }),
  loading ? /* @__PURE__ */ jsx("span", { className: "ary-stats__skeleton", "aria-hidden": true }) : /* @__PURE__ */ jsx("span", { className: "ary-stats__value", children: s3.value }),
  s3.hint && !loading && /* @__PURE__ */ jsx("span", { className: "ary-muted ary-small", children: s3.hint })
] }, s3.label)) });
function StatusTabs({ tabs, value, onChange, label }) {
  const at = tabs.findIndex((t3) => t3.value === value);
  function onKeyDown(e3) {
    const last = tabs.length - 1;
    const forward = getComputedStyle(e3.currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
    const next = e3.key === "Home" ? 0 : e3.key === "End" ? last : e3.key === "ArrowLeft" || e3.key === "ArrowRight" ? e3.key === forward ? at >= last ? 0 : at + 1 : at <= 0 ? last : at - 1 : -1;
    if (!tabs[next]) return;
    e3.preventDefault();
    onChange(tabs[next].value);
    e3.currentTarget.querySelectorAll("[role=tab]")[next]?.focus();
  }
  return /* @__PURE__ */ jsx("div", { className: "ary-tabs", role: "tablist", "aria-label": label, onKeyDown, children: tabs.map((t3, i) => /* @__PURE__ */ jsxs("button", { type: "button", role: "tab", className: "ary-tabs__tab", "aria-selected": i === at, tabIndex: i === Math.max(0, at) ? 0 : -1, onClick: () => onChange(t3.value), children: [
    t3.label,
    t3.count !== void 0 && /* @__PURE__ */ jsx("span", { className: "ary-tabs__n", children: compactCount(t3.count) })
  ] }, String(t3.value))) });
}
function FilterBar({ search = "", onSearch, searchLabel, activeFilters = 0, onClear, end, children }) {
  const labels = useLabels();
  searchLabel ??= labels.search;
  const [text, setText] = useState(search);
  const timer = useRef(void 0);
  const send = useRef(onSearch);
  useEffect(() => {
    send.current = onSearch;
  });
  useEffect(() => {
    clearTimeout(timer.current);
    setText(search);
    return () => clearTimeout(timer.current);
  }, [search]);
  function type(v, wait = 300) {
    setText(v);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (v !== search) send.current?.(v);
    }, wait);
  }
  return /* @__PURE__ */ jsxs("div", { className: "ary-surface ary-filters", children: [
    onSearch && /* @__PURE__ */ jsxs("label", { className: "ary-filters__search ary-search", children: [
      /* @__PURE__ */ jsx(Own, { name: "search", className: "ary-muted" }),
      /* @__PURE__ */ jsx("input", { type: "search", value: text, placeholder: searchLabel, "aria-label": searchLabel, onChange: (e3) => type(e3.target.value), onKeyDown: (e3) => {
        if (e3.key === "Enter") type(text, 0);
      } })
    ] }),
    children,
    activeFilters > 0 && /* @__PURE__ */ jsxs(Button, { variant: "text", size: "small", onClick: onClear, children: [
      labels.clearFilters,
      " (",
      activeFilters,
      ")"
    ] }),
    end && /* @__PURE__ */ jsx("div", { className: "ary-filters__end", children: end })
  ] });
}
function FilterChip({ label, options, value, onChange }) {
  const labels = useLabels();
  const current = options.find((o) => o.value === value);
  return /* @__PURE__ */ jsxs("span", { className: cx("ary-filter", current && "on"), children: [
    /* @__PURE__ */ jsx(Popover, { menu: label, trigger: (p) => /* @__PURE__ */ jsxs("button", { type: "button", className: "ary-filter__btn ary-filter__pick", ...p, children: [
      label,
      current ? /* @__PURE__ */ jsxs(Fragment, { children: [
        ": ",
        /* @__PURE__ */ jsx("strong", { children: current.label })
      ] }) : /* @__PURE__ */ jsx(Own, { name: "chevronDown" })
    ] }), children: (close) => /* @__PURE__ */ jsx(MenuItems, { close, items: options.map((o) => ({ key: o.value, label: o.label, onClick: () => onChange(o.value) })) }) }),
    current && /* @__PURE__ */ jsx("button", { type: "button", className: "ary-filter__btn ary-filter__clear", "aria-label": `${labels.clear}: ${label}`, onClick: () => onChange(null), children: /* @__PURE__ */ jsx(Own, { name: "x" }) })
  ] });
}
function BulkActionBar({ count, onClear, children }) {
  const labels = useLabels();
  return count > 0 && /* @__PURE__ */ jsxs("div", { className: "ary-surface ary-bulk", role: "region", "aria-label": labels.actions, children: [
    /* @__PURE__ */ jsxs("span", { "aria-live": "polite", children: [
      /* @__PURE__ */ jsx("b", { className: "ary-bulk__count", children: count }),
      " ",
      labels.selected
    ] }),
    children,
    /* @__PURE__ */ jsx(Button, { variant: "text", className: "ary-bulk__clear", onClick: onClear, children: labels.clearSelection })
  ] });
}
const EmptyState = ({ title, description, icon, compact, children }) => /* @__PURE__ */ jsxs("div", { className: cx("ary-empty", compact && "compact"), children: [
  /* @__PURE__ */ jsx("span", { className: "ary-empty__icon", "aria-hidden": true, children: icon ?? /* @__PURE__ */ jsx(Own, { name: "inbox" }) }),
  /* @__PURE__ */ jsx("strong", { className: "ary-empty__title", children: title }),
  description && /* @__PURE__ */ jsx("span", { className: "ary-muted", children: description }),
  children && /* @__PURE__ */ jsx("div", { className: "ary-empty__action", children })
] });
function ErrorState({ title, message, retrying, onRetry }) {
  const labels = useLabels();
  return /* @__PURE__ */ jsxs("div", { className: "ary-error", role: "alert", children: [
    /* @__PURE__ */ jsx(Own, { name: "alertTriangle", className: "ary-error__icon" }),
    /* @__PURE__ */ jsxs("div", { className: "ary-error__text", children: [
      /* @__PURE__ */ jsx("strong", { children: title ?? labels.loadFailed }),
      /* @__PURE__ */ jsx("span", { children: message ?? labels.loadFailedHint })
    ] }),
    onRetry && /* @__PURE__ */ jsx(Button, { loading: retrying, icon: /* @__PURE__ */ jsx(Own, { name: "refreshCw" }), onClick: onRetry, children: labels.retry })
  ] });
}
function PersonAvatar({ name, src, size = 28 }) {
  const [broken, setBroken] = useState();
  const box = { width: size, height: size, fontSize: Math.round(size * 0.4) };
  return src && broken !== src ? /* @__PURE__ */ jsx("img", { className: "ary-avatar", style: box, src, alt: "", loading: "lazy", onError: () => setBroken(src) }) : /* @__PURE__ */ jsx("span", { className: "ary-avatar", style: { ...box, background: personColor(name) }, "aria-hidden": true, children: initials(name) });
}
function PersonCell({ name, avatar, sub, href }) {
  const Link = useLink();
  if (!name) return /* @__PURE__ */ jsx("span", { className: "ary-muted", children: "—" });
  return /* @__PURE__ */ jsxs("span", { className: "ary-person", children: [
    /* @__PURE__ */ jsx(PersonAvatar, { name, src: avatar }),
    /* @__PURE__ */ jsxs("span", { className: "ary-person__text", children: [
      href ? /* @__PURE__ */ jsx(Link, { href, className: "ary-person__name ary-ellipsis", title: name, children: name }) : /* @__PURE__ */ jsx("span", { className: "ary-person__name ary-ellipsis", title: name, children: name }),
      sub && /* @__PURE__ */ jsx("span", { className: "ary-muted ary-small ary-ellipsis", title: sub, children: sub })
    ] })
  ] });
}
function ProgressCell({ value, label }) {
  const pct = percent(value);
  return pct === null ? /* @__PURE__ */ jsx("span", { className: "ary-muted", children: "—" }) : /* @__PURE__ */ jsxs("span", { className: "ary-progress", role: "progressbar", "aria-label": label, "aria-valuenow": pct, "aria-valuemin": 0, "aria-valuemax": 100, children: [
    /* @__PURE__ */ jsx("span", { className: "ary-progress__bar", children: /* @__PURE__ */ jsx("i", { style: { width: `${pct}%` } }) }),
    /* @__PURE__ */ jsxs("span", { className: "ary-muted ary-small ary-progress__num", children: [
      pct,
      "%"
    ] })
  ] });
}
const MoneyCell = ({ amount, currency, muted }) => /* @__PURE__ */ jsx("span", { className: cx("ary-money", muted && "muted"), suppressHydrationWarning: true, children: money(amount, currency) });
function RelativeTime({ value }) {
  const date = toDate(value);
  return date ? /* @__PURE__ */ jsx("time", { dateTime: date.toISOString(), title: exactDateTime(date), suppressHydrationWarning: true, children: relativeTime(date) }) : /* @__PURE__ */ jsx("span", { className: "ary-muted", children: "—" });
}
function DistBar({ label, parts, legend }) {
  const shown = distParts(parts);
  return /* @__PURE__ */ jsxs("div", { className: "ary-dist", children: [
    /* @__PURE__ */ jsx("div", { className: "ary-dist__bar", role: "img", "aria-label": `${label}: ${shown.map((p) => `${p.label} ${p.share}`).join(", ")}`, children: shown.map((p) => /* @__PURE__ */ jsx("span", { style: { flexGrow: p.value, background: p.color }, title: `${p.label}: ${p.value} (${p.share})` }, p.label)) }),
    legend && /* @__PURE__ */ jsx("ul", { className: "ary-dist__legend", "aria-hidden": true, children: shown.map((p) => /* @__PURE__ */ jsxs("li", { children: [
      /* @__PURE__ */ jsx("i", { style: { background: p.color } }),
      p.label,
      " ",
      /* @__PURE__ */ jsx("b", { children: p.share })
    ] }, p.label)) })
  ] });
}
const CardGrid = ({ min = 280, children }) => /* @__PURE__ */ jsx("div", { className: "ary-cards", style: { "--ary-card-min": `${min}px` }, children });
function EntityCard({ title, href, variant = "cover", image, tintKey, coverLabel, status, meta, fileType, selected, onSelect, selecting, actions = [], state, footer }) {
  const Link = useLink();
  const labels = useLabels();
  const [broken, setBroken] = useState();
  const picture = variant === "cover" && image && broken !== image;
  const colors = tint(tintKey ?? title);
  return /* @__PURE__ */ jsxs("article", { className: cx("ary-surface ary-card", variant, selected && "selected", (selecting || selected) && "selecting"), children: [
    variant === "cover" && /* @__PURE__ */ jsx("div", { className: "ary-card__cover", style: picture ? void 0 : colors, children: picture ? /* @__PURE__ */ jsx("img", { src: image, alt: "", loading: "lazy", onError: () => setBroken(image) }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("span", { className: "ary-card__initials", "aria-hidden": true, children: initials(title) }),
      coverLabel && /* @__PURE__ */ jsx("span", { className: "ary-card__cover-label ary-ellipsis", children: coverLabel })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "ary-card__head", children: [
      variant === "file" && /* @__PURE__ */ jsx("span", { className: "ary-card__tile", style: colors, "aria-hidden": true, children: fileType }),
      status && /* @__PURE__ */ jsx(StatusPill, { tone: status.tone, color: status.color, children: status.label }),
      /* @__PURE__ */ jsxs("span", { className: "ary-card__tools", children: [
        onSelect && /* @__PURE__ */ jsx("label", { className: "ary-card__check", children: /* @__PURE__ */ jsx("input", { type: "checkbox", checked: !!selected, "aria-label": `${labels.select}: ${title}`, onChange: (e3) => onSelect(e3.target.checked) }) }),
        /* @__PURE__ */ jsx(RowActionsMenu, { className: "ary-card__menu", actions, label: `${labels.actions}: ${title}` })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "ary-card__body", children: [
      /* @__PURE__ */ jsx("h2", { className: "ary-card__title", title, children: href ? /* @__PURE__ */ jsx(Link, { href, children: title }) : title }),
      meta?.some(Boolean) && /* @__PURE__ */ jsx("p", { className: "ary-card__meta", children: meta.filter(Boolean).map((m) => /* @__PURE__ */ jsx("span", { children: m }, m)) }),
      state && /* @__PURE__ */ jsx("div", { className: "ary-card__state", children: state }),
      footer && /* @__PURE__ */ jsx("div", { className: "ary-card__foot", children: footer })
    ] })
  ] });
}
const ARIA_SORT = { asc: "ascending", desc: "descending" };
const nextSort = (key, now) => now?.key !== key ? { key, order: "asc" } : now.order === "asc" ? { key, order: "desc" } : null;
const SortMark = () => /* @__PURE__ */ jsxs("svg", { className: "ary-table__sort-mark", viewBox: "0 0 8 12", width: "8", height: "12", "aria-hidden": true, children: [
  /* @__PURE__ */ jsx("path", { className: "up", d: "M4 1 7 5H1z" }),
  /* @__PURE__ */ jsx("path", { className: "down", d: "M4 11 1 7h6z" })
] });
function DataTable({
  rows = [],
  rowKey,
  columns,
  loading,
  error,
  errorTitle,
  onRetry,
  empty,
  selected,
  onSelect,
  rowLabel,
  sort,
  defaultSort = null,
  onSortChange,
  pageSize,
  total,
  page,
  onPageChange,
  pageSizes
}) {
  const labels = useLabels();
  const [ownSort, setOwnSort] = useState(defaultSort);
  const [ownPage, setOwnPage] = useState(1);
  const [ownSize, setOwnSize] = useState(pageSize);
  useEffect(() => setOwnSize(pageSize), [pageSize]);
  const sorted = sort === void 0 ? ownSort : sort;
  const size = ownSize ?? pageSize;
  const server = total !== void 0;
  const count = server ? total : rows.length;
  const at = size ? clampPage(page ?? ownPage, count, size) : 1;
  function setPage(p, s3 = size) {
    if (page === void 0) setOwnPage(p);
    if (s3 !== size) setOwnSize(s3);
    onPageChange?.(p, s3);
  }
  function sortBy(key) {
    const next = nextSort(key, sorted);
    if (sort === void 0) setOwnSort(next);
    onSortChange?.(next);
    if (size && at !== 1) setPage(1);
  }
  if (error) return /* @__PURE__ */ jsx(ErrorState, { title: errorTitle, message: error, retrying: loading, onRetry });
  if (!rows.length && loading) return /* @__PURE__ */ jsx(SkeletonTable, { columns: Math.min(6, Math.max(1, columns.length || 4)) });
  if (!rows.length && !(server && count > 0)) return /* @__PURE__ */ jsx("div", { className: "ary-surface ary-table", children: empty ?? /* @__PURE__ */ jsx(EmptyState, { title: labels.nothingHere }) });
  const compare = columns.find((c2) => c2.key === sorted?.key)?.sort;
  let shown = typeof compare === "function" && !server ? [...rows].sort((a3, b3) => (sorted.order === "asc" ? 1 : -1) * compare(a3, b3)) : rows;
  if (size && !server) shown = shown.slice((at - 1) * size, at * size);
  const keys = shown.map(rowKey);
  const on = new Set(selected);
  const picked = keys.filter((k) => on.has(k)).length;
  const others = (selected ?? []).filter((k) => !keys.includes(k));
  return /* @__PURE__ */ jsxs("div", { className: "ary-surface ary-table", children: [
    /* @__PURE__ */ jsx("div", { className: "ary-table__scroll", "aria-busy": loading, children: /* @__PURE__ */ jsxs("table", { children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
        onSelect && /* @__PURE__ */ jsx("th", { className: "ary-table__check", children: /* @__PURE__ */ jsx("input", { type: "checkbox", "aria-label": labels.selectAll, checked: keys.length > 0 && picked === keys.length, ref: (el) => {
          if (el) el.indeterminate = picked > 0 && picked < keys.length;
        }, onChange: (e3) => onSelect(e3.target.checked ? [...others, ...keys] : others) }) }),
        columns.map((c2) => {
          const order = sorted?.key === c2.key ? sorted.order : void 0;
          return /* @__PURE__ */ jsx("th", { scope: "col", style: { width: c2.width, textAlign: c2.align }, "aria-sort": order ? ARIA_SORT[order] : void 0, children: c2.sort ? /* @__PURE__ */ jsxs("button", { type: "button", className: cx("ary-table__sort", order), onClick: () => sortBy(c2.key), children: [
            c2.title,
            /* @__PURE__ */ jsx(SortMark, {})
          ] }) : c2.title }, c2.key);
        })
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: shown.map((r2, i) => {
        const k = keys[i];
        return /* @__PURE__ */ jsxs("tr", { className: on.has(k) ? "selected" : void 0, children: [
          onSelect && /* @__PURE__ */ jsx("td", { className: "ary-table__check", children: /* @__PURE__ */ jsx("input", { type: "checkbox", "aria-label": `${labels.select}: ${rowLabel?.(r2) ?? k}`, checked: on.has(k), onChange: (e3) => onSelect(e3.target.checked ? [...selected ?? [], k] : (selected ?? []).filter((x) => x !== k)) }) }),
          columns.map((c2) => /* @__PURE__ */ jsx("td", { style: { textAlign: c2.align }, children: c2.render(r2) }, c2.key))
        ] }, k);
      }) })
    ] }) }),
    size ? /* @__PURE__ */ jsx(Pagination, { className: "ary-table__pager", page: at, total: count, pageSize: size, pageSizes, onChange: setPage }) : null
  ] });
}
function AppShell({ appName, storageKey, path, nav, bottomNav = [], user, userMenu, logo, direction, children }) {
  const Link = useLink();
  const labels = useLabels();
  const inherited = useDirection();
  const dir = direction ?? inherited;
  const [wantCollapsed, setWantCollapsed] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [drawer, setDrawer] = useState(false);
  useEffect(() => {
    try {
      setWantCollapsed(localStorage.getItem(storageKey) === "1");
    } catch {
    }
  }, [storageKey]);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 860px)");
    const on = () => {
      setNarrow(mq.matches);
      setDrawer(false);
    };
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  useEffect(() => setDrawer(false), [path]);
  const menuButton = useRef(null);
  const sidebar = useRef(null);
  useEffect(() => {
    if (!drawer || !sidebar.current) return;
    return trapFocus(sidebar.current, { onEscape: () => setDrawer(false), returnTo: menuButton.current });
  }, [drawer]);
  const collapsed = wantCollapsed && !narrow;
  function toggle() {
    setWantCollapsed(!wantCollapsed);
    try {
      localStorage.setItem(storageKey, wantCollapsed ? "0" : "1");
    } catch {
    }
  }
  const selected = [...nav.flatMap((s3) => s3.items), ...bottomNav].filter((n) => !n.external && (path === n.href || n.href !== "/" && path.startsWith(`${n.href}/`))).sort((a3, b3) => b3.href.length - a3.href.length)[0]?.href;
  const brand = (small) => /* @__PURE__ */ jsx(Link, { href: "/", className: "brand", "aria-label": appName, children: logo?.(small) ?? /* @__PURE__ */ jsx("span", { className: small ? "mark" : "wordmark", children: /* @__PURE__ */ jsx(ArythmaticLogo, { mark: small }) }) });
  const links = (items) => items.map((n) => {
    const Tag = n.external ? "a" : Link;
    const active = !n.external && n.href === selected;
    return /* @__PURE__ */ jsxs(Tag, { href: n.href, ...n.external && { target: "_blank", rel: "noopener" }, className: cx("item", active && "active"), "aria-current": active ? "page" : void 0, "aria-label": !collapsed ? void 0 : n.badge ? `${n.label} (${n.badge})` : n.label, title: collapsed ? n.label : void 0, children: [
      /* @__PURE__ */ jsx("span", { className: "item-icon", children: n.icon }),
      /* @__PURE__ */ jsx("span", { className: "label ary-ellipsis", children: n.label }),
      !!n.badge && /* @__PURE__ */ jsx("span", { className: "badge", children: n.badge > 99 ? "99+" : n.badge })
    ] }, n.href);
  });
  const me = user && /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(PersonAvatar, { name: user.name, src: user.avatar, size: 32 }),
    /* @__PURE__ */ jsxs("span", { className: "label me-text", children: [
      /* @__PURE__ */ jsx("strong", { className: "ary-ellipsis", children: user.name }),
      user.sub && /* @__PURE__ */ jsx("span", { className: "ary-muted ary-small ary-ellipsis", children: user.sub })
    ] })
  ] });
  return /* @__PURE__ */ jsxs("div", { className: cx("ary-shell", collapsed && "collapsed", drawer && "open"), dir, onKeyDown: (e3) => {
    if (e3.key === "Escape") setDrawer(false);
  }, children: [
    /* @__PURE__ */ jsxs("header", { className: "mobile-bar", children: [
      /* @__PURE__ */ jsx("button", { ref: menuButton, type: "button", className: "icon-btn", "aria-label": labels.openMenu, "aria-expanded": drawer, onClick: () => setDrawer(true), children: /* @__PURE__ */ jsx(Own, { name: "menu" }) }),
      brand(false)
    ] }),
    drawer && /* @__PURE__ */ jsx("button", { type: "button", className: "scrim", tabIndex: -1, "aria-label": labels.closeMenu, onClick: () => setDrawer(false) }),
    /* @__PURE__ */ jsxs("aside", { ref: sidebar, className: "sidebar", children: [
      /* @__PURE__ */ jsxs("div", { className: "top", children: [
        brand(collapsed),
        /* @__PURE__ */ jsx("button", { type: "button", className: "icon-btn collapse", "aria-label": collapsed ? labels.expandSidebar : labels.collapseSidebar, onClick: toggle, children: /* @__PURE__ */ jsx(Own, { name: collapsed ? "panelLeftOpen" : "panelLeftClose" }) })
      ] }),
      /* @__PURE__ */ jsx("nav", { className: "nav", "aria-label": labels.mainNavigation, children: nav.map((s3, i) => /* @__PURE__ */ jsxs("div", { className: "group", children: [
        s3.title && /* @__PURE__ */ jsx("div", { className: "section", children: /* @__PURE__ */ jsx("span", { className: "label", children: s3.title }) }),
        links(s3.items)
      ] }, i)) }),
      /* @__PURE__ */ jsxs("div", { className: "bottom", children: [
        /* @__PURE__ */ jsx(Popover, { side: narrow ? "top" : "end", trigger: (p) => /* @__PURE__ */ jsxs("button", { type: "button", className: cx("item", p["aria-expanded"] && "active"), "aria-label": labels.appearance, title: collapsed ? labels.appearance : void 0, ...p, children: [
          /* @__PURE__ */ jsx(Own, { name: "palette", className: "item-icon" }),
          /* @__PURE__ */ jsx("span", { className: "label", children: labels.appearance })
        ] }), children: () => /* @__PURE__ */ jsx(AppearancePicker, {}) }),
        links(bottomNav),
        user && (userMenu?.length ? /* @__PURE__ */ jsx(Popover, { side: "top", menu: user.name, trigger: (p) => /* @__PURE__ */ jsx("button", { type: "button", className: "me", "aria-label": collapsed ? user.name : void 0, ...p, children: me }), children: (close) => /* @__PURE__ */ jsx(MenuItems, { items: userMenu, close }) }) : /* @__PURE__ */ jsx("div", { className: "me", children: me }))
      ] })
    ] }),
    /* @__PURE__ */ jsx("main", { className: "main", children })
  ] });
}
function ToastHost() {
  const state = useSyncExternalStore(subscribeToasts, getToastState, getServerToastState);
  const labels = useLabels();
  useEffect(() => {
    document.addEventListener("keydown", toastKeydown);
    return () => {
      document.removeEventListener("keydown", toastKeydown);
      resumeToasts("hover");
      resumeToasts("focus");
    };
  }, []);
  const act = (t3) => {
    toast.dismiss(t3.id);
    t3.action?.onClick();
  };
  const left = (e3) => {
    if (!e3.currentTarget.contains(e3.relatedTarget)) resumeToasts("focus");
  };
  return /* @__PURE__ */ jsxs("section", { className: "ary-toasts", "aria-label": labels.notifications, onMouseEnter: () => pauseToasts("hover"), onMouseLeave: () => resumeToasts("hover"), onFocus: () => pauseToasts("focus"), onBlur: left, children: [
    /* @__PURE__ */ jsx("ol", { className: "ary-toasts__list", children: state.items.slice(-TOAST_LIMIT).map((t3) => /* @__PURE__ */ jsxs("li", { className: `ary-toast ${t3.tone}`, children: [
      t3.tone === "loading" ? /* @__PURE__ */ jsx("span", { className: "ary-toast__icon", "aria-hidden": true, children: /* @__PURE__ */ jsx("span", { className: "ary-spin sm", children: /* @__PURE__ */ jsx("span", { className: "ary-spin__ring" }) }) }) : /* @__PURE__ */ jsx(Icon, { svg: toneSvg[t3.tone], className: "ary-toast__icon" }),
      /* @__PURE__ */ jsxs("div", { className: "ary-toast__text", children: [
        /* @__PURE__ */ jsx("strong", { className: "ary-toast__title", children: t3.message }),
        t3.description && /* @__PURE__ */ jsx("span", { className: "ary-toast__desc", children: t3.description })
      ] }),
      t3.action && /* @__PURE__ */ jsx("button", { type: "button", className: "ary-btn small ary-toast__action", onClick: () => act(t3), children: t3.action.label }),
      /* @__PURE__ */ jsx("button", { type: "button", className: "ary-dismiss", "aria-label": labels.dismiss, onClick: () => toast.dismiss(t3.id), children: /* @__PURE__ */ jsx(Icon, { svg: closeSvg }) })
    ] }, t3.id)) }),
    /* @__PURE__ */ jsx("div", { className: "ary-sr", role: "status", "aria-live": "polite", children: state.polite }),
    /* @__PURE__ */ jsx("div", { className: "ary-sr", role: "alert", children: state.alert })
  ] });
}
function Dismiss({ onClick }) {
  const labels = useLabels();
  return /* @__PURE__ */ jsx("button", { type: "button", className: "ary-dismiss", "aria-label": labels.dismiss, onClick, children: /* @__PURE__ */ jsx(Icon, { svg: closeSvg }) });
}
const Alert = ({ tone = "info", title, action, onDismiss, className, children }) => /* @__PURE__ */ jsxs("div", { className: cx("ary-alert", tone, className), role: tone === "error" ? "alert" : "status", children: [
  /* @__PURE__ */ jsx(Icon, { svg: toneSvg[tone], className: "ary-alert__icon" }),
  /* @__PURE__ */ jsxs("div", { className: "ary-alert__text", children: [
    title && /* @__PURE__ */ jsx("strong", { className: "ary-alert__title", children: title }),
    children && /* @__PURE__ */ jsx("span", { className: "ary-alert__desc", children })
  ] }),
  action && /* @__PURE__ */ jsx("div", { className: "ary-alert__action", children: action }),
  onDismiss && /* @__PURE__ */ jsx(Dismiss, { onClick: onDismiss })
] });
const Banner = ({ tone = "info", action, onDismiss, className, children }) => /* @__PURE__ */ jsxs("div", { className: cx("ary-banner", tone, className), role: tone === "error" ? "alert" : "status", children: [
  /* @__PURE__ */ jsxs("div", { className: "ary-banner__inner", children: [
    /* @__PURE__ */ jsx(Icon, { svg: toneSvg[tone], className: "ary-banner__icon" }),
    /* @__PURE__ */ jsx("span", { className: "ary-banner__text", children }),
    action && /* @__PURE__ */ jsx("span", { className: "ary-banner__action", children: action })
  ] }),
  onDismiss && /* @__PURE__ */ jsx(Dismiss, { onClick: onDismiss })
] });
function Drawer({ side = "right", size = "middle", phoneSheet = true, ...p }) {
  const { open, onClose, title, description, footer, className, children } = p;
  const labels = useLabels();
  return /* @__PURE__ */ jsx(Dialog.Root, { open, onOpenChange: (o) => {
    if (!o) onClose();
  }, children: /* @__PURE__ */ jsxs(Dialog.Portal, { children: [
    /* @__PURE__ */ jsx(Dialog.Overlay, { className: "ary-overlay" }),
    /* @__PURE__ */ jsxs(Dialog.Content, { className: cx("ary-drawer", side, size, phoneSheet && side !== "bottom" && "phone-sheet", className), ...useDialogContent(p), children: [
      /* @__PURE__ */ jsxs("div", { className: "ary-drawer__head", children: [
        /* @__PURE__ */ jsx(DialogTitles, { title, description }),
        /* @__PURE__ */ jsx(Dialog.Close, { asChild: true, children: /* @__PURE__ */ jsx(IconButton, { label: labels.close, size: "small", icon: /* @__PURE__ */ jsx(Own, { name: "x" }) }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "ary-drawer__body", children }),
      footer && /* @__PURE__ */ jsx("div", { className: "ary-drawer__foot", children: footer })
    ] })
  ] }) });
}
function Tabs({ label, tabs, value, defaultValue, onValueChange, className }) {
  return /* @__PURE__ */ jsxs(RTabs.Root, { className: cx("ary-tabset", className), value, defaultValue: value === void 0 ? defaultValue ?? tabs[0]?.value : void 0, onValueChange, children: [
    /* @__PURE__ */ jsx(RTabs.List, { className: "ary-tabs ary-tablist", "aria-label": label, children: tabs.map((t3) => /* @__PURE__ */ jsxs(RTabs.Trigger, { value: t3.value, disabled: t3.disabled, className: "ary-tabs__tab", children: [
      t3.label,
      t3.count !== void 0 && /* @__PURE__ */ jsx("span", { className: "ary-tabs__n", children: compactCount(t3.count) })
    ] }, t3.value)) }),
    tabs.map((t3) => /* @__PURE__ */ jsx(RTabs.Content, { value: t3.value, className: "ary-tabs__panel", children: t3.content }, t3.value))
  ] });
}
function useNote(id, { hint, error }) {
  const auto = useId();
  const control = id ?? auto;
  return { control, note: error || hint ? `${control}-note` : void 0 };
}
const Note = ({ id, hint, error }) => id ? /* @__PURE__ */ jsx("span", { id, className: cx("ary-choice__note", !!error && "error"), children: error || hint }) : null;
function Checkbox({ label, hint, error, checked, defaultChecked, onCheckedChange, disabled, required, name, value, id, className }) {
  const { control, note } = useNote(id, { hint, error });
  return /* @__PURE__ */ jsxs("div", { className: cx("ary-choice", disabled && "disabled", className), children: [
    /* @__PURE__ */ jsx(
      RCheckbox.Root,
      {
        id: control,
        className: "ary-check",
        checked,
        defaultChecked,
        onCheckedChange: (c2) => onCheckedChange?.(c2 === true),
        disabled,
        required,
        name,
        value,
        "aria-invalid": !!error || void 0,
        "aria-describedby": note,
        children: /* @__PURE__ */ jsx(RCheckbox.Indicator, { className: "ary-check__mark" })
      }
    ),
    /* @__PURE__ */ jsx("label", { htmlFor: control, className: "ary-choice__label", children: label }),
    /* @__PURE__ */ jsx(Note, { id: note, hint, error })
  ] });
}
function Switch({ label, hint, error, checked, defaultChecked, onCheckedChange, disabled, required, name, id, className }) {
  const { control, note } = useNote(id, { hint, error });
  return /* @__PURE__ */ jsxs("div", { className: cx("ary-choice", disabled && "disabled", className), children: [
    /* @__PURE__ */ jsx(
      RSwitch.Root,
      {
        id: control,
        className: "ary-switch",
        checked,
        defaultChecked,
        onCheckedChange,
        disabled,
        required,
        name,
        "aria-invalid": !!error || void 0,
        "aria-describedby": note,
        children: /* @__PURE__ */ jsx(RSwitch.Thumb, { className: "ary-switch__thumb" })
      }
    ),
    /* @__PURE__ */ jsx("label", { htmlFor: control, className: "ary-choice__label", children: label }),
    /* @__PURE__ */ jsx(Note, { id: note, hint, error })
  ] });
}
function RadioGroup({ label, hint, error, options, value, defaultValue, onValueChange, disabled, required, name, id, orientation = "vertical", className }) {
  const { control, note } = useNote(id, { hint, error });
  return /* @__PURE__ */ jsxs("div", { className: cx("ary-radios", orientation, disabled && "disabled", className), children: [
    /* @__PURE__ */ jsx("span", { id: `${control}-label`, className: "ary-radios__label", children: label }),
    /* @__PURE__ */ jsx(
      RRadio.Root,
      {
        className: "ary-radios__list",
        value,
        defaultValue,
        onValueChange,
        disabled,
        required,
        name,
        orientation,
        "aria-labelledby": `${control}-label`,
        "aria-describedby": note,
        "aria-invalid": !!error || void 0,
        children: options.map((o, i) => {
          const item = `${control}-${i}`;
          return /* @__PURE__ */ jsxs("div", { className: cx("ary-choice", (disabled || o.disabled) && "disabled"), children: [
            /* @__PURE__ */ jsx(RRadio.Item, { id: item, value: o.value, disabled: o.disabled, className: "ary-radio", "aria-describedby": o.hint ? `${item}-note` : void 0, children: /* @__PURE__ */ jsx(RRadio.Indicator, { className: "ary-radio__mark" }) }),
            /* @__PURE__ */ jsx("label", { htmlFor: item, className: "ary-choice__label", children: o.label }),
            /* @__PURE__ */ jsx(Note, { id: o.hint ? `${item}-note` : void 0, hint: o.hint })
          ] }, o.value);
        })
      }
    ),
    /* @__PURE__ */ jsx(Note, { id: note, hint, error })
  ] });
}
function CommandPalette({
  commands,
  open: openProp,
  onOpenChange,
  hotkey = "mod+k",
  placeholder,
  recentKey,
  maxRecent = 5,
  onQueryChange,
  loading,
  filter = true,
  emptyText
}) {
  const labels = useLabels();
  placeholder ??= labels.searchCommands;
  emptyText ??= labels.noResults;
  const id = useId();
  const ref = useRef(null);
  const input = useRef(null);
  const [ownOpen, setOwnOpen] = useState(false);
  const open = openProp ?? ownOpen;
  const setOpen = (v) => {
    if (openProp === void 0) setOwnOpen(v);
    onOpenChange?.(v);
  };
  const latest = useRef(setOpen);
  latest.current = setOpen;
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState([]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!hotkey) return;
    const on = (e3) => {
      if (hotkeyMatches(e3, hotkey)) {
        e3.preventDefault();
        latest.current(true);
      }
    };
    addEventListener("keydown", on);
    return () => removeEventListener("keydown", on);
  }, [hotkey]);
  useEffect(() => {
    const d4 = ref.current;
    if (!d4 || !open) return;
    const before = document.activeElement;
    setQuery("");
    onQueryChange?.("");
    setRecent(readRecent(recentKey));
    if (!d4.open) d4.showModal();
    input.current?.focus();
    return () => {
      d4.close();
      before?.focus();
    };
  }, [open]);
  const groups = useMemo(() => groupCommands(commands, query, { recent, recentLabel: labels.recent, filter }), [commands, query, recent, filter]);
  const flat = groups.flatMap((g) => g.items);
  const at = Math.min(active, flat.length - 1);
  const optionId = (i) => `${id}-o${i}`;
  useEffect(() => setActive(moveActive(flat, -1, "first")), [query, commands]);
  useEffect(() => {
    if (open) document.getElementById(optionId(at))?.scrollIntoView?.({ block: "nearest" });
  }, [at, open]);
  function choose(c2) {
    if (!c2 || c2.disabled) return;
    setRecent(saveRecent(recentKey, c2.id, maxRecent));
    setOpen(false);
    c2.onSelect();
  }
  function onKeyDown(e3) {
    const step = e3.key === "ArrowDown" ? 1 : e3.key === "ArrowUp" ? -1 : e3.key === "PageDown" ? "last" : e3.key === "PageUp" ? "first" : null;
    if (step !== null) {
      e3.preventDefault();
      setActive(moveActive(flat, at, step));
    } else if (e3.key === "Enter" && !e3.nativeEvent.isComposing) {
      e3.preventDefault();
      choose(flat[at]);
    }
  }
  let n = -1;
  const any = flat.length > 0;
  return /* @__PURE__ */ jsx(
    "dialog",
    {
      ref,
      className: "ary-cmdk",
      role: "dialog",
      "aria-label": labels.commandPalette,
      onCancel: (e3) => {
        e3.preventDefault();
        setOpen(false);
      },
      onMouseDown: (e3) => {
        if (e3.target === e3.currentTarget) setOpen(false);
      },
      children: open && /* @__PURE__ */ jsxs("div", { className: "ary-cmdk__box", children: [
        /* @__PURE__ */ jsxs("div", { className: "ary-cmdk__search", children: [
          /* @__PURE__ */ jsx(Icon, { svg: navSvg.search, className: "ary-cmdk__glass" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              ref: input,
              type: "text",
              role: "combobox",
              "aria-label": placeholder,
              placeholder,
              value: query,
              autoComplete: "off",
              spellCheck: false,
              "aria-expanded": any,
              "aria-controls": any ? `${id}-list` : void 0,
              "aria-autocomplete": "list",
              "aria-activedescendant": any && at >= 0 ? optionId(at) : void 0,
              onChange: (e3) => {
                setQuery(e3.target.value);
                onQueryChange?.(e3.target.value);
              },
              onKeyDown
            }
          ),
          loading && /* @__PURE__ */ jsx("span", { className: "ary-spinner", role: "status", "aria-label": labels.loading })
        ] }),
        any ? /* @__PURE__ */ jsx("div", { className: "ary-cmdk__list", id: `${id}-list`, role: "listbox", "aria-label": labels.commandPalette, children: groups.map((g) => /* @__PURE__ */ jsxs("div", { role: "group", "aria-labelledby": g.label ? `${id}-${g.id}` : void 0, children: [
          g.label && /* @__PURE__ */ jsx("div", { className: "ary-cmdk__group", id: `${id}-${g.id}`, children: g.label }),
          g.items.map((c2) => {
            const i = ++n;
            return /* @__PURE__ */ jsxs(
              "div",
              {
                id: optionId(i),
                role: "option",
                "aria-selected": i === at,
                "aria-disabled": c2.disabled || void 0,
                className: cx("ary-cmdk__item", i === at && "active"),
                onMouseMove: () => {
                  if (i !== at && !c2.disabled) setActive(i);
                },
                onMouseDown: (e3) => e3.preventDefault(),
                onClick: () => choose(c2),
                children: [
                  c2.icon && /* @__PURE__ */ jsx("span", { className: "ary-cmdk__icon", "aria-hidden": true, children: c2.icon }),
                  /* @__PURE__ */ jsxs("span", { className: "ary-cmdk__text", children: [
                    /* @__PURE__ */ jsx("span", { className: "ary-cmdk__label", children: c2.label }),
                    c2.description && /* @__PURE__ */ jsx("span", { className: "ary-cmdk__desc", children: c2.description })
                  ] }),
                  c2.shortcut && /* @__PURE__ */ jsx("span", { className: "ary-menu__keys", "aria-hidden": true, children: c2.shortcut.map((k) => /* @__PURE__ */ jsx("kbd", { children: k }, k)) })
                ]
              },
              c2.id
            );
          })
        ] }, g.id)) }) : /* @__PURE__ */ jsx("div", { className: "ary-cmdk__empty", role: "status", children: loading ? labels.loading : emptyText }),
        /* @__PURE__ */ jsxs("div", { className: "ary-cmdk__foot", "aria-hidden": true, children: [
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("kbd", { children: "↑" }),
            /* @__PURE__ */ jsx("kbd", { children: "↓" }),
            " ",
            labels.toMove
          ] }),
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("kbd", { children: "↵" }),
            " ",
            labels.toChoose
          ] }),
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("kbd", { children: "Esc" }),
            " ",
            labels.toClose
          ] })
        ] })
      ] })
    }
  );
}
export {
  Alert,
  AppShell,
  AppearancePicker,
  ArythmaticLogo,
  Badge,
  Banner,
  Breadcrumb,
  BulkActionBar,
  Button,
  CardGrid,
  Checkbox,
  CommandPalette,
  ConfirmDanger,
  DataTable,
  DistBar,
  Drawer,
  DropdownMenu,
  EmptyState,
  EntityCard,
  ErrorState,
  FilterBar,
  FilterChip,
  G as GLASS_DEFAULTS,
  a2 as GLASS_SELECTOR,
  Icon,
  IconButton,
  M as MODES,
  MenuItems,
  M2 as MessagesProvider,
  b2 as Modal,
  MoneyCell,
  PageHeader,
  Pagination,
  PersonAvatar,
  PersonCell,
  Popover,
  ProgressCell,
  RadioGroup,
  RelativeTime,
  RowActionsMenu,
  S as STYLES,
  S2 as SelectField,
  SkeletonCards,
  SkeletonList,
  SkeletonTable,
  SkeletonText,
  Spinner,
  StatCards,
  StatusPill,
  StatusTabs,
  Switch,
  TOAST_LIMIT,
  Tabs,
  T2 as TextArea,
  d2 as TextField,
  T as ThemeProvider,
  ToastHost,
  e2 as Tooltip,
  a as accentTokens,
  b as antTheme,
  c as antTokens,
  d as applyDirection,
  e as applyTheme,
  clampPage,
  compactCount,
  distParts,
  exactDateTime,
  groupCommands,
  d3 as hotkeyKeys,
  hotkeyMatches,
  h as humanize,
  initials,
  l as labels,
  money,
  pageCount,
  pageItems,
  percent,
  personColor,
  rangeText,
  r as readTheme,
  relativeTime,
  s as saveTheme,
  f as setAccent,
  s2 as syncGlass,
  t2 as tagTone,
  tint,
  toDate,
  t as toStyle,
  toast,
  toneColor,
  useDirection,
  useLabels,
  u as useTheme
};
