<script setup lang="ts">
/**
 * Shows above a list while rows are selected, and stays in view as it scrolls.
 *
 *   <BulkActionBar :count="selected.length" @clear="selected = []"><a-button>Archive</a-button></BulkActionBar>
 */
import { Button } from 'ant-design-vue'
import { useLabels } from '../locale'

const labels = useLabels()

defineProps<{ count: number }>()
const emit = defineEmits<{ clear: [] }>()
</script>

<template>
  <div v-if="count > 0" class="ary-surface ary-bulk" role="region" :aria-label="labels.actions">
    <span aria-live="polite"><b class="ary-bulk__count">{{ count }}</b> {{ labels.selected }}</span>
    <slot />
    <Button type="text" class="ary-bulk__clear" @click="emit('clear')">{{ labels.clearSelection }}</Button>
  </div>
</template>
