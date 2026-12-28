<script setup lang="ts">
/**
 * News about the whole app or account, full width at the top of the page: a trial running out, a payment that failed,
 * planned downtime. One at a time. Replaces the LMS TrialBanner and BillingStatusBanner shells.
 *
 *   <Banner tone="warning" :on-dismiss="hide">Your trial ends in 3 days. <template #action><a-button size="small">View plans</a-button></template></Banner>
 *
 * Inside a page, about one part of it, use Ant's <a-alert> (style.css gives it the same tones); for news that passes, a toast.
 * `onDismiss` adds the named close button; remember the choice yourself.
 */
import { closeSvg, toneSvg, type FeedbackTone } from '../feedbackSvg'
import { useLabels } from '../locale'

withDefaults(defineProps<{ tone?: FeedbackTone; onDismiss?: () => void }>(), { tone: 'info', onDismiss: undefined })
defineSlots<{ default(): unknown; action?(): unknown }>()
const labels = useLabels()
</script>

<template>
  <div class="ary-banner" :class="tone" :role="tone === 'error' ? 'alert' : 'status'">
    <div class="ary-banner__inner">
      <span class="ary-banner__icon ary-icon" aria-hidden="true" v-html="toneSvg[tone]" />
      <span class="ary-banner__text"><slot /></span>
      <span v-if="$slots.action" class="ary-banner__action"><slot name="action" /></span>
    </div>
    <button v-if="onDismiss" type="button" class="ary-dismiss" :aria-label="labels.dismiss" @click="onDismiss"><span class="ary-icon" aria-hidden="true" v-html="closeSvg" /></button>
  </div>
</template>
