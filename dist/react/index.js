"use client";
import { MODES, STYLES, antTheme, antTokens, applyTheme, readTheme, saveTheme } from "../theme.js";
import { G, a, s } from "../chunks/glass.js";
import { d as distParts, a as tint, i as initials, m as money, p as personColor, e as toDate, r as relativeTime, f as exactDateTime, t as toneColor, c as compactCount, b as percent } from "../chunks/format.js";
import { h, g } from "../chunks/format.js";
import { l as labels, a as useLink, A as AppearancePicker } from "../chunks/theme.js";
import { T, u } from "../chunks/theme.js";
import { B as Button, O as Own, c as cx, R as RowActionsMenu, P as Popover, M as MenuItems, A as ArythmaticLogo } from "../chunks/basics.js";
import { C, I, a as a2, b, S, T as T2, d } from "../chunks/basics.js";
import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useState, useRef, useEffect } from "react";
const PageHeader = ({ title, summary, breadcrumb, actions }) => /* @__PURE__ */ jsxs("header", { className: "ary-header", children: [
  /* @__PURE__ */ jsxs("div", { className: "ary-header__text", children: [
    breadcrumb && /* @__PURE__ */ jsx("nav", { className: "ary-header__line", "aria-label": "Breadcrumb", children: breadcrumb }),
    /* @__PURE__ */ jsx("h1", { className: "ary-header__title", children: title }),
    summary && /* @__PURE__ */ jsx("div", { className: "ary-header__line", children: summary })
  ] }),
  actions && /* @__PURE__ */ jsx("div", { className: "ary-header__actions", children: actions })
] });
const StatusPill = ({ tone = "neutral", color, children }) => /* @__PURE__ */ jsx("span", { className: "ary-pill", style: { backgroundColor: color ?? toneColor[tone] }, children: /* @__PURE__ */ jsx("span", { className: "ary-pill__text", children }) });
const StatCards = ({ stats, loading }) => /* @__PURE__ */ jsx("div", { className: "ary-stats", "aria-busy": loading, children: stats.map((s2) => /* @__PURE__ */ jsxs("div", { className: "ary-surface ary-stats__stat", children: [
  /* @__PURE__ */ jsxs("div", { className: "ary-stats__top", children: [
    /* @__PURE__ */ jsx("span", { className: "ary-stats__label", children: s2.label }),
    s2.trend && !loading && /* @__PURE__ */ jsx("span", { className: `ary-delta ${s2.trend.direction}`, children: s2.trend.text })
  ] }),
  loading ? /* @__PURE__ */ jsx("span", { className: "ary-stats__skeleton", "aria-hidden": true }) : /* @__PURE__ */ jsx("span", { className: "ary-stats__value", children: s2.value }),
  s2.hint && !loading && /* @__PURE__ */ jsx("span", { className: "ary-muted ary-small", children: s2.hint })
] }, s2.label)) });
function StatusTabs({ tabs, value, onChange, label }) {
  const at = tabs.findIndex((t) => t.value === value);
  function onKeyDown(e) {
    const last = tabs.length - 1;
    const forward = getComputedStyle(e.currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
    const next = e.key === "Home" ? 0 : e.key === "End" ? last : e.key === "ArrowLeft" || e.key === "ArrowRight" ? e.key === forward ? at >= last ? 0 : at + 1 : at <= 0 ? last : at - 1 : -1;
    if (!tabs[next]) return;
    e.preventDefault();
    onChange(tabs[next].value);
    e.currentTarget.querySelectorAll("[role=tab]")[next]?.focus();
  }
  return /* @__PURE__ */ jsx("div", { className: "ary-tabs", role: "tablist", "aria-label": label, onKeyDown, children: tabs.map((t, i) => /* @__PURE__ */ jsxs("button", { type: "button", role: "tab", className: "ary-tabs__tab", "aria-selected": i === at, tabIndex: i === Math.max(0, at) ? 0 : -1, onClick: () => onChange(t.value), children: [
    t.label,
    t.count !== void 0 && /* @__PURE__ */ jsx("span", { className: "ary-tabs__n", children: compactCount(t.count) })
  ] }, String(t.value))) });
}
function FilterBar({ search = "", onSearch, searchLabel = labels.search, activeFilters = 0, onClear, end, children }) {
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
      /* @__PURE__ */ jsx("input", { type: "search", value: text, placeholder: searchLabel, "aria-label": searchLabel, onChange: (e) => type(e.target.value), onKeyDown: (e) => {
        if (e.key === "Enter") type(text, 0);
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
const BulkActionBar = ({ count, onClear, children }) => count > 0 && /* @__PURE__ */ jsxs("div", { className: "ary-surface ary-bulk", role: "region", "aria-label": labels.actions, children: [
  /* @__PURE__ */ jsxs("span", { "aria-live": "polite", children: [
    /* @__PURE__ */ jsx("b", { className: "ary-bulk__count", children: count }),
    " ",
    labels.selected
  ] }),
  children,
  /* @__PURE__ */ jsx(Button, { variant: "text", className: "ary-bulk__clear", onClick: onClear, children: labels.clearSelection })
] });
const EmptyState = ({ title, description, icon, compact, children }) => /* @__PURE__ */ jsxs("div", { className: cx("ary-empty", compact && "compact"), children: [
  /* @__PURE__ */ jsx("span", { className: "ary-empty__icon", "aria-hidden": true, children: icon ?? /* @__PURE__ */ jsx(Own, { name: "inbox" }) }),
  /* @__PURE__ */ jsx("strong", { className: "ary-empty__title", children: title }),
  description && /* @__PURE__ */ jsx("span", { className: "ary-muted", children: description }),
  children && /* @__PURE__ */ jsx("div", { className: "ary-empty__action", children })
] });
const ErrorState = ({ title = labels.loadFailed, message = labels.loadFailedHint, retrying, onRetry }) => /* @__PURE__ */ jsxs("div", { className: "ary-error", role: "alert", children: [
  /* @__PURE__ */ jsx(Own, { name: "alertTriangle", className: "ary-error__icon" }),
  /* @__PURE__ */ jsxs("div", { className: "ary-error__text", children: [
    /* @__PURE__ */ jsx("strong", { children: title }),
    /* @__PURE__ */ jsx("span", { children: message })
  ] }),
  onRetry && /* @__PURE__ */ jsx(Button, { loading: retrying, icon: /* @__PURE__ */ jsx(Own, { name: "refreshCw" }), onClick: onRetry, children: labels.retry })
] });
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
        onSelect && /* @__PURE__ */ jsx("label", { className: "ary-card__check", children: /* @__PURE__ */ jsx("input", { type: "checkbox", checked: !!selected, "aria-label": `${labels.select}: ${title}`, onChange: (e) => onSelect(e.target.checked) }) }),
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
  if (error) return /* @__PURE__ */ jsx(ErrorState, { title: errorTitle, message: error, retrying: loading, onRetry });
  if (!rows.length && loading) {
    return /* @__PURE__ */ jsxs("div", { className: "ary-surface ary-table", "aria-busy": true, children: [
      /* @__PURE__ */ jsx("span", { className: "ary-sr", children: labels.loading }),
      Array.from({ length: 6 }, (_, i) => /* @__PURE__ */ jsxs("div", { className: "ary-table__skeleton", "aria-hidden": true, children: [
        /* @__PURE__ */ jsx("i", { style: { width: "32%" } }),
        /* @__PURE__ */ jsx("i", { style: { width: "18%" } }),
        /* @__PURE__ */ jsx("i", { style: { width: "14%" } })
      ] }, i))
    ] });
  }
  if (!rows.length) return /* @__PURE__ */ jsx("div", { className: "ary-surface ary-table", children: empty ?? /* @__PURE__ */ jsx(EmptyState, { title: labels.nothingHere }) });
  const keys = rows.map(rowKey);
  const on = new Set(selected);
  const count = keys.filter((k) => on.has(k)).length;
  const others = (selected ?? []).filter((k) => !keys.includes(k));
  return /* @__PURE__ */ jsx("div", { className: "ary-surface ary-table ary-table__scroll", "aria-busy": loading, children: /* @__PURE__ */ jsxs("table", { children: [
    /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
      onSelect && /* @__PURE__ */ jsx("th", { className: "ary-table__check", children: /* @__PURE__ */ jsx("input", { type: "checkbox", "aria-label": labels.selectAll, checked: count === keys.length, ref: (el) => {
        if (el) el.indeterminate = count > 0 && count < keys.length;
      }, onChange: (e) => onSelect(e.target.checked ? [...others, ...keys] : others) }) }),
      columns.map((c) => /* @__PURE__ */ jsx("th", { scope: "col", style: { width: c.width, textAlign: c.align }, children: c.title }, c.key))
    ] }) }),
    /* @__PURE__ */ jsx("tbody", { children: rows.map((r, i) => {
      const k = keys[i];
      return /* @__PURE__ */ jsxs("tr", { className: on.has(k) ? "selected" : void 0, children: [
        onSelect && /* @__PURE__ */ jsx("td", { className: "ary-table__check", children: /* @__PURE__ */ jsx("input", { type: "checkbox", "aria-label": `${labels.select}: ${rowLabel?.(r) ?? k}`, checked: on.has(k), onChange: (e) => onSelect(e.target.checked ? [...selected ?? [], k] : (selected ?? []).filter((x) => x !== k)) }) }),
        columns.map((c) => /* @__PURE__ */ jsx("td", { style: { textAlign: c.align }, children: c.render(r) }, c.key))
      ] }, k);
    }) })
  ] }) });
}
function AppShell({ appName, storageKey, path, nav, bottomNav = [], user, userMenu, logo, children }) {
  const Link = useLink();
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
  const collapsed = wantCollapsed && !narrow;
  function toggle() {
    setWantCollapsed(!wantCollapsed);
    try {
      localStorage.setItem(storageKey, wantCollapsed ? "0" : "1");
    } catch {
    }
  }
  const selected = [...nav.flatMap((s2) => s2.items), ...bottomNav].filter((n) => !n.external && (path === n.href || n.href !== "/" && path.startsWith(`${n.href}/`))).sort((a3, b2) => b2.href.length - a3.href.length)[0]?.href;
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
  return /* @__PURE__ */ jsxs("div", { className: cx("ary-shell", collapsed && "collapsed", drawer && "open"), onKeyDown: (e) => {
    if (e.key === "Escape") setDrawer(false);
  }, children: [
    /* @__PURE__ */ jsxs("header", { className: "mobile-bar", children: [
      /* @__PURE__ */ jsx("button", { type: "button", className: "icon-btn", "aria-label": labels.openMenu, "aria-expanded": drawer, onClick: () => setDrawer(true), children: /* @__PURE__ */ jsx(Own, { name: "menu" }) }),
      brand(false)
    ] }),
    drawer && /* @__PURE__ */ jsx("button", { type: "button", className: "scrim", tabIndex: -1, "aria-label": labels.closeMenu, onClick: () => setDrawer(false) }),
    /* @__PURE__ */ jsxs("aside", { className: "sidebar", children: [
      /* @__PURE__ */ jsxs("div", { className: "top", children: [
        brand(collapsed),
        /* @__PURE__ */ jsx("button", { type: "button", className: "icon-btn collapse", "aria-label": collapsed ? labels.expandSidebar : labels.collapseSidebar, onClick: toggle, children: /* @__PURE__ */ jsx(Own, { name: collapsed ? "panelLeftOpen" : "panelLeftClose" }) })
      ] }),
      /* @__PURE__ */ jsx("nav", { className: "nav", "aria-label": labels.mainNavigation, children: nav.map((s2, i) => /* @__PURE__ */ jsxs("div", { className: "group", children: [
        s2.title && /* @__PURE__ */ jsx("div", { className: "section", children: /* @__PURE__ */ jsx("span", { className: "label", children: s2.title }) }),
        links(s2.items)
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
export {
  AppShell,
  AppearancePicker,
  ArythmaticLogo,
  BulkActionBar,
  Button,
  CardGrid,
  C as ConfirmDanger,
  DataTable,
  DistBar,
  EmptyState,
  EntityCard,
  ErrorState,
  FilterBar,
  FilterChip,
  G as GLASS_DEFAULTS,
  a as GLASS_SELECTOR,
  I as Icon,
  a2 as IconButton,
  MODES,
  MenuItems,
  b as Modal,
  MoneyCell,
  PageHeader,
  PersonAvatar,
  PersonCell,
  Popover,
  ProgressCell,
  RelativeTime,
  RowActionsMenu,
  STYLES,
  S as SelectField,
  StatCards,
  StatusPill,
  StatusTabs,
  T2 as TextArea,
  d as TextField,
  T as ThemeProvider,
  antTheme,
  antTokens,
  applyTheme,
  compactCount,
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
  s as syncGlass,
  g as tagTone,
  tint,
  toDate,
  toneColor,
  u as useTheme
};
