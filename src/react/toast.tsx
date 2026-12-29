import { useEffect, useSyncExternalStore, type FocusEvent } from 'react'
import { closeSvg, toneSvg } from '../feedbackSvg'
import { getServerToastState, getToastState, pauseToasts, resumeToasts, subscribeToasts, toast, toastKeydown, TOAST_LIMIT, type ToastItem } from '../toast'
import { Icon } from './basics'
import { useLabels } from './theme'

/**
 * Where toasts appear: once, in the root layout, inside ThemeProvider. Then call toast() from anywhere (see src/toast.ts).
 *
 *   <ThemeProvider …><AppShell …>{children}</AppShell><ToastHost /></ThemeProvider>
 *
 * Bottom right, bottom centre on phones, three at most. Pointing at them or tabbing into them stops their clocks;
 * Escape closes the newest. Replaces sonner, react-hot-toast and the apps' own toast contexts.
 */
export function ToastHost() {
  const state = useSyncExternalStore(subscribeToasts, getToastState, getServerToastState)
  const labels = useLabels()
  useEffect(() => {
    document.addEventListener('keydown', toastKeydown)
    return () => { document.removeEventListener('keydown', toastKeydown); resumeToasts('hover'); resumeToasts('focus') }
  }, [])
  const act = (t: ToastItem) => { toast.dismiss(t.id); t.action?.onClick() }
  const left = (e: FocusEvent<HTMLElement>) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) resumeToasts('focus') }
  return (
    <section className="ary-toasts" aria-label={labels.notifications} onMouseEnter={() => pauseToasts('hover')} onMouseLeave={() => resumeToasts('hover')} onFocus={() => pauseToasts('focus')} onBlur={left}>
      <ol className="ary-toasts__list">
        {state.items.slice(-TOAST_LIMIT).map((t) => (
          <li key={t.id} className={`ary-toast ${t.tone}`}>
            {t.tone === 'loading'
              ? <span className="ary-toast__icon" aria-hidden><span className="ary-spin sm"><span className="ary-spin__ring" /></span></span>
              : <Icon svg={toneSvg[t.tone]} className="ary-toast__icon" />}
            <div className="ary-toast__text"><strong className="ary-toast__title">{t.message}</strong>{t.description && <span className="ary-toast__desc">{t.description}</span>}</div>
            {t.action && <button type="button" className="ary-btn small ary-toast__action" onClick={() => act(t)}>{t.action.label}</button>}
            <button type="button" className="ary-dismiss" aria-label={labels.dismiss} onClick={() => toast.dismiss(t.id)}><Icon svg={closeSvg} /></button>
          </li>
        ))}
      </ol>
      {/* Read out from here, not from the toasts: a live region must be on the page before its words change. */}
      <div className="ary-sr" role="status" aria-live="polite">{state.polite}</div>
      <div className="ary-sr" role="alert">{state.alert}</div>
    </section>
  )
}
