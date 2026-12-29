"use client";
import { M, S, a, b, c, d, e, r, s, f, t } from "../chunks/theme.js";
import { G, a as a2, s as s2 } from "../chunks/glass.js";
import { d as distParts, b as tint, i as initials, m as money, a as personColor, f as toDate, r as relativeTime, e as exactDateTime, g as toneColor, c as compactCount, p as percent, j as trapFocus } from "../chunks/focusTrap.js";
import { h, t as t2 } from "../chunks/focusTrap.js";
import { a as useLabels, b as useLink, c as useDirection, A as AppearancePicker } from "../chunks/theme2.js";
import { M as M2, T, l, u } from "../chunks/theme2.js";
import { c as cx, B as Button, O as Own, R as RowActionsMenu, P as Popover, M as MenuItems, A as ArythmaticLogo, I as Icon, D as DialogTitles, a as IconButton, u as useDialogContent } from "../chunks/basics.js";
import { C, b as b2, S as S2, T as T2, d as d2, e as e2 } from "../chunks/basics.js";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useState, useRef, useEffect, useSyncExternalStore, useId } from "react";
import { s as subscribeToasts, g as getToastState, a as getServerToastState, b as toastKeydown, r as resumeToasts, T as TOAST_LIMIT, c as toneSvg, d as closeSvg, t as toast, p as pauseToasts } from "../chunks/feedbackSvg.js";
import * as Dialog from "@radix-ui/react-dialog";
import * as RCheckbox from "@radix-ui/react-checkbox";
import * as RRadio from "@radix-ui/react-radio-group";
import * as RSwitch from "@radix-ui/react-switch";
import * as RTabs from "@radix-ui/react-tabs";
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
const PageHeader = ({ title, summary, breadcrumb, actions }) => /* @__PURE__ */ jsxs("header", { className: "ary-header", children: [
  /* @__PURE__ */ jsxs("div", { className: "ary-header__text", children: [
    breadcrumb && /* @__PURE__ */ jsx("nav", { className: "ary-header__line", "aria-label": "Breadcrumb", children: breadcrumb }),
    /* @__PURE__ */ jsx("h1", { className: "ary-header__title", children: title }),
    summary && /* @__PURE__ */ jsx("div", { className: "ary-header__line", children: summary })
  ] }),
  actions && /* @__PURE__ */ jsx("div", { className: "ary-header__actions", children: actions })
] });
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
function DataTable({ rows = [], rowKey, columns, loading, error, errorTitle, onRetry, empty, selected, onSelect, rowLabel }) {
  const labels = useLabels();
  if (error) return /* @__PURE__ */ jsx(ErrorState, { title: errorTitle, message: error, retrying: loading, onRetry });
  if (!rows.length && loading) return /* @__PURE__ */ jsx(SkeletonTable, { columns: Math.min(6, Math.max(1, columns.length || 4)) });
  if (!rows.length) return /* @__PURE__ */ jsx("div", { className: "ary-surface ary-table", children: empty ?? /* @__PURE__ */ jsx(EmptyState, { title: labels.nothingHere }) });
  const keys = rows.map(rowKey);
  const on = new Set(selected);
  const count = keys.filter((k) => on.has(k)).length;
  const others = (selected ?? []).filter((k) => !keys.includes(k));
  return /* @__PURE__ */ jsx("div", { className: "ary-surface ary-table ary-table__scroll", "aria-busy": loading, children: /* @__PURE__ */ jsxs("table", { children: [
    /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
      onSelect && /* @__PURE__ */ jsx("th", { className: "ary-table__check", children: /* @__PURE__ */ jsx("input", { type: "checkbox", "aria-label": labels.selectAll, checked: count === keys.length, ref: (el) => {
        if (el) el.indeterminate = count > 0 && count < keys.length;
      }, onChange: (e3) => onSelect(e3.target.checked ? [...others, ...keys] : others) }) }),
      columns.map((c2) => /* @__PURE__ */ jsx("th", { scope: "col", style: { width: c2.width, textAlign: c2.align }, children: c2.title }, c2.key))
    ] }) }),
    /* @__PURE__ */ jsx("tbody", { children: rows.map((r2, i) => {
      const k = keys[i];
      return /* @__PURE__ */ jsxs("tr", { className: on.has(k) ? "selected" : void 0, children: [
        onSelect && /* @__PURE__ */ jsx("td", { className: "ary-table__check", children: /* @__PURE__ */ jsx("input", { type: "checkbox", "aria-label": `${labels.select}: ${rowLabel?.(r2) ?? k}`, checked: on.has(k), onChange: (e3) => onSelect(e3.target.checked ? [...selected ?? [], k] : (selected ?? []).filter((x) => x !== k)) }) }),
        columns.map((c2) => /* @__PURE__ */ jsx("td", { style: { textAlign: c2.align }, children: c2.render(r2) }, c2.key))
      ] }, k);
    }) })
  ] }) });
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
export {
  Alert,
  AppShell,
  AppearancePicker,
  ArythmaticLogo,
  Banner,
  BulkActionBar,
  Button,
  CardGrid,
  Checkbox,
  C as ConfirmDanger,
  DataTable,
  DistBar,
  Drawer,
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
  compactCount,
  distParts,
  exactDateTime,
  h as humanize,
  initials,
  l as labels,
  money,
  percent,
  personColor,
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
