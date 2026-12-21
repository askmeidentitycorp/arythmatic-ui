<script setup lang="ts">
/** A person's picture, or their initials on a colour that stays theirs. Decorative: put the name beside it. */
import { computed, ref, watch } from 'vue'
import { initials, personColor } from '../format'

const props = withDefaults(defineProps<{ name?: string | null; src?: string | null; size?: number }>(), { name: '', src: null, size: 28 })
const broken = ref(false)
watch(() => props.src, () => { broken.value = false })
const box = computed(() => ({ width: `${props.size}px`, height: `${props.size}px`, fontSize: `${Math.round(props.size * 0.4)}px` }))
</script>

<template>
  <img v-if="src && !broken" class="ary-avatar" :style="box" :src="src" alt="" loading="lazy" @error="broken = true" />
  <span v-else class="ary-avatar" :style="[box, { background: personColor(name) }]" aria-hidden="true">{{ initials(name) }}</span>
</template>
