<script setup lang="ts">
/**
 * The frame of every app: sidebar (a drawer on phones), Appearance, the signed-in person, and the page.
 *
 *   <AppShell app-name="Arythmatic CRM" storage-key="crm.sidebar.collapsed" :nav="nav" :user="{ name: me.name, sub: 'Admin' }">
 *     <template #user-menu><a-menu>…Sign out…</a-menu></template>
 *     <router-view />
 *   </AppShell>
 *
 * A nav item is selected on its own route and everything under it; the longest match wins.
 * `direction` ('ltr' or 'rtl', else ThemeProvider's): 'rtl' puts the sidebar on the right.
 */
import { Dropdown, Popover } from 'ant-design-vue'
import { computed, nextTick, onBeforeUnmount, ref, watch, type Component } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { trapFocus } from '../focusTrap'
import { IconMenu, IconPalette, IconPanelClose, IconPanelOpen } from '../icons'
import { provideDirection, useDirection, useLabels } from '../locale'
import type { Direction } from '../words'
import AppearancePicker from './AppearancePicker.vue'
import ArythmaticLogo from './ArythmaticLogo.vue'
import NavLinks from './NavLinks.vue'
import PersonAvatar from './PersonAvatar.vue'

const labels = useLabels()

export interface NavItem {
  label: string
  icon: Component
  /** A path in this app… */
  to?: string
  /** …or a page outside it, opened in a new tab */
  href?: string
  /** Unread count; 0 hides it */
  badge?: number
}
export interface NavSection { title?: string; items: NavItem[] }

const props = defineProps<{
  appName: string
  nav: NavSection[]
  /** Under the divider, below Appearance: Settings, All apps */
  bottomNav?: NavItem[]
  user?: { name: string; sub?: string; avatar?: string | null } | null
  /** localStorage key that remembers a collapsed sidebar */
  storageKey: string
  direction?: Direction
}>()
defineSlots<{ default(): unknown; 'user-menu'?(): unknown; /** Another logo in place of Arythmatic's */ logo?(p: { collapsed: boolean }): unknown }>()

const inherited = useDirection()
const dir = computed(() => props.direction ?? inherited.value)
provideDirection(dir) // NavLinks' tooltips open away from the sidebar
const route = useRoute()
const selected = computed(() => {
  const hits = [...props.nav.flatMap((s) => s.items), ...(props.bottomNav ?? [])]
    .flatMap((n) => (n.to && (route.path === n.to || (n.to !== '/' && route.path.startsWith(`${n.to}/`))) ? [n.to] : []))
  return hits.sort((a, b) => b.length - a.length)[0]
})

function stored() { try { return localStorage.getItem(props.storageKey) === '1' } catch { return false } }
const wantCollapsed = ref(stored())
watch(wantCollapsed, (v) => { try { localStorage.setItem(props.storageKey, v ? '1' : '0') } catch { /* private mode */ } })

// Below 860px the sidebar is a drawer, always with labels.
const mq = window.matchMedia?.('(max-width: 860px)')
const narrow = ref(!!mq?.matches)
const drawer = ref(false)
const onMq = (e: MediaQueryListEvent) => { narrow.value = e.matches; drawer.value = false }
mq?.addEventListener('change', onMq)
onBeforeUnmount(() => mq?.removeEventListener('change', onMq))
watch(() => route.fullPath, () => { drawer.value = false })
const collapsed = computed(() => wantCollapsed.value && !narrow.value)
// The open drawer holds keyboard focus until it closes, then gives it back to the menu button.
const menuButton = ref<HTMLButtonElement>()
const sidebar = ref<HTMLElement>()
let release: (() => void) | undefined
watch(drawer, async (open) => {
  release?.()
  release = undefined
  if (!open) return
  await nextTick()
  if (drawer.value && sidebar.value) release = trapFocus(sidebar.value, { onEscape: () => { drawer.value = false }, returnTo: menuButton.value })
})
onBeforeUnmount(() => release?.())
const appearanceOpen = ref(false)
</script>

<template>
  <div class="ary-shell" :class="{ collapsed, open: drawer }" :dir="dir" @keydown.esc="drawer = false">
    <header class="mobile-bar">
      <button ref="menuButton" type="button" class="icon-btn" :aria-label="labels.openMenu" :aria-expanded="drawer" @click="drawer = true"><IconMenu /></button>
      <RouterLink to="/" class="brand" :aria-label="appName"><slot name="logo" :collapsed="false"><span class="wordmark"><ArythmaticLogo /></span></slot></RouterLink>
    </header>
    <button v-if="drawer" type="button" class="scrim" tabindex="-1" :aria-label="labels.closeMenu" @click="drawer = false" />
    <aside ref="sidebar" class="sidebar">
      <div class="top">
        <RouterLink to="/" class="brand" :aria-label="appName">
          <slot name="logo" :collapsed="collapsed"><span :class="collapsed ? 'mark' : 'wordmark'"><ArythmaticLogo :mark="collapsed" /></span></slot>
        </RouterLink>
        <button type="button" class="icon-btn collapse" :aria-label="collapsed ? labels.expandSidebar : labels.collapseSidebar" @click="wantCollapsed = !wantCollapsed">
          <component :is="collapsed ? IconPanelOpen : IconPanelClose" />
        </button>
      </div>
      <nav class="nav" :aria-label="labels.mainNavigation">
        <template v-for="(s, i) in nav" :key="i">
          <div v-if="s.title" class="section"><span class="label">{{ s.title }}</span></div>
          <NavLinks :items="s.items" :selected="selected" :collapsed="collapsed" />
        </template>
      </nav>
      <div class="bottom">
        <Popover v-model:open="appearanceOpen" trigger="click" :placement="dir === 'rtl' ? 'leftBottom' : 'rightBottom'" :arrow="false">
          <template #content><AppearancePicker /></template>
          <button type="button" class="item" :class="{ active: appearanceOpen }" :aria-label="labels.appearance" :title="collapsed ? labels.appearance : undefined">
            <IconPalette class="item-icon" /><span class="label">{{ labels.appearance }}</span>
          </button>
        </Popover>
        <NavLinks v-if="bottomNav" :items="bottomNav" :selected="selected" :collapsed="collapsed" />
        <Dropdown v-if="user" :trigger="['click']" :placement="dir === 'rtl' ? 'topRight' : 'topLeft'" :disabled="!$slots['user-menu']">
          <button type="button" class="me" :aria-label="collapsed ? user.name : undefined">
            <PersonAvatar :name="user.name" :src="user.avatar" :size="32" />
            <span class="label me-text"><strong class="ary-ellipsis">{{ user.name }}</strong><span v-if="user.sub" class="ary-muted ary-small ary-ellipsis">{{ user.sub }}</span></span>
          </button>
          <template #overlay><slot name="user-menu" /></template>
        </Dropdown>
      </div>
    </aside>
    <main class="main"><slot /></main>
  </div>
</template>
