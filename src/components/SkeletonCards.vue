<script setup lang="ts">
/**
 * A grid of cards on its way, shaped like CardGrid and EntityCard: a cover, a title, a line of facts, a footer.
 *
 *   <SkeletonCards v-if="loading && !courses.length" :count="6" />
 *   <CardGrid v-else>…</CardGrid>
 *
 * `variant` matches the cards that will come: `cover` (default) or `compact` (no cover). Give the same `min` as the CardGrid.
 */
import { useLabels } from '../locale'

withDefaults(defineProps<{ count?: number; min?: number; variant?: 'cover' | 'compact'; label?: string }>(), { count: 6, min: 280, variant: 'cover', label: undefined })
const labels = useLabels()
</script>

<template>
  <div class="ary-cards" :style="{ '--ary-card-min': `${min}px` }" aria-busy="true">
    <span class="ary-sr">{{ label ?? labels.loading }}</span>
    <div v-for="i in count" :key="i" class="ary-surface ary-card ary-skel-card" :class="variant" aria-hidden="true">
      <div v-if="variant === 'cover'" class="ary-card__cover ary-skel block" />
      <div class="ary-card__body">
        <i class="ary-skel title" style="width: 75%" />
        <i class="ary-skel" style="width: 45%" />
        <div class="ary-card__foot"><span class="ary-skel-row"><i class="ary-skel round" /><i class="ary-skel" style="width: 6em" /></span><i class="ary-skel" style="width: 4em" /></div>
      </div>
    </div>
  </div>
</template>
