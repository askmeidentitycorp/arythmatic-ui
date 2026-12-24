<script setup lang="ts">
/**
 * Search and filters above a list. `update:search` waits 300 ms after typing (Enter sends it at once).
 *
 *   <FilterBar v-model:search="q" search-label="Search courses" :active-filters="n" @clear="reset">
 *     <FilterChip v-model="type" label="Type" :options="types" />
 *     <template #end>…sort, view…</template>
 *   </FilterBar>
 */
import { Button, Input } from 'ant-design-vue'
import { onBeforeUnmount, ref, watch } from 'vue'
import { IconSearch } from '../icons'
import { useLabels } from '../locale'

const labels = useLabels()

/** `search` undefined (not bound): no search box. */
const props = withDefaults(defineProps<{ search?: string; searchLabel?: string; activeFilters?: number }>(), { search: undefined, searchLabel: undefined, activeFilters: 0 })
const emit = defineEmits<{ 'update:search': [string]; clear: [] }>()

const text = ref(props.search ?? '')
let timer: ReturnType<typeof setTimeout> | undefined
watch(() => props.search, (v) => {
  // The page changed it (a reset, a link): what was being typed must not overwrite that.
  clearTimeout(timer)
  text.value = v ?? ''
})
function send() {
  clearTimeout(timer)
  if (text.value !== props.search) emit('update:search', text.value)
}
function onType(v: string) {
  text.value = v
  clearTimeout(timer)
  timer = setTimeout(send, 300)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="ary-surface ary-filters">
    <Input v-if="search !== undefined" class="ary-filters__search" :value="text" allow-clear :placeholder="searchLabel ?? labels.search"
      :aria-label="searchLabel ?? labels.search" @update:value="onType" @press-enter="send">
      <template #prefix><IconSearch class="ary-muted" /></template>
    </Input>
    <slot />
    <Button v-if="activeFilters" type="link" size="small" @click="emit('clear')">{{ labels.clearFilters }} ({{ activeFilters }})</Button>
    <div v-if="$slots.end" class="ary-filters__end"><slot name="end" /></div>
  </div>
</template>
