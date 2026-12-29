import * as RCheckbox from '@radix-ui/react-checkbox'
import * as RRadio from '@radix-ui/react-radio-group'
import * as RSwitch from '@radix-ui/react-switch'
import * as RTabs from '@radix-ui/react-tabs'
import { useId, type ReactNode } from 'react'
import { compactCount } from '../format'
import { cx } from './basics'

// ---- Tabs ----

export interface TabItem {
  value: string
  label: ReactNode
  /** A number after the label; leave out while unknown */
  count?: number
  disabled?: boolean
  /** What shows while this tab is picked */
  content: ReactNode
}
/**
 * Pill tabs over panels: "Details, Activity, Files" on a record.
 *
 *   <Tabs label="Course sections" tabs={[{ value: 'details', label: 'Details', content: <Details /> }, …]} />
 *
 * Arrow keys, Home and End move between tabs. To filter one list ("All 42, Draft 9"), use StatusTabs: it has no panels.
 */
export function Tabs({ label, tabs, value, defaultValue, onValueChange, className }: {
  /** What the tabs are for, read out on the tab list */
  label: string
  tabs: TabItem[]
  /** Controlled: the picked tab… */
  value?: string
  /** …or uncontrolled, starting here (the first tab otherwise) */
  defaultValue?: string
  onValueChange?: (value: string) => void
  className?: string
}) {
  return (
    <RTabs.Root className={cx('ary-tabset', className)} value={value} defaultValue={value === undefined ? (defaultValue ?? tabs[0]?.value) : undefined} onValueChange={onValueChange}>
      <RTabs.List className="ary-tabs ary-tablist" aria-label={label}>
        {tabs.map((t) => (
          <RTabs.Trigger key={t.value} value={t.value} disabled={t.disabled} className="ary-tabs__tab">
            {t.label}{t.count !== undefined && <span className="ary-tabs__n">{compactCount(t.count)}</span>}
          </RTabs.Trigger>
        ))}
      </RTabs.List>
      {tabs.map((t) => <RTabs.Content key={t.value} value={t.value} className="ary-tabs__panel">{t.content}</RTabs.Content>)}
    </RTabs.Root>
  )
}

// ---- Checkbox, Switch, RadioGroup ----

interface ChoiceOwn {
  label: ReactNode
  hint?: ReactNode
  /** What's wrong and how to fix it; turns the control red */
  error?: ReactNode
  disabled?: boolean
  required?: boolean
  /** For a plain form post */
  name?: string
  id?: string
  className?: string
}
function useNote(id: string | undefined, { hint, error }: Pick<ChoiceOwn, 'hint' | 'error'>) {
  const auto = useId()
  const control = id ?? auto
  return { control, note: error || hint ? `${control}-note` : undefined }
}
const Note = ({ id, hint, error }: { id?: string; hint?: ReactNode; error?: ReactNode }) =>
  id ? <span id={id} className={cx('ary-choice__note', !!error && 'error')}>{error || hint}</span> : null

/**
 * A labelled checkbox: <Checkbox label="Email me a copy" checked={copy} onCheckedChange={setCopy} />.
 * `checked="indeterminate"` for a "some of these" box above a list.
 */
export function Checkbox({ label, hint, error, checked, defaultChecked, onCheckedChange, disabled, required, name, value, id, className }: ChoiceOwn & {
  checked?: boolean | 'indeterminate'
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  value?: string
}) {
  const { control, note } = useNote(id, { hint, error })
  return (
    <div className={cx('ary-choice', disabled && 'disabled', className)}>
      <RCheckbox.Root id={control} className="ary-check" checked={checked} defaultChecked={defaultChecked} onCheckedChange={(c) => onCheckedChange?.(c === true)}
        disabled={disabled} required={required} name={name} value={value} aria-invalid={!!error || undefined} aria-describedby={note}>
        <RCheckbox.Indicator className="ary-check__mark" />
      </RCheckbox.Root>
      <label htmlFor={control} className="ary-choice__label">{label}</label>
      <Note id={note} hint={hint} error={error} />
    </div>
  )
}

/** An on/off setting that takes effect at once: <Switch label="Notify me" checked={on} onCheckedChange={setOn} />. In a form saved with a button, use a Checkbox. */
export function Switch({ label, hint, error, checked, defaultChecked, onCheckedChange, disabled, required, name, id, className }: ChoiceOwn & {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
}) {
  const { control, note } = useNote(id, { hint, error })
  return (
    <div className={cx('ary-choice', disabled && 'disabled', className)}>
      <RSwitch.Root id={control} className="ary-switch" checked={checked} defaultChecked={defaultChecked} onCheckedChange={onCheckedChange}
        disabled={disabled} required={required} name={name} aria-invalid={!!error || undefined} aria-describedby={note}>
        <RSwitch.Thumb className="ary-switch__thumb" />
      </RSwitch.Root>
      <label htmlFor={control} className="ary-choice__label">{label}</label>
      <Note id={note} hint={hint} error={error} />
    </div>
  )
}

export interface RadioOption { value: string; label: ReactNode; /** A line under this option */ hint?: ReactNode; disabled?: boolean }
/**
 * One of a few options, all in view: <RadioGroup label="Billing" options={[{ value: 'month', label: 'Monthly' }, …]} value={v} onValueChange={setV} />.
 * More than about six, or short of room: a SelectField.
 */
export function RadioGroup({ label, hint, error, options, value, defaultValue, onValueChange, disabled, required, name, id, orientation = 'vertical', className }: ChoiceOwn & {
  /** The question, read out for the group */
  label: ReactNode
  options: RadioOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  orientation?: 'vertical' | 'horizontal'
}) {
  const { control, note } = useNote(id, { hint, error })
  return (
    <div className={cx('ary-radios', orientation, disabled && 'disabled', className)}>
      <span id={`${control}-label`} className="ary-radios__label">{label}</span>
      <RRadio.Root className="ary-radios__list" value={value} defaultValue={defaultValue} onValueChange={onValueChange} disabled={disabled} required={required} name={name}
        orientation={orientation} aria-labelledby={`${control}-label`} aria-describedby={note} aria-invalid={!!error || undefined}>
        {options.map((o, i) => {
          const item = `${control}-${i}`
          return (
            <div key={o.value} className={cx('ary-choice', (disabled || o.disabled) && 'disabled')}>
              <RRadio.Item id={item} value={o.value} disabled={o.disabled} className="ary-radio" aria-describedby={o.hint ? `${item}-note` : undefined}>
                <RRadio.Indicator className="ary-radio__mark" />
              </RRadio.Item>
              <label htmlFor={item} className="ary-choice__label">{o.label}</label>
              <Note id={o.hint ? `${item}-note` : undefined} hint={o.hint} />
            </div>
          )
        })}
      </RRadio.Root>
      <Note id={note} hint={hint} error={error} />
    </div>
  )
}
