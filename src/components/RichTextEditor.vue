<script setup lang="ts">
/**
 * Formatted text as HTML: <RichTextEditor v-model="html" label="Message" placeholder="Write a message" />
 *
 *   :fields="[{ key: 'name', label: 'Customer name' }]"   adds "Insert field", which writes {{name}}
 *   images                                               adds pictures by web address
 *   :top-heading="1"                                     "Heading" makes an h1 (emails); it makes an h2 by default (pages have their own h1)
 *   <template #tools="{ editor }">                       your own buttons, class "ary-editor__tool"
 *
 * The HTML is whatever a person typed or pasted: clean it on the server before you show it to others.
 */
import { EditorContent, useEditor } from '@tiptap/vue-3'
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { applyImage, applyLink, blocks, currentBlock, editorExtensions, editorHtml, editorTools, setBlock, syncEditor, type Block } from '../editorTools'
import { useLabels } from '../locale'
import { sized, svg } from '../svg'

const labels = useLabels()

const props = withDefaults(defineProps<{
  label: string
  placeholder?: string
  fields?: { key: string; label: string }[]
  images?: boolean
  topHeading?: 1 | 2
  disabled?: boolean
}>(), { topHeading: 2 })
const model = defineModel<string>({ required: true })

const editor = useEditor({
  content: model.value,
  editable: !props.disabled,
  extensions: editorExtensions(props.placeholder),
  editorProps: { attributes: { role: 'textbox', 'aria-multiline': 'true', 'aria-label': props.label } },
  onUpdate: ({ editor: e }) => { model.value = editorHtml(e) },
})
watch(model, (html) => syncEditor(editor.value, html))
watch(() => props.disabled, (off) => editor.value?.setEditable(!off))
onBeforeUnmount(() => editor.value?.destroy())

// The address row under the toolbar, for a link or a picture.
const asking = ref<'link' | 'image' | null>(null)
const address = ref('')
const alt = ref('')
const refused = ref(false)
const input = ref<HTMLInputElement>()
function ask(what: 'link' | 'image') {
  asking.value = asking.value === what ? null : what
  address.value = what === 'link' ? editor.value?.getAttributes('link').href ?? '' : ''
  alt.value = ''
  refused.value = false
  nextTick(() => input.value?.focus())
}
function apply(typed: string) {
  const e = editor.value
  if (!e) return
  refused.value = !(asking.value === 'link' ? applyLink(e, typed) : applyImage(e, typed, alt.value))
  if (!refused.value) asking.value = null
}
function insertField(e: Event) {
  const select = e.target as HTMLSelectElement
  editor.value?.chain().focus().insertContent(`{{${select.value}}}`).run()
  select.value = ''
}
</script>

<template>
  <div class="ary-editor" :class="{ disabled }">
    <div v-if="editor && !disabled" class="ary-editor__bar" role="toolbar" :aria-label="labels.formatting">
      <select class="ary-editor__select" :aria-label="labels.formatting" :value="currentBlock(editor, topHeading)" @change="setBlock(editor!, ($event.target as HTMLSelectElement).value as Block, topHeading)">
        <option v-for="b in blocks" :key="b" :value="b">{{ labels[b] }}</option>
      </select>
      <template v-for="(group, i) in editorTools" :key="i">
        <span class="ary-editor__sep" />
        <button v-for="t in group" :key="t.name" type="button" class="ary-editor__tool" :title="labels[t.name]" :aria-label="labels[t.name]" :aria-pressed="editor.isActive(t.active!)" @click="t.run(editor!)" v-html="sized(svg[t.name])" />
      </template>
      <span class="ary-editor__sep" />
      <button type="button" class="ary-editor__tool" :title="labels.link" :aria-label="labels.link" :aria-pressed="editor.isActive('link')" :aria-expanded="asking === 'link'" @click="ask('link')" v-html="sized(svg.link)" />
      <button v-if="images" type="button" class="ary-editor__tool" :title="labels.image" :aria-label="labels.image" :aria-expanded="asking === 'image'" @click="ask('image')" v-html="sized(svg.image)" />
      <select v-if="fields?.length" class="ary-editor__select" :aria-label="labels.insertField" @change="insertField">
        <option value="" selected disabled>{{ labels.insertField }}</option>
        <option v-for="f in fields" :key="f.key" :value="f.key">{{ f.label }}</option>
      </select>
      <slot name="tools" :editor="editor" />
      <span class="ary-editor__end">
        <button v-for="name in (['undo', 'redo'] as const)" :key="name" type="button" class="ary-editor__tool" :title="labels[name]" :aria-label="labels[name]" :disabled="!editor.can()[name]()" @click="editor!.chain().focus()[name]().run()" v-html="sized(svg[name])" />
      </span>
    </div>
    <div v-if="asking" class="ary-editor__ask" @keydown.esc.stop="asking = null">
      <input ref="input" v-model="address" class="ary-input" inputmode="url" :aria-label="asking === 'link' ? labels.webAddress : labels.imageAddress" :placeholder="asking === 'link' ? labels.webAddress : labels.imageAddress" :aria-invalid="refused" @keydown.enter.prevent="apply(address)" />
      <input v-if="asking === 'image'" v-model="alt" class="ary-input" :aria-label="labels.imageText" :placeholder="labels.imageText" @keydown.enter.prevent="apply(address)" />
      <button type="button" class="ary-btn primary" @click="apply(address)">{{ labels.apply }}</button>
      <button v-if="asking === 'link' && editor?.isActive('link')" type="button" class="ary-btn" @click="apply('')">{{ labels.remove }}</button>
    </div>
    <EditorContent :editor="editor" class="ary-editor__content" />
  </div>
</template>
