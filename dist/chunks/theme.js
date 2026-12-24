"use client";
import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useMemo, use, useEffect, useLayoutEffect, createContext } from "react";
import { s as syncGlass } from "./glass.js";
import { STYLES, MODES, readTheme, applyTheme, saveTheme } from "../theme.js";
import { w as words } from "./words.js";
const labels = { ...words };
const ThemeContext = createContext({ style: "normal", mode: "light", dark: false, set() {
} });
const LinkContext = createContext("a");
const useTheme = () => use(ThemeContext);
const useLink = () => use(LinkContext);
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const DEFAULTS = { style: "normal", mode: "light" };
function ThemeProvider({ storageKey, defaults = DEFAULTS, fixed = false, link = "a", children }) {
  const [choice, setChoice] = useState(defaults);
  const [systemDark, setSystemDark] = useState(false);
  const [ready, setReady] = useState(false);
  useBrowserLayoutEffect(() => {
    setChoice(readTheme(storageKey, defaults));
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setSystemDark(mq.matches);
    setReady(true);
    const follow = (e) => setSystemDark(e.matches);
    mq.addEventListener("change", follow);
    return () => mq.removeEventListener("change", follow);
  }, [storageKey]);
  const style = fixed ? "normal" : choice.style;
  const dark = !fixed && (choice.mode === "system" ? systemDark : choice.mode === "dark");
  useBrowserLayoutEffect(() => {
    if (!ready) return;
    applyTheme(style, dark);
    syncGlass(style === "glass");
  }, [ready, style, dark]);
  const theme = useMemo(() => ({
    style,
    mode: choice.mode,
    dark,
    set(p) {
      const next = { ...choice, ...p };
      setChoice(next);
      saveTheme(storageKey, next);
    }
  }), [choice, style, dark, storageKey]);
  return /* @__PURE__ */ jsx(ThemeContext, { value: theme, children: /* @__PURE__ */ jsx(LinkContext, { value: link, children }) });
}
function AppearancePicker() {
  const theme = useTheme();
  return /* @__PURE__ */ jsxs("div", { className: "ary-appearance", children: [
    /* @__PURE__ */ jsx("strong", { className: "ary-appearance__title", children: labels.appearance }),
    /* @__PURE__ */ jsx("div", { className: "ary-appearance__styles", children: STYLES.map((s) => /* @__PURE__ */ jsxs("button", { type: "button", className: `ary-appearance__card${theme.style === s.value ? " on" : ""}`, "aria-pressed": theme.style === s.value, onClick: () => theme.set({ style: s.value }), children: [
      /* @__PURE__ */ jsxs("span", { className: `ary-appearance__swatch ${s.value} ${theme.dark ? "d" : "l"}`, children: [
        /* @__PURE__ */ jsx("i", {}),
        /* @__PURE__ */ jsx("i", {}),
        /* @__PURE__ */ jsx("i", {})
      ] }),
      labels[s.value]
    ] }, s.value)) }),
    /* @__PURE__ */ jsx("div", { className: "ary-segmented", role: "group", "aria-label": labels.appearance, children: MODES.map((m) => /* @__PURE__ */ jsx("button", { type: "button", "aria-pressed": theme.mode === m.value, onClick: () => theme.set({ mode: m.value }), children: labels[m.value] }, m.value)) })
  ] });
}
export {
  AppearancePicker as A,
  ThemeProvider as T,
  useLink as a,
  labels as l,
  useTheme as u
};
