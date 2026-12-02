<script setup lang="ts">
import type { AuctionDetail } from '~/utils/auction-form'
import type { StoreLotDetail } from '~/utils/bidding'

const props = defineProps<{
  auction: AuctionDetail
  publicLots?: Record<string, StoreLotDetail | null>
  bidsError?: boolean
}>()

const live = computed(() => props.auction.status === 'live')
// D-046: a scheduled, live or closed auction has public lot pages. Pending and
// cancelled auctions are never public, so those rows carry no Detail link.
const publicStatus = computed(() => ['scheduled', 'live', 'closed'].includes(props.auction.status))

const rows = computed(() =>
  props.auction.lots.map((lot, index) => {
    const publicLot = live.value ? (props.publicLots?.[lot.id] ?? null) : null
    const title = lot.title?.trim() || lot.variety || `Lot ${index + 1}`
    const meta = [lot.variety, lot.size_cm ? `${lot.size_cm} cm` : null, lot.age].filter(Boolean).join(' · ')
    const bidder = publicLot?.bids[0]?.bidder ?? null
    const bidLabel = !live.value
      ? null
      : !publicLot
        ? 'Bid belum bisa dimuat'
        : publicLot.bid_count
          ? `${formatCount(publicLot.bid_count)} bid`
          : 'Belum ada bid'

    return {
      lot,
      title,
      meta,
      price: live.value ? (lot.current_price ?? lot.ob) : lot.ob,
      priceLabel: live.value ? 'Harga saat ini' : props.auction.status === 'cancelled' ? 'Tidak tayang' : 'Harga awal',
      bidder,
      bidLabel,
      href: publicStatus.value ? lotHref(lot.id) : null,
    }
  }),
)
</script>

<template>
  <section aria-labelledby="lots-title" class="grid gap-2">
    <div class="flex items-baseline justify-between gap-3">
      <h2 id="lots-title" class="text-lg font-bold">Lot</h2>
      <span class="text-sm text-subtle-foreground">{{ rows.length }} lot</span>
    </div>

    <div v-if="!rows.length" class="rounded-2xl bg-surface-soft px-4 py-6 text-center text-sm text-subtle-foreground">
      Belum ada lot.
    </div>

    <div v-else class="overflow-hidden rounded-2xl border border-border">
      <div
        class="hidden items-center gap-3 border-b border-border px-4 py-2.5 text-xs font-semibold text-subtle-foreground md:flex"
      >
        <span class="min-w-0 flex-1">Lot</span>
        <span class="shrink-0">Harga</span>
      </div>

      <div
        v-for="(row, index) in rows"
        :key="row.lot.id"
        class="flex items-start gap-3 px-3.5 py-3 md:px-4"
        :class="index ? 'border-t border-border' : ''"
      >
        <span class="size-12 shrink-0 overflow-hidden rounded-xl bg-pond">
          <AtomsKoiThumb :src="row.lot.photos[0]" :alt="row.title" />
        </span>

        <div class="min-w-0 flex-1">
          <b class="block text-sm leading-snug break-words">{{ row.title }}</b>
          <p v-if="row.meta" class="text-xs text-subtle-foreground">{{ row.meta }}</p>
          <p class="text-xs text-muted-foreground">
            OB {{ formatPrice(row.lot.ob) }} · KB {{ formatPrice(row.lot.kb) }}
            <template v-if="!live"> · {{ row.lot.photos.length }} foto</template>
          </p>
          <p v-if="live" class="mt-0.5 text-xs text-muted-foreground">
            <template v-if="row.bidder">{{ row.bidder }} · </template>{{ row.bidLabel }}
          </p>
        </div>

        <div class="flex shrink-0 flex-col items-end gap-0.5 text-right">
          <b class="text-sm tabular-nums">{{ formatPrice(row.price) }}</b>
          <span class="text-xs text-subtle-foreground">{{ row.priceLabel }}</span>
          <NuxtLink
            v-if="row.href"
            :to="row.href"
            class="inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:h-9 md:min-h-0"
          >
            Detail
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
