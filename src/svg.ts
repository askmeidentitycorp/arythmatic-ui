// The icons the components draw themselves, from @arythmatic/icons. Apps pass their own icons in.
import alertTriangle from '@arythmatic/icons/svg/ui/AlertTriangle.svg?raw'
import bold from '@arythmatic/icons/svg/ui/Bold.svg?raw'
import chevronDown from '@arythmatic/icons/svg/ui/ChevronDown.svg?raw'
import ellipsisVertical from '@arythmatic/icons/svg/ui/EllipsisVertical.svg?raw'
import image from '@arythmatic/icons/svg/ui/Image.svg?raw'
import inbox from '@arythmatic/icons/svg/ui/Inbox.svg?raw'
import italic from '@arythmatic/icons/svg/ui/Italic.svg?raw'
import link from '@arythmatic/icons/svg/ui/Link.svg?raw'
import list from '@arythmatic/icons/svg/ui/List.svg?raw'
import listOrdered from '@arythmatic/icons/svg/ui/ListOrdered.svg?raw'
import menu from '@arythmatic/icons/svg/ui/Menu.svg?raw'
import palette from '@arythmatic/icons/svg/ui/Palette.svg?raw'
import panelLeftClose from '@arythmatic/icons/svg/ui/PanelLeftClose.svg?raw'
import panelLeftOpen from '@arythmatic/icons/svg/ui/PanelLeftOpen.svg?raw'
import quote from '@arythmatic/icons/svg/ui/Quote.svg?raw'
import redo from '@arythmatic/icons/svg/ui/Redo.svg?raw'
import refreshCw from '@arythmatic/icons/svg/ui/RefreshCw.svg?raw'
import search from '@arythmatic/icons/svg/ui/Search.svg?raw'
import underline from '@arythmatic/icons/svg/ui/Underline.svg?raw'
import undo from '@arythmatic/icons/svg/ui/Undo.svg?raw'
import x from '@arythmatic/icons/svg/ui/X.svg?raw'

export const svg = { alertTriangle, bold, chevronDown, ellipsisVertical, image, inbox, italic, link, list, listOrdered, menu, palette, panelLeftClose, panelLeftOpen, quote, redo, refreshCw, search, underline, undo, x }
export type SvgName = keyof typeof svg

/** Sized like text: 1em. */
export const sized = (raw: string) => raw.replace('width="24" height="24"', 'width="1em" height="1em"')
