<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'
import { AUCTION_TABS, type AuctionTab } from '~/utils/auction'

const props = defineProps<{
  tab: AuctionTab
  liveCount: number | null
  upcomingCount: number | null
  resultsCount: number | null
  loading?: boolean
}>()

const items = computed(() =>
  AUCTION_TABS.map((item) => ({
    ...item,
    count: { live: props.liveCount, upcoming: props.upcomingCount, results: props.resultsCount }[item.id],
    unit: item.id === 'upcoming' ? ' lelang' : '',
  })),
)

const countLabel = (count: number | null) =>
  count === null ? undefined : count > 999 ? `${Math.floor(count / 1000)} rb` : String(count)
</script>

<template>
  <nav
    aria-label="Tab lelang"
    class="no-scrollbar -mx-4 mt-4 flex gap-[22px] overflow-x-auto border-b border-border px-4 text-sm text-subtle-foreground md:mx-0 md:mt-5 md:gap-7 md:px-0 md:text-[15px]"
  >
    <NuxtLink
      v-for="item in items"
      :key="item.id"
      :to="auctionsTabHref(item.id)"
      class="flex shrink-0 items-center gap-1.5 pb-2.5 transition-colors hover:text-foreground md:pb-3"
      :class="tab === item.id ? 'font-bold text-foreground shadow-[inset_0_-2px_0_var(--primary)]' : undefined"
    >
      <span class="md:hidden">{{ item.short }}</span>
      <span class="hidden md:inline">{{ item.label }}</span>
      <span
        v-if="item.count"
        class="rounded-full px-1.5 text-[11px] font-semibold md:text-xs"
        :class="tab === item.id ? 'bg-brand-soft text-primary' : 'bg-surface-soft text-subtle-foreground'"
      >
        {{ countLabel(item.count) }}<span class="hidden md:inline">{{ item.unit }}</span>
      </span>
      <Skeleton v-else-if="loading && item.count === null && !item.unit" class="h-4 w-5 rounded-full" />
    </NuxtLink>
    <NuxtLink :to="ROUTES.login" class="shrink-0 pb-2.5 transition-colors hover:text-foreground md:pb-3">
      Bid saya
    </NuxtLink>
  </nav>
</template>
