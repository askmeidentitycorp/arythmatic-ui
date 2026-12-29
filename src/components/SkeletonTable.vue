<script setup lang="ts">
/**
 * A table on its way, shaped like DataTable: a header, then rows with a person or name first.
 * DataTable shows it on its own for the first load; use it alone where a table's data comes later.
 *
 *   <SkeletonTable :rows="8" :columns="5" />
 */
import { useLabels } from '../locale'

withDefaults(defineProps<{ rows?: number; columns?: number; label?: string }>(), { rows: 6, columns: 4, label: undefined })
// Cells of different widths read as a table, not stripes.
const WIDTHS = ['70%', '45%', '55%', '35%', '60%']
const labels = useLabels()
</script>

<template>
  <div class="ary-surface ary-table ary-skel-table" aria-busy="true">
    <span class="ary-sr">{{ label ?? labels.loading }}</span>
    <div class="ary-skel-table__row head" aria-hidden="true">
      <span v-for="c in columns" :key="c" class="ary-skel-table__cell"><i class="ary-skel" style="width: 40%" /></span>
    </div>
    <div v-for="r in rows" :key="r" class="ary-skel-table__row" aria-hidden="true">
      <span v-for="c in columns" :key="c" class="ary-skel-table__cell">
        <i v-if="c === 1" class="ary-skel round" />
        <i class="ary-skel" :style="{ width: WIDTHS[(r + c) % WIDTHS.length] }" />
      </span>
    </div>
  </div>
</template>
