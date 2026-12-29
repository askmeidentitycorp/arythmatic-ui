import * as Menu from '@radix-ui/react-dropdown-menu'
import { useEffect, useRef, useState, type ReactElement, type ReactNode } from 'react'
import { navSvg } from '../navIcons'
import { ConfirmDanger, cx, Icon, IconButton, Own, type DangerConfirm, type MenuItem } from './basics'

/** One row of a DropdownMenu. Plain rows need only `key`, `label` and `onSelect`. */
export type DropdownItem =
  | { type?: 'item'; key: string; label: ReactNode; icon?: ReactNode; /** Keys shown at the end: ['Ctrl', 'D'] */ shortcut?: string[]; danger?: boolean; disabled?: boolean; /** Why it's disabled */ title?: string; onSelect: () => unknown }
  | { type: 'checkbox'; key: string; label: ReactNode; checked: boolean; onCheckedChange: (checked: boolean) => void; disabled?: boolean }
  | { type: 'separator'; key?: string }
  | { type: 'group'; key: string; /** Heading over the rows */ label?: string; items: DropdownItem[] }
  | { type: 'submenu'; key: string; label: ReactNode; icon?: ReactNode; disabled?: boolean; items: DropdownItem[] }

const Keys = ({ keys }: { keys?: string[] }) => keys?.length ? <span className="ary-menu__keys" aria-hidden>{keys.map((k) => <kbd key={k}>{k}</kbd>)}</span> : null

function Rows({ items }: { items: DropdownItem[] }) {
  return <>{items.map((m, i) => {
    switch (m.type) {
      case 'separator': return <Menu.Separator key={m.key ?? `sep${i}`} className="ary-menu__sep" />
      case 'group': return (
        <Menu.Group key={m.key} className="ary-menu__group">
          {m.label && <Menu.Label className="ary-menu__label">{m.label}</Menu.Label>}
          <Rows items={m.items} />
        </Menu.Group>
      )
      case 'checkbox': return (
        <Menu.CheckboxItem key={m.key} className="ary-menu__item" checked={m.checked} disabled={m.disabled} onCheckedChange={(v) => m.onCheckedChange(v === true)} onSelect={(e) => e.preventDefault()}>
          <span className="ary-menu__tick"><Menu.ItemIndicator><Icon svg={navSvg.check} /></Menu.ItemIndicator></span>{m.label}
        </Menu.CheckboxItem>
      )
      case 'submenu': return (
        <Menu.Sub key={m.key}>
          <Menu.SubTrigger className="ary-menu__item" disabled={m.disabled}>{m.icon}{m.label}<Icon svg={navSvg.chevronRight} className="ary-menu__more ary-flip" /></Menu.SubTrigger>
          <Menu.Portal><Menu.SubContent className="ary-menu" sideOffset={4} alignOffset={-6} collisionPadding={8}><Rows items={m.items} /></Menu.SubContent></Menu.Portal>
        </Menu.Sub>
      )
      default: return (
        <Menu.Item key={m.key} className={cx('ary-menu__item', m.danger && 'danger')} disabled={m.disabled} title={m.title} onSelect={() => { m.onSelect() }}>
          {m.icon}<span className="ary-menu__text">{m.label}</span><Keys keys={m.shortcut} />
        </Menu.Item>
      )
    }
  })}</>
}

/**
 * A menu of actions under a button, on Radix: arrow keys, typing a letter, Home and End, submenus to the side, Escape.
 * Checkbox rows stay open when ticked. Destructive rows go last, behind a separator.
 *
 *   <DropdownMenu trigger={<Button>Sort</Button>} items={[
 *     { type: 'group', key: 'view', label: 'Show', items: [{ type: 'checkbox', key: 'archived', label: 'Archived', checked, onCheckedChange: setChecked }] },
 *     { type: 'separator' },
 *     { key: 'export', label: 'Export', shortcut: ['Ctrl', 'E'], onSelect: exportAll },
 *   ]} />
 */
export function DropdownMenu({ trigger, items, align = 'start', side = 'bottom', open, onOpenChange, label }: {
  /** One element that takes a ref: a Button or IconButton */
  trigger: ReactElement; items: DropdownItem[]; align?: 'start' | 'center' | 'end'; side?: 'top' | 'bottom'
  open?: boolean; onOpenChange?: (open: boolean) => void
  /** Names the menu when the button's own name doesn't fit */
  label?: string
}) {
  return (
    <Menu.Root modal={false} open={open} onOpenChange={onOpenChange}>
      <Menu.Trigger asChild>{trigger}</Menu.Trigger>
      <Menu.Portal>
        <Menu.Content className="ary-menu" align={align} side={side} sideOffset={6} collisionPadding={8} aria-label={label}>
          <Rows items={items} />
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  )
}

export interface RowAction extends MenuItem { hidden?: boolean; confirm?: DangerConfirm }
/** The one ⋮ menu for a row or card. Destructive actions go last, in red; one with `confirm` asks first. */
export function RowActionsMenu({ actions, label, className }: { actions: RowAction[]; label: string; className?: string }) {
  const [asking, setAsking] = useState<RowAction | null>(null)
  const button = useRef<HTMLButtonElement>(null)
  const asked = useRef(false)
  // The question opened from a menu row that is gone now: back to the ⋮ when it closes.
  useEffect(() => { if (asking) asked.current = true; else if (asked.current) { asked.current = false; button.current?.focus() } }, [asking])
  const shown = actions.filter((a) => !a.hidden).sort((a, b) => Number(!!a.danger) - Number(!!b.danger))
  if (!shown.length) return null
  const items = shown.flatMap((a, i): DropdownItem[] => {
    const row: DropdownItem = { key: a.key, label: a.label, icon: a.icon, danger: a.danger, disabled: a.disabled, title: a.title, onSelect: () => (a.confirm ? setAsking(a) : a.onClick()) }
    return a.danger && i > 0 && !shown[i - 1]!.danger ? [{ type: 'separator', key: `sep-${a.key}` }, row] : [row]
  })
  return <>
    <DropdownMenu align="end" label={label} items={items} trigger={<IconButton ref={button} label={label} className={className} icon={<Own name="ellipsisVertical" />} />} />
    {asking && <ConfirmDanger {...asking.confirm!} onConfirm={asking.onClick} onClose={() => setAsking(null)} />}
  </>
}
