<script setup lang="ts">
/**
 * Something is on its way. Read out as `label`.
 *
 *   <Spinner />                       inline, beside words or in a button-sized gap
 *   <Spinner size="lg" label="Loading recordings" />
 *
 * Wrapping a block that is loading? Use Ant's <a-spin :spinning="busy">: style.css draws it as this ring.
 * Waiting for a list, a table or cards? Show their skeleton instead (SkeletonTable, SkeletonCards, SkeletonList).
 */
import { labels } from '../labels'

withDefaults(defineProps<{ size?: 'sm' | 'md' | 'lg'; label?: string }>(), { size: 'md', label: undefined })
</script>

<template>
  <span class="ary-spin" :class="size" role="status"><span class="ary-spin__ring" aria-hidden="true" /><span class="ary-sr">{{ label ?? labels.loading }}</span></span>
</template>
