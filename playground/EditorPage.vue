<script setup lang="ts">
import { ref } from 'vue'
import { PageHeader } from '../src'
import { RichTextEditor } from '../src/editor'
import { message } from './data'
const html = ref(message)
const note = ref('')
</script>

<template>
  <PageHeader title="Editor" summary="Formatted text, saved as HTML" />
  <div style="max-width: 760px; display: grid; gap: 20px">
    <RichTextEditor v-model="html" images :top-heading="1" label="Email body" :fields="[{ key: 'name', label: 'Customer name' }, { key: 'amount', label: 'Amount due' }]" />
    <RichTextEditor v-model="note" label="Note" placeholder="Write a note" />
    <RichTextEditor :model-value="'<p>This one can only be read.</p>'" disabled label="Locked note" />
    <pre class="ary-small ary-muted" style="white-space: pre-wrap">{{ html }}</pre>
  </div>
</template>
