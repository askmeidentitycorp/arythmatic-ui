import { h, type FunctionalComponent } from 'vue'
import { sized, svg } from './svg'

/**
 * An SVG from @arythmatic/icons as a component. The anticon span makes Ant buttons, menus and inputs lay it out like their own.
 * Trusted SVG only: the string goes into innerHTML as it is, so never pass user content.
 */
export function svgIcon(raw: string): FunctionalComponent {
  const innerHTML = sized(raw)
  return () => h('span', { class: 'anticon ary-icon', 'aria-hidden': 'true', innerHTML })
}

export const IconAlert = svgIcon(svg.alertTriangle)
export const IconChevronDown = svgIcon(svg.chevronDown)
export const IconEllipsis = svgIcon(svg.ellipsisVertical)
export const IconInbox = svgIcon(svg.inbox)
export const IconMenu = svgIcon(svg.menu)
export const IconPalette = svgIcon(svg.palette)
export const IconPanelClose = svgIcon(svg.panelLeftClose)
export const IconPanelOpen = svgIcon(svg.panelLeftOpen)
export const IconRefresh = svgIcon(svg.refreshCw)
export const IconSearch = svgIcon(svg.search)
export const IconX = svgIcon(svg.x)
