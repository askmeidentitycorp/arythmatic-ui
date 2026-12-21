<script setup lang="ts">
import { Button, message } from 'ant-design-vue'
import { computed, ref } from 'vue'
import { ACTIONS_KEY, actionsColumn, BulkActionBar, DataTable, EmptyState, FilterBar, FilterChip, MoneyCell, PageHeader, PersonCell, ProgressCell, RelativeTime,
  RowActionsMenu, StatCards, StatusPill, StatusTabs, type PillTone } from '../src'

const TONE: Record<string, PillTone> = { Active: 'success', Draft: 'neutral', Overdue: 'danger', Pending: 'warn', New: 'brand' }
const rows = ['Asha Rao', 'Brian Otieno', 'Chen Wei', 'Dara Singh', 'Elena Petrova', 'Farah Khan'].map((name, i) => ({
  id: i, ref: `INV-0000${i + 1}`, name, email: `${name.split(' ')[0]!.toLowerCase()}@example.com`, status: Object.keys(TONE)[i % 5]!,
  progress: (i * 23) % 101, amount: 1200.5 * (i + 1), updated: Date.now() - i * i * 9e7,
}))
const columns = [
  { title: 'Customer', key: 'name', width: 240, fixed: 'left' as const }, { title: 'Reference', key: 'ref', width: 130 }, { title: 'Status', key: 'status', width: 130 },
  { title: 'Progress', key: 'progress', width: 170 }, { title: 'Amount', key: 'amount', width: 130, align: 'right' as const }, { title: 'Updated', key: 'updated', width: 140 }, actionsColumn(),
]
const search = ref('')
const status = ref<string | null>(null)
const selected = ref<(string | number)[]>([1])
const shown = computed(() => rows.filter((r) => r.name.toLowerCase().includes(search.value.toLowerCase()) && (!status.value || r.status === status.value)))
const tabs = [{ value: null, label: 'All', count: rows.length }, ...Object.keys(TONE).map((s) => ({ value: s, label: s, count: rows.filter((r) => r.status === s).length }))]
const options = Object.keys(TONE).map((s) => ({ value: s, label: s }))
</script>

<template>
  <PageHeader title="Customers" summary="6 customers, 1 overdue">
    <template #actions><Button>Export</Button><Button type="primary">New customer</Button></template>
  </PageHeader>
  <StatCards :stats="[
    { label: 'Paid', value: '₹4,82,000', trend: { text: '+9%', direction: 'up' }, hint: 'This month' },
    { label: 'Overdue', value: '₹12,400', trend: { text: '+2', direction: 'down' }, hint: '1 invoice' },
    { label: 'Customers', value: 128, trend: { text: '0', direction: 'flat' } }]" />
  <StatusTabs v-model="status" :tabs="tabs" label="Customer status" />
  <FilterBar v-model:search="search" search-label="Search customers" :active-filters="status ? 1 : 0" @clear="status = null">
    <FilterChip v-model="status" label="Status" :options="options" />
  </FilterBar>
  <BulkActionBar :count="selected.length" @clear="selected = []"><Button size="small">Archive</Button></BulkActionBar>
  <DataTable :data-source="shown" :columns="columns" row-key="id" :row-label="(r) => r.name" :scroll="{ x: 1000 }"
    :row-selection="{ selectedRowKeys: selected, onChange: (k: (string | number)[]) => (selected = k) }">
    <template #bodyCell="{ column, record }">
      <PersonCell v-if="column.key === 'name'" :name="record.name" :sub="record.email" to="/states" />
      <span v-else-if="column.key === 'ref'" class="ary-ref">{{ record.ref }}</span>
      <StatusPill v-else-if="column.key === 'status'" :tone="TONE[record.status]">{{ record.status }}</StatusPill>
      <ProgressCell v-else-if="column.key === 'progress'" :value="record.progress" label="Onboarding" />
      <MoneyCell v-else-if="column.key === 'amount'" :amount="record.amount" currency="INR" />
      <RelativeTime v-else-if="column.key === 'updated'" :value="record.updated" />
      <RowActionsMenu v-else-if="column.key === ACTIONS_KEY" :label="`Actions for ${record.name}`" :actions="[
        { key: 'delete', label: 'Delete', danger: true, onClick: () => message.success('Deleted'), confirm: { title: `Delete ${record.name}?`, content: 'Their invoices are kept.', okText: 'Delete customer' } },
        { key: 'edit', label: 'Edit', onClick: () => message.info('Edit') }]" />
    </template>
    <template #empty><EmptyState title="No customers match" description="Try another name or clear the filters." /></template>
  </DataTable>
</template>
