<script setup lang="ts">
/** A short bar with its percentage: <ProgressCell :value="72" label="Completion" />. "—" when there is no value. */
import { computed } from 'vue'
import { percent } from '../format'

const props = defineProps<{ value?: number | null; label: string }>()
const pct = computed(() => percent(props.value))
</script>

<template>
  <span v-if="pct === null" class="ary-muted">—</span>
  <span v-else class="ary-progress" role="progressbar" :aria-label="label" :aria-valuenow="pct" aria-valuemin="0" aria-valuemax="100">
    <span class="ary-progress__bar"><i :style="{ width: `${pct}%` }" /></span><span class="ary-muted ary-small ary-progress__num">{{ pct }}%</span>
  </span>
</template>
