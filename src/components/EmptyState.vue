<script setup lang="ts">
/**
 * Nothing to show, after a load that worked (a failed one is ErrorState): what's missing, why, and the first step.
 *
 *   <EmptyState title="No invoices yet" description="Invoices you send show up here."><a-button>New invoice</a-button></EmptyState>
 *
 * `compact` is for small places: a panel, a dropdown.
 */
import type { Component } from 'vue'
import { IconInbox } from '../icons'

defineProps<{ title: string; description?: string; icon?: Component; compact?: boolean }>()
</script>

<template>
  <div class="ary-empty" :class="{ compact }">
    <span class="ary-empty__icon" aria-hidden="true"><component :is="icon ?? IconInbox" /></span>
    <strong class="ary-empty__title">{{ title }}</strong>
    <span v-if="description" class="ary-muted">{{ description }}</span>
    <div v-if="$slots.default" class="ary-empty__action"><slot /></div>
  </div>
</template>
