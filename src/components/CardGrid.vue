<script setup lang="ts">
/** Equal columns at least `min` px wide, equal heights per row, one column on phones: <CardGrid><EntityCard v-for="…" /></CardGrid> */
withDefaults(defineProps<{ min?: number }>(), { min: 280 })
</script>

<template><div class="ary-cards" :style="{ '--ary-card-min': `${min}px` }"><slot /></div></template>
