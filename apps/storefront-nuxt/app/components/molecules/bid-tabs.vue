<script setup lang="ts">
import type { BidTab } from '~/utils/my-bids'

defineProps<{ tab: BidTab; counts: { aktif: number; menang: number; kalah: number } }>()
</script>

<template>
  <nav aria-label="Filter bid" class="mt-4 flex gap-6 border-b border-border text-sm text-subtle-foreground md:mt-5">
    <NuxtLink
      v-for="item in BID_TABS"
      :key="item.id"
      :to="bidTabHref(item.id)"
      class="flex items-center gap-1.5 pb-3 whitespace-nowrap"
      :class="tab === item.id ? 'font-bold text-foreground shadow-[inset_0_-2px_0_var(--primary)]' : 'hover:text-foreground'"
      :aria-current="tab === item.id ? 'page' : undefined"
    >
      {{ item.label }}
      <span
        class="rounded-full px-1.5 text-[11.5px] font-semibold"
        :class="tab === item.id ? 'bg-brand-soft text-primary' : 'bg-surface-soft text-subtle-foreground'"
      >
        {{ counts[item.id] }}
      </span>
    </NuxtLink>
  </nav>
</template>
