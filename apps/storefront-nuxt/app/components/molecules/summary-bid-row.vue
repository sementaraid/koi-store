<script setup lang="ts">
import type { MyBidRow } from '~/utils/account'

const props = defineProps<{ row: MyBidRow; now: number }>()

const title = computed(() => props.row.lot.title ?? props.row.lot.variety ?? 'Lot')
const price = computed(() => props.row.lot.current_price ?? props.row.my_highest_bid)
const remaining = computed(() => Date.parse(props.row.lot.end_time) - props.now)
</script>

<template>
  <NuxtLink :to="lotHref(row.lot_id)" class="flex min-h-[68px] items-center gap-3 px-3.5 py-3 hover:bg-surface-soft md:gap-4 md:px-4 md:py-3.5">
    <span class="size-[52px] shrink-0 overflow-hidden rounded-[10px] bg-pond md:size-[68px] md:rounded-xl">
      <AtomsKoiThumb :src="row.lot.photos[0]" :alt="title" />
    </span>
    <span class="min-w-0 flex-1">
      <span class="block truncate text-sm font-semibold">{{ title }}</span>
      <span class="block truncate text-xs text-muted-foreground">
        Lot {{ String(row.lot.lot_number).padStart(2, '0') }}
        <span v-if="row.lot.auction.seller" class="hidden md:inline"> · {{ row.lot.auction.seller.name }}</span>
      </span>
      <span
        class="mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold"
        :class="row.position === 'highest' ? 'bg-success-soft text-success' : 'bg-live-soft text-live'"
      >
        <IconsTick v-if="row.position === 'highest'" class="size-3" />
        {{ bidStandingLabel(row.position) }}
      </span>
    </span>
    <span class="shrink-0 text-right">
      <b class="block text-sm font-bold tabular-nums">
        <span class="md:hidden">{{ formatShortPrice(price) }}</span>
        <span class="hidden md:inline">{{ formatPrice(price) }}</span>
      </b>
      <span
        class="block text-xs font-semibold tabular-nums"
        :class="withinADay(remaining) ? 'text-live' : 'text-muted-foreground'"
      >
        {{ formatCountdown(remaining) }}<span class="hidden md:inline"> lagi</span>
      </span>
    </span>
  </NuxtLink>
</template>
