<script setup lang="ts">
import { Button } from 'ant-design-vue'
import { DataTable, EmptyState, ErrorState, PageHeader, PersonCell, ProgressCell, StatCards, StatusPill } from '../src'
const columns = [{ title: 'Name', key: 'name' }]
const retry = () => console.info('retry')
</script>

<template>
  <PageHeader title="States" />
  <h2 class="ary-section">Loading</h2><StatCards loading :stats="[{ label: 'Paid', value: 0 }, { label: 'Overdue', value: 0 }]" /><DataTable loading :data-source="[]" :columns="columns" />
  <h2 class="ary-section">Empty</h2>
  <DataTable :data-source="[]" :columns="columns"><template #empty><EmptyState title="No invoices yet" description="Invoices you send show up here."><Button type="primary">New invoice</Button></EmptyState></template></DataTable>
  <h2 class="ary-section">Error</h2><DataTable error="The server didn't answer. Try again in a minute." error-title="Couldn't load invoices" :columns="columns" @retry="retry" />
  <br /><ErrorState message="This link has expired. Ask for a new one." title="Couldn't open this page" />
  <h2 class="ary-section">Pills</h2>
  <p style="display: flex; gap: 8px; flex-wrap: wrap">
    <StatusPill tone="success">Paid</StatusPill><StatusPill>Draft</StatusPill><StatusPill tone="warn">Pending</StatusPill><StatusPill tone="danger">Failed</StatusPill><StatusPill tone="brand">New</StatusPill>
    <StatusPill color="#7048e8">Qualified</StatusPill><span class="ary-chip">Chip</span><span class="ary-date-chip">24 Dec</span><span class="ary-date-chip late">2 days late</span><span class="ary-date-chip ok">On time</span>
  </p>
  <h2 class="ary-section">Missing values</h2><p><PersonCell /> <ProgressCell label="Progress" /></p>
</template>
