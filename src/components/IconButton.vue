<script setup lang="ts">
/** An icon-only button that can't ship without a name: `label` is its tooltip and its aria-label. a-button props pass through. */
import { Button, Tooltip } from 'ant-design-vue'
import type { Component } from 'vue'

defineOptions({ inheritAttrs: false })
defineProps<{ label: string; icon: Component; /** When the tooltip should say something else */ tooltip?: string }>()
</script>

<template>
  <Tooltip :title="tooltip ?? label">
    <Button v-bind="$attrs" :aria-label="label"><template #icon><component :is="icon" /></template></Button>
  </Tooltip>
</template>
