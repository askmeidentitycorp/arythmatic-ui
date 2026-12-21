<script setup lang="ts">
/** The wordmark, or the A `mark` where space is tight. As tall as its box. */
import { logo } from '../logo'
defineProps<{ mark?: boolean }>()
</script>

<template><span class="ary-logo-box" v-html="mark ? logo.mark : logo.wordmark" /></template>
