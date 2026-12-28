<script setup lang="ts">
/**
 * Jump anywhere or run an action from the keyboard: Ctrl+K (Cmd+K on a Mac) opens it, typing narrows it, the arrows pick, Enter runs.
 * Recent choices come first. Mount it once, in the app's frame. The React one takes the same props.
 *
 *   <CommandPalette v-model:open="palette" recent-key="lms.recent" :commands="[
 *     { id: 'new', label: 'New course', group: 'Create', icon: IconPlus, shortcut: ['Ctrl', 'N'], onSelect: create },
 *     { id: 'home', label: 'Dashboard', group: 'Go to', keywords: ['home'], onSelect: () => router.push('/') },
 *   ]" />
 *
 * Results from the server: `:filter="false"`, `:loading`, and watch `v-model:query`.
 */
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch, type Component } from 'vue'
import { groupCommands, hotkeyMatches, moveActive, readRecent, saveRecent, type Command } from '../commands'
import { svgIcon } from '../icons'
import { useLabels } from '../locale'
import { navSvg } from '../navIcons'

const props = withDefaults(defineProps<{
  commands: Command<Component>[]
  /** 'mod+k' is Cmd+K on a Mac and Ctrl+K elsewhere; null for none */
  hotkey?: string | null
  placeholder?: string
  /** localStorage key for the recently chosen commands. None, no recent list. */
  recentKey?: string
  maxRecent?: number
  /** Results are on their way */
  loading?: boolean
  /** false: list `commands` as given, the app has searched them already */
  filter?: boolean
  emptyText?: string
}>(), { hotkey: 'mod+k', maxRecent: 5, filter: true })
const open = defineModel<boolean>('open', { default: false })
const query = defineModel<string>('query', { default: '' })

const IconSearch = svgIcon(navSvg.search)
const id = useId()
const dialog = ref<HTMLDialogElement>()
const input = ref<HTMLInputElement>()
const recent = ref<string[]>([])
const active = ref(0)
let before: HTMLElement | null = null

const labels = useLabels()
const groups = computed(() => groupCommands(props.commands, query.value, { recent: recent.value, recentLabel: labels.recent, filter: props.filter }))
const flat = computed(() => groups.value.flatMap((g) => g.items))
const at = computed(() => Math.min(active.value, flat.value.length - 1))
const any = computed(() => flat.value.length > 0)
const optionId = (i: number) => `${id}-o${i}`
// Each option's place in the whole list, for aria-activedescendant
const place = computed(() => new Map(flat.value.map((c, i) => [c, i])))

function onKey(e: KeyboardEvent) {
  if (props.hotkey && hotkeyMatches(e, props.hotkey)) { e.preventDefault(); open.value = true }
}
onBeforeUnmount(() => { removeEventListener('keydown', onKey); if (open.value) dialog.value?.close() })

async function show(v: boolean) {
  const d = dialog.value
  if (!d) return
  if (v) {
    before = document.activeElement as HTMLElement | null
    query.value = ''
    recent.value = readRecent(props.recentKey)
    if (!d.open) d.showModal()
    await nextTick()
    input.value?.focus()
  } else {
    d.close()
    before?.focus()
  }
}
watch(open, show, { flush: 'post' })
onMounted(() => { addEventListener('keydown', onKey); if (open.value) show(true) })
watch([query, recent, () => props.commands], () => { active.value = moveActive(flat.value, -1, 'first') }, { immediate: true })
watch(at, async (i) => { await nextTick(); document.getElementById(optionId(i))?.scrollIntoView?.({ block: 'nearest' }) })

function choose(c?: Command<Component>) {
  if (!c || c.disabled) return
  recent.value = saveRecent(props.recentKey, c.id, props.maxRecent)
  open.value = false
  c.onSelect()
}
function onKeydown(e: KeyboardEvent) {
  const step = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : e.key === 'PageDown' ? 'last' : e.key === 'PageUp' ? 'first' : null
  if (step !== null) { e.preventDefault(); active.value = moveActive(flat.value, at.value, step) }
  else if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); choose(flat.value[at.value]) }
}
</script>

<template>
  <dialog ref="dialog" class="ary-cmdk" role="dialog" :aria-label="labels.commandPalette"
    @cancel.prevent="open = false" @mousedown="(e) => { if (e.target === e.currentTarget) open = false }">
    <div v-if="open" class="ary-cmdk__box">
      <div class="ary-cmdk__search">
        <IconSearch class="ary-cmdk__glass" />
        <input ref="input" v-model="query" type="text" role="combobox" :aria-label="placeholder ?? labels.searchCommands" :placeholder="placeholder ?? labels.searchCommands"
          autocomplete="off" spellcheck="false" aria-autocomplete="list" :aria-expanded="any" :aria-controls="any ? `${id}-list` : undefined"
          :aria-activedescendant="any && at >= 0 ? optionId(at) : undefined" @keydown="onKeydown" />
        <span v-if="loading" class="ary-spinner" role="status" :aria-label="labels.loading" />
      </div>
      <div v-if="any" :id="`${id}-list`" class="ary-cmdk__list" role="listbox" :aria-label="labels.commandPalette">
        <div v-for="g in groups" :key="g.id" role="group" :aria-labelledby="g.label ? `${id}-${g.id}` : undefined">
          <div v-if="g.label" :id="`${id}-${g.id}`" class="ary-cmdk__group">{{ g.label }}</div>
          <div v-for="c in g.items" :id="optionId(place.get(c)!)" :key="c.id" role="option" :aria-selected="place.get(c) === at" :aria-disabled="c.disabled || undefined"
            :class="['ary-cmdk__item', { active: place.get(c) === at }]"
            @mousemove="() => { if (place.get(c) !== at && !c.disabled) active = place.get(c)! }" @mousedown.prevent @click="choose(c)">
            <span v-if="c.icon" class="ary-cmdk__icon" aria-hidden="true"><component :is="c.icon" /></span>
            <span class="ary-cmdk__text"><span class="ary-cmdk__label">{{ c.label }}</span><span v-if="c.description" class="ary-cmdk__desc">{{ c.description }}</span></span>
            <span v-if="c.shortcut" class="ary-menu__keys" aria-hidden="true"><kbd v-for="k in c.shortcut" :key="k">{{ k }}</kbd></span>
          </div>
        </div>
      </div>
      <div v-else class="ary-cmdk__empty" role="status">{{ loading ? labels.loading : (emptyText ?? labels.noResults) }}</div>
      <div class="ary-cmdk__foot" aria-hidden="true">
        <span><kbd>↑</kbd><kbd>↓</kbd> {{ labels.toMove }}</span><span><kbd>↵</kbd> {{ labels.toChoose }}</span><span><kbd>Esc</kbd> {{ labels.toClose }}</span>
      </div>
    </div>
  </dialog>
</template>
