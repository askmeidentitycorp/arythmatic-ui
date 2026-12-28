import { h } from 'vue'
import { labels } from './labels'

export const ACTIONS_KEY = 'actions'
/** The last DataTable column, for RowActionsMenu: narrow, pinned to the end, its header read out but not shown.
 * DataTable puts its own translated word in the header, so `title` only matters for a plain a-table. */
export const actionsColumn = (width = 56, title: string = labels.actions) => ({
  key: ACTIONS_KEY, title: h('span', { class: 'ary-sr' }, title), width, align: 'center' as const, fixed: 'right' as const,
})
