<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

defineProps<{ name: string; swatch?: string; to: RouteLocationRaw }>()
</script>

<template>
  <NuxtLink
    :to
    class="flex shrink-0 items-center gap-[7px] rounded-full py-1.5 pr-3 text-[13px] whitespace-nowrap text-subtle-foreground transition-colors md:gap-2 md:py-[7px] md:pr-3.5 md:text-sm"
    :class="
      swatch
        ? 'bg-surface-soft pl-[7px] hover:bg-muted md:pl-[9px]'
        : 'border border-border bg-background pl-3 hover:bg-surface-soft md:pl-3.5'
    "
  >
    <span
      v-if="swatch"
      aria-hidden="true"
      class="size-5 shrink-0 rounded-full border border-black/10 md:size-[22px]"
      :style="{ background: swatch }"
    />
    {{ name }}
  </NuxtLink>
</template>
