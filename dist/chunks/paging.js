import { s as sized, a as svg } from "./svg.js";
import { w as words } from "./words.js";
const TOAST_LIMIT = 3;
const DURATION = { info: 4e3, success: 4e3, warning: 6e3, error: 8e3, loading: 0 };
const WITH_ACTION = 1e4;
let state = { items: [], polite: "", alert: "" };
const listeners = /* @__PURE__ */ new Set();
const clocks = /* @__PURE__ */ new Map();
const pausedBy = /* @__PURE__ */ new Set();
let seq = 0;
let said = 0;
function run(t) {
  let c = clocks.get(t.id);
  if (!c) clocks.set(t.id, c = { left: t.duration, started: 0 });
  if (c.handle) return;
  c.started = Date.now();
  c.handle = setTimeout(() => dismiss(t.id), Math.max(0, c.left));
}
function stop(id) {
  const c = clocks.get(id);
  if (!c?.handle) return;
  clearTimeout(c.handle);
  c.handle = void 0;
  c.left -= Date.now() - c.started;
}
function sync() {
  const shown = new Set(state.items.slice(-TOAST_LIMIT).map((t) => t.id));
  for (const t of state.items) {
    if (t.duration > 0 && shown.has(t.id) && !pausedBy.size) run(t);
    else stop(t.id);
  }
}
function set(next) {
  state = { ...state, ...next };
  sync();
  listeners.forEach((l) => l());
}
const speak = (t) => `${t.message}${t.description ? `. ${t.description}` : ""}${++said % 2 ? "​" : ""}`;
function show(message, options = {}) {
  const tone = options.tone ?? "info";
  const id = options.id ?? `ary-toast-${++seq}`;
  const item = {
    id,
    message,
    tone,
    description: options.description,
    action: options.action,
    duration: options.duration ?? (options.action && tone !== "loading" ? Math.max(DURATION[tone], WITH_ACTION) : DURATION[tone])
  };
  const at = state.items.findIndex((t) => t.id === id);
  if (at >= 0) {
    stop(id);
    clocks.delete(id);
  }
  const items = at >= 0 ? state.items.map((t, i) => i === at ? item : t) : [...state.items, item];
  set({ items, ...tone === "error" ? { alert: speak(item) } : { polite: speak(item) } });
  return id;
}
function dismiss(id) {
  const gone = id === void 0 ? state.items : state.items.filter((t) => t.id === id);
  if (!gone.length) return;
  for (const t of gone) {
    stop(t.id);
    clocks.delete(t.id);
  }
  set({ items: id === void 0 ? [] : state.items.filter((t) => t.id !== id) });
}
const as = (tone) => (message, more) => show(message, { ...typeof more === "string" ? { description: more } : more, tone });
function promise(p, m) {
  const id = show(m.loading, { tone: "loading" });
  p.then(
    (v) => show(typeof m.success === "function" ? m.success(v) : m.success, { id, tone: "success" }),
    (e) => show(typeof m.error === "function" ? m.error(e) : m.error, { id, tone: "error" })
  );
  return p;
}
const toast = Object.assign(show, {
  info: as("info"),
  success: as("success"),
  warning: as("warning"),
  error: as("error"),
  /** Stays until you change it by its id, or close it */
  loading: as("loading"),
  promise,
  dismiss
});
const getToastState = () => state;
const EMPTY = { items: [], polite: "", alert: "" };
const getServerToastState = () => EMPTY;
function subscribeToasts(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
function pauseToasts(reason) {
  pausedBy.add(reason);
  sync();
}
function resumeToasts(reason) {
  pausedBy.delete(reason);
  sync();
}
const OPEN_LAYER = 'dialog[open], [aria-modal="true"], .ant-modal-wrap:not([style*="none"]), .ant-dropdown:not(.ant-dropdown-hidden), .ant-select-dropdown:not(.ant-select-dropdown-hidden)';
function toastKeydown(e) {
  if (e.key !== "Escape" || e.defaultPrevented || !state.items.length) return;
  const inToasts = e.target instanceof Element && !!e.target.closest(".ary-toasts");
  if (!inToasts && document.querySelector(OPEN_LAYER)) return;
  dismiss(state.items[state.items.length - 1].id);
}
const alertCircle = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 17.0 0a8.5 8.5 0 1 0-17.0 0z"/><path d="M12 8v4.5"/><path d="M10.9 15.8a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0-2.2 0z" fill="currentColor" stroke="none"/></svg>\n';
const checkCircle = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 17.0 0a8.5 8.5 0 1 0-17.0 0z"/><path d="M8.3 12.2l2.6 2.6 4.8-5"/></svg>\n';
const info = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 17.0 0a8.5 8.5 0 1 0-17.0 0z"/><path d="M12 11v5"/><path d="M10.9 8a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0-2.2 0z" fill="currentColor" stroke="none"/></svg>\n';
const toneSvg = { info: sized(info), success: sized(checkCircle), warning: sized(svg.alertTriangle), error: sized(alertCircle) };
const closeSvg = sized(svg.x);
const norm = (s) => s.normalize("NFKD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function textScore(text, query) {
  const t = norm(text), q = norm(query.trim());
  if (!q) return 1;
  if (t.startsWith(q)) return 4;
  if (new RegExp(`(^|[^\\p{L}\\p{N}])${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "u").test(t)) return 3;
  if (t.includes(q)) return 2;
  let i = 0;
  for (const ch of t) if (ch === q[i]) i++;
  return i === q.length ? 1 : 0;
}
const commandScore = (c, query) => Math.max(textScore(c.label, query), ...(c.keywords ?? []).map((k) => textScore(k, query) * 0.9), c.description ? textScore(c.description, query) * 0.5 : 0);
function groupCommands(commands, query, opts) {
  const q = query.trim();
  const groups = /* @__PURE__ */ new Map();
  const add = (id, label, c, s) => {
    if (!groups.has(id)) groups.set(id, { label, items: [] });
    groups.get(id).items.push({ c, s });
  };
  const recent = !q ? (opts.recent ?? []).map((id) => commands.find((c) => c.id === id)).filter((c) => !!c) : [];
  for (const c of recent) add("recent", opts.recentLabel, c, 1);
  for (const c of commands) {
    if (recent.includes(c)) continue;
    const s = q && opts.filter !== false ? commandScore(c, q) : 1;
    if (s > 0) add(`g:${c.group ?? ""}`, c.group ?? opts.otherLabel ?? "", c, s);
  }
  const list = [...groups].map(([id, g]) => ({ id, label: g.label, best: Math.max(...g.items.map((x) => x.s)), items: q ? [...g.items].sort((a, b) => b.s - a.s) : g.items }));
  if (q && opts.filter !== false) list.sort((a, b) => b.best - a.best);
  return list.map((g) => ({ id: g.id, label: g.label, items: g.items.map((x) => x.c) }));
}
const isMac = () => typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
function hotkeyMatches(e, hotkey) {
  const parts = hotkey.toLowerCase().split("+");
  const key = parts.pop();
  const want = { ctrl: parts.includes("ctrl") || parts.includes("mod") && !isMac(), meta: parts.includes("meta") || parts.includes("mod") && isMac(), alt: parts.includes("alt"), shift: parts.includes("shift") };
  if (e.key?.toLowerCase() !== key && e.code?.toLowerCase() !== `key${key}`) return false;
  if (e.ctrlKey !== want.ctrl || e.metaKey !== want.meta || e.altKey !== want.alt) return false;
  if (want.shift !== e.shiftKey && key.length === 1 && /[a-z]/.test(key)) return false;
  const plain = !want.ctrl && !want.meta && !want.alt;
  const t = e.target;
  return !(plain && t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName)));
}
const hotkeyKeys = (hotkey) => hotkey.split("+").map((k) => {
  const l = k.toLowerCase();
  if (l === "mod") return isMac() ? "⌘" : "Ctrl";
  return { ctrl: "Ctrl", meta: "⌘", alt: isMac() ? "⌥" : "Alt", shift: "⇧" }[l] ?? k.toUpperCase();
});
function readRecent(key) {
  if (!key) return [];
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}
function saveRecent(key, id, max = 5) {
  const next = [id, ...readRecent(key).filter((x) => x !== id)].slice(0, max);
  if (key) try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
  }
  return next;
}
function moveActive(items, at, step) {
  const n = items.length;
  if (!n) return -1;
  const dir = step === "first" ? 1 : step === "last" ? -1 : step;
  let i = step === "first" || at < 0 && dir === 1 ? -1 : step === "last" || at < 0 ? n : at;
  for (let k = 0; k < n; k++) {
    i = (i + dir + n) % n;
    if (!items[i].disabled) return i;
  }
  return -1;
}
function pageItems(page, count, around = 1) {
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const slots = 2 * around + 5;
  if (count <= slots) return range(1, Math.max(0, count));
  if (page <= around + 3) return [...range(1, slots - 2), "gap", count];
  if (page >= count - around - 2) return [1, "gap", ...range(count - slots + 3, count)];
  return [1, "gap", ...range(page - around, page + around), "gap", count];
}
const pageCount = (total, size) => Math.max(1, Math.ceil(total / Math.max(1, size)));
const clampPage = (page, total, size) => Math.min(Math.max(1, Math.floor(page) || 1), pageCount(total, size));
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (all, k) => k in values ? typeof values[k] === "number" ? new Intl.NumberFormat().format(values[k]) : String(values[k]) : all);
function rangeText(page, size, total, label = words.rangeOf) {
  if (total <= 0) return "";
  const from = (page - 1) * size + 1;
  return fill(label, { from, to: Math.min(total, page * size), total });
}
export {
  TOAST_LIMIT as T,
  pageCount as a,
  getServerToastState as b,
  clampPage as c,
  resumeToasts as d,
  toneSvg as e,
  fill as f,
  getToastState as g,
  closeSvg as h,
  toast as i,
  pauseToasts as j,
  readRecent as k,
  groupCommands as l,
  moveActive as m,
  hotkeyMatches as n,
  saveRecent as o,
  pageItems as p,
  hotkeyKeys as q,
  rangeText as r,
  subscribeToasts as s,
  toastKeydown as t
};
