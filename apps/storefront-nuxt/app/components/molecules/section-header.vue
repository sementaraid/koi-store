<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

defineProps<{
  title: string
  titleShort?: string
  subtitle?: string
  subtitleShort?: string
  linkLabel?: string
  linkLabelShort?: string
  to?: RouteLocationRaw
}>()
</script>

<template>
  <div class="mb-3.5 flex items-end justify-between gap-3 md:mb-[18px] md:items-center">
    <div class="min-w-0">
      <h2 class="text-[19px] font-bold tracking-[-0.015em] md:text-[22px]">
        <AtomsResponsiveText :text="title" :short="titleShort" />
      </h2>
      <p v-if="subtitle" class="text-[12.5px] text-muted-foreground md:mt-0.5 md:text-sm">
        <AtomsResponsiveText :text="subtitle" :short="subtitleShort" />
      </p>
    </div>
    <NuxtLink
      v-if="to && linkLabel"
      :to
      class="shrink-0 rounded-sm text-[13px] font-semibold text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring md:text-sm"
    >
      <AtomsResponsiveText :text="linkLabel" :short="linkLabelShort" />
    </NuxtLink>
  </div>
</template>
