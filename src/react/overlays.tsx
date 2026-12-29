import * as Dialog from '@radix-ui/react-dialog'
import { cx, DialogTitles, IconButton, Own, useDialogContent, type DialogProps } from './basics'
import { useLabels } from './theme'

export interface DrawerProps extends DialogProps {
  /** Where it slides in from. `bottom` is a sheet. */
  side?: 'right' | 'left' | 'bottom'
  /** Width from the side: small 360, middle 480, large 720 (px at 16 px text). Never wider than the screen. */
  size?: 'small' | 'middle' | 'large'
  /** On phones a side drawer becomes a bottom sheet, easier to reach; false keeps it at the side */
  phoneSheet?: boolean
}

/**
 * A panel over the page from one side: a record's details, a filter set, a short form beside the list it changes.
 *
 *   <Drawer open={open} onClose={close} title="Edit customer" footer={<><Button onClick={close}>Cancel</Button><Button variant="primary">Save</Button></>}>…</Drawer>
 *
 * Like Modal: a named dialog, Tab stays inside, Escape, the ✕ and the dimmed page close it, focus goes back after.
 * For a question that needs an answer before going on, use Modal; for the app's own navigation, AppShell already has one.
 */
export function Drawer({ side = 'right', size = 'middle', phoneSheet = true, ...p }: DrawerProps) {
  const { open, onClose, title, description, footer, className, children } = p
  const labels = useLabels()
  return (
    <Dialog.Root open={open} onOpenChange={(o) => { if (!o) onClose() }}>
      <Dialog.Portal>
        <Dialog.Overlay className="ary-overlay" />
        <Dialog.Content className={cx('ary-drawer', side, size, phoneSheet && side !== 'bottom' && 'phone-sheet', className)} {...useDialogContent(p)}>
          <div className="ary-drawer__head">
            <DialogTitles title={title} description={description} />
            <Dialog.Close asChild><IconButton label={labels.close} size="small" icon={<Own name="x" />} /></Dialog.Close>
          </div>
          <div className="ary-drawer__body">{children}</div>
          {footer && <div className="ary-drawer__foot">{footer}</div>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
