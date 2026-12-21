<script setup lang="ts">
/**
 * The top of every page: title on the left, actions on the right.
 *
 *   <PageHeader title="Transactions" summary="128 payments this month, 3 failed">
 *     <template #actions><a-button type="primary">New payment</a-button></template>
 *   </PageHeader>
 *
 * `summary` says what the page holds right now, not what it is for.
 */
defineProps<{ title: string; summary?: string }>()
defineSlots<{ breadcrumb?(): unknown; summary?(): unknown; actions?(): unknown }>()
</script>

<template>
  <header class="ary-header">
    <div class="ary-header__text">
      <nav v-if="$slots.breadcrumb" class="ary-header__line" aria-label="Breadcrumb"><slot name="breadcrumb" /></nav>
      <h1 class="ary-header__title">{{ title }}</h1>
      <div v-if="summary || $slots.summary" class="ary-header__line"><slot name="summary">{{ summary }}</slot></div>
    </div>
    <div v-if="$slots.actions" class="ary-header__actions"><slot name="actions" /></div>
  </header>
</template>
