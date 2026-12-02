<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

defineProps<{
  title: string
  body: string
  cta?: string
  to?: RouteLocationRaw
}>()
</script>

<template>
  <div class="mt-3 rounded-2xl border border-dashed border-border px-5 py-10 text-center">
    <span class="mx-auto mb-3 grid size-13 place-items-center rounded-full bg-brand-soft text-primary">
      <IconsGavel class="size-6" />
    </span>
    <b class="block text-base">{{ title }}</b>
    <p class="mx-auto mt-1 max-w-[380px] text-[13.5px] text-subtle-foreground">{{ body }}</p>
    <NuxtLink
      v-if="cta && to"
      :to="to"
      class="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <IconsGavel class="size-4" />
      {{ cta }}
    </NuxtLink>
  </div>
</template>
