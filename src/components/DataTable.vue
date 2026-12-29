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
import { computed, h, ref, useAttrs, useSlots, watch } from 'vue'
import { ACTIONS_KEY } from '../columns'
import { useLabels } from '../locale'
import EmptyState from './EmptyState.vue'
import ErrorState from './ErrorState.vue'
import SkeletonTable from './SkeletonTable.vue'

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
// The skeleton has as many columns as the table will, up to six
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const skeletonColumns = computed(() => Math.min(6, Math.max(1, ((attrs.columns as any[] | undefined)?.length ?? 4))))
// The actions column's hidden header in this provider's words (actionsColumn() only knows the global ones)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const columns = computed(() => (attrs.columns as any[] | undefined)?.map((c) => (c?.key === ACTIONS_KEY ? { ...c, title: h('span', { class: 'ary-sr' }, labels.actions) } : c)))
const passed = computed(() => Object.keys(slots).filter((n) => n !== 'empty'))

// Ant puts aria-checked="mixed" on the native Select all checkbox, which must not carry it (axe: aria-conditional-attr).
// The native indeterminate state says "mixed" to screen readers instead; Ant's own class on the box says when.
const box = ref<HTMLElement>()
function nativeMixed(root: ParentNode) {
  for (const el of root.querySelectorAll<HTMLInputElement>('input.ant-checkbox-input')) {
    el.removeAttribute('aria-checked')
    const mixed = !!el.closest('.ant-checkbox-indeterminate')
    if (el.indeterminate !== mixed) el.indeterminate = mixed
  }
}
// The box comes and goes with the error state, so watch it rather than mount once.
watch(box, (el, _, onCleanup) => {
  if (!el) return
  nativeMixed(el)
  const watcher = new MutationObserver(() => nativeMixed(el))
  watcher.observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-checked', 'class'] })
  onCleanup(() => watcher.disconnect())
}, { flush: 'post' })
</script>

<template>
  <ErrorState v-if="error" :title="errorTitle" :message="error" :retrying="loading" :on-retry="onRetry" />
  <SkeletonTable v-else-if="none && loading" :columns="skeletonColumns" />
  <div v-else ref="box" class="ary-surface ary-table">
    <slot v-if="none" name="empty"><EmptyState :title="labels.nothingHere" /></slot>
    <Table v-else :pagination="false" v-bind="$attrs" :columns="columns" :row-selection="selection" :data-source="dataSource" :loading="loading">
      <template v-for="n in passed" :key="n" #[n]="scope"><slot :name="n" v-bind="scope ?? {}" /></template>
    </Table>
  </div>
</template>
