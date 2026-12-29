/**
 * `@arythmatic/ui`: the Vue components. Styles: `@arythmatic/ui/style.css`.
 * Everything in `@arythmatic/ui/core` (no Ant Design, no vue-router) and `@arythmatic/ui/shell`, plus the components built on Ant.
 */
export * from './core'
export * from './shell'
export { confirmDanger, type DangerConfirm } from './confirmDanger'
export { ACTIONS_KEY, actionsColumn } from './columns'

export { default as ThemeProvider } from './components/ThemeProvider.vue'
export { default as AppearancePicker } from './components/AppearancePicker.vue'
export { default as FilterBar } from './components/FilterBar.vue'
export { default as FilterChip, type FilterOption } from './components/FilterChip.vue'
export { default as BulkActionBar } from './components/BulkActionBar.vue'
export { default as DataTable } from './components/DataTable.vue'
export { default as EntityCard } from './components/EntityCard.vue'
export { default as ErrorState } from './components/ErrorState.vue'
export { default as PersonCell } from './components/PersonCell.vue'
export { default as IconButton } from './components/IconButton.vue'
export { default as RowActionsMenu, type RowAction } from './components/RowActionsMenu.vue'

// feedback
export { toast, TOAST_LIMIT, type PromiseMessages, type ToastAction, type ToastItem, type ToastOptions, type ToastTone } from './toast'
export type { FeedbackTone } from './feedbackSvg'
export { default as ToastHost } from './components/ToastHost.vue'
export { default as Spinner } from './components/Spinner.vue'
export { default as SkeletonText } from './components/SkeletonText.vue'
export { default as SkeletonTable } from './components/SkeletonTable.vue'
export { default as SkeletonCards } from './components/SkeletonCards.vue'
export { default as SkeletonList } from './components/SkeletonList.vue'
export { default as Banner } from './components/Banner.vue'
// overlays and forms
export { default as Field, type FieldAttrs } from './components/Field.vue'
export { default as SelectField } from './components/SelectField.vue'
export { default as Drawer } from './components/Drawer.vue'
// navigation and data
export { default as CommandPalette } from './components/CommandPalette.vue'
export { groupCommands, hotkeyKeys, hotkeyMatches, type CommandGroup } from './commands'
/** A command for the Vue CommandPalette: its `icon` is a component, e.g. svgIcon(raw). */
export type Command = import('./commands').Command<import('vue').Component>
export { clampPage, pageCount, pageItems, rangeText } from './paging'
export { datePattern, formatDay, parseDay } from './dates'
export { fixAnt, watchAnt } from './antA11y'
