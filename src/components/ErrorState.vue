<script setup lang="ts">
/** A load that failed, in place of what it would have shown. Retry shows only when `@retry` is listened for. */
import { Button } from 'ant-design-vue'
import { IconAlert, IconRefresh } from '../icons'
import { useLabels } from '../locale'

const labels = useLabels()

defineProps<{ title?: string; message?: string; retrying?: boolean; onRetry?: () => void }>()
</script>

<template>
  <div class="ary-error" role="alert">
    <IconAlert class="ary-error__icon" />
    <div class="ary-error__text"><strong>{{ title ?? labels.loadFailed }}</strong><span>{{ message ?? labels.loadFailedHint }}</span></div>
    <Button v-if="onRetry" :loading="retrying" @click="onRetry()"><template #icon><IconRefresh /></template>{{ labels.retry }}</Button>
  </div>
</template>
