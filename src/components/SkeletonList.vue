<script setup lang="ts">
/**
 * A list on its way: rows of a picture and two lines, as in a list of people, messages or recordings.
 * No box of its own: put it where the list will be.
 *
 *   <SkeletonList :rows="5" />          `avatar: false` for rows without a picture
 */
import { useLabels } from '../locale'

withDefaults(defineProps<{ rows?: number; avatar?: boolean; label?: string }>(), { rows: 5, avatar: true, label: undefined })
const labels = useLabels()
</script>

<template>
  <div class="ary-skel-list" aria-busy="true">
    <span class="ary-sr">{{ label ?? labels.loading }}</span>
    <div v-for="i in rows" :key="i" class="ary-skel-list__row" aria-hidden="true">
      <i v-if="avatar" class="ary-skel round lg" />
      <span class="ary-skel-list__text"><i class="ary-skel" :style="{ width: i % 2 ? '55%' : '40%' }" /><i class="ary-skel" :style="{ width: i % 2 ? '30%' : '45%' }" /></span>
    </div>
  </div>
</template>
