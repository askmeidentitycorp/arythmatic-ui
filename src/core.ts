/**
 * `@arythmatic/ui/core`: the theme, the words, the helpers and the Vue components that need neither Ant Design nor
 * vue-router, for apps that have neither. `@arythmatic/ui` has all of this too, plus the rest.
 */
export * from './theme'
export { GLASS_DEFAULTS, GLASS_SELECTOR, syncGlass, type GlassOptions } from './glass'
export { setupTheme, useTheme } from './useTheme'
export { labels } from './labels'
export { provideDirection, provideMessages, useDirection, useLabels } from './locale'
export type { Direction, Labels } from './words'
export * from './format'
export { svgIcon } from './icons'
export { trapFocus } from './focusTrap'

export { default as ArythmaticLogo } from './components/ArythmaticLogo.vue'
export { default as PageHeader } from './components/PageHeader.vue'
export { default as StatCards, type StatCard } from './components/StatCards.vue'
export { default as StatusTabs, type StatusTab } from './components/StatusTabs.vue'
export { default as CardGrid } from './components/CardGrid.vue'
export { default as DistBar } from './components/DistBar.vue'
export { default as EmptyState } from './components/EmptyState.vue'
export { default as StatusPill } from './components/StatusPill.vue'
export { default as PersonAvatar } from './components/PersonAvatar.vue'
export { default as ProgressCell } from './components/ProgressCell.vue'
export { default as MoneyCell } from './components/MoneyCell.vue'
export { default as RelativeTime } from './components/RelativeTime.vue'

// Feedback: none of it needs Ant or the router
export { toast, TOAST_LIMIT, type PromiseMessages, type ToastAction, type ToastItem, type ToastOptions, type ToastTone } from './toast'
export { default as ToastHost } from './components/ToastHost.vue'
export { default as Spinner } from './components/Spinner.vue'
export { default as SkeletonText } from './components/SkeletonText.vue'
export { default as SkeletonTable } from './components/SkeletonTable.vue'
export { default as SkeletonCards } from './components/SkeletonCards.vue'
export { default as SkeletonList } from './components/SkeletonList.vue'
export { default as Banner } from './components/Banner.vue'
