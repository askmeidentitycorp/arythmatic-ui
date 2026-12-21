<script setup lang="ts">
/**
 * One whole split into parts, instead of a pie: <DistBar label="Seats by plan" :parts="[{ label: 'Pro', value: 46, color: '#2f6fc4' }, …]" />
 * Give each part its own colour (its status colour, or chartColors), so it keeps it as numbers change.
 */
import { computed } from 'vue'
import { distParts, type DistPart } from '../format'

const props = defineProps<{ label: string; parts: DistPart[]; /** The names and shares under the bar; off for a table cell */ legend?: boolean }>()
const shown = computed(() => distParts(props.parts))
</script>

<template>
  <div class="ary-dist">
    <div class="ary-dist__bar" role="img" :aria-label="`${label}: ${shown.map((p) => `${p.label} ${p.share}`).join(', ')}`">
      <span v-for="p in shown" :key="p.label" :style="{ flexGrow: p.value, background: p.color }" :title="`${p.label}: ${p.value} (${p.share})`" />
    </div>
    <ul v-if="legend" class="ary-dist__legend" aria-hidden="true"><li v-for="p in shown" :key="p.label"><i :style="{ background: p.color }" />{{ p.label }} <b>{{ p.share }}</b></li></ul>
  </div>
</template>
