<script setup lang="ts">
/**
 * "All 42, Published 28, Draft 9" above a list.
 *
 *   <StatusTabs v-model="status" label="Course status" :tabs="[{ value: null, label: 'All', count: 42 }, …]" />
 */
import { compactCount } from '../format'

export interface StatusTab {
  /** null for "All" */
  value: string | null
  label: string
  /** Leave out while unknown, rather than showing a misleading 0. */
  count?: number
}
const props = defineProps<{ tabs: StatusTab[]; label: string }>()
const model = defineModel<string | null>({ required: true })

/** Arrow keys, Home and End move between tabs, as in any tab list. */
function onKeydown(e: KeyboardEvent) {
  const last = props.tabs.length - 1
  const i = props.tabs.findIndex((t) => t.value === model.value)
  const forward = getComputedStyle(e.currentTarget as Element).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
  const next = e.key === 'Home' ? 0 : e.key === 'End' ? last
    : e.key === 'ArrowRight' || e.key === 'ArrowLeft' ? (e.key === forward ? (i >= last ? 0 : i + 1) : (i <= 0 ? last : i - 1)) : -1
  if (next < 0 || !props.tabs[next]) return
  e.preventDefault()
  model.value = props.tabs[next].value
  ;(e.currentTarget as Element).querySelectorAll<HTMLElement>('[role=tab]')[next]?.focus()
}
</script>

<template>
  <div class="ary-tabs" role="tablist" :aria-label="label" @keydown="onKeydown">
    <button v-for="(t, i) in tabs" :key="String(t.value)" type="button" role="tab" class="ary-tabs__tab" :aria-selected="t.value === model"
      :tabindex="t.value === model || (i === 0 && !tabs.some((x) => x.value === model)) ? 0 : -1" @click="model = t.value">
      {{ t.label }}<span v-if="t.count !== undefined" class="ary-tabs__n">{{ compactCount(t.count) }}</span>
    </button>
  </div>
</template>
