<script setup lang="ts">
/**
 * Bars or lines in the theme's colours, with a tooltip and the same numbers as a table.
 *
 *   <Chart label="Revenue by month" :categories="months" :series="[{ name: 'Paid', data: paid }]" :format="(v) => money(v, 'INR')" />
 *
 * Two measures on different scales are two charts, never two axes. Parts of a whole are a DistBar, not a pie.
 */
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { chartColors, mountChart, plain, type ChartProps } from '../chartOption'
import { useLabels } from '../locale'
import { useTheme } from '../useTheme'

const labels = useLabels()

const props = withDefaults(defineProps<ChartProps>(), { type: 'bar', height: 260, format: undefined })
const theme = useTheme()
const el = ref<HTMLElement>()
let chart: ReturnType<typeof mountChart> | undefined
const draw = () => chart?.update(props, theme.dark)
onMounted(() => { chart = mountChart(el.value!); draw() })
watch([() => ({ ...props }), () => theme.dark], draw, { deep: true })
onBeforeUnmount(() => chart?.destroy())
</script>

<template>
  <figure class="ary-chart">
    <ul v-if="series.length > 1" class="ary-dist__legend" aria-hidden="true"><li v-for="(s, i) in series" :key="s.name"><i :style="{ background: chartColors[theme.dark ? 'dark' : 'light'][i] }" />{{ s.name }}</li></ul>
    <div ref="el" role="img" :aria-label="label" :style="{ height: `${height}px` }" />
    <details>
      <summary>{{ labels.viewAsTable }}</summary>
      <div class="ary-chart__scroll"><table>
        <caption class="ary-sr">{{ label }}</caption>
        <thead><tr><td /><th v-for="s in series" :key="s.name" scope="col">{{ s.name }}</th></tr></thead>
        <tbody><tr v-for="(c, i) in categories" :key="i"><th scope="row">{{ c }}</th><td v-for="s in series" :key="s.name">{{ s.data[i] == null ? '—' : (format ?? plain)(s.data[i]!) }}</td></tr></tbody>
      </table></div>
    </details>
  </figure>
</template>
