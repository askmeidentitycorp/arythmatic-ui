<script setup lang="ts">
/**
 * Wrap the whole app in this, once: it puts the person's look on <html> and into Ant Design.
 *
 *   <ThemeProvider :fixed="isPublicPage"><router-view /></ThemeProvider>
 *
 * `fixed`: always Normal, light. For pages customers see (invoices, forms): they didn't pick your theme.
 * `dark-class`, `light-class`, `theme-attr`, `style-attr`, `normal-name`: also put the look on <html> under the app's own
 * names, so its CSS keeps working (see ThemeAttrs in theme.ts): <ThemeProvider dark-class="dark" theme-attr="data-theme">
 * `messages`: the components' words in the app's language, over `labels`: <ThemeProvider :messages="{ retry: t('retry') }">
 * `direction`: 'rtl' sets dir on <html>, mirrors the shell and Ant's components.
 * `accent`: a tenant's colour in place of amber (setAccent in theme.ts), in the CSS and in Ant; null goes back to amber.
 */
import { ConfigProvider, theme as ant } from 'ant-design-vue'
import type { ThemeConfig } from 'ant-design-vue/es/config-provider/context'
import { computed, h, onBeforeUnmount, onMounted, watchEffect } from 'vue'
import { watchAnt } from '../antA11y'
import { syncGlass } from '../glass'
import { provideDirection, provideMessages, useLabels } from '../locale'
import { antTheme, applyTheme, setAccent, type ThemeAttrs } from '../theme'
import { useTheme } from '../useTheme'
import type { Direction, Labels } from '../words'

const props = defineProps<{ fixed?: boolean; messages?: Partial<Labels>; direction?: Direction; accent?: string | null } & ThemeAttrs>()
provideMessages(() => props.messages)
provideDirection(() => props.direction)
// Ant's empty lists render here, above the provider: they need the messages directly.
const outer = useLabels()
const labels = new Proxy(outer, { get: (all, key) => (props.messages as Record<PropertyKey, string> | undefined)?.[key] ?? Reflect.get(all, key) })
const theme = useTheme()
const style = computed(() => (props.fixed ? 'normal' : theme.style))
const dark = computed(() => !props.fixed && theme.dark)
watchEffect(() => {
  const { darkClass, lightClass, themeAttr, styleAttr, normalName } = props
  applyTheme(style.value, dark.value, { darkClass, lightClass, themeAttr, styleAttr, normalName })
  syncGlass(style.value === 'glass') // the lit rim and, in Chromium, the bending (glass.ts)
})
watchEffect(() => { if (props.direction) document.documentElement.dir = props.direction })
// Only when given: an app may call setAccent() itself.
watchEffect(() => { if (props.accent !== undefined) setAccent(props.accent) })
// The cast: ant-design-vue's types lack the Tabs tokens, which React's antd reads.
const config = computed(() => antTheme(style.value, dark.value, ant, props.accent) as ThemeConfig)

// Names and ARIA that Ant's own markup lacks (antA11y.ts)
let stopAnt = () => {}
onMounted(() => { stopAnt = watchAnt(() => labels) })
onBeforeUnmount(() => stopAnt())

const PICKERS = ['Select', 'Cascader', 'TreeSelect', 'AutoComplete']
const renderEmpty = (name?: string) =>
  h('div', { class: 'ary-empty-quiet' }, PICKERS.includes(name ?? '') ? labels.noMatches : labels.nothingHere)
</script>

<template>
  <ConfigProvider :theme="config" :render-empty="renderEmpty" :direction="direction"><slot /></ConfigProvider>
</template>
