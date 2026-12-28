<script setup lang="ts">
/**
 * Where toasts appear: once, at the root of the app. Then call toast() from anywhere (see src/toast.ts).
 *
 *   <ThemeProvider><AppShell …><router-view /></AppShell><ToastHost /></ThemeProvider>
 *
 * Bottom right, bottom centre on phones, three at most. Pointing at them or tabbing into them stops their clocks;
 * Escape closes the newest. Replaces the apps' own stores (LMS toast.store, Ant's message and notification).
 */
import { computed, onBeforeUnmount, onMounted, shallowRef } from 'vue'
import { closeSvg, toneSvg } from '../feedbackSvg'
import { useLabels } from '../locale'
import { getToastState, pauseToasts, resumeToasts, subscribeToasts, toast, toastKeydown, TOAST_LIMIT, type ToastItem } from '../toast'

const state = shallowRef(getToastState())
let off: (() => void) | undefined
onMounted(() => {
  off = subscribeToasts(() => { state.value = getToastState() })
  state.value = getToastState()
  document.addEventListener('keydown', toastKeydown)
})
onBeforeUnmount(() => {
  off?.()
  document.removeEventListener('keydown', toastKeydown)
  resumeToasts('hover')
  resumeToasts('focus')
})
const shown = computed(() => state.value.items.slice(-TOAST_LIMIT))
function act(t: ToastItem) {
  toast.dismiss(t.id)
  t.action?.onClick()
}
function left(e: FocusEvent) {
  if (!(e.currentTarget as Element).contains(e.relatedTarget as Node | null)) resumeToasts('focus')
}
const labels = useLabels()
</script>

<template>
  <section class="ary-toasts" :aria-label="labels.notifications" @mouseenter="pauseToasts('hover')" @mouseleave="resumeToasts('hover')" @focusin="pauseToasts('focus')" @focusout="left">
    <ol class="ary-toasts__list">
      <li v-for="t in shown" :key="t.id" class="ary-toast" :class="t.tone">
        <span v-if="t.tone === 'loading'" class="ary-toast__icon" aria-hidden="true"><span class="ary-spin sm"><span class="ary-spin__ring" /></span></span>
        <span v-else class="ary-toast__icon ary-icon" aria-hidden="true" v-html="toneSvg[t.tone]" />
        <div class="ary-toast__text"><strong class="ary-toast__title">{{ t.message }}</strong><span v-if="t.description" class="ary-toast__desc">{{ t.description }}</span></div>
        <button v-if="t.action" type="button" class="ary-btn small ary-toast__action" @click="act(t)">{{ t.action.label }}</button>
        <button type="button" class="ary-dismiss" :aria-label="labels.dismiss" @click="toast.dismiss(t.id)"><span class="ary-icon" aria-hidden="true" v-html="closeSvg" /></button>
      </li>
    </ol>
    <!-- Read out from here, not from the toasts: a live region must be on the page before its words change. -->
    <div class="ary-sr" role="status" aria-live="polite">{{ state.polite }}</div>
    <div class="ary-sr" role="alert">{{ state.alert }}</div>
  </section>
</template>
