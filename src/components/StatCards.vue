<script setup lang="ts">
/**
 * A row of headline numbers.
 *
 *   <StatCards :stats="[{ label: 'Paid', value: money(1200, 'INR'), trend: { text: '+9%', direction: 'up' } }]" />
 *
 * `direction` is good or bad, not the sign: fewer refunds is `up`.
 */
export interface StatCard {
  label: string
  /** Shown as given: format money and dates first. */
  value: string | number
  hint?: string
  trend?: { text: string; direction: 'up' | 'down' | 'flat' }
}
defineProps<{ stats: StatCard[]; loading?: boolean }>()
</script>

<template>
  <div class="ary-stats" :aria-busy="loading">
    <div v-for="s in stats" :key="s.label" class="ary-surface ary-stats__stat">
      <div class="ary-stats__top">
        <span class="ary-stats__label">{{ s.label }}</span>
        <span v-if="s.trend && !loading" class="ary-delta" :class="s.trend.direction">{{ s.trend.text }}</span>
      </div>
      <span v-if="loading" class="ary-stats__skeleton" aria-hidden="true" />
      <span v-else class="ary-stats__value">{{ s.value }}</span>
      <span v-if="s.hint && !loading" class="ary-muted ary-small">{{ s.hint }}</span>
    </div>
  </div>
</template>
