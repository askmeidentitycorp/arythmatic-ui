const antLooks = {
  normal: {
    light: { primary: "#ffaa00", link: "#8a5a00", layout: "#ffffff", container: "#ffffff", elevated: "#ffffff", border: "#e4e0d6", input: "#948e86", border2: "#eeebe4", text: "#29221c", text2: "#5c5346", placeholder: "#757067", error: "#c93136", rowHover: "#fbfaf6", track: "#f2f0eb", radius: 10, radiusLG: 16 },
    dark: { primary: "#ffaa00", link: "#ffc860", layout: "#171513", container: "#211d19", elevated: "#2a241f", border: "#3a332b", input: "#767067", border2: "#2f2923", text: "#ebe5da", text2: "#c2b9aa", placeholder: "#a39a8b", error: "#ff6b70", rowHover: "#27221d", track: "#322b24", radius: 10, radiusLG: 16 }
  },
  clay: {
    light: { primary: "#ffaa00", link: "#8a5a00", layout: "#f0efeb", container: "#f7f6f2", elevated: "#fbfaf7", border: "#dedbd3", input: "#8d8881", border2: "#e8e6e0", text: "#29221c", text2: "#5c5346", placeholder: "#757067", error: "#c93136", rowHover: "#f3f1ec", track: "#e8e6e0", radius: 14, radiusLG: 24 },
    dark: { primary: "#ffaa00", link: "#ffc860", layout: "#1c1916", container: "#26211c", elevated: "#2f2923", border: "#3b342c", input: "#7a746b", border2: "#322b24", text: "#ebe5da", text2: "#c2b9aa", placeholder: "#a39a8b", error: "#ff6b70", rowHover: "#2b2520", track: "#1f1b17", radius: 14, radiusLG: 24 }
  },
  glass: {
    light: { primary: "#ffaa00", link: "#8a5a00", layout: "#f3f2ee", container: "rgba(255, 255, 255, .62)", elevated: "#ffffff", border: "rgba(41, 34, 28, .13)", input: "#8d8984", border2: "rgba(41, 34, 28, .08)", text: "#29221c", text2: "#544b3f", placeholder: "#757067", error: "#c93136", rowHover: "rgba(255, 255, 255, .55)", track: "rgba(41, 34, 28, .07)", radius: 12, radiusLG: 20 },
    dark: { primary: "#ffaa00", link: "#ffc860", layout: "#120f0c", container: "rgba(41, 34, 28, .5)", elevated: "#221d18", border: "rgba(255, 255, 255, .12)", input: "#6c6963", border2: "rgba(255, 255, 255, .07)", text: "#ece6db", text2: "#c8bfb0", placeholder: "#a39a8b", error: "#ff6b70", rowHover: "rgba(255, 255, 255, .05)", track: "rgba(255, 255, 255, .08)", radius: 12, radiusLG: 20 }
  }
};
const antShared = { font: "'Stack Sans Text', system-ui, -apple-system, 'Segoe UI', sans-serif", warning: "#e8a33d", success: "#1c8559", controlHeight: 36, fontSize: 14, cardPadding: 20 };
const chartColors = {
  light: ["#c98600", "#2f6fc4", "#d0553a", "#178f6c", "#8a55b5"],
  dark: ["#d08a00", "#3987e5", "#d95f45", "#25a07a", "#a074d0"]
};
const chartInk = {
  light: { muted: "#5c5346", surface: "#ffffff", text: "#29221c", grid: "rgba(41, 34, 28, .08)" },
  dark: { muted: "#c2b9aa", surface: "#211d19", text: "#ebe5da", grid: "rgba(255, 255, 255, .08)" }
};
const peopleColors = ["#3b6a8f", "#2b7a4b", "#946000", "#a8455a", "#7d4f7a", "#2a7570", "#b4501d", "#4f4840"];
const accentText = { dark: "#171713", light: "#fff" };
const accentGrounds = {
  light: ["#ffffff", "#fafaf8", "#f2f0eb", "#f6f4ef", "#fbfaf6", "#f0efeb", "#f7f6f2", "#fbfaf7", "#f3f2ee", "#e8e6e0", "#efede8", "#f3f1ec", "#fafaf9", "#fbfaf8", "#f8f7f5", "#e5e3df", "#fcfcfb", "#faf9f7", "#fefefe"],
  dark: ["#171513", "#211d19", "#2a241f", "#25211c", "#322b24", "#2d2721", "#27221d", "#1c1916", "#26211c", "#2f2923", "#2a241e", "#1f1b17", "#2b2520", "#120f0c", "#1e1914", "#221d18", "#1b1916", "#25221f", "#23201d", "#1e1b18", "#2a2724"]
};
function rgb(hex2) {
  const h = hex2.trim().replace(/^#/, "");
  const full = h.length === 3 ? [...h].map((x) => x + x).join("") : h;
  if (!/^[0-9a-f]{6}$/i.test(full)) throw new Error(`setAccent: "${hex2}" is not a #rgb or #rrggbb colour`);
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
}
const hex = (c) => `#${c.map((n) => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, "0")).join("")}`;
const mix = (a, b, t) => {
  const [x, y] = [rgb(a), rgb(b)];
  return hex(x.map((v, i) => v + (y[i] - v) * t));
};
const alpha = (color, a) => `rgba(${rgb(color).join(", ")}, ${a})`;
const luminance = (c) => {
  const [r, g, b] = rgb(c).map((v) => v / 255).map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
function towards(from, to, ok) {
  for (let t = 0; t <= 1; t += 0.02) {
    const c = mix(from, to, t);
    if (ok(c)) return c;
  }
  return to;
}
const STYLES = [
  { value: "normal", label: "Normal" },
  { value: "clay", label: "Clay" },
  { value: "glass", label: "Glass" }
];
const MODES = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" }
];
function toStyle(name) {
  if (name === "solid") return "normal";
  return STYLES.find((s) => s.value === name)?.value;
}
function readTheme(key, defaults = { style: "normal", mode: "light" }) {
  const fallback = { style: toStyle(defaults.style) ?? "normal", mode: defaults.mode };
  try {
    const v = JSON.parse(localStorage.getItem(key) || "{}");
    return {
      style: toStyle(v?.style) ?? fallback.style,
      mode: MODES.some((m) => m.value === v?.mode) ? v.mode : fallback.mode
    };
  } catch {
    return fallback;
  }
}
function saveTheme(key, { style, mode }) {
  try {
    localStorage.setItem(key, JSON.stringify({ style, mode }));
  } catch {
  }
}
function applyTheme(style, dark, attrs = {}) {
  const el = document.documentElement;
  const s = toStyle(style) ?? "normal";
  const mode = dark ? "dark" : "light";
  el.dataset.style = s;
  el.dataset.mode = mode;
  el.style.colorScheme = mode;
  if (attrs.darkClass) el.classList.toggle(attrs.darkClass, dark);
  if (attrs.lightClass) el.classList.toggle(attrs.lightClass, !dark);
  if (attrs.themeAttr) el.setAttribute(attrs.themeAttr, mode);
  if (attrs.styleAttr) el.setAttribute(attrs.styleAttr, s === "normal" ? attrs.normalName ?? "normal" : s);
}
function antTokens(style, dark) {
  return antLooks[toStyle(style) ?? "normal"][dark ? "dark" : "light"];
}
function antTheme(style, dark, ant, accent) {
  const a = accent ? tryAccent(accent)?.[dark ? "dark" : "light"] ?? null : null;
  const t = { ...antTokens(style, dark), ...a && { primary: a["--primary"], link: a["--primary-ink"] } };
  return {
    algorithm: dark ? ant.darkAlgorithm : ant.defaultAlgorithm,
    token: {
      colorPrimary: t.primary,
      colorLink: t.link,
      colorLinkHover: t.primary,
      colorWarning: antShared.warning,
      colorSuccess: antShared.success,
      colorError: t.error,
      colorTextPlaceholder: t.placeholder,
      colorTextDescription: t.text2,
      colorText: t.text,
      colorTextSecondary: t.text2,
      colorBorder: t.border,
      colorBorderSecondary: t.border2,
      colorBgLayout: t.layout,
      colorBgContainer: t.container,
      colorBgElevated: t.elevated,
      borderRadius: t.radius,
      borderRadiusLG: t.radiusLG,
      controlHeight: antShared.controlHeight,
      fontFamily: antShared.font,
      fontSize: antShared.fontSize,
      boxShadowTertiary: "none"
    },
    components: {
      Card: { paddingLG: antShared.cardPadding },
      Table: { headerBg: "transparent", headerColor: t.text2, rowHoverBg: t.rowHover, borderColor: t.border2 },
      Button: { borderRadius: 999, borderRadiusSM: 999, borderRadiusLG: 999, primaryShadow: "none", defaultShadow: "none" },
      // dark text on amber: base.css
      Segmented: { itemSelectedBg: t.elevated, trackBg: t.track },
      Tabs: { itemSelectedColor: t.text, inkBarColor: t.primary, itemHoverColor: t.text, itemActiveColor: t.text },
      // Fields get the 3:1 border (--line-input); buttons, tags, lists and dividers keep the global --line-strong.
      ...Object.fromEntries(FIELDS.map((name) => [name, { colorBorder: t.input }]))
    }
  };
}
const FIELDS = ["Input", "InputNumber", "Select", "Cascader", "TreeSelect", "AutoComplete", "DatePicker", "Checkbox", "Radio", "Mentions"];
function accentTokens(color) {
  const [ink, white] = [accentText.dark, accentText.light];
  let primary = mix(color, color, 0);
  const on = contrast(ink, primary) >= contrast(white, primary) ? ink : white;
  const away = on === ink ? white : ink;
  if (contrast(on, primary) < 4.5) primary = towards(primary, away, (c) => contrast(on, c) >= 4.5);
  const base = { "--primary": primary, "--primary-2": mix(primary, away, 0.2), "--primary-3": mix(primary, ink, 0.15), "--on-primary": on, "--primary-glow": alpha(primary, 0.35) };
  const readable = (grounds) => (c) => grounds.every((g) => contrast(c, g) >= 4.5);
  const lightSoft = mix(primary, white, 0.82);
  const lightInk = towards(primary, ink, readable([...accentGrounds.light, lightSoft]));
  const darkSoftOver = accentGrounds.dark.map((g) => mix(g, primary, 0.14));
  const darkInk = towards(primary, white, readable([...accentGrounds.dark, ...darkSoftOver]));
  return {
    light: { ...base, "--primary-soft": lightSoft, "--primary-line": mix(primary, white, 0.5), "--primary-ink": lightInk, "--focus-ring": lightInk, "--assist-bg": mix(primary, white, 0.9) },
    dark: { ...base, "--primary-soft": alpha(primary, 0.14), "--primary-line": alpha(primary, 0.38), "--primary-ink": darkInk, "--focus-ring": darkInk, "--assist-bg": mix(accentGrounds.dark[0], primary, 0.1) }
  };
}
function tryAccent(color) {
  try {
    return accentTokens(color);
  } catch (e) {
    console.warn(`${e.message}; keeping the default accent`);
    return null;
  }
}
let ownDir = false;
function applyDirection(direction, doc = document) {
  if (direction) {
    doc.documentElement.dir = direction;
    ownDir = true;
  } else if (ownDir) {
    doc.documentElement.removeAttribute("dir");
    ownDir = false;
  }
}
function setAccent(color, doc = document) {
  const id = "ary-accent";
  doc.getElementById(id)?.remove();
  const t = color ? tryAccent(color) : null;
  if (!t) return null;
  const decl = (v) => Object.entries(v).map(([k, x]) => `${k}: ${x};`).join(" ");
  const el = doc.createElement("style");
  el.id = id;
  el.textContent = `:root:root:root:root { ${decl(t.light)} }
:root:root:root:root[data-mode="dark"] { ${decl(t.dark)} }
:root:root:root:root:not([data-style="clay"], [data-style="glass"], [data-mode="dark"]) { --active-shadow: 0 2px 8px ${alpha(t.light["--primary"], 0.18)}; }
`;
  doc.head.append(el);
  return t;
}
export {
  MODES as M,
  STYLES as S,
  accentTokens as a,
  antTheme as b,
  antTokens as c,
  applyDirection as d,
  applyTheme as e,
  setAccent as f,
  chartColors as g,
  chartInk as h,
  peopleColors as p,
  readTheme as r,
  saveTheme as s,
  toStyle as t
};
