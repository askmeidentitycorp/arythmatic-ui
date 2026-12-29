<script setup lang="ts">
/**
 * The one ⋮ menu for a row or card. Destructive actions go last, in red; one with `confirm` asks first.
 *
 *   <RowActionsMenu label="Actions for Asha" :actions="[
 *     { key: 'edit', label: 'Edit', onClick: edit },
 *     { key: 'delete', label: 'Delete', danger: true, onClick: remove, confirm: { title: 'Delete Asha?', okText: 'Delete user' } },
 *   ]" />
 */
import { Dropdown, Menu } from 'ant-design-vue'
import { computed, h, type Component } from 'vue'
import { confirmDanger, type DangerConfirm } from '../confirmDanger'
import { IconEllipsis } from '../icons'
import { useLabels } from '../locale'
import IconButton from './IconButton.vue'

const labels = useLabels()

export interface RowAction {
  key: string
  label: string
  icon?: Component
  danger?: boolean
  disabled?: boolean
  hidden?: boolean
  /** Tooltip, e.g. why it is disabled */
  title?: string
  confirm?: DangerConfirm
  onClick: () => unknown
}
const props = defineProps<{ actions: RowAction[]; /** Read out for the button, e.g. "Actions for Asha" */ label: string }>()

const shown = computed(() => props.actions.filter((a) => !a.hidden).sort((a, b) => Number(!!a.danger) - Number(!!b.danger)))
const items = computed(() => shown.value.flatMap((a, i) => {
  const item = { key: a.key, label: a.label, title: a.title, disabled: a.disabled, danger: a.danger, icon: a.icon && (() => h(a.icon!)) }
  return a.danger && i > 0 && !shown.value[i - 1]!.danger ? [{ type: 'divider' as const }, item] : [item]
}))
function run(key: string) {
  const a = shown.value.find((x) => x.key === key)
  if (!a || a.disabled) return
  if (a.confirm) confirmDanger({ cancelText: labels.cancel, ...a.confirm, onConfirm: a.onClick })
  else a.onClick()
}
</script>

<template>
  <Dropdown v-if="shown.length" :trigger="['click']" placement="bottomRight">
    <IconButton :label="label" :tooltip="labels.moreActions" :icon="IconEllipsis" type="text" shape="circle" aria-haspopup="menu" @click.stop />
    <template #overlay><Menu style="min-width: 168px" :items="items" @click="(e) => run(String(e.key))" /></template>
  </Dropdown>
</template>
