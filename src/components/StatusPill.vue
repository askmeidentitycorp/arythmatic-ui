<script setup lang="ts">
/**
 * A row's state: a coloured dot on a soft tint of the same colour.
 *
 *   <StatusPill tone="success">Published</StatusPill>
 *   <StatusPill color="#7048e8">Qualified</StatusPill>   a fixed colour, for sets of stages with one colour each
 */
import { toneColor, type PillTone } from '../format'

withDefaults(defineProps<{ tone?: PillTone; color?: string }>(), { tone: 'neutral', color: undefined })
</script>

<template>
  <span class="ary-pill" :style="{ backgroundColor: color ?? toneColor[tone] }"><span class="ary-pill__text"><slot /></span></span>
</template>
