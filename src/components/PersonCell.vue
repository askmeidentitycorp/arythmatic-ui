<script setup lang="ts">
/** Avatar and name, with an optional second line and link: <PersonCell :name="u.name" :avatar="u.photo" :sub="u.email" :to="`/users/${u.id}`" /> */
import { RouterLink, type RouteLocationRaw } from 'vue-router'
import PersonAvatar from './PersonAvatar.vue'

defineProps<{ name?: string | null; avatar?: string | null; sub?: string | null; to?: RouteLocationRaw | null }>()
</script>

<template>
  <span v-if="!name" class="ary-muted">—</span>
  <span v-else class="ary-person">
    <PersonAvatar :name="name" :src="avatar" />
    <span class="ary-person__text">
      <RouterLink v-if="to" :to="to" class="ary-person__name ary-ellipsis" :title="name">{{ name }}</RouterLink>
      <span v-else class="ary-person__name ary-ellipsis" :title="name">{{ name }}</span>
      <span v-if="sub" class="ary-muted ary-small ary-ellipsis" :title="sub">{{ sub }}</span>
    </span>
  </span>
</template>
