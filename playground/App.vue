<script setup lang="ts">
import bell from '@arythmatic/icons/svg/ui/Bell.svg?raw'
import file from '@arythmatic/icons/svg/ui/FileText.svg?raw'
import chart from '@arythmatic/icons/svg/ui/BarChart3.svg?raw'
import book from '@arythmatic/icons/svg/ui/BookOpen.svg?raw'
import pen from '@arythmatic/icons/svg/ui/PenLine.svg?raw'
import code from '@arythmatic/icons/svg/ui/Code.svg?raw'
import users from '@arythmatic/icons/svg/ui/Users.svg?raw'
import layers from '@arythmatic/icons/svg/ui/Layers.svg?raw'
import compass from '@arythmatic/icons/svg/ui/Compass.svg?raw'
import { Menu } from 'ant-design-vue'
import { AppShell, ThemeProvider, type NavSection } from '../src'
import { svgIcon } from '../src/icons'

const nav: NavSection[] = [{ title: 'Components', items: [
  { to: '/', label: 'List page', icon: svgIcon(users), badge: 3 },
  { to: '/cards', label: 'Cards', icon: svgIcon(book) },
  { to: '/charts', label: 'Charts', icon: svgIcon(chart) },
  { to: '/editor', label: 'Editor', icon: svgIcon(pen) },
  { to: '/forms', label: 'Ant controls', icon: svgIcon(file) },
  { to: '/states', label: 'States', icon: svgIcon(bell) },
  { to: '/feedback', label: 'Feedback', icon: svgIcon(bell) },
  { to: '/overlays', label: 'Overlays and fields', icon: svgIcon(layers) },
  { to: '/navigation', label: 'Navigation and data', icon: svgIcon(compass) },
  { href: '/react.html', label: 'React version', icon: svgIcon(code) },
] }]
</script>

<template>
  <ThemeProvider>
    <AppShell app-name="Arythmatic UI" storage-key="ary-ui.collapsed" :nav="nav" :user="{ name: 'Asha Rao', sub: 'Admin' }">
      <template #user-menu><Menu :items="[{ key: 'out', label: 'Sign out' }]" /></template>
      <div class="ary-page"><router-view /></div>
    </AppShell>
  </ThemeProvider>
</template>
