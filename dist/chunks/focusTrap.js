import { p as peopleColors } from "./theme.js";
const toneColor = {
  success: "var(--success)",
  neutral: "var(--muted)",
  warn: "var(--warning)",
  danger: "var(--danger)",
  brand: "var(--primary)",
  info: "var(--tint-2-ink)",
  live: "var(--danger)",
  scheduled: "var(--primary)",
  soon: "var(--warning)"
};
const UNITS = [
  ["year", 365 * 24 * 3600],
  ["month", 30 * 24 * 3600],
  ["week", 7 * 24 * 3600],
  ["day", 24 * 3600],
  ["hour", 3600],
  ["minute", 60]
];
function relativeTime(date, now = /* @__PURE__ */ new Date()) {
  const diff = (date.getTime() - now.getTime()) / 1e3;
  const rtf = new Intl.RelativeTimeFormat(void 0, { numeric: "auto" });
  if (Math.abs(diff) < 45) return rtf.format(0, "second");
  const [unit, secs] = UNITS.find(([, s]) => Math.abs(diff) >= s) ?? ["minute", 60];
  return rtf.format(Math.round(diff / secs), unit);
}
function exactDateTime(date) {
  return new Intl.DateTimeFormat(void 0, { dateStyle: "medium", timeStyle: "short" }).format(date);
}
function money(amount, currency) {
  if (amount === null || amount === void 0 || amount === "") return "—";
  const n = Number(amount);
  if (!Number.isFinite(n)) return "—";
  const plain = () => new Intl.NumberFormat(void 0, { maximumFractionDigits: 2 }).format(n);
  if (!currency) return plain();
  const code = currency.toUpperCase();
  try {
    return new Intl.NumberFormat(void 0, { style: "currency", currency: code }).format(n);
  } catch {
    return `${code} ${plain()}`;
  }
}
const initials = (name) => (name ?? "").split(/[\s@.]+/).filter(Boolean).slice(0, 2).map((p) => [...p][0]).join("").toUpperCase() || "?";
const TONES = {
  green: "success",
  success: "success",
  lime: "success",
  red: "danger",
  error: "danger",
  volcano: "danger",
  danger: "danger",
  orange: "warn",
  gold: "warn",
  warning: "warn",
  yellow: "warn",
  warn: "warn",
  blue: "brand",
  processing: "brand",
  cyan: "brand",
  geekblue: "brand",
  purple: "brand",
  magenta: "brand",
  brand: "brand"
};
const tagTone = (color) => TONES[color?.toLowerCase() ?? ""] ?? "neutral";
function humanize(code) {
  const words = (code ?? "").replace(/[_\s-]+/g, " ").trim();
  return words ? words[0].toUpperCase() + words.slice(1).toLowerCase() : "—";
}
const hash = (s) => [...s].reduce((h, ch) => h * 31 + ch.codePointAt(0) >>> 0, 0);
const personColor = (name) => peopleColors[hash(name ?? "") % peopleColors.length];
const tint = (key) => {
  const n = hash(String(key).trim().toLowerCase()) % 5 + 1;
  return { background: `var(--tint-${n})`, color: `var(--tint-${n}-ink)` };
};
const percent = (v) => Number.isFinite(v) ? Math.round(Math.min(100, Math.max(0, v))) : null;
const compactCount = (n) => new Intl.NumberFormat(void 0, { notation: n >= 1e4 ? "compact" : "standard" }).format(n);
function toDate(v) {
  if (v === null || v === void 0 || v === "") return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : d;
}
function distParts(parts) {
  const shown = parts.filter((p) => p.value > 0);
  const total = shown.reduce((sum, p) => sum + p.value, 0);
  return shown.map((p) => ({ ...p, share: new Intl.NumberFormat(void 0, { style: "percent" }).format(p.value / total) }));
}
const LAYER = 'dialog[open], [role="dialog"], [role="alertdialog"], .ant-popover, .ant-dropdown, .ant-select-dropdown, .ant-picker-dropdown, .ant-modal-wrap, [popover]';
const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled):not([type="hidden"]), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';
function trapFocus(box, { onEscape, returnTo }) {
  const items = () => [...box.querySelectorAll(FOCUSABLE)].filter((el) => !el.closest("[inert], [hidden]") && (el.checkVisibility?.() ?? true));
  const onKey = (e) => {
    const at0 = document.activeElement;
    if (at0 && !box.contains(at0) && at0.closest(LAYER)) return;
    if (e.key === "Escape") {
      e.preventDefault();
      onEscape();
      return;
    }
    if (e.key !== "Tab") return;
    const list = items();
    if (!list.length) return;
    const at = document.activeElement;
    const [first, last] = [list[0], list[list.length - 1]];
    if (e.shiftKey && (at === first || !box.contains(at))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (at === last || !box.contains(at))) {
      e.preventDefault();
      first.focus();
    }
  };
  document.addEventListener("keydown", onKey, true);
  items()[0]?.focus();
  return () => {
    document.removeEventListener("keydown", onKey, true);
    returnTo?.focus();
  };
}
export {
  personColor as a,
  tint as b,
  compactCount as c,
  distParts as d,
  exactDateTime as e,
  toDate as f,
  toneColor as g,
  humanize as h,
  initials as i,
  trapFocus as j,
  money as m,
  percent as p,
  relativeTime as r,
  tagTone as t
};
