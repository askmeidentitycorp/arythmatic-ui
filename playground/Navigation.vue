<script setup lang="ts">
import { Badge, Breadcrumb, BreadcrumbItem, Button, Card, DatePicker, Dropdown, Menu, Pagination, RangePicker, Space } from 'ant-design-vue'
import dayjs, { type Dayjs } from 'dayjs'
import { h, ref } from 'vue'
import { CommandPalette, DataTable, hotkeyKeys, PageHeader, type Command } from '../src'
import { IconSearch } from '../src/icons'

const page = ref(3)
const size = ref(20)
const day = ref<Dayjs>(dayjs('2026-12-24'))
const period = ref<[Dayjs, Dayjs]>([dayjs('2026-12-08'), dayjs('2026-12-19')])
const palette = ref(false)
const said = ref('')
const go = (what: string) => () => { said.value = what }
const commands: Command[] = [
  { id: 'home', label: 'Dashboard', group: 'Go to', keywords: ['home', 'start'], onSelect: go('Dashboard') },
  { id: 'courses', label: 'Courses', group: 'Go to', description: 'Every course, draft or live', onSelect: go('Courses') },
  { id: 'people', label: 'Learners', group: 'Go to', keywords: ['students', 'people'], onSelect: go('Learners') },
  { id: 'new-course', label: 'New course', group: 'Create', shortcut: ['Ctrl', 'Shift', 'C'], onSelect: go('New course') },
  { id: 'new-batch', label: 'New batch', group: 'Create', onSelect: go('New batch') },
  { id: 'invite', label: 'Invite a learner', group: 'Create', disabled: true, description: 'Your plan is full', onSelect: go('Invite') },
  { id: 'theme', label: 'Switch to dark mode', group: 'Settings', keywords: ['appearance', 'theme'], onSelect: go('Dark mode') },
]
const rows = Array.from({ length: 46 }, (_, i) => ({ id: i + 1, name: `Learner ${i + 1}`, score: (i * 37) % 100 }))
const columns = [
  { title: 'Name', dataIndex: 'name', key: 'name', sorter: (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name, undefined, { numeric: true }) },
  { title: 'Score', dataIndex: 'score', key: 'score', align: 'right' as const, sorter: (a: { score: number }, b: { score: number }) => a.score - b.score, defaultSortOrder: 'descend' as const },
]
const menu = h(Menu, { items: [
  { type: 'group', label: 'Show', key: 'show', children: [{ key: 'grid', label: 'As cards' }, { key: 'table', label: 'As a table' }] },
  { type: 'divider' },
  { key: 'export', label: 'Export' },
  { key: 'more', label: 'Share', children: [{ key: 'link', label: 'Copy link' }, { key: 'mail', label: 'Email' }] },
  { type: 'divider' },
  { key: 'delete', label: 'Delete all', danger: true },
] })
</script>

<template>
  <PageHeader title="Navigation and data" summary="Ant's pagination, breadcrumb, menus, dates and badges in the library look, and the CommandPalette." />
  <div style="display: grid; gap: var(--space-5)">
    <Card title="Breadcrumb and badges">
      <Breadcrumb>
        <BreadcrumbItem><a href="#/">Courses</a></BreadcrumbItem><BreadcrumbItem><a href="#/">Security</a></BreadcrumbItem>
        <BreadcrumbItem><a href="#/">Zero Trust Basics</a></BreadcrumbItem><BreadcrumbItem>Lesson 3</BreadcrumbItem>
      </Breadcrumb>
      <Space size="large" style="margin-top: var(--space-5)" wrap>
        <Badge :count="5"><Button aria-label="Messages, 5 unread">Messages</Button></Badge>
        <Badge :count="128" :overflow-count="99"><Button>Inbox</Button></Badge>
        <Badge dot><Button>Updates</Button></Badge>
        <Badge :count="12" :number-style="{ background: 'var(--primary)', color: 'var(--on-primary)' }" />
        <Badge status="success" text="Live" /><Badge status="warning" text="Pending" /><Badge status="error" text="Failed" />
      </Space>
    </Card>
    <Card title="Menus and dates">
      <Space wrap align="end">
        <Dropdown :trigger="['click']"><Button data-test="vue-menu">Options</Button><template #overlay><component :is="menu" /></template></Dropdown>
        <label class="ary-field">Due date<DatePicker v-model:value="day" format="DD/MM/YYYY" data-test="vue-date" /></label>
        <label class="ary-field">Period<RangePicker v-model:value="period" format="DD/MM/YYYY" /></label>
        <DatePicker disabled placeholder="Disabled" />
      </Space>
    </Card>
    <Card title="Pages">
      <Pagination v-model:current="page" v-model:page-size="size" :total="128" show-size-changer :show-total="(t: number, r: [number, number]) => `${r[0]}–${r[1]} of ${t}`" />
      <Pagination style="margin-top: var(--space-4)" :current="2" :total="50" simple />
    </Card>
    <DataTable :data-source="rows" :columns="columns" row-key="id" :pagination="{ pageSize: 8, showSizeChanger: false }" />
    <Card title="Command palette">
      <Space wrap>
        <Button data-test="vue-palette" @click="palette = true"><IconSearch />Search<kbd class="ary-chip">{{ hotkeyKeys('mod+k').join(' ') }}</kbd></Button>
        <span aria-live="polite" class="ary-muted">{{ said && `Ran: ${said}` }}</span>
      </Space>
    </Card>
  </div>
  <CommandPalette v-model:open="palette" recent-key="ary-ui.recent" :commands="commands" />
</template>
