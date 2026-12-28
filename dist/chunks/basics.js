"use client";
import { jsx, Fragment, jsxs } from "react/jsx-runtime";
import * as Dialog from "@radix-ui/react-dialog";
import { useState, useRef, useEffect, useId } from "react";
import { l as logo } from "./logo.js";
import { s as sized, a as svg } from "./svg.js";
import { a as useLabels } from "./theme2.js";
import * as Radix from "@radix-ui/react-tooltip";
const focusVisible = (el) => {
  try {
    return el.matches(":focus-visible");
  } catch {
    return true;
  }
};
function Tooltip({ content, children, side = "top", delay = 400 }) {
  const [open, setOpen] = useState(false);
  const press = useRef(void 0);
  const hide = useRef(void 0);
  useEffect(() => () => {
    clearTimeout(press.current);
    clearTimeout(hide.current);
  }, []);
  const touch = {
    onPointerDown: (e) => {
      if (e.pointerType !== "touch") return;
      clearTimeout(press.current);
      press.current = setTimeout(() => {
        setOpen(true);
        clearTimeout(hide.current);
        hide.current = setTimeout(() => setOpen(false), 1500);
      }, 500);
    },
    onPointerUp: () => clearTimeout(press.current),
    onPointerCancel: () => clearTimeout(press.current),
    // Focus a script put back (after a menu pick or a dialog closing) isn't someone tabbing there: no tooltip.
    // preventDefault makes Radix skip its own focus handler.
    onFocus: (e) => {
      if (!focusVisible(e.currentTarget)) e.preventDefault();
    }
  };
  if (content === null || content === void 0 || content === "") return /* @__PURE__ */ jsx(Fragment, { children });
  return /* @__PURE__ */ jsx(Radix.Provider, { delayDuration: delay, skipDelayDuration: 300, children: /* @__PURE__ */ jsxs(Radix.Root, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsx(Radix.Trigger, { asChild: true, ...touch, children }),
    /* @__PURE__ */ jsx(Radix.Portal, { children: /* @__PURE__ */ jsxs(Radix.Content, { className: "ary-tooltip", side, sideOffset: 6, collisionPadding: 8, children: [
      content,
      /* @__PURE__ */ jsx(Radix.Arrow, { className: "ary-tooltip__arrow", width: 10, height: 5 })
    ] }) })
  ] }) });
}
const cx = (...names) => names.filter(Boolean).join(" ");
const Icon = ({ svg: raw, className }) => /* @__PURE__ */ jsx("span", { className: cx("ary-icon", className), "aria-hidden": true, dangerouslySetInnerHTML: { __html: sized(raw) } });
const Own = ({ name, className }) => /* @__PURE__ */ jsx(Icon, { svg: svg[name], className });
const ArythmaticLogo = ({ mark }) => /* @__PURE__ */ jsx("span", { className: "ary-logo-box", dangerouslySetInnerHTML: { __html: mark ? logo.mark : logo.wordmark } });
function Button({ variant = "default", danger, size, loading, icon, className, disabled, children, type = "button", ...rest }) {
  return /* @__PURE__ */ jsxs("button", { type, className: cx("ary-btn", variant !== "default" && variant, danger && "danger", size === "small" && "small", className), disabled: disabled || loading, "aria-busy": loading || void 0, ...rest, children: [
    loading ? /* @__PURE__ */ jsx("span", { className: "ary-spinner", "aria-hidden": true }) : icon,
    children
  ] });
}
const IconButton = ({ label, icon, className, tooltip, noTooltip, ...rest }) => {
  const button = /* @__PURE__ */ jsx(Button, { variant: "text", className: cx("icon", className), icon, "aria-label": label, ...rest });
  return noTooltip ? button : /* @__PURE__ */ jsx(Tooltip, { content: tooltip ?? label, children: button });
};
function useField({ hint, error }) {
  const id = useId();
  return { id, note: error || hint ? `${id}-note` : void 0 };
}
function FieldBox({ id, note, label, hint, error, children }) {
  return /* @__PURE__ */ jsxs("div", { className: "ary-field", children: [
    /* @__PURE__ */ jsx("label", { htmlFor: id, children: label }),
    children,
    note && /* @__PURE__ */ jsx("span", { id: note, className: error ? "error" : void 0, children: error || hint })
  ] });
}
function TextField({ label, hint, error, className, ...rest }) {
  const f = useField({ hint, error });
  return /* @__PURE__ */ jsx(FieldBox, { ...f, ...{ label, hint, error }, children: /* @__PURE__ */ jsx("input", { id: f.id, className: cx("ary-input", className), "aria-invalid": !!error || void 0, "aria-describedby": f.note, ...rest }) });
}
function TextArea({ label, hint, error, className, ...rest }) {
  const f = useField({ hint, error });
  return /* @__PURE__ */ jsx(FieldBox, { ...f, ...{ label, hint, error }, children: /* @__PURE__ */ jsx("textarea", { id: f.id, rows: 4, className: cx("ary-input", className), "aria-invalid": !!error || void 0, "aria-describedby": f.note, ...rest }) });
}
function SelectField({ label, hint, error, className, ...rest }) {
  const f = useField({ hint, error });
  return /* @__PURE__ */ jsx(FieldBox, { ...f, ...{ label, hint, error }, children: /* @__PURE__ */ jsx("select", { id: f.id, className: cx("ary-input", className), "aria-invalid": !!error || void 0, "aria-describedby": f.note, ...rest }) });
}
const FIRST_FIELD = "[data-first], input:not(:disabled), select:not(:disabled), textarea:not(:disabled)";
function useDialogFocus(initialFocusRef) {
  const before = useRef(null);
  return {
    onOpenAutoFocus(e) {
      e.preventDefault();
      before.current = document.activeElement;
      const box = e.currentTarget;
      (initialFocusRef?.current ?? box.querySelector(FIRST_FIELD) ?? box).focus();
    },
    // Back to whatever was focused, even with no Radix trigger (Radix alone would drop it on <body>).
    onCloseAutoFocus(e) {
      e.preventDefault();
      if (before.current?.isConnected) before.current.focus();
    }
  };
}
const openPopover = (el) => {
  const p = el?.closest("[popover]");
  try {
    return p?.matches(":popover-open") ? p : null;
  } catch {
    return null;
  }
};
function useDialogContent({ labelledBy, ariaLabel, initialFocusRef, closeOnBackdrop = true }) {
  return {
    ...useDialogFocus(initialFocusRef),
    ...labelledBy && { "aria-labelledby": labelledBy },
    ...ariaLabel && { "aria-label": ariaLabel },
    // Toasts sit above dialogs and stay clickable: a press on one (its ✕, its action) is not a press on the dimmed page.
    onPointerDownOutside: (e) => {
      if (!closeOnBackdrop || e.target instanceof Element && e.target.closest(".ary-toasts")) e.preventDefault();
    },
    // Radix takes Escape first (capture, on the document); a Popover open inside the dialog closes before the dialog does.
    onEscapeKeyDown: (e) => {
      const pop = openPopover(document.activeElement);
      if (pop) {
        e.preventDefault();
        pop.hidePopover();
      }
    }
  };
}
const DialogTitles = ({ title, description }) => /* @__PURE__ */ jsxs("div", { className: "ary-dialog__titles", children: [
  title != null && /* @__PURE__ */ jsx(Dialog.Title, { children: title }),
  description != null && /* @__PURE__ */ jsx(Dialog.Description, { className: "ary-dialog__description", children: description })
] });
function Modal({ size = "middle", ...p }) {
  const { open, onClose, title, description, footer, className, children } = p;
  const labels = useLabels();
  return /* @__PURE__ */ jsx(Dialog.Root, { open, onOpenChange: (o) => {
    if (!o) onClose();
  }, children: /* @__PURE__ */ jsxs(Dialog.Portal, { children: [
    /* @__PURE__ */ jsx(Dialog.Overlay, { className: "ary-overlay" }),
    /* @__PURE__ */ jsx(Dialog.Content, { className: cx("ary-modal", size !== "middle" && size, className), ...useDialogContent(p), children: /* @__PURE__ */ jsxs("div", { className: "ary-modal__box", children: [
      /* @__PURE__ */ jsxs("div", { className: cx("ary-modal__head", title == null && "bare"), children: [
        /* @__PURE__ */ jsx(DialogTitles, { title, description }),
        /* @__PURE__ */ jsx(Dialog.Close, { asChild: true, children: /* @__PURE__ */ jsx(IconButton, { label: labels.close, size: "small", icon: /* @__PURE__ */ jsx(Own, { name: "x" }) }) })
      ] }),
      children,
      footer && /* @__PURE__ */ jsx("div", { className: "ary-modal__foot", children: footer })
    ] }) })
  ] }) });
}
function ConfirmDanger({ title, content, okText, onConfirm, onClose }) {
  const [busy, setBusy] = useState(false);
  const labels = useLabels();
  async function go() {
    setBusy(true);
    try {
      await onConfirm();
    } catch (e) {
      console.error(e);
    } finally {
      onClose();
    }
  }
  return /* @__PURE__ */ jsx(Modal, { open: true, title, onClose: () => {
    if (!busy) onClose();
  }, footer: /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Button, { "data-first": true, disabled: busy, onClick: onClose, children: labels.cancel }),
    /* @__PURE__ */ jsx(Button, { variant: "primary", danger: true, loading: busy, onClick: go, children: okText })
  ] }), children: content });
}
function Popover({ trigger, children, side = "bottom", menu }) {
  const id = useId();
  const box = useRef(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!open || !el) return;
    const from = document.querySelector(`[popovertarget="${id}"]`);
    if (!from) return;
    const place = () => {
      const t = from.getBoundingClientRect();
      const rtl = getComputedStyle(from).direction === "rtl";
      const w = el.offsetWidth, h = el.offsetHeight;
      let x = t.left + t.width / 2 > innerWidth / 2 ? t.right - w : t.left;
      let y = side === "top" || side === "bottom" && t.bottom + h + 12 > innerHeight && t.top > h ? t.top - h - 6 : t.bottom + 6;
      if (side === "end") {
        x = rtl ? t.left - w - 8 : t.right + 8;
        y = t.bottom - h;
      }
      el.style.left = `${Math.max(8, Math.min(x, innerWidth - w - 8))}px`;
      el.style.top = `${Math.max(8, Math.min(y, innerHeight - h - 8))}px`;
    };
    place();
    el.querySelector("[role=menuitem]:not(:disabled)")?.focus();
    const close = () => el.hidePopover();
    addEventListener("resize", close);
    addEventListener("scroll", place, { capture: true, passive: true });
    return () => {
      removeEventListener("resize", close);
      removeEventListener("scroll", place, { capture: true });
    };
  }, [open, id, side]);
  function onKeyDown(e) {
    if (!menu || !["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const items = [...box.current.querySelectorAll("[role=menuitem]:not(:disabled)")];
    const i = items.indexOf(document.activeElement);
    const next = e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
    items[next]?.focus();
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    trigger({ popoverTarget: id, "aria-expanded": open, "aria-haspopup": menu ? "menu" : "dialog" }),
    /* @__PURE__ */ jsx("div", { ref: box, id, popover: "auto", className: cx("ary-popover", menu && "menu"), role: menu ? "menu" : void 0, "aria-label": menu, onToggle: (e) => setOpen(e.newState === "open"), onKeyDown, children: open && children(() => box.current?.hidePopover()) })
  ] });
}
const MenuItems = ({ items, close }) => /* @__PURE__ */ jsx(Fragment, { children: items.map((m, i) => /* @__PURE__ */ jsxs(
  "button",
  {
    type: "button",
    role: "menuitem",
    tabIndex: -1,
    disabled: m.disabled,
    title: m.title,
    className: cx("ary-popover__item", m.danger && "danger", m.danger && i > 0 && !items[i - 1].danger && "divided"),
    onClick: () => {
      close();
      m.onClick();
    },
    children: [
      m.icon,
      m.label
    ]
  },
  m.key
)) });
function RowActionsMenu({ actions, label, className }) {
  const [asking, setAsking] = useState(null);
  const items = actions.filter((a) => !a.hidden).sort((a, b) => Number(!!a.danger) - Number(!!b.danger)).map((a) => a.confirm ? { ...a, onClick: () => setAsking(a) } : a);
  if (!items.length) return null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Popover, { menu: label, trigger: (p) => /* @__PURE__ */ jsx(IconButton, { ...p, label, className, icon: /* @__PURE__ */ jsx(Own, { name: "ellipsisVertical" }) }), children: (close) => /* @__PURE__ */ jsx(MenuItems, { items, close }) }),
    asking && /* @__PURE__ */ jsx(ConfirmDanger, { ...asking.confirm, onConfirm: asking.onClick, onClose: () => setAsking(null) })
  ] });
}
export {
  ArythmaticLogo as A,
  Button as B,
  ConfirmDanger as C,
  DialogTitles as D,
  Icon as I,
  MenuItems as M,
  Own as O,
  Popover as P,
  RowActionsMenu as R,
  SelectField as S,
  TextArea as T,
  IconButton as a,
  Modal as b,
  cx as c,
  TextField as d,
  Tooltip as e,
  useDialogContent as u
};
