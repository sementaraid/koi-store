<script setup lang="ts">
import type { MyBidRow } from '~/utils/account'

const props = defineProps<{ row: MyBidRow; now: number }>()

const title = computed(() => props.row.lot.title ?? props.row.lot.variety ?? 'Lot')
const currentPrice = computed(() => props.row.lot.current_price ?? props.row.lot.ob)
const remaining = computed(() => Date.parse(props.row.lot.end_time) - props.now)
</script>

<template>
  <article class="min-w-0 rounded-2xl border border-border p-3.5 md:p-4">
    <div class="flex items-start gap-3">
      <NuxtLink
        :to="lotHref(row.lot_id)"
        class="size-[66px] shrink-0 overflow-hidden rounded-xl bg-pond md:size-20"
        :aria-label="`Lihat ${title}`"
      >
        <AtomsKoiThumb :src="row.lot.photos[0]" :alt="title" />
      </NuxtLink>

      <div class="min-w-0 flex-1">
        <p class="text-[12px] text-muted-foreground md:text-[12.5px]">
          Lot {{ String(row.lot.lot_number).padStart(2, '0') }}
          <template v-if="row.lot.auction.seller"> · {{ row.lot.auction.seller.name }}</template>
        </p>
        <h3 class="truncate text-[15px] font-bold">
          <NuxtLink :to="lotHref(row.lot_id)" class="hover:text-primary">{{ title }}</NuxtLink>
        </h3>
        <span
          class="mt-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11.5px] font-semibold"
          :class="row.position === 'highest' ? 'bg-success-soft text-success' : 'bg-live-soft text-live'"
        >
          <IconsTick v-if="row.position === 'highest'" class="size-3" />
          {{ bidStandingLabel(row.position) }}
        </span>
      </div>

      <div class="shrink-0 text-right">
        <p class="text-[12px] text-muted-foreground">Harga saat ini</p>
        <b class="block text-[15px] font-extrabold tabular-nums">{{ formatPrice(currentPrice) }}</b>
        <p class="mt-0.5 text-[12px] font-semibold text-live tabular-nums">
          {{ formatCountdown(remaining) }} lagi
        </p>
      </div>
    </div>

    <dl class="mt-3 grid grid-cols-2 gap-3 border-t border-border pt-3 text-[13px]">
      <div>
        <dt class="text-muted-foreground">Bid Anda</dt>
        <dd class="font-semibold tabular-nums">{{ formatPrice(row.my_highest_bid) }}</dd>
      </div>
      <div class="text-right">
        <dt class="text-muted-foreground">Ditutup</dt>
        <dd class="font-semibold">{{ formatDateTime(row.lot.end_time) }} WIB</dd>
      </div>
    </dl>
  </article>
</template>
