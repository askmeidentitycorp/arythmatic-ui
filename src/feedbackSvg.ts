// The icons Toast, Alert and Banner draw for each tone, from @arythmatic/icons. Kept apart from svg.ts so the two grow separately.
import alertCircle from '@arythmatic/icons/svg/ui/AlertCircle.svg?raw'
import checkCircle from '@arythmatic/icons/svg/ui/CheckCircle2.svg?raw'
import info from '@arythmatic/icons/svg/ui/Info.svg?raw'
import { sized, svg } from './svg'

export type FeedbackTone = 'info' | 'success' | 'warning' | 'error'
/** Sized like text (1em), ready for innerHTML. */
export const toneSvg: Record<FeedbackTone, string> = { info: sized(info), success: sized(checkCircle), warning: sized(svg.alertTriangle), error: sized(alertCircle) }
export const closeSvg = sized(svg.x)
