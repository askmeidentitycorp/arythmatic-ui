<script setup lang="ts">
/**
 * One thing in a grid: a course, a batch, a file.
 *
 *   <EntityCard title="Zero Trust Basics" :to="`/courses/${c.id}`" :image="c.thumbnail" :tint-key="c.category" cover-label="Security"
 *     :status="{ label: 'Draft' }" :meta="['Self-paced', '14 lessons']" :actions="[…]">
 *     <template #state><ProgressCell :value="c.done" label="Completion" /></template>
 *     <template #footer><PersonCell :name="c.teacher" /><MoneyCell :amount="c.price" currency="INR" /></template>
 *   </EntityCard>
 *
 * `cover`: the picture, or initials on a tint when there is none. `compact`: no cover. `file`: a type tile ("PDF") in its place.
 * The whole card opens `to`; the checkbox, menu and anything clickable in the slots still work on their own.
 */
import { computed, ref, watch } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'
import { initials, tint, type PillTone } from '../format'
import { useLabels } from '../locale'
import RowActionsMenu, { type RowAction } from './RowActionsMenu.vue'
import StatusPill from './StatusPill.vue'

const labels = useLabels()

const props = withDefaults(defineProps<{
  title: string
  to?: RouteLocationRaw
  variant?: 'cover' | 'compact' | 'file'
  image?: string | null
  /** Things with the same key get the same tint: a category, else an id. The title when left out. */
  tintKey?: string | number
  coverLabel?: string
  status?: { label: string; tone?: PillTone; color?: string }
  meta?: (string | null | undefined | false)[]
  fileType?: string
  selectable?: boolean
  /** Some card is selected: keep every checkbox in view */
  selecting?: boolean
  actions?: RowAction[]
}>(), { variant: 'cover', actions: () => [] })
const selected = defineModel<boolean>('selected', { default: false })
defineSlots<{ state?(): unknown; footer?(): unknown }>()

const broken = ref(false)
watch(() => props.image, () => { broken.value = false })
const picture = computed(() => props.variant === 'cover' && !!props.image && !broken.value)
const colors = computed(() => tint(props.tintKey ?? props.title))
</script>

<template>
  <article class="ary-surface ary-card" :class="[variant, { selected, selecting: selecting || selected }]">
    <div v-if="variant === 'cover'" class="ary-card__cover" :style="picture ? undefined : colors">
      <img v-if="picture" :src="image!" alt="" loading="lazy" @error="broken = true" />
      <template v-else>
        <span class="ary-card__initials" aria-hidden="true">{{ initials(title) }}</span>
        <span v-if="coverLabel" class="ary-card__cover-label ary-ellipsis">{{ coverLabel }}</span>
      </template>
    </div>
    <div class="ary-card__head">
      <span v-if="variant === 'file'" class="ary-card__tile" :style="colors" aria-hidden="true">{{ fileType }}</span>
      <StatusPill v-if="status" :tone="status.tone" :color="status.color">{{ status.label }}</StatusPill>
      <span class="ary-card__tools">
        <label v-if="selectable" class="ary-card__check"><input v-model="selected" type="checkbox" :aria-label="`${labels.select}: ${title}`" /></label>
        <RowActionsMenu class="ary-card__menu" :actions="actions" :label="`${labels.actions}: ${title}`" />
      </span>
    </div>
    <div class="ary-card__body">
      <h2 class="ary-card__title" :title="title"><RouterLink v-if="to" :to="to">{{ title }}</RouterLink><template v-else>{{ title }}</template></h2>
      <p v-if="meta?.some(Boolean)" class="ary-card__meta"><span v-for="m in meta.filter(Boolean)" :key="m as string">{{ m }}</span></p>
      <div v-if="$slots.state" class="ary-card__state"><slot name="state" /></div>
      <div v-if="$slots.footer" class="ary-card__foot"><slot name="footer" /></div>
    </div>
  </article>
</template>
