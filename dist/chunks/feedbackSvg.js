import { s as sized, a as svg } from "./svg.js";
function isShown(el) {
  for (let n = el; n; n = n.parentElement) {
    if (n instanceof HTMLElement && n.hidden) return false;
    if (getComputedStyle(n).display === "none") return false;
  }
  return true;
}
const anyShown = (selector) => [...document.querySelectorAll(selector)].some(isShown);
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
const OPEN_LAYER = 'dialog[open], [aria-modal="true"], .ant-modal-wrap, .ant-dropdown, .ant-select-dropdown';
const popoverOpen = () => {
  try {
    return !!document.querySelector("[popover]:popover-open");
  } catch {
    return false;
  }
};
function toastKeydown(e) {
  if (e.key !== "Escape" || e.defaultPrevented || !state.items.length) return;
  const inToasts = e.target instanceof Element && !!e.target.closest(".ary-toasts");
  if (!inToasts && (anyShown(OPEN_LAYER) || popoverOpen())) return;
  dismiss(state.items[state.items.length - 1].id);
}
const alertCircle = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 17.0 0a8.5 8.5 0 1 0-17.0 0z"/><path d="M12 8v4.5"/><path d="M10.9 15.8a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0-2.2 0z" fill="currentColor" stroke="none"/></svg>\n';
const checkCircle = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 17.0 0a8.5 8.5 0 1 0-17.0 0z"/><path d="M8.3 12.2l2.6 2.6 4.8-5"/></svg>\n';
const info = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 1 0 17.0 0a8.5 8.5 0 1 0-17.0 0z"/><path d="M12 11v5"/><path d="M10.9 8a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0-2.2 0z" fill="currentColor" stroke="none"/></svg>\n';
const toneSvg = { info: sized(info), success: sized(checkCircle), warning: sized(svg.alertTriangle), error: sized(alertCircle) };
const closeSvg = sized(svg.x);
export {
  TOAST_LIMIT as T,
  getServerToastState as a,
  toastKeydown as b,
  toneSvg as c,
  closeSvg as d,
  anyShown as e,
  getToastState as g,
  pauseToasts as p,
  resumeToasts as r,
  subscribeToasts as s,
  toast as t
};
