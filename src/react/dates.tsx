/** `@arythmatic/ui/react/dates`: DatePicker and DateRangePicker. Needs `react-day-picker` 9 and `@radix-ui/react-popover`. */
import * as Pop from '@radix-ui/react-popover'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { DayPicker, type ClassNames, type DateRange, type Matcher } from 'react-day-picker'
import { datePattern, formatDay, outOfRange, parseDay, sameDay, startOfDay, weekStart } from '../dates'
import { navSvg } from '../navIcons'
import { cx, Icon, IconButton, Own } from './basics'
import { useLabels } from './theme'

export { datePattern, formatDay, parseDay } from '../dates'

// Our class names in place of react-day-picker's stylesheet: the calendar takes the theme like every other control.
const CLASSES: Partial<ClassNames> = {
  root: 'ary-cal', months: 'ary-cal__months', month: 'ary-cal__month', month_caption: 'ary-cal__caption', caption_label: 'ary-cal__title',
  nav: 'ary-cal__nav', button_previous: 'ary-cal__step', button_next: 'ary-cal__step', chevron: 'ary-cal__chevron',
  month_grid: 'ary-cal__grid', weekdays: 'ary-cal__weekdays', weekday: 'ary-cal__weekday', week: 'ary-cal__week', day: 'ary-cal__day', day_button: 'ary-cal__btn',
  selected: 'selected', today: 'today', outside: 'outside', disabled: 'disabled', hidden: 'hidden', focused: 'focused',
  range_start: 'start', range_middle: 'middle', range_end: 'end',
}

interface FieldProps {
  /** Shown above the field, as TextField's */
  label: string
  hint?: string
  /** What's wrong and how to fix it; turns the field red */
  error?: string
  /** Earliest and latest days that can be picked, both included */
  min?: Date | null
  max?: Date | null
  /** Other days that can't be picked: (d) => d.getDay() === 0 */
  isDisabled?: (day: Date) => boolean
  disabled?: boolean
  required?: boolean
  /** A BCP 47 tag; the reader's own by default */
  locale?: string
  /** Leaves out the ✕ */
  noClear?: boolean
  className?: string
}

function useCalendarText(locale?: string) {
  const labels = useLabels()
  // Gregorian always: the values are Date objects, and the boxes read Gregorian days (fa-IR would show Persian years)
  const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { calendar: 'gregory', ...o })
  return {
    weekStartsOn: weekStart(locale),
    formatters: {
      formatCaption: (d: Date) => fmt({ month: 'long', year: 'numeric' }).format(d),
      formatWeekdayName: (d: Date) => fmt({ weekday: 'narrow' }).format(d),
      formatDay: (d: Date) => fmt({ day: 'numeric' }).format(d),
    },
    labels: {
      labelDayButton: (d: Date) => fmt({ dateStyle: 'full' }).format(d),
      labelWeekday: (d: Date) => fmt({ weekday: 'long' }).format(d),
      labelGrid: (d: Date) => fmt({ month: 'long', year: 'numeric' }).format(d),
      labelNext: () => labels.nextMonth,
      labelPrevious: () => labels.previousMonth,
      labelNav: () => labels.months,
    },
    components: {
      Chevron: ({ orientation }: { orientation?: string }) => <Icon svg={orientation === 'left' ? navSvg.chevronLeft : navSvg.chevronRight} className="ary-flip" />,
    },
  }
}

/** A text box that reads what's typed on Enter or on leaving it; anything it can't read goes back to the date before. */
function DayInput({ id, value, onCommit, locale, min, max, isDisabled, label, describedBy, invalid, disabled, required, onOpen }: {
  id?: string; value: Date | null; onCommit: (d: Date | null) => void; locale?: string; min?: Date | null; max?: Date | null; isDisabled?: (d: Date) => boolean
  label?: string; describedBy?: string; invalid?: boolean; disabled?: boolean; required?: boolean; onOpen: () => void
}) {
  const [text, setText] = useState(() => formatDay(value, locale))
  useEffect(() => setText(formatDay(value, locale)), [value, locale])
  function commit() {
    if (!text.trim()) { if (value) onCommit(null); return }
    const d = parseDay(text, locale)
    if (d && !outOfRange(d, min, max) && !isDisabled?.(d)) { if (!sameDay(d, value)) onCommit(d); setText(formatDay(d, locale)) }
    else setText(formatDay(value, locale))
  }
  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') commit()
    if (e.key === 'ArrowDown' && e.altKey) { e.preventDefault(); onOpen() }
  }
  return (
    <input id={id} className="ary-datefield__input" value={text} placeholder={datePattern(locale)} aria-label={label} aria-describedby={describedBy} aria-invalid={invalid || undefined}
      disabled={disabled} required={required} inputMode="numeric" autoComplete="off" onChange={(e) => setText(e.target.value)} onBlur={commit} onKeyDown={onKeyDown} />
  )
}

function Field({ range, value, onChange, label, hint, error, min, max, isDisabled, disabled, required, locale, noClear, className }: FieldProps & (
  { range?: false; value: Date | null; onChange: (d: Date | null) => void } | { range: true; value: DateRange; onChange: (r: DateRange) => void })) {
  const id = useId()
  const labels = useLabels()
  const note = error || hint ? `${id}-note` : undefined
  const [open, setOpen] = useState(false)
  const picks = useRef(0)
  const firstInput = useRef<HTMLDivElement>(null)
  const cal = useCalendarText(locale)
  const from = range ? value.from ?? null : value
  const to = range ? value.to ?? null : null
  const off: Matcher[] = [...(min ? [{ before: startOfDay(min) }] : []), ...(max ? [{ after: startOfDay(max) }] : []), ...(isDisabled ? [isDisabled] : [])]
  const shown = from ?? (min && startOfDay(new Date()) < startOfDay(min) ? min : max && startOfDay(new Date()) > startOfDay(max) ? max : undefined)
  const setRange = (r: DateRange) => {
    const a = r.from ?? undefined, b = r.to ?? undefined
    ;(onChange as (r: DateRange) => void)(a && b && a > b ? { from: b, to: a } : { from: a, to: b })
  }
  const empty = !from && !to
  const common = { locale, min, max, isDisabled, disabled, invalid: !!error, describedBy: note, onOpen: () => setOpen(true) }
  return (
    <div className={cx('ary-field', className)}>
      <label htmlFor={id}>{label}</label>
      <Pop.Root open={open} onOpenChange={(o) => { picks.current = 0; setOpen(o) }}>
        <Pop.Anchor asChild>
          <div ref={firstInput} className={cx('ary-datefield', !!error && 'invalid', disabled && 'disabled', range && 'range')}>
            {range ? <>
              <DayInput id={id} {...common} label={`${label}, ${labels.startDate}`} required={required} value={from} onCommit={(d) => setRange({ from: d ?? undefined, to: to ?? undefined })} />
              <Icon svg={navSvg.chevronRight} className="ary-datefield__to ary-flip" />
              <DayInput {...common} label={`${label}, ${labels.endDate}`} required={required} value={to} onCommit={(d) => setRange({ from: from ?? undefined, to: d ?? undefined })} />
            </> : <DayInput id={id} {...common} required={required} value={from} onCommit={(d) => (onChange as (d: Date | null) => void)(d)} />}
            {!noClear && !empty && !disabled && (
              <IconButton size="small" className="ary-datefield__clear" label={`${labels.clear}: ${label}`} icon={<Own name="x" />}
                onClick={() => (range ? setRange({ from: undefined, to: undefined }) : (onChange as (d: Date | null) => void)(null))} />
            )}
            <Pop.Trigger asChild>
              <IconButton size="small" className="ary-datefield__open" label={`${labels.chooseDate}: ${label}`} disabled={disabled} icon={<Icon svg={navSvg.calendar} />} />
            </Pop.Trigger>
          </div>
        </Pop.Anchor>
        <Pop.Portal>
          <Pop.Content className="ary-cal-pop" align="start" sideOffset={6} collisionPadding={8} aria-label={`${labels.chooseDate}: ${label}`}
            onOpenAutoFocus={(e) => e.preventDefault()} onCloseAutoFocus={(e) => { e.preventDefault(); firstInput.current?.querySelector('input')?.focus() }}>
            {range ? (
              <DayPicker mode="range" {...cal} classNames={CLASSES} showOutsideDays autoFocus defaultMonth={shown} startMonth={min ?? undefined} endMonth={max ?? undefined} disabled={off}
                selected={{ from: from ?? undefined, to: to ?? undefined }} onSelect={(r) => {
                  picks.current += 1
                  setRange(r ?? { from: undefined, to: undefined })
                  if (picks.current >= 2 && r?.from && r.to) setOpen(false)
                }} />
            ) : (
              <DayPicker mode="single" {...cal} classNames={CLASSES} showOutsideDays autoFocus defaultMonth={shown} startMonth={min ?? undefined} endMonth={max ?? undefined} disabled={off}
                selected={from ?? undefined} onSelect={(d) => { (onChange as (d: Date | null) => void)(d ?? null); setOpen(false) }} />
            )}
          </Pop.Content>
        </Pop.Portal>
      </Pop.Root>
      {note && <span id={note} className={error ? 'error' : undefined}>{error || hint}</span>}
    </div>
  )
}

/**
 * One day, typed or picked from a calendar. The box reads the reader's own order (24/12/2026 or 12/24/2026) and 2026-12-24;
 * Alt+↓ or the calendar button opens the calendar, where the arrow keys, Page Up and Page Down move. Vue apps use Ant's `a-date-picker`.
 *
 *   <DatePicker label="Due date" value={due} onChange={setDue} min={new Date()} hint="Customers see this on the invoice." />
 */
export const DatePicker = (p: FieldProps & { value: Date | null; onChange: (d: Date | null) => void }) => <Field {...p} />

/**
 * A first and last day. Picking in the calendar takes two clicks, start then end; typing works in either box.
 *
 *   <DateRangePicker label="Period" value={period} onChange={setPeriod} max={new Date()} />
 */
export const DateRangePicker = (p: FieldProps & { value: DateRange; onChange: (r: DateRange) => void }) => <Field {...p} range />
export type { DateRange }
