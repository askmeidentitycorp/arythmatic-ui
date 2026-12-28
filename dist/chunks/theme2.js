"use client";
import { jsxs, jsx } from "react/jsx-runtime";
import { use, useMemo, useState, createContext, useEffect, useLayoutEffect } from "react";
import { s as syncGlass } from "./glass.js";
import { S as STYLES, M as MODES, t as toStyle, r as readTheme, d as applyTheme, e as setAccent, s as saveTheme } from "./theme.js";
import { w as words } from "./words.js";
const labels = { ...words };
const ThemeContext = createContext({ style: "normal", mode: "light", dark: false, set() {
} });
const LinkContext = createContext("a");
const MessagesContext = createContext({});
const DirectionContext = createContext(void 0);
const useTheme = () => use(ThemeContext);
const useLink = () => use(LinkContext);
function useLabels() {
  const given = use(MessagesContext);
  return useMemo(() => ({ ...labels, ...given }), [given]);
}
const useDirection = () => use(DirectionContext);
function MessagesProvider({ messages, children }) {
  const above = use(MessagesContext);
  const merged = useMemo(() => ({ ...above, ...messages }), [above, messages]);
  return /* @__PURE__ */ jsx(MessagesContext, { value: merged, children });
}
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const DEFAULTS = { style: "normal", mode: "light" };
function ThemeProvider({ storageKey, defaults = DEFAULTS, fixed = false, link = "a", children, messages, direction, accent, darkClass, lightClass, themeAttr, styleAttr, normalName }) {
  const [choice, setChoice] = useState(() => ({ style: toStyle(defaults.style) ?? "normal", mode: defaults.mode }));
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
    applyTheme(style, dark, { darkClass, lightClass, themeAttr, styleAttr, normalName });
    syncGlass(style === "glass");
  }, [ready, style, dark, darkClass, lightClass, themeAttr, styleAttr, normalName]);
  useBrowserLayoutEffect(() => {
    if (direction) document.documentElement.dir = direction;
  }, [direction]);
  useBrowserLayoutEffect(() => {
    if (accent !== void 0) setAccent(accent);
  }, [accent]);
  const theme = useMemo(() => ({
    style,
    mode: choice.mode,
    dark,
    set(p) {
      const next = { style: toStyle(p.style) ?? choice.style, mode: p.mode ?? choice.mode };
      setChoice(next);
      saveTheme(storageKey, next);
    }
  }), [choice, style, dark, storageKey]);
  const page = /* @__PURE__ */ jsx(ThemeContext, { value: theme, children: /* @__PURE__ */ jsx(LinkContext, { value: link, children: /* @__PURE__ */ jsx(DirectionContext, { value: direction, children }) }) });
  return /* @__PURE__ */ jsx(MessagesProvider, { messages: messages ?? NO_MESSAGES, children: page });
}
const NO_MESSAGES = {};
function AppearancePicker() {
  const theme = useTheme();
  const labels2 = useLabels();
  return /* @__PURE__ */ jsxs("div", { className: "ary-appearance", children: [
    /* @__PURE__ */ jsx("strong", { className: "ary-appearance__title", children: labels2.appearance }),
    /* @__PURE__ */ jsx("div", { className: "ary-appearance__styles", children: STYLES.map((s) => /* @__PURE__ */ jsxs("button", { type: "button", className: `ary-appearance__card${theme.style === s.value ? " on" : ""}`, "aria-pressed": theme.style === s.value, onClick: () => theme.set({ style: s.value }), children: [
      /* @__PURE__ */ jsxs("span", { className: `ary-appearance__swatch ${s.value} ${theme.dark ? "d" : "l"}`, children: [
        /* @__PURE__ */ jsx("i", {}),
        /* @__PURE__ */ jsx("i", {}),
        /* @__PURE__ */ jsx("i", {})
      ] }),
      labels2[s.value]
    ] }, s.value)) }),
    /* @__PURE__ */ jsx("div", { className: "ary-segmented", role: "group", "aria-label": labels2.appearance, children: MODES.map((m) => /* @__PURE__ */ jsx("button", { type: "button", "aria-pressed": theme.mode === m.value, onClick: () => theme.set({ mode: m.value }), children: labels2[m.value] }, m.value)) })
  ] });
}
export {
  AppearancePicker as A,
  MessagesProvider as M,
  ThemeProvider as T,
  useLabels as a,
  useLink as b,
  useDirection as c,
  labels as l,
  useTheme as u
};
