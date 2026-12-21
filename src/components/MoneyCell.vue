<script setup lang="ts">
/** An amount in its own currency, in figures that line up: <MoneyCell :amount="t.amount" :currency="t.currency" /> */
import { money } from '../format'

defineProps<{ amount?: number | string | null; currency?: string | null; /** Quieter, e.g. refunded or cancelled */ muted?: boolean }>()
</script>

<template><span class="ary-money" :class="{ muted }">{{ money(amount, currency) }}</span></template>
