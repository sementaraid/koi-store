<script setup lang="ts">
import type { BidTab } from '~/utils/my-bids'

defineProps<{ tab: BidTab; counts: { aktif: number; menang: number; kalah: number } }>()
</script>

<template>
  <nav
    aria-label="Filter bid"
    class="no-scrollbar mt-3 flex gap-2 overflow-x-auto md:mt-5 md:gap-6 md:border-b md:border-border md:text-sm md:text-subtle-foreground"
  >
    <NuxtLink
      v-for="item in BID_TABS"
      :key="item.id"
      :to="bidTabHref(item.id)"
      class="flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-border px-3.5 text-[13.5px] whitespace-nowrap md:min-h-0 md:rounded-none md:border-0 md:px-0 md:pb-3"
      :class="
        tab === item.id
          ? 'border-primary bg-brand-soft font-semibold text-primary md:bg-transparent md:font-bold md:text-foreground md:shadow-[inset_0_-2px_0_var(--primary)]'
          : 'text-subtle-foreground hover:border-primary/40 hover:text-foreground'
      "
      :aria-current="tab === item.id ? 'page' : undefined"
    >
      {{ item.label }}
      <span
        class="rounded-full px-1.5 text-[11.5px] font-semibold"
        :class="tab === item.id ? 'bg-white/70 text-primary md:bg-brand-soft' : 'bg-surface-soft text-subtle-foreground'"
      >
        {{ counts[item.id] }}
      </span>
    </NuxtLink>
  </nav>
</template>
