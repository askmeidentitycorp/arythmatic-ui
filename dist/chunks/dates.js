const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a, b) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const NUMERIC = { day: "2-digit", month: "2-digit", year: "numeric", calendar: "gregory" };
function dateOrder(locale) {
  const parts = new Intl.DateTimeFormat(locale, NUMERIC).formatToParts(new Date(2033, 10, 22));
  const order = parts.filter((p) => p.type === "day" || p.type === "month" || p.type === "year").map((p) => p.type);
  return { order, separator: parts.find((p) => p.type === "literal")?.value ?? "/" };
}
const formatDay = (d, locale) => d ? new Intl.DateTimeFormat(locale, NUMERIC).format(d) : "";
function datePattern(locale, words = { day: "DD", month: "MM", year: "YYYY" }) {
  const { order, separator } = dateOrder(locale);
  return order.map((t) => words[t]).join(separator);
}
const ZEROS = [1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 43216, 43264, 43472, 43600, 65296];
const asciiDigits = (text) => text.replace(new RegExp("\\p{Nd}", "gu"), (c) => {
  const cp = c.codePointAt(0);
  const zero = ZEROS.find((z) => cp >= z && cp <= z + 9);
  return zero === void 0 ? c : String(cp - zero);
});
function parseDay(text, locale) {
  const t = asciiDigits(text).trim();
  if (!t) return null;
  const nums = t.split(/\D+/).filter(Boolean).map(Number);
  if (nums.length !== 3) return null;
  const iso = /^\d{4}\D/.test(t);
  const order = iso ? ["year", "month", "day"] : dateOrder(locale).order;
  const v = Object.fromEntries(order.map((k, i) => [k, nums[i]]));
  if (v.year < 100) v.year += 2e3;
  const d = new Date(v.year, v.month - 1, v.day);
  return d.getFullYear() === v.year && d.getMonth() === v.month - 1 && d.getDate() === v.day ? d : null;
}
const outOfRange = (d, min, max) => !!min && startOfDay(d) < startOfDay(min) || !!max && startOfDay(d) > startOfDay(max);
function weekStart(locale) {
  try {
    const loc = new Intl.Locale(locale ?? new Intl.DateTimeFormat().resolvedOptions().locale);
    const first = (loc.getWeekInfo?.() ?? loc.weekInfo)?.firstDay;
    return first ? first % 7 : 1;
  } catch {
    return 1;
  }
}
export {
  sameDay as a,
  datePattern as d,
  formatDay as f,
  outOfRange as o,
  parseDay as p,
  startOfDay as s,
  weekStart as w
};
