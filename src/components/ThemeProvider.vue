<script setup lang="ts">
/**
 * Wrap the whole app in this, once: it puts the person's look on <html> and into Ant Design.
 *
 *   <ThemeProvider :fixed="isPublicPage"><router-view /></ThemeProvider>
 *
 * `fixed`: always Normal, light. For pages customers see (invoices, forms): they didn't pick your theme.
 */
import { ConfigProvider, theme as ant } from 'ant-design-vue'
import type { ThemeConfig } from 'ant-design-vue/es/config-provider/context'
import { computed, h, watchEffect } from 'vue'
import { labels } from '../labels'
import { syncGlass } from '../glass'
import { antTheme, applyTheme } from '../theme'
import { useTheme } from '../useTheme'

const props = defineProps<{ fixed?: boolean }>()
const theme = useTheme()
const style = computed(() => (props.fixed ? 'normal' : theme.style))
const dark = computed(() => !props.fixed && theme.dark)
watchEffect(() => {
  applyTheme(style.value, dark.value)
  syncGlass(style.value === 'glass') // the lit rim and, in Chromium, the bending (glass.ts)
})
// The cast: ant-design-vue's types lack the Tabs tokens, which React's antd reads.
const config = computed(() => antTheme(style.value, dark.value, ant) as ThemeConfig)

const PICKERS = ['Select', 'Cascader', 'TreeSelect', 'AutoComplete']
const renderEmpty = (name?: string) =>
  h('div', { class: 'ary-empty-quiet' }, PICKERS.includes(name ?? '') ? labels.noMatches : labels.nothingHere)
</script>

<template>
  <ConfigProvider :theme="config" :render-empty="renderEmpty"><slot /></ConfigProvider>
</template>
