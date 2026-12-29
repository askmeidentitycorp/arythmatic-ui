<script setup lang="ts">
/**
 * An Ant select with its label attached to the combobox, so screen readers say what it's for.
 *
 *   <SelectField v-model:value="plan" label="Plan" hint="They can change it later." :options="plans" />
 *
 * Every other a-select prop and event passes through. Field puts the hint and error on the combobox; this also
 * says whether the list is open, and drops Ant's pointers to a list that doesn't exist until it opens.
 */
import { Select, type SelectProps } from 'ant-design-vue'
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import Field from './Field.vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ label: string; hint?: string; error?: string; required?: boolean; id?: string }>()
const value = defineModel<SelectProps['value']>('value')
const open = ref(false)
const box = ref<HTMLElement>()

function set(el: Element, name: string, v: string | undefined) {
  if (v === undefined) { if (el.hasAttribute(name)) el.removeAttribute(name) }
  else if (el.getAttribute(name) !== v) el.setAttribute(name, v)
}
function fix() {
  const input = box.value?.querySelector('[role="combobox"]')
  if (!input) return
  set(input, 'aria-expanded', String(open.value))
  const list = document.getElementById(input.getAttribute('aria-controls') ?? '')
  if (!open.value || !list) { set(input, 'aria-owns', undefined); set(input, 'aria-activedescendant', undefined) }
}
// Ant rewrites the input as it renders; put ours back each time.
let watcher: MutationObserver | undefined
onMounted(() => {
  fix()
  watcher = new MutationObserver(fix)
  if (box.value) watcher.observe(box.value, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-owns', 'aria-activedescendant', 'aria-expanded'] })
})
onBeforeUnmount(() => watcher?.disconnect())
watch(open, fix, { flush: 'post' })
</script>

<template>
  <Field v-bind="props" v-slot="f">
    <div ref="box" class="ary-select-field">
      <Select v-bind="$attrs" :id="f.id" :status="f.status" v-model:value="value" @dropdown-visible-change="open = $event" />
    </div>
  </Field>
</template>
