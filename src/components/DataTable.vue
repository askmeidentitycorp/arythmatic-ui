<script setup lang="ts">
/**
 * The one table look, with its loading, empty and error states. Every a-table prop, event and slot passes through.
 *
 *   <DataTable :data-source="rows" :columns="columns" row-key="id" :loading="loading" :error="error" @retry="load" :scroll="{ x: 960 }">
 *     <template #bodyCell="{ column, record }">
 *       <StatusPill v-if="column.key === 'status'" tone="success">Paid</StatusPill>
 *       <RowActionsMenu v-else-if="column.key === ACTIONS_KEY" :label="`Actions for ${record.name}`" :actions="…" />
 *     </template>
 *     <template #empty><EmptyState title="No payments yet" /></template>
 *   </DataTable>
 *
 * Skeleton rows show only for the first load; later ones keep the rows, dimmed. Pagination is off unless you pass it.
 */
import { Table } from 'ant-design-vue'
import { computed, h, useAttrs, useSlots } from 'vue'
import { ACTIONS_KEY } from '../columns'
import { useLabels } from '../locale'
import EmptyState from './EmptyState.vue'
import ErrorState from './ErrorState.vue'

const labels = useLabels()

defineOptions({ inheritAttrs: false })
const props = defineProps<{
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dataSource?: any[]
  loading?: boolean
  /** What went wrong, in words; replaces the table. */
  error?: string | null
  errorTitle?: string
  onRetry?: () => void
  /** With `row-selection`: names a row's checkbox for screen readers, (r) => r.name */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  rowLabel?: (record: any) => string
}>()
// eslint-disable-next-line @typescript-eslint/no-explicit-any
defineSlots<{ empty?(): any; [name: string]: ((scope: any) => any) | undefined }>()
const slots = useSlots()
const none = computed(() => !props.dataSource?.length)
const attrs = useAttrs()
const selection = computed(() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const own = (attrs.rowSelection ?? attrs['row-selection']) as any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return own && { ...own, getCheckboxProps: (r: any) => ({ 'aria-label': `${labels.select} ${props.rowLabel?.(r) ?? ''}`.trim(), ...own.getCheckboxProps?.(r) }) }
})
// The actions column's hidden header in this provider's words (actionsColumn() only knows the global ones)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const columns = computed(() => (attrs.columns as any[] | undefined)?.map((c) => (c?.key === ACTIONS_KEY ? { ...c, title: h('span', { class: 'ary-sr' }, labels.actions) } : c)))
const passed = computed(() => Object.keys(slots).filter((n) => n !== 'empty'))
</script>

<template>
  <ErrorState v-if="error" :title="errorTitle" :message="error" :retrying="loading" :on-retry="onRetry" />
  <div v-else class="ary-surface ary-table">
    <div v-if="none && loading" aria-busy="true">
      <span class="ary-sr">{{ labels.loading }}</span>
      <div v-for="i in 6" :key="i" class="ary-table__skeleton" aria-hidden="true"><i style="width: 32%" /><i style="width: 18%" /><i style="width: 14%" /></div>
    </div>
    <slot v-else-if="none" name="empty"><EmptyState :title="labels.nothingHere" /></slot>
    <Table v-else :pagination="false" v-bind="$attrs" :columns="columns" :row-selection="selection" :data-source="dataSource" :loading="loading">
      <template v-for="n in passed" :key="n" #[n]="scope"><slot :name="n" v-bind="scope ?? {}" /></template>
    </Table>
  </div>
</template>
