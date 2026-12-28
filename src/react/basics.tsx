import * as Dialog from '@radix-ui/react-dialog'
import { useEffect, useId, useRef, useState, type ComponentProps, type KeyboardEvent, type ReactNode, type RefObject } from 'react'
import { logo } from '../logo'
import { sized, svg, type SvgName } from '../svg'
import { useLabels } from './theme'
import { Tooltip } from './tooltip'

export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(' ')

/** An SVG string from @arythmatic/icons: <Icon svg={bell} />. Decorative; name the button or link around it. */
export const Icon = ({ svg: raw, className }: { svg: string; className?: string }) => <span className={cx('ary-icon', className)} aria-hidden dangerouslySetInnerHTML={{ __html: sized(raw) }} />
export const Own = ({ name, className }: { name: SvgName; className?: string }) => <Icon svg={svg[name]} className={className} />

/** The wordmark, or the A `mark` where space is tight. As tall as its box. */
export const ArythmaticLogo = ({ mark }: { mark?: boolean }) => <span className="ary-logo-box" dangerouslySetInnerHTML={{ __html: mark ? logo.mark : logo.wordmark }} />

export interface ButtonProps extends ComponentProps<'button'> {
  /** One `primary` per view; `text` for quiet actions */
  variant?: 'default' | 'primary' | 'text'
  danger?: boolean
  size?: 'small' | 'middle'
  loading?: boolean
  icon?: ReactNode
}
export function Button({ variant = 'default', danger, size, loading, icon, className, disabled, children, type = 'button', ...rest }: ButtonProps) {
  return (
    <button type={type} className={cx('ary-btn', variant !== 'default' && variant, danger && 'danger', size === 'small' && 'small', className)} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      {loading ? <span className="ary-spinner" aria-hidden /> : icon}{children}
    </button>
  )
}
/**
 * An icon-only button that can't ship without a name. The name shows as a tooltip on hover, keyboard focus and long press;
 * `tooltip` says something else there, `noTooltip` leaves it out (a toolbar that labels its buttons another way).
 */
export const IconButton = ({ label, icon, className, tooltip, noTooltip, ...rest }: Omit<ButtonProps, 'children' | 'icon'> & { label: string; icon: ReactNode; tooltip?: string; noTooltip?: boolean }) => {
  const button = <Button variant="text" className={cx('icon', className)} icon={icon} aria-label={label} {...rest} />
  return noTooltip ? button : <Tooltip content={tooltip ?? label}>{button}</Tooltip>
}

interface FieldOwn { label: string; hint?: ReactNode; /** What's wrong and how to fix it; turns the field red */ error?: ReactNode }
function useField({ hint, error }: Pick<FieldOwn, 'hint' | 'error'>) {
  const id = useId()
  return { id, note: error || hint ? `${id}-note` : undefined }
}
function FieldBox({ id, note, label, hint, error, children }: FieldOwn & { id: string; note?: string; children: ReactNode }) {
  return <div className="ary-field"><label htmlFor={id}>{label}</label>{children}{note && <span id={note} className={error ? 'error' : undefined}>{error || hint}</span>}</div>
}
/** A labelled input: <TextField label="Email" type="email" error={errors.email} /> */
export function TextField({ label, hint, error, className, ...rest }: FieldOwn & ComponentProps<'input'>) {
  const f = useField({ hint, error })
  return <FieldBox {...f} {...{ label, hint, error }}><input id={f.id} className={cx('ary-input', className)} aria-invalid={!!error || undefined} aria-describedby={f.note} {...rest} /></FieldBox>
}
export function TextArea({ label, hint, error, className, ...rest }: FieldOwn & ComponentProps<'textarea'>) {
  const f = useField({ hint, error })
  return <FieldBox {...f} {...{ label, hint, error }}><textarea id={f.id} rows={4} className={cx('ary-input', className)} aria-invalid={!!error || undefined} aria-describedby={f.note} {...rest} /></FieldBox>
}
/** The browser's own select, with <option>s as children. */
export function SelectField({ label, hint, error, className, ...rest }: FieldOwn & ComponentProps<'select'>) {
  const f = useField({ hint, error })
  return <FieldBox {...f} {...{ label, hint, error }}><select id={f.id} className={cx('ary-input', className)} aria-invalid={!!error || undefined} aria-describedby={f.note} {...rest} /></FieldBox>
}

/** Where focus goes when a Modal or Drawer opens, and back to when it closes. The browser would pick the ✕ first. */
const FIRST_FIELD = '[data-first], input:not(:disabled), select:not(:disabled), textarea:not(:disabled)'
export function useDialogFocus(initialFocusRef?: RefObject<HTMLElement | null>) {
  const before = useRef<HTMLElement | null>(null)
  return {
    onOpenAutoFocus(e: Event) {
      e.preventDefault()
      before.current = document.activeElement as HTMLElement | null
      const box = e.currentTarget as HTMLElement
      ;(initialFocusRef?.current ?? box.querySelector<HTMLElement>(FIRST_FIELD) ?? box).focus()
    },
    // Back to whatever was focused, even with no Radix trigger (Radix alone would drop it on <body>).
    onCloseAutoFocus(e: Event) { e.preventDefault(); if (before.current?.isConnected) before.current.focus() },
  }
}
/** What Modal and Drawer share: how they're named, and how they close. */
export interface DialogProps {
  open: boolean
  onClose: () => void
  /** The heading, and the dialog's name. Leave out only with `labelledBy` or `ariaLabel`. */
  title?: ReactNode
  /** A sentence under the title, read out with it */
  description?: ReactNode
  /** id of your own heading inside, in place of `title` */
  labelledBy?: string
  /** A name for a dialog with no heading, such as a search palette */
  ariaLabel?: string
  /** Gets focus on open, in place of the first field */
  initialFocusRef?: RefObject<HTMLElement | null>
  /** false: a click on the dimmed page doesn't close it (Escape and ✕ still do) */
  closeOnBackdrop?: boolean
  footer?: ReactNode
  className?: string
  children?: ReactNode
}
/** The Radix content props for a DialogProps; the parts are drawn by the caller. */
const openPopover = (el: Element | null) => {
  const p = el?.closest<HTMLElement>('[popover]')
  try { return p?.matches(':popover-open') ? p : null } catch { return null }
}
export function useDialogContent({ labelledBy, ariaLabel, initialFocusRef, closeOnBackdrop = true }: DialogProps) {
  return {
    ...useDialogFocus(initialFocusRef),
    ...(labelledBy && { 'aria-labelledby': labelledBy }),
    ...(ariaLabel && { 'aria-label': ariaLabel }),
    // Toasts sit above dialogs and stay clickable: a press on one (its ✕, its action) is not a press on the dimmed page.
    onPointerDownOutside: (e: Event) => { if (!closeOnBackdrop || (e.target instanceof Element && e.target.closest('.ary-toasts'))) e.preventDefault() },
    // Radix takes Escape first (capture, on the document); a Popover open inside the dialog closes before the dialog does.
    onEscapeKeyDown: (e: globalThis.KeyboardEvent) => { const pop = openPopover(document.activeElement); if (pop) { e.preventDefault(); pop.hidePopover() } },
  }
}
/** The title and description, for Modal and Drawer */
export const DialogTitles = ({ title, description }: Pick<DialogProps, 'title' | 'description'>) => <div className="ary-dialog__titles">
  {title != null && <Dialog.Title>{title}</Dialog.Title>}
  {description != null && <Dialog.Description className="ary-dialog__description">{description}</Dialog.Description>}
</div>

/**
 * A dialog over the page: <Modal open={open} title="Rename" onClose={close} footer={<Button variant="primary">Save</Button>}>…</Modal>.
 * Escape, the ✕ and the dimmed page close it; Tab stays inside; focus starts on the first field (or `initialFocusRef`) and goes back after.
 * Only the top one of several closes on Escape.
 */
export function Modal({ size = 'middle', ...p }: DialogProps & { /** small 400, middle 520, large 720 (px at 16 px text) */ size?: 'small' | 'middle' | 'large' }) {
  const { open, onClose, title, description, footer, className, children } = p
  const labels = useLabels()
  return (
    <Dialog.Root open={open} onOpenChange={(o) => { if (!o) onClose() }}>
      <Dialog.Portal>
        <Dialog.Overlay className="ary-overlay" />
        <Dialog.Content className={cx('ary-modal', size !== 'middle' && size, className)} {...useDialogContent(p)}>
          <div className="ary-modal__box">
            <div className={cx('ary-modal__head', title == null && 'bare')}>
              <DialogTitles title={title} description={description} />
              <Dialog.Close asChild><IconButton label={labels.close} size="small" icon={<Own name="x" />} /></Dialog.Close>
            </div>
            {children}
            {footer && <div className="ary-modal__foot">{footer}</div>}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export interface DangerConfirm { title: string; /** What will happen, in a sentence */ content?: string; /** The verb: "Delete user", never "OK" */ okText: string }
/** Asks before something destructive. Focus starts on Cancel; the button spins until `onConfirm` settles, then it closes. Report errors inside `onConfirm`. */
export function ConfirmDanger({ title, content, okText, onConfirm, onClose }: DangerConfirm & { onConfirm: () => unknown; onClose: () => void }) {
  const [busy, setBusy] = useState(false)
  const labels = useLabels()
  async function go() {
    setBusy(true)
    try { await onConfirm() } catch (e) { console.error(e) } finally { onClose() }
  }
  return (
    <Modal open title={title} onClose={() => { if (!busy) onClose() }} footer={<>
      <Button data-first disabled={busy} onClick={onClose}>{labels.cancel}</Button>
      <Button variant="primary" danger loading={busy} onClick={go}>{okText}</Button>
    </>}>{content}</Modal>
  )
}

/** A button that opens something beside it, over everything else; closes on Escape or a click elsewhere. `children` gets `close`. */
export function Popover({ trigger, children, side = 'bottom', menu }: {
  trigger: (p: { popoverTarget: string; 'aria-expanded': boolean; 'aria-haspopup': 'menu' | 'dialog' }) => ReactNode
  children: (close: () => void) => ReactNode
  side?: 'bottom' | 'top' | 'end'
  menu?: string
}) {
  const id = useId()
  const box = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const el = box.current
    if (!open || !el) return
    const from = document.querySelector(`[popovertarget="${id}"]`)
    if (!from) return
    const place = () => {
      const t = from.getBoundingClientRect()
      const rtl = getComputedStyle(from).direction === 'rtl'
      const w = el.offsetWidth, h = el.offsetHeight
      // Lined up with the trigger's far edge when it sits in the far half of the screen.
      let x = t.left + t.width / 2 > innerWidth / 2 ? t.right - w : t.left
      let y = side === 'top' || (side === 'bottom' && t.bottom + h + 12 > innerHeight && t.top > h) ? t.top - h - 6 : t.bottom + 6
      if (side === 'end') { x = rtl ? t.left - w - 8 : t.right + 8; y = t.bottom - h }
      el.style.left = `${Math.max(8, Math.min(x, innerWidth - w - 8))}px`
      el.style.top = `${Math.max(8, Math.min(y, innerHeight - h - 8))}px`
    }
    place()
    el.querySelector<HTMLElement>('[role=menuitem]:not(:disabled)')?.focus()
    const close = () => el.hidePopover()
    addEventListener('resize', close)
    // It's fixed to the screen: follow the trigger when the page, or a box it's in, scrolls.
    addEventListener('scroll', place, { capture: true, passive: true })
    return () => { removeEventListener('resize', close); removeEventListener('scroll', place, { capture: true }) }
  }, [open, id, side])
  function onKeyDown(e: KeyboardEvent) {
    if (!menu || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return
    e.preventDefault()
    const items = [...box.current!.querySelectorAll<HTMLElement>('[role=menuitem]:not(:disabled)')]
    const i = items.indexOf(document.activeElement as HTMLElement)
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : (i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length
    items[next]?.focus()
  }
  return <>
    {trigger({ popoverTarget: id, 'aria-expanded': open, 'aria-haspopup': menu ? 'menu' : 'dialog' })}
    <div ref={box} id={id} popover="auto" className={cx('ary-popover', menu && 'menu')} role={menu ? 'menu' : undefined} aria-label={menu} onToggle={(e) => setOpen(e.newState === 'open')} onKeyDown={onKeyDown}>
      {open && children(() => box.current?.hidePopover())}
    </div>
  </>
}

export interface MenuItem { key: string; label: string; icon?: ReactNode; danger?: boolean; disabled?: boolean; /** Why it's disabled */ title?: string; onClick: () => unknown }
/** The rows inside a menu Popover. Red ones go behind a divider: list them last. */
export const MenuItems = ({ items, close }: { items: MenuItem[]; close: () => void }) => <>{items.map((m, i) => (
  <button key={m.key} type="button" role="menuitem" tabIndex={-1} disabled={m.disabled} title={m.title} className={cx('ary-popover__item', m.danger && 'danger', m.danger && i > 0 && !items[i - 1]!.danger && 'divided')}
    onClick={() => { close(); m.onClick() }}>{m.icon}{m.label}</button>
))}</>

export interface RowAction extends MenuItem { hidden?: boolean; confirm?: DangerConfirm }
/** The one ⋮ menu for a row or card. Destructive actions go last, in red; one with `confirm` asks first. */
export function RowActionsMenu({ actions, label, className }: { actions: RowAction[]; label: string; className?: string }) {
  const [asking, setAsking] = useState<RowAction | null>(null)
  const items = actions.filter((a) => !a.hidden).sort((a, b) => Number(!!a.danger) - Number(!!b.danger))
    .map((a) => (a.confirm ? { ...a, onClick: () => setAsking(a) } : a))
  if (!items.length) return null
  return <>
    <Popover menu={label} trigger={(p) => <IconButton {...p} label={label} className={className} icon={<Own name="ellipsisVertical" />} />}>{(close) => <MenuItems items={items} close={close} />}</Popover>
    {asking && <ConfirmDanger {...asking.confirm!} onConfirm={asking.onClick} onClose={() => setAsking(null)} />}
  </>
}
