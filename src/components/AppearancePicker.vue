<script setup lang="ts">
/** Style cards and a Light / Dark / System switch. AppShell has it in the sidebar; also fits a settings page. */
import { Segmented } from 'ant-design-vue'
import { computed } from 'vue'
import { useLabels } from '../locale'
import { MODES, STYLES, type ThemeMode } from '../theme'
import { useTheme } from '../useTheme'

const labels = useLabels()

const theme = useTheme()
const modes = computed(() => MODES.map((m) => ({ value: m.value, label: labels[m.value] })))
</script>

<template>
  <div class="ary-appearance">
    <strong class="ary-appearance__title">{{ labels.appearance }}</strong>
    <div class="ary-appearance__styles">
      <button v-for="s in STYLES" :key="s.value" type="button" class="ary-appearance__card" :class="{ on: theme.style === s.value }"
        :aria-pressed="theme.style === s.value" @click="theme.set({ style: s.value })">
        <span class="ary-appearance__swatch" :class="[s.value, theme.dark ? 'd' : 'l']"><i /><i /><i /></span>
        {{ labels[s.value] }}
      </button>
    </div>
    <Segmented :value="theme.mode" block size="small" :options="modes" @change="(v) => theme.set({ mode: v as ThemeMode })" />
  </div>
</template>
