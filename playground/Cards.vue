<script setup lang="ts">
import { message } from 'ant-design-vue'
import { ref } from 'vue'
import { BulkActionBar, CardGrid, DistBar, EntityCard, MoneyCell, PageHeader, PersonCell, ProgressCell } from '../src'
import { chartColors } from '../src/chart'
import { courses, picture } from './data'

const picked = ref<number[]>([])
const pick = (id: number, on: boolean) => { picked.value = on ? [...picked.value, id] : picked.value.filter((x) => x !== id) }
const actions = [{ key: 'edit', label: 'Edit', onClick: () => message.info('Edit') }, { key: 'del', label: 'Delete', danger: true, onClick: () => message.success('Deleted') }]
</script>

<template>
  <PageHeader title="Courses" summary="4 courses, 1 draft" />
  <BulkActionBar :count="picked.length" @clear="picked = []" />
  <CardGrid>
    <EntityCard v-for="c in courses" :key="c.id" :title="c.title" to="/states" :image="c.id === 3 ? picture : null" :tint-key="c.topic" :cover-label="c.topic" selectable
      :status="{ label: c.status, tone: c.status === 'Draft' ? 'neutral' : 'success' }" :meta="c.meta" :actions="actions"
      :selected="picked.includes(c.id)" :selecting="picked.length > 0" @update:selected="pick(c.id, $event)">
      <template #state><ProgressCell :value="c.done" label="Completion" /></template>
      <template #footer><PersonCell :name="c.teacher" /><MoneyCell :amount="c.price" currency="INR" /></template>
    </EntityCard>
  </CardGrid>
  <h2 class="ary-section">Files, and cards without a cover</h2>
  <CardGrid :min="220">
    <EntityCard variant="file" title="Access policy.pdf" file-type="pdf" tint-key="pdf" :meta="['2.4 MB', 'Added yesterday']" to="/states" :actions="actions" />
    <EntityCard variant="file" title="Lab setup.docx" file-type="doc" tint-key="doc" :meta="['310 KB', 'Added 3 days ago']" to="/states" :actions="actions" />
    <EntityCard variant="compact" title="December batch" :status="{ label: 'Running', tone: 'success' }" :meta="['24 people', 'Ends 9 Jan']" to="/states" :actions="actions" />
  </CardGrid>
  <h2 class="ary-section">Parts of a whole</h2>
  <div class="ary-surface" style="padding: 20px; max-width: 560px">
    <DistBar legend label="Seats by plan" :parts="[{ label: 'Pro', value: 46, color: chartColors.light[1]! }, { label: 'Starter', value: 31, color: chartColors.light[0]! }, { label: 'Trial', value: 12, color: chartColors.light[3]! }]" />
  </div>
</template>
