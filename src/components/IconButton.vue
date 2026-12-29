<script setup lang="ts">
/**
 * An icon-only button that can't ship without a name: `label` is its tooltip and its aria-label. a-button props pass through.
 * `tooltip` says something else on hover; `noTooltip` leaves it out (a toolbar that labels its buttons another way).
 */
import { Button, Tooltip } from 'ant-design-vue'
import type { Component } from 'vue'

defineOptions({ inheritAttrs: false })
defineProps<{ label: string; icon: Component; /** When the tooltip should say something else */ tooltip?: string; noTooltip?: boolean }>()
</script>

<template>
  <Button v-if="noTooltip" v-bind="$attrs" :aria-label="label"><template #icon><component :is="icon" /></template></Button>
  <Tooltip v-else :title="tooltip ?? label">
    <Button v-bind="$attrs" :aria-label="label"><template #icon><component :is="icon" /></template></Button>
  </Tooltip>
</template>
