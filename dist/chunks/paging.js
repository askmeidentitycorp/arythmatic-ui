import { w as words } from "./words.js";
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
  pageCount as a,
  readRecent as b,
  clampPage as c,
  hotkeyKeys as d,
  fill as f,
  groupCommands as g,
  hotkeyMatches as h,
  moveActive as m,
  pageItems as p,
  rangeText as r,
  saveRecent as s
};
