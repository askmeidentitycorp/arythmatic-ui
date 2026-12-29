<script setup lang="ts">
import trash from '@arythmatic/icons/svg/ui/Trash2.svg?raw'
import { Alert, Button, Skeleton, Space, Spin, Tooltip } from 'ant-design-vue'
import { ref } from 'vue'
import { Banner, IconButton, PageHeader, SkeletonCards, SkeletonList, SkeletonTable, SkeletonText, Spinner, StatusPill, toast, ToastHost, type PillTone } from '../src'
import { svgIcon } from '../src/icons'

const IconTrash = svgIcon(trash)
const banner = ref(true)
// Stay on screen, so they can be looked at
function examples() {
  toast.info('Two people joined the batch', { duration: 0 })
  toast.success('Invoice sent', { description: 'Asha gets it by email in a minute.', action: { label: 'Undo', onClick: () => toast('Sending undone') }, duration: 0 })
  toast.error("Couldn't save the course", { description: "The server didn't answer. Your changes are still here.", duration: 0 })
}
const save = () => toast.promise(new Promise((r) => setTimeout(r, 1500)), { loading: 'Saving…', success: 'Saved', error: "Couldn't save" })
const tones: [PillTone, string][] = [['success', 'Paid'], ['neutral', 'Draft'], ['warn', 'Pending'], ['danger', 'Failed'], ['brand', 'New'], ['info', 'Note'], ['live', 'Live'], ['scheduled', 'Scheduled'], ['soon', 'Waiting']]
</script>

<template>
  <Banner v-if="banner" tone="warning" :on-dismiss="() => (banner = false)">Your trial ends in 3 days. <template #action><Button size="small">View plans</Button></template></Banner>
  <PageHeader title="Feedback" summary="Toasts, spinners, skeletons, tooltips, alerts, banners and status pills" />

  <h2 class="ary-section">Toast</h2>
  <Space wrap>
    <Button type="primary" @click="examples">Show examples</Button>
    <Button @click="toast.success('Course published')">Success</Button>
    <Button @click="toast.warning('Seats almost gone', '2 of 40 left.')">Warning</Button>
    <Button @click="toast.error('Payment failed', 'The card was declined.')">Error</Button>
    <Button @click="save">Promise</Button>
    <Button @click="toast.dismiss()">Close all</Button>
  </Space>

  <h2 class="ary-section">Status pills</h2>
  <p style="display: flex; gap: 8px; flex-wrap: wrap"><StatusPill v-for="[tone, text] in tones" :key="tone" :tone="tone">{{ text }}</StatusPill></p>

  <h2 class="ary-section">Tooltip</h2>
  <Space wrap>
    <IconButton label="Delete course" :icon="IconTrash" />
    <IconButton label="Delete, no tooltip" :icon="IconTrash" no-tooltip />
    <Tooltip title="Shown on hover and keyboard focus" :open="true" placement="right"><Button>Ant tooltip</Button></Tooltip>
  </Space>

  <h2 class="ary-section">Alert (Ant's a-alert) and Banner</h2>
  <div style="display: grid; gap: 12px; max-width: 720px">
    <Alert type="info" show-icon message="Lessons unlock one week at a time." />
    <Alert type="success" show-icon message="Certificates issued" description="All 24 learners who finished got theirs by email." closable />
    <Alert type="warning" show-icon message="Payment overdue" description="The invoice was due on 3 Dec."><template #action><Button size="small">Pay now</Button></template></Alert>
    <Alert type="error" show-icon message="Couldn't connect to Zoom" description="Reconnect it in Settings, then try again." />
  </div>
  <div style="display: grid; gap: 8px; margin-top: 16px">
    <Banner tone="info">Planned maintenance on Sunday, 02:00 to 03:00 UTC.</Banner>
    <Banner tone="success">Your plan is active again.</Banner>
    <Banner tone="error">Your last payment failed. <template #action><Button size="small">Update card</Button></template></Banner>
  </div>

  <h2 class="ary-section">Spinner</h2>
  <Space size="large" align="center"><Spinner size="sm" /><Spinner /><Spinner size="lg" label="Loading recordings" /><Spin /><Spin size="large" tip="Loading" ><div style="width: 160px; height: 40px" /></Spin></Space>

  <h2 class="ary-section">Skeleton</h2>
  <div style="display: grid; gap: 20px">
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px">
      <div class="ary-surface" style="padding: 16px"><SkeletonText /></div>
      <div class="ary-surface" style="padding: 0 16px"><SkeletonList :rows="3" /></div>
      <div class="ary-surface" style="padding: 16px"><Skeleton active avatar :paragraph="{ rows: 2 }" /></div>
    </div>
    <SkeletonTable :rows="4" :columns="4" />
    <SkeletonCards :count="3" />
  </div>
  <ToastHost />
</template>
