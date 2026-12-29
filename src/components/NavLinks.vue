<script setup lang="ts">
/** AppShell's links; not exported. Styled in AppShell. */
import { Tooltip } from 'ant-design-vue'
import { RouterLink } from 'vue-router'
import { useDirection } from '../locale'
import type { NavItem } from './AppShell.vue'

defineProps<{ items: NavItem[]; selected?: string; collapsed: boolean }>()
const dir = useDirection()
</script>

<template>
  <Tooltip v-for="n in items" :key="n.to ?? n.href" :title="collapsed ? n.label : ''" :placement="dir === 'rtl' ? 'left' : 'right'">
    <component :is="n.to ? RouterLink : 'a'" v-bind="n.to ? { to: n.to } : { href: n.href, target: '_blank', rel: 'noopener' }"
      class="item" :class="{ active: n.to && n.to === selected }" :aria-current="n.to && n.to === selected ? 'page' : undefined"
      :aria-label="!collapsed ? undefined : n.badge ? `${n.label} (${n.badge})` : n.label">
      <component :is="n.icon" class="item-icon" /><span class="label ary-ellipsis">{{ n.label }}</span>
      <span v-if="n.badge" class="badge">{{ n.badge > 99 ? '99+' : n.badge }}</span>
    </component>
  </Tooltip>
</template>
