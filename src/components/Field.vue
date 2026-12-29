<script setup lang="ts">
/**
 * A label, a hint and an error for one Ant control, wired so a screen reader reads all three.
 * Ant's Select, Switch and DatePicker have no name of their own outside a `<a-form-item name>`; this gives them one.
 *
 *   <Field label="Notify me" hint="One email a day, at most." v-slot="f">
 *     <a-switch v-bind="f" v-model:checked="notify" />
 *   </Field>
 *
 * The slot gets `id`, `aria-describedby`, `aria-invalid`, `aria-required` and Ant's `status`: bind them all onto the control.
 * Some Ant controls (Select, DatePicker) put the id on their input but the aria attributes on an outer box, so Field
 * also writes the three onto whatever element has the id. For a select, use `SelectField`: it also fixes what
 * Ant's combobox says while closed.
 */
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'

const props = defineProps<{
  label: string
  hint?: string
  /** What's wrong and how to fix it; turns the field red */
  error?: string
  /** Marks the label and tells screen readers; checking is still yours */
  required?: boolean
  /** The control's id, when the page needs to know it */
  id?: string
}>()
defineSlots<{ default(p: FieldAttrs): unknown }>()

export interface FieldAttrs {
  id: string
  'aria-describedby'?: string
  'aria-invalid'?: 'true'
  'aria-required'?: 'true'
  /** Ant's own red border, for the controls that have one (Input, Select, DatePicker) */
  status?: 'error'
}

const auto = useId()
const control = computed(() => props.id ?? `ary-field-${auto}`)
const note = computed(() => (props.error || props.hint ? `${control.value}-note` : undefined))
const attrs = computed<FieldAttrs>(() => ({
  id: control.value,
  'aria-describedby': note.value,
  'aria-invalid': props.error ? 'true' : undefined,
  'aria-required': props.required ? 'true' : undefined,
  status: props.error ? 'error' : undefined,
}))

// The element with the id is the one people reach: make sure it carries the rest, whatever the control did with them.
const root = ref<HTMLElement>()
function fix() {
  const el = root.value?.querySelector(`[id="${control.value}"]`)
  if (!el) return
  for (const name of ['aria-describedby', 'aria-invalid', 'aria-required'] as const) {
    const v = attrs.value[name]
    if (v === undefined) { if (el.hasAttribute(name)) el.removeAttribute(name) }
    else if (el.getAttribute(name) !== v) el.setAttribute(name, v)
  }
}
let watcher: MutationObserver | undefined
onMounted(() => {
  fix()
  watcher = new MutationObserver(fix)
  if (root.value) watcher.observe(root.value, { subtree: true, childList: true, attributes: true, attributeFilter: ['id', 'aria-describedby', 'aria-invalid', 'aria-required'] })
})
onBeforeUnmount(() => watcher?.disconnect())
watch(attrs, fix, { flush: 'post' })
</script>

<template>
  <div ref="root" class="ary-field" :class="{ invalid: !!error }">
    <label :for="control">{{ label }}<span v-if="required" class="ary-field__required" aria-hidden="true">*</span></label>
    <slot v-bind="attrs" />
    <span v-if="note" :id="note" :class="{ error: !!error }">{{ error || hint }}</span>
  </div>
</template>
