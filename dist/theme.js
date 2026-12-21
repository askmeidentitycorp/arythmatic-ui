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
function readTheme(key, defaults = { style: "normal", mode: "light" }) {
  try {
    const v = JSON.parse(localStorage.getItem(key) || "{}");
    return {
      style: STYLES.some((s) => s.value === v?.style) ? v.style : defaults.style,
      mode: MODES.some((m) => m.value === v?.mode) ? v.mode : defaults.mode
    };
  } catch {
    return { ...defaults };
  }
}
function saveTheme(key, { style, mode }) {
  try {
    localStorage.setItem(key, JSON.stringify({ style, mode }));
  } catch {
  }
}
function applyTheme(style, dark) {
  const el = document.documentElement;
  el.dataset.style = style;
  el.dataset.mode = dark ? "dark" : "light";
  el.style.colorScheme = dark ? "dark" : "light";
}
function antTokens(style, dark) {
  const T = {
    normal: dark ? { primary: "#ffaa00", link: "#ffc04d", layout: "#171513", container: "#211d19", elevated: "#2a241f", border: "#3a332b", border2: "#2f2923", text: "#ebe5da", text2: "#a99f90", rowHover: "#27221d", track: "#2c2620", radius: 10, radiusLG: 16 } : { primary: "#ffaa00", link: "#9a6300", layout: "#ffffff", container: "#ffffff", elevated: "#ffffff", border: "#e4e0d6", border2: "#eeebe4", text: "#29221c", text2: "#6b6254", rowHover: "#fbfaf6", track: "#f0ede6", radius: 10, radiusLG: 16 },
    clay: dark ? { primary: "#ffaa00", link: "#ffc04d", layout: "#1c1916", container: "#26211c", elevated: "#2f2923", border: "#3b342c", border2: "#322b24", text: "#ebe5da", text2: "#a99f90", rowHover: "#2b2520", track: "#1f1b17", radius: 14, radiusLG: 24 } : { primary: "#ffaa00", link: "#9a6300", layout: "#f0efeb", container: "#f7f6f2", elevated: "#fbfaf7", border: "#dedbd3", border2: "#e8e6e0", text: "#29221c", text2: "#6b6254", rowHover: "#f3f1ec", track: "#e6e4dd", radius: 14, radiusLG: 24 },
    glass: dark ? { primary: "#ffaa00", link: "#ffc04d", layout: "#120f0c", container: "rgba(41, 34, 28, 0.5)", elevated: "#221d18", border: "rgba(255, 255, 255, 0.12)", border2: "rgba(255, 255, 255, 0.07)", text: "#ece6db", text2: "#b3a99b", rowHover: "rgba(255, 255, 255, 0.05)", track: "rgba(255, 255, 255, 0.08)", radius: 12, radiusLG: 20 } : { primary: "#ffaa00", link: "#9a6300", layout: "#f3f2ee", container: "rgba(255, 255, 255, 0.62)", elevated: "#ffffff", border: "rgba(41, 34, 28, 0.13)", border2: "rgba(41, 34, 28, 0.08)", text: "#29221c", text2: "#5f5649", rowHover: "rgba(255, 252, 245, 0.45)", track: "rgba(41, 34, 28, 0.07)", radius: 12, radiusLG: 20 }
  };
  return T[style];
}
function antTheme(style, dark, ant) {
  const t = antTokens(style, dark);
  return {
    algorithm: dark ? ant.darkAlgorithm : ant.defaultAlgorithm,
    token: {
      colorPrimary: t.primary,
      colorLink: t.link,
      colorLinkHover: t.primary,
      colorWarning: "#e8a33d",
      colorSuccess: "#1c8559",
      colorError: dark ? "#ff6b70" : "#c93136",
      colorTextPlaceholder: dark ? "#9a9388" : "#757067",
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
      controlHeight: 36,
      fontFamily: "'Stack Sans Text', system-ui, -apple-system, 'Segoe UI', sans-serif",
      fontSize: 14,
      boxShadowTertiary: "none"
    },
    components: {
      Card: { paddingLG: 20 },
      Table: { headerBg: "transparent", headerColor: t.text2, rowHoverBg: t.rowHover, borderColor: t.border2 },
      Button: { borderRadius: 999, borderRadiusSM: 999, borderRadiusLG: 999, primaryShadow: "none", defaultShadow: "none" },
      // dark text on amber: base.css
      Segmented: { itemSelectedBg: t.elevated, trackBg: t.track },
      Tabs: { itemSelectedColor: t.text, inkBarColor: t.primary, itemHoverColor: t.text, itemActiveColor: t.text }
    }
  };
}
export {
  MODES,
  STYLES,
  antTheme,
  antTokens,
  applyTheme,
  readTheme,
  saveTheme
};
