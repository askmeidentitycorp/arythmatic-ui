<script setup lang="ts">
/**
 * A row's state: a coloured dot on a soft tint of the same colour.
 *
 *   <StatusPill tone="success">Published</StatusPill>
 *   <StatusPill color="#7048e8">Qualified</StatusPill>   a fixed colour, for sets of stages with one colour each
 *   <StatusPill tone="live">Live</StatusPill>             a meeting under way: a red dot that pulses, and holds still for reduced motion
 *
 * Meetings' status map: scheduled → `scheduled`, waiting → `soon`, in_progress and live → `live`, ended → `neutral`, cancelled → `danger`.
 */
import { toneColor, type PillTone } from '../format'

withDefaults(defineProps<{ tone?: PillTone; color?: string }>(), { tone: 'neutral', color: undefined })
</script>

<template>
  <span class="ary-pill" :class="{ live: tone === 'live' }" :style="{ backgroundColor: color ?? toneColor[tone] }"><span class="ary-pill__text"><slot /></span></span>
</template>
