import * as Radix from '@radix-ui/react-tooltip'
import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Focus the keyboard put there, not a script handing it back (after a menu pick or a dialog closes). */
const focusVisible = (el: Element) => { try { return el.matches(':focus-visible') } catch { return true } }

/**
 * A few words about the thing under the pointer or keyboard focus: what an icon button does, the full text of a cut-off name.
 *
 *   <Tooltip content="Archive"><button …/></Tooltip>      the child must take a ref and props (a DOM element or a component that passes them on)
 *
 * Opens after 400 ms on hover, at once on keyboard focus, on a long press on touch screens; Escape closes it.
 * Never put the only copy of something in a tooltip: phones rarely see it. IconButton already has one.
 */
export function Tooltip({ content, children, side = 'top', delay = 400 }: { content: ReactNode; children: ReactNode; side?: 'top' | 'bottom' | 'left' | 'right'; delay?: number }) {
  const [open, setOpen] = useState(false)
  const press = useRef<ReturnType<typeof setTimeout>>(undefined)
  const hide = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => { clearTimeout(press.current); clearTimeout(hide.current) }, [])
  // Radix leaves touch out; a long press shows it for a moment, as on a phone's own icons.
  const touch = {
    onPointerDown: (e: React.PointerEvent) => {
      if (e.pointerType !== 'touch') return
      clearTimeout(press.current)
      press.current = setTimeout(() => {
        setOpen(true)
        clearTimeout(hide.current)
        hide.current = setTimeout(() => setOpen(false), 1500)
      }, 500)
    },
    onPointerUp: () => clearTimeout(press.current),
    onPointerCancel: () => clearTimeout(press.current),
    // Focus a script put back (after a menu pick or a dialog closing) isn't someone tabbing there: no tooltip.
    // preventDefault makes Radix skip its own focus handler.
    onFocus: (e: React.FocusEvent<HTMLElement>) => { if (!focusVisible(e.currentTarget)) e.preventDefault() },
  }
  if (content === null || content === undefined || content === '') return <>{children}</>
  return (
    <Radix.Provider delayDuration={delay} skipDelayDuration={300}>
      <Radix.Root open={open} onOpenChange={setOpen}>
        <Radix.Trigger asChild {...touch}>{children}</Radix.Trigger>
        <Radix.Portal>
          <Radix.Content className="ary-tooltip" side={side} sideOffset={6} collisionPadding={8}>
            {content}
            <Radix.Arrow className="ary-tooltip__arrow" width={10} height={5} />
          </Radix.Content>
        </Radix.Portal>
      </Radix.Root>
    </Radix.Provider>
  )
}
