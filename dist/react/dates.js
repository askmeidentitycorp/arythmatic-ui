"use client";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import * as Pop from "@radix-ui/react-popover";
import { useId, useState, useRef, useEffect } from "react";
import { DayPicker } from "react-day-picker";
import { s as startOfDay, w as weekStart, f as formatDay, d as datePattern, p as parseDay, o as outOfRange, a as sameDay } from "../chunks/dates.js";
import { n as navSvg } from "../chunks/navIcons.js";
import { I as Icon, a as IconButton, O as Own, c as cx } from "../chunks/basics.js";
import { a as useLabels } from "../chunks/theme2.js";
const CLASSES = {
  root: "ary-cal",
  months: "ary-cal__months",
  month: "ary-cal__month",
  month_caption: "ary-cal__caption",
  caption_label: "ary-cal__title",
  nav: "ary-cal__nav",
  button_previous: "ary-cal__step",
  button_next: "ary-cal__step",
  chevron: "ary-cal__chevron",
  month_grid: "ary-cal__grid",
  weekdays: "ary-cal__weekdays",
  weekday: "ary-cal__weekday",
  week: "ary-cal__week",
  day: "ary-cal__day",
  day_button: "ary-cal__btn",
  selected: "selected",
  today: "today",
  outside: "outside",
  disabled: "disabled",
  hidden: "hidden",
  focused: "focused",
  range_start: "start",
  range_middle: "middle",
  range_end: "end"
};
function useCalendarText(locale) {
  const labels = useLabels();
  const fmt = (o) => new Intl.DateTimeFormat(locale, { calendar: "gregory", ...o });
  return {
    weekStartsOn: weekStart(locale),
    formatters: {
      formatCaption: (d) => fmt({ month: "long", year: "numeric" }).format(d),
      formatWeekdayName: (d) => fmt({ weekday: "narrow" }).format(d),
      formatDay: (d) => fmt({ day: "numeric" }).format(d)
    },
    labels: {
      labelDayButton: (d) => fmt({ dateStyle: "full" }).format(d),
      labelWeekday: (d) => fmt({ weekday: "long" }).format(d),
      labelGrid: (d) => fmt({ month: "long", year: "numeric" }).format(d),
      labelNext: () => labels.nextMonth,
      labelPrevious: () => labels.previousMonth,
      labelNav: () => labels.months
    },
    components: {
      Chevron: ({ orientation }) => /* @__PURE__ */ jsx(Icon, { svg: orientation === "left" ? navSvg.chevronLeft : navSvg.chevronRight, className: "ary-flip" })
    }
  };
}
function DayInput({ id, value, onCommit, locale, min, max, isDisabled, label, describedBy, invalid, disabled, required, onOpen }) {
  const [text, setText] = useState(() => formatDay(value, locale));
  useEffect(() => setText(formatDay(value, locale)), [value, locale]);
  function commit() {
    if (!text.trim()) {
      if (value) onCommit(null);
      return;
    }
    const d = parseDay(text, locale);
    if (d && !outOfRange(d, min, max) && !isDisabled?.(d)) {
      if (!sameDay(d, value)) onCommit(d);
      setText(formatDay(d, locale));
    } else setText(formatDay(value, locale));
  }
  function onKeyDown(e) {
    if (e.key === "Enter") commit();
    if (e.key === "ArrowDown" && e.altKey) {
      e.preventDefault();
      onOpen();
    }
  }
  return /* @__PURE__ */ jsx(
    "input",
    {
      id,
      className: "ary-datefield__input",
      value: text,
      placeholder: datePattern(locale),
      "aria-label": label,
      "aria-describedby": describedBy,
      "aria-invalid": invalid || void 0,
      disabled,
      required,
      inputMode: "numeric",
      autoComplete: "off",
      onChange: (e) => setText(e.target.value),
      onBlur: commit,
      onKeyDown
    }
  );
}
function Field({ range, value, onChange, label, hint, error, min, max, isDisabled, disabled, required, locale, noClear, className }) {
  const id = useId();
  const labels = useLabels();
  const note = error || hint ? `${id}-note` : void 0;
  const [open, setOpen] = useState(false);
  const picks = useRef(0);
  const firstInput = useRef(null);
  const cal = useCalendarText(locale);
  const from = range ? value.from ?? null : value;
  const to = range ? value.to ?? null : null;
  const off = [...min ? [{ before: startOfDay(min) }] : [], ...max ? [{ after: startOfDay(max) }] : [], ...isDisabled ? [isDisabled] : []];
  const shown = from ?? (min && startOfDay(/* @__PURE__ */ new Date()) < startOfDay(min) ? min : max && startOfDay(/* @__PURE__ */ new Date()) > startOfDay(max) ? max : void 0);
  const setRange = (r) => {
    const a = r.from ?? void 0, b = r.to ?? void 0;
    onChange(a && b && a > b ? { from: b, to: a } : { from: a, to: b });
  };
  const empty = !from && !to;
  const common = { locale, min, max, isDisabled, disabled, invalid: !!error, describedBy: note, onOpen: () => setOpen(true) };
  return /* @__PURE__ */ jsxs("div", { className: cx("ary-field", className), children: [
    /* @__PURE__ */ jsx("label", { htmlFor: id, children: label }),
    /* @__PURE__ */ jsxs(Pop.Root, { open, onOpenChange: (o) => {
      picks.current = 0;
      setOpen(o);
    }, children: [
      /* @__PURE__ */ jsx(Pop.Anchor, { asChild: true, children: /* @__PURE__ */ jsxs("div", { ref: firstInput, className: cx("ary-datefield", !!error && "invalid", disabled && "disabled", range && "range"), children: [
        range ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(DayInput, { id, ...common, label: `${label}, ${labels.startDate}`, required, value: from, onCommit: (d) => setRange({ from: d ?? void 0, to: to ?? void 0 }) }),
          /* @__PURE__ */ jsx(Icon, { svg: navSvg.chevronRight, className: "ary-datefield__to ary-flip" }),
          /* @__PURE__ */ jsx(DayInput, { ...common, label: `${label}, ${labels.endDate}`, required, value: to, onCommit: (d) => setRange({ from: from ?? void 0, to: d ?? void 0 }) })
        ] }) : /* @__PURE__ */ jsx(DayInput, { id, ...common, required, value: from, onCommit: (d) => onChange(d) }),
        !noClear && !empty && !disabled && /* @__PURE__ */ jsx(
          IconButton,
          {
            size: "small",
            className: "ary-datefield__clear",
            label: `${labels.clear}: ${label}`,
            icon: /* @__PURE__ */ jsx(Own, { name: "x" }),
            onClick: () => range ? setRange({ from: void 0, to: void 0 }) : onChange(null)
          }
        ),
        /* @__PURE__ */ jsx(Pop.Trigger, { asChild: true, children: /* @__PURE__ */ jsx(IconButton, { size: "small", className: "ary-datefield__open", label: `${labels.chooseDate}: ${label}`, disabled, icon: /* @__PURE__ */ jsx(Icon, { svg: navSvg.calendar }) }) })
      ] }) }),
      /* @__PURE__ */ jsx(Pop.Portal, { children: /* @__PURE__ */ jsx(
        Pop.Content,
        {
          className: "ary-cal-pop",
          align: "start",
          sideOffset: 6,
          collisionPadding: 8,
          "aria-label": `${labels.chooseDate}: ${label}`,
          onOpenAutoFocus: (e) => e.preventDefault(),
          onCloseAutoFocus: (e) => {
            e.preventDefault();
            firstInput.current?.querySelector("input")?.focus();
          },
          children: range ? /* @__PURE__ */ jsx(
            DayPicker,
            {
              mode: "range",
              ...cal,
              classNames: CLASSES,
              showOutsideDays: true,
              autoFocus: true,
              defaultMonth: shown,
              startMonth: min ?? void 0,
              endMonth: max ?? void 0,
              disabled: off,
              selected: { from: from ?? void 0, to: to ?? void 0 },
              onSelect: (r) => {
                picks.current += 1;
                setRange(r ?? { from: void 0, to: void 0 });
                if (picks.current >= 2 && r?.from && r.to) setOpen(false);
              }
            }
          ) : /* @__PURE__ */ jsx(
            DayPicker,
            {
              mode: "single",
              ...cal,
              classNames: CLASSES,
              showOutsideDays: true,
              autoFocus: true,
              defaultMonth: shown,
              startMonth: min ?? void 0,
              endMonth: max ?? void 0,
              disabled: off,
              selected: from ?? void 0,
              onSelect: (d) => {
                onChange(d ?? null);
                setOpen(false);
              }
            }
          )
        }
      ) })
    ] }),
    note && /* @__PURE__ */ jsx("span", { id: note, className: error ? "error" : void 0, children: error || hint })
  ] });
}
const DatePicker = (p) => /* @__PURE__ */ jsx(Field, { ...p });
const DateRangePicker = (p) => /* @__PURE__ */ jsx(Field, { ...p, range: true });
export {
  DatePicker,
  DateRangePicker,
  datePattern,
  formatDay,
  parseDay
};
