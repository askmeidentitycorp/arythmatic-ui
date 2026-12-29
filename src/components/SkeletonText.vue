<script setup lang="ts">
/**
 * Lines of grey where text will be: <SkeletonText :lines="3" />. The last line is shorter, as a paragraph's is.
 * For a table, cards or a list use their own skeletons, which have their shapes.
 */
import { useLabels } from '../locale'

withDefaults(defineProps<{ lines?: number; label?: string }>(), { lines: 3, label: undefined })
const labels = useLabels()
</script>

<template>
  <div class="ary-skel-text" aria-busy="true">
    <span class="ary-sr">{{ label ?? labels.loading }}</span>
    <i v-for="i in lines" :key="i" class="ary-skel" :style="i === lines && lines > 1 ? { width: '60%' } : undefined" aria-hidden="true" />
  </div>
</template>
