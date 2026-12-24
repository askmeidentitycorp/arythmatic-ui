<script setup lang="ts">
import { Button, Card, Checkbox, DatePicker, Input, Radio, RadioGroup, Space, Switch } from 'ant-design-vue'
import { ref } from 'vue'
import { Drawer, Field, PageHeader, SelectField } from '../src'

const plans = [{ value: 'starter', label: 'Starter' }, { value: 'pro', label: 'Pro' }, { value: 'team', label: 'Team' }]
const side = ref<'right' | 'left' | 'bottom'>('right')
const size = ref<'small' | 'middle' | 'large'>('middle')
const open = ref(false)
const nested = ref(false)
const show = (s: typeof side.value, z: typeof size.value = 'middle') => { side.value = s; size.value = z; open.value = true }
const plan = ref<string>()
const owner = ref('pro')
const notify = ref(true)
const digest = ref(false)
const name = ref('')
</script>

<template>
  <PageHeader title="Overlays and fields" summary="Drawer, and labelled Ant controls: Field and SelectField." />
  <Card title="Drawer">
    <Space wrap>
      <Button type="primary" data-open="right" @click="show('right')">Edit customer</Button>
      <Button @click="show('right', 'small')">Small</Button>
      <Button @click="show('right', 'large')">Large</Button>
      <Button @click="show('left')">From the left</Button>
      <Button data-open="bottom" @click="show('bottom')">Bottom sheet</Button>
    </Space>
  </Card>

  <Card title="Fields" style="margin-top: 20px">
    <div style="display: grid; gap: 16px; max-width: 420px">
      <Field v-slot="f" label="Name" required><Input v-bind="f" v-model:value="name" placeholder="Asha Rao" /></Field>
      <SelectField v-model:value="plan" label="Plan" hint="They can change it later." placeholder="Pick one" :options="plans" />
      <SelectField v-model:value="owner" label="Plan, with an error" error="Pro needs a billing address." :options="plans" />
      <SelectField label="Plan, disabled" value="starter" disabled :options="plans" />
      <Field v-slot="f" label="Starts" error="Pick a date after today."><DatePicker v-bind="f" style="width: 100%" /></Field>
      <Field v-slot="f" label="Email me when someone replies" hint="One email a day, at most."><Switch v-bind="f" v-model:checked="notify" /></Field>
      <Field v-slot="f" label="Weekly digest"><Switch v-bind="f" v-model:checked="digest" /></Field>
      <Field v-slot="f" label="Archived" hint="Only an admin can change this."><Switch v-bind="f" :checked="false" disabled /></Field>
    </div>
  </Card>

  <Card title="Ant checkboxes and radios, restyled" style="margin-top: 20px">
    <Space direction="vertical">
      <Space wrap>
        <Checkbox>Unchecked</Checkbox><Checkbox :checked="true">Checked</Checkbox>
        <Checkbox disabled>Disabled</Checkbox><Checkbox :checked="true" disabled>Disabled, checked</Checkbox>
      </Space>
      <RadioGroup value="m" name="billing"><Radio value="m">Monthly</Radio><Radio value="y">Yearly</Radio><Radio value="x" disabled>Lifetime</Radio></RadioGroup>
    </Space>
  </Card>

  <Drawer v-model:open="open" :side="side" :size="size" title="Edit customer" description="Changes are saved when you press Save.">
    <div style="display: grid; gap: 16px">
      <Field v-slot="f" label="Name" required><Input v-bind="f" default-value="Asha Rao" /></Field>
      <SelectField v-model:value="owner" label="Plan" :options="plans" />
      <Field v-slot="f" label="Email me when someone replies"><Switch v-bind="f" v-model:checked="notify" /></Field>
      <div><Button @click="nested = true">Open another drawer</Button></div>
      <p class="ary-muted">Tab stays inside. Escape, the close button and a click on the dimmed page close it.</p>
    </div>
    <template #footer><Button @click="open = false">Cancel</Button><Button type="primary" @click="open = false">Save</Button></template>
  </Drawer>
  <Drawer v-model:open="nested" title="Another drawer" size="small">
    <p>Escape closes only this one.</p>
  </Drawer>
</template>
