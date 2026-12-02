<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import type { MyBidRow } from '~/utils/account'

const props = defineProps<{ row: MyBidRow; now: number }>()

const title = computed(() => {
  const label = props.row.lot.title ?? props.row.lot.variety ?? 'Lot'
  return props.row.lot.size_cm ? `${label} · ${props.row.lot.size_cm} cm` : label
})
const currentPrice = computed(() => props.row.lot.current_price ?? props.row.lot.ob)
const remaining = computed(() => Date.parse(props.row.lot.end_time) - props.now)
const outbid = computed(() => props.row.position === 'outbid')
</script>

<template>
  <article
    class="min-w-0 rounded-2xl border p-3.5 md:p-4"
    :class="outbid ? 'border-live/30 bg-live-soft/40' : 'border-border'"
  >
    <div class="flex items-start gap-3 md:grid md:grid-cols-[72px_minmax(0,1fr)_112px_112px_128px_112px] md:items-center md:gap-4">
      <NuxtLink
        :to="lotHref(row.lot_id)"
        class="size-14 shrink-0 overflow-hidden rounded-xl bg-pond md:size-[72px]"
        :aria-label="`Lihat ${title}`"
      >
        <AtomsKoiThumb :src="row.lot.photos[0]" :alt="title" />
      </NuxtLink>

      <div class="min-w-0 flex-1">
        <p class="text-[12px] text-muted-foreground md:text-[12.5px]">
          {{ bidLotNumberLabel(row.lot.lot_number) }}
          <span class="md:hidden"> · {{ formatCountdown(remaining) }} lagi</span>
          <span v-if="row.lot.auction.seller" class="hidden md:inline"> · {{ row.lot.auction.seller.name }}</span>
        </p>
        <h3 class="truncate text-[15px] font-bold">
          <NuxtLink :to="lotHref(row.lot_id)" class="hover:text-primary">{{ title }}</NuxtLink>
        </h3>
        <span
          class="mt-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11.5px] font-semibold"
          :class="outbid ? 'bg-live-soft text-red-700' : 'bg-success-soft text-emerald-700'"
        >
          <IconsTick v-if="!outbid" class="size-3" />
          {{ outbid ? 'Tersalip' : 'Anda tertinggi' }}
        </span>
      </div>

      <div class="shrink-0 text-right md:hidden">
        <b class="text-[14px] font-extrabold tabular-nums">{{ formatShortPrice(currentPrice) }}</b>
      </div>

      <div class="hidden md:block">
        <p class="text-[12px] text-muted-foreground">Bid Anda</p>
        <b class="text-[14px] font-semibold tabular-nums">{{ formatPrice(row.my_highest_bid) }}</b>
      </div>
      <div class="hidden md:block">
        <p class="text-[12px] text-muted-foreground">Harga saat ini</p>
        <b class="text-[14px] font-semibold tabular-nums" :class="outbid ? 'text-live' : ''">
          {{ formatPrice(currentPrice) }}
        </b>
      </div>
      <div class="hidden md:block">
        <b class="block text-[13.5px] font-semibold" :class="outbid ? 'text-live' : ''">
          {{ formatCountdown(remaining) }} lagi
        </b>
        <small class="block text-[11.5px] text-muted-foreground">{{ formatDateTimeShort(row.lot.end_time) }}</small>
      </div>
      <Button
        as-child
        :variant="outbid ? 'default' : 'outline'"
        class="hidden h-9 rounded-full px-4 text-[13px] font-semibold md:flex"
      >
        <NuxtLink :to="lotHref(row.lot_id)">{{ outbid ? 'Naikkan bid' : 'Lihat lot' }}</NuxtLink>
      </Button>
    </div>

    <div
      class="mt-2.5 flex items-center gap-3 border-t pt-2.5 md:hidden"
      :class="outbid ? 'border-live/15' : 'justify-end border-border'"
    >
      <p v-if="outbid" class="min-w-0 flex-1 text-[12.5px] text-subtle-foreground">
        Anda {{ formatShortPrice(row.my_highest_bid) }} ·
        <b class="text-live">kini {{ formatShortPrice(currentPrice) }}</b>
      </p>
      <Button
        as-child
        :variant="outbid ? 'default' : 'outline'"
        class="h-11 shrink-0 rounded-full px-4 text-[13px] font-semibold"
      >
        <NuxtLink :to="lotHref(row.lot_id)">{{ outbid ? 'Naikkan bid' : 'Lihat lot' }}</NuxtLink>
      </Button>
    </div>
  </article>
</template>
