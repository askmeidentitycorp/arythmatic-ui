<script setup lang="ts">
/** One filter as a pill: "Type ⌄" opens its options, "Type: Video ✕" once set. See FilterBar. */
import { Dropdown, Menu } from 'ant-design-vue'
import { computed } from 'vue'
import { IconChevronDown, IconX } from '../icons'
import { useLabels } from '../locale'

const labels = useLabels()

export interface FilterOption { value: string; label: string }
const props = defineProps<{ label: string; options: FilterOption[] }>()
const model = defineModel<string | null>({ default: null })
const current = computed(() => props.options.find((o) => o.value === model.value))
const items = computed(() => props.options.map((o) => ({ key: o.value, label: o.label })))
</script>

<template>
  <span class="ary-filter" :class="{ on: current }">
    <Dropdown :trigger="['click']">
      <button type="button" class="ary-filter__btn ary-filter__pick" aria-haspopup="menu">
        {{ label }}<template v-if="current">: <strong>{{ current.label }}</strong></template><IconChevronDown v-else />
      </button>
      <template #overlay>
        <Menu class="ary-filter-menu" :items="items" :selected-keys="current ? [current.value] : []" @click="(e) => (model = String(e.key))" />
      </template>
    </Dropdown>
    <button v-if="current" type="button" class="ary-filter__btn ary-filter__clear" :aria-label="`${labels.clear}: ${label}`" @click="model = null"><IconX /></button>
  </span>
</template>
