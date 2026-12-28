<script lang="ts">
/** The open drawers, newest last: Escape closes only the top one. */
const stack: symbol[] = []
</script>

<script setup lang="ts">
/**
 * A panel over the page from one side: a record's details, a filter set, a short form beside the list it changes.
 *
 *   <Drawer v-model:open="open" title="Edit customer" description="Changes are saved when you press Save.">
 *     …
 *     <template #footer><a-button @click="open = false">Cancel</a-button><a-button type="primary">Save</a-button></template>
 *   </Drawer>
 *
 * Ant's a-drawer underneath, for the motion, the dimmed page and the scroll lock, plus what it lacks: it is a named
 * dialog (role, aria-modal, title and description), Tab stays inside, Escape closes it wherever focus is (the top one
 * only), and focus goes back to where it was. Other a-drawer props pass through.
 * For a question that needs an answer before going on, use a-modal; for the app's own navigation, AppShell has one.
 */
import { Drawer as AntDrawer } from 'ant-design-vue'
import { computed, nextTick, onBeforeUnmount, ref, useId, watch } from 'vue'
import { IconX } from '../icons'
import { anyShown } from '../layers'
import { useLabels } from '../locale'
import IconButton from './IconButton.vue'

const labels = useLabels() // in setup, so ThemeProvider's messages reach the ✕

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{
  title: string
  /** A sentence under the title, read out with it */
  description?: string
  /** Where it slides in from. `bottom` is a sheet. */
  side?: 'right' | 'left' | 'bottom'
  /** Width from the side: small 360, middle 480, large 720 (px at 16 px text). Never wider than the screen. */
  size?: 'small' | 'middle' | 'large'
  /** On phones a side drawer becomes a bottom sheet, easier to reach; false keeps it at the side */
  phoneSheet?: boolean
  /** CSS selector of what gets focus on open, in place of the first field */
  initialFocus?: string
  /** false: a click on the dimmed page doesn't close it (Escape and ✕ still do) */
  closeOnBackdrop?: boolean
}>(), { side: 'right', size: 'middle', phoneSheet: true, closeOnBackdrop: true })
const open = defineModel<boolean>('open', { required: true })
defineSlots<{ default(): unknown; footer?(): unknown; /** Beside the ✕: a secondary action */ extra?(): unknown }>()

const SIZES = { small: '22.5rem', middle: '30rem', large: '45rem' }
const id = `ary-drawer-${useId()}`
const panel = ref<HTMLElement>()

// Phones: side drawers come up from the bottom.
const phoneQuery = typeof window !== 'undefined' ? window.matchMedia?.('(max-width: 640px)') : undefined
const phone = ref(!!phoneQuery?.matches)
const onPhone = (e: MediaQueryListEvent) => { phone.value = e.matches }
phoneQuery?.addEventListener('change', onPhone)
const placement = computed(() => (props.phoneSheet && phone.value ? 'bottom' : props.side))

// Focus: in on open, back on close.
const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
const FIRST_FIELD = '[data-first], input:not(:disabled), select:not(:disabled), textarea:not(:disabled)'
let before: HTMLElement | null = null
/** Ant shows the panel a frame or two after it renders: keep trying until focus is inside. */
function focusIn(el: HTMLElement, tries = 30) {
  if (!open.value || el.contains(document.activeElement)) return
  const first = (props.initialFocus && el.querySelector<HTMLElement>(props.initialFocus)) || el.querySelector<HTMLElement>(FIRST_FIELD) || el
  first.focus()
  if (!el.contains(document.activeElement) && tries > 0) requestAnimationFrame(() => focusIn(el, tries - 1))
}
watch([open, panel], ([isOpen, el], [wasOpen]) => {
  if (isOpen && el && (!wasOpen || !before)) {
    before ??= document.activeElement as HTMLElement | null
    nextTick(() => focusIn(el))
  } else if (!isOpen && wasOpen) {
    const back = before
    before = null
    if (back?.isConnected) back.focus()
  }
}, { flush: 'post' })

// Escape closes the top open drawer, wherever focus is, but not while a select or menu inside is open.
const me = Symbol(id)
function onEscape(e: KeyboardEvent) {
  if (e.key !== 'Escape' || e.defaultPrevented || stack[stack.length - 1] !== me) return
  const t = e.target as HTMLElement | null
  if (t?.getAttribute?.('aria-expanded') === 'true') return
  if (t?.closest?.('.ant-modal-wrap')) return // an Ant modal above this one closes itself
  // An open date picker closes first (its input has no aria-expanded). Closed ones stay in the page, hidden: anyShown skips them
  if (anyShown('.ant-picker-dropdown')) return
  open.value = false
}
watch(open, (isOpen) => {
  const i = stack.indexOf(me)
  if (isOpen && i < 0) { stack.push(me); document.addEventListener('keydown', onEscape) }
  if (!isOpen && i >= 0) { stack.splice(i, 1); document.removeEventListener('keydown', onEscape) }
}, { immediate: true })
onBeforeUnmount(() => {
  const i = stack.indexOf(me)
  if (i >= 0) stack.splice(i, 1)
  document.removeEventListener('keydown', onEscape)
  phoneQuery?.removeEventListener('change', onPhone)
})

/** Tab and Shift+Tab go round inside. */
function onKeydown(e: KeyboardEvent) {
  const box = e.currentTarget as HTMLElement
  if (e.key !== 'Tab') return
  const all = [...box.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.checkVisibility?.() ?? true)
    .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)) // page order, whatever the engine returns
  if (!all.length) { e.preventDefault(); return }
  const first = all[0]!, last = all[all.length - 1]!
  if (e.shiftKey && (document.activeElement === first || document.activeElement === box)) { e.preventDefault(); last.focus() }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
}
</script>

<template>
  <AntDrawer v-bind="$attrs" :open="open" :placement="placement" :width="placement === 'bottom' ? undefined : `min(${SIZES[size]}, 100vw)`"
    :height="placement === 'bottom' ? 'auto' : undefined" :closable="false" :keyboard="false" :autofocus="false" :mask-closable="closeOnBackdrop"
    :root-class-name="`ary-drawer-ant${placement === 'bottom' ? ' sheet' : ''}`" @close="open = false">
    <div ref="panel" class="ary-drawer__panel" role="dialog" :aria-modal="open || undefined" :aria-labelledby="`${id}-title`" :aria-describedby="description ? `${id}-description` : undefined"
      tabindex="-1" @keydown="onKeydown">
      <div class="ary-drawer__head">
        <div class="ary-dialog__titles">
          <h2 :id="`${id}-title`">{{ title }}</h2>
          <p v-if="description" :id="`${id}-description`" class="ary-dialog__description">{{ description }}</p>
        </div>
        <slot name="extra" />
        <IconButton :label="labels.close" :icon="IconX" type="text" size="small" @click="open = false" />
      </div>
      <div class="ary-drawer__body"><slot /></div>
      <div v-if="$slots.footer" class="ary-drawer__foot"><slot name="footer" /></div>
    </div>
  </AntDrawer>
</template>
