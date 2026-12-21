<script setup lang="ts">
import { Card } from 'ant-design-vue'
import { money, PageHeader } from '../src'
import { Chart } from '../src/chart'
import { live, months, overdue, paid, topics } from './data'
const inr = (v: number) => money(v, 'INR')
</script>

<template>
  <PageHeader title="Reports" summary="January to December" />
  <div class="ary-cards" style="--ary-card-min: 420px">
    <Card title="Revenue"><Chart label="Revenue by month" :categories="months" :series="[{ name: 'Paid', data: paid }]" :format="inr" /></Card>
    <Card title="Paid and overdue"><Chart stacked label="Paid and overdue by month" :categories="months" :series="[{ name: 'Paid', data: paid }, { name: 'Overdue', data: overdue }]" :format="inr" /></Card>
    <Card title="Live classes"><Chart type="line" integer label="Live classes by month" :categories="months" :series="[{ name: 'Classes', data: live }]" /></Card>
    <Card title="Learners by topic"><Chart type="line" integer label="Learners by topic and month" :categories="months"
      :series="topics.slice(1).concat('Other').map((name, i) => ({ name, data: live.map((v, m) => v * (5 - i) + ((m * 7 + i * 5) % 11)) }))" /></Card>
    <Card title="Enrolments by course"><Chart horizontal integer label="Enrolments by course" :categories="topics" :series="[{ name: 'Enrolments', data: [128, 96, 74, 51, 22] }]" /></Card>
  </div>
</template>
