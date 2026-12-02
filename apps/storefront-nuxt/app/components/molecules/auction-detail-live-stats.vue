<script setup lang="ts">
import type { AuctionDetail } from '~/utils/auction-form'
import type { StoreLotDetail } from '~/utils/bidding'

const props = defineProps<{
  auction: AuctionDetail
  publicLots: Record<string, StoreLotDetail | null>
  bidsError: boolean
  now: number
}>()

const lots = computed(() => props.auction.lots)
const publicList = computed(() => Object.values(props.publicLots))

// Bid counts come from the public lot pages; one failed read marks the whole
// column unavailable rather than showing a believable wrong total.
const totalBids = computed(() => {
  if (props.bidsError) return null
  return publicList.value.reduce((total, lot) => total + (lot?.bid_count ?? 0), 0)
})

const bidders = computed(() => {
  const names = new Set<string>()
  for (const lot of publicList.value) {
    for (const bid of lot?.bids ?? []) names.add(bid.bidder)
  }
  return names.size
})

const currentValue = computed(() => lots.value.reduce((total, lot) => total + (lot.current_price ?? lot.ob), 0))
const obTotal = computed(() => lots.value.reduce((total, lot) => total + lot.ob, 0))

const closesAt = computed(() => Date.parse(props.auction.end_at))
const closed = computed(() => closesAt.value <= props.now)

// Compact form of the v5 mockup ("2h 22j 14m"). The scheduled end is the
// reference; individual lots can extend past it.
const countdown = computed(() => {
  const total = Math.max(0, Math.floor((closesAt.value - props.now) / 1000))
  const days = Math.floor(total / 86_400)
  const hours = Math.floor((total % 86_400) / 3_600)
  const minutes = Math.floor((total % 3_600) / 60)
  if (days) return `${days}h ${hours}j ${minutes}m`
  if (hours) return `${hours}j ${minutes}m`
  return `${minutes}m`
})

const bidNote = computed(() => {
  if (props.bidsError) return 'Bid belum bisa dimuat'
  if (!totalBids.value) return 'Belum ada bid'
  return `dari ${formatCount(bidders.value)} bidder`
})
</script>

<template>
  <section aria-labelledby="live-stats-title" class="rounded-2xl border border-border p-4">
    <h2 id="live-stats-title" class="sr-only">Statistik lelang live</h2>
    <div class="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4">
      <div class="col-span-2 rounded-xl bg-live-soft p-3 md:col-span-1">
        <p class="text-xs font-semibold tracking-wide text-live uppercase">Tutup dalam</p>
        <b class="mt-1 block text-2xl leading-tight font-extrabold text-live tabular-nums">
          {{ closed ? 'Selesai' : countdown }}
        </b>
        <p class="mt-0.5 text-xs text-live">{{ formatDateTimeShort(auction.end_at) }}</p>
      </div>

      <div class="rounded-xl bg-surface-soft p-3">
        <p class="text-xs font-semibold tracking-wide text-subtle-foreground uppercase">Total bid</p>
        <b class="mt-1 block text-2xl leading-tight font-extrabold tabular-nums">{{ totalBids ?? '—' }}</b>
        <p class="mt-0.5 text-xs text-subtle-foreground">{{ bidNote }}</p>
      </div>

      <div class="rounded-xl bg-surface-soft p-3">
        <p class="text-xs font-semibold tracking-wide text-subtle-foreground uppercase">Nilai saat ini</p>
        <b class="mt-1 block text-2xl leading-tight font-extrabold tabular-nums">
          {{ formatShortPrice(currentValue) }}
        </b>
        <p class="mt-0.5 text-xs text-subtle-foreground">OB total {{ formatShortPrice(obTotal) }}</p>
      </div>
    </div>
  </section>
</template>
