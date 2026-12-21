import { h } from 'vue'
import { labels } from './labels'

export const ACTIONS_KEY = 'actions'
/** The last DataTable column, for RowActionsMenu: narrow, pinned to the end, its header read out but not shown. */
export const actionsColumn = (width = 56) => ({
  key: ACTIONS_KEY, title: h('span', { class: 'ary-sr' }, labels.actions), width, align: 'center' as const, fixed: 'right' as const,
})
