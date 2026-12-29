<script setup lang="ts">
import { Alert, Button, Card, Checkbox, DatePicker, Form, FormItem, Input, Modal, RadioButton, RadioGroup, Segmented, Space, Switch, TabPane, Tabs, Tag } from 'ant-design-vue'
import { ref } from 'vue'
import { Field, PageHeader, SelectField } from '../src'

const open = ref(false)
const seg = ref('Week')
const on = ref(true)
</script>

<template>
  <PageHeader title="Ant controls" summary="Plain Ant Design Vue, themed by ThemeProvider and style.css." />
  <Card title="Buttons and choices">
    <Space wrap>
      <Button type="primary">Primary</Button><Button>Default</Button><Button danger>Danger</Button><Button type="primary" danger>Delete</Button>
      <Button type="link">Link</Button><Button type="primary" disabled>Disabled</Button><Button @click="open = true">Open modal</Button>
      <Checkbox :checked="true">Checked</Checkbox><Field v-slot="f" label="Switch"><Switch v-bind="f" v-model:checked="on" /></Field><Segmented v-model:value="seg" :options="['Day', 'Week', 'Month']" />
      <RadioGroup value="a" button-style="solid"><RadioButton value="a">Solid</RadioButton><RadioButton value="b">Radio</RadioButton></RadioGroup>
    </Space>
    <p style="margin-top: 16px"><Tag v-for="c in ['gold', 'orange', 'volcano', 'green', 'lime', 'cyan', 'blue', 'red']" :key="c" :color="c">{{ c }}</Tag></p>
    <Tabs><TabPane key="1" tab="Details">First tab</TabPane><TabPane key="2" tab="Activity">Second tab</TabPane></Tabs>
  </Card>
  <Card title="Form" style="margin-top: 20px">
    <Form layout="vertical" style="max-width: 420px">
      <FormItem label="Name"><Input placeholder="Asha Rao" /></FormItem>
      <SelectField label="Plan" placeholder="Pick one" :options="[{ value: 1, label: 'Starter' }, { value: 2, label: 'Pro' }]" style="margin-bottom: 24px" />
      <SelectField label="No options" placeholder="Opens an empty list" :options="[]" style="margin-bottom: 24px" />
      <FormItem label="Starts" validate-status="error" help="Pick a date after today."><DatePicker style="width: 100%" /></FormItem>
    </Form>
    <Alert type="warning" show-icon message="Your trial ends in 3 days." />
  </Card>
  <Modal v-model:open="open" title="A modal" ok-text="Save">Text in a modal.</Modal>
</template>
