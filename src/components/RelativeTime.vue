<script setup lang="ts">
/** "3 days ago", with the exact date and time on hover. "—" when empty. Worked out when drawn; it doesn't tick. */
import { computed } from 'vue'
import { exactDateTime, relativeTime, toDate } from '../format'

const props = defineProps<{ value?: string | number | Date | null }>()
const date = computed(() => toDate(props.value))
</script>

<template>
  <time v-if="date" :datetime="date.toISOString()" :title="exactDateTime(date)">{{ relativeTime(date) }}</time>
  <span v-else class="ary-muted">—</span>
</template>
