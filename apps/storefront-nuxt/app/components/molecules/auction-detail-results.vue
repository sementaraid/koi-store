<script setup lang="ts">
import type { AuctionDetail } from '~/utils/auction-form'
import type { StoreLotDetail } from '~/utils/bidding'
import type { SoldLot } from '~/utils/sold-lots'

const props = defineProps<{
  auction: AuctionDetail
  publicLots: Record<string, StoreLotDetail | null>
  bidsError: boolean
  soldLots: SoldLot[]
}>()

const SOLD_STATUSES = new Set(['won', 'paid', 'shipped', 'delivered', 'claimed'])

const STATUS: Record<string, { label: string; tone: string }> = {
  won: { label: 'Belum dibayar', tone: 'bg-surface-soft text-subtle-foreground' },
  paid: { label: 'Dibayar', tone: 'bg-brand-soft text-primary' },
  shipped: { label: 'Dikirim', tone: 'bg-brand-soft text-primary' },
  delivered: { label: 'Diterima', tone: 'bg-success-soft text-success' },
  claimed: { label: 'Klaim', tone: 'bg-live-soft text-live' },
  unsold: { label: 'Tidak laku', tone: 'bg-surface-soft text-subtle-foreground' },
  cancelled: { label: 'Dibatalkan', tone: 'bg-surface-soft text-muted-foreground' },
}
const FALLBACK_STATUS = { label: 'Tidak diketahui', tone: 'bg-surface-soft text-subtle-foreground' }
const PAID_STATUS = { label: 'Dana cair', tone: 'bg-success-soft text-success' }
const REFUNDED_STATUS = { label: 'Dana dikembalikan', tone: 'bg-live-soft text-live' }

const soldById = computed(() => new Map(props.soldLots.map((lot) => [lot.id, lot])))

const rows = computed(() =>
  props.auction.lots.map((lot, index) => {
    const sold = soldById.value.get(lot.id)
    const payout = sold?.payout ?? null
    const isSold = SOLD_STATUSES.has(lot.status)
    const publicLot = props.publicLots[lot.id] ?? null
    const winner = isSold ? (publicLot?.bids[0]?.bidder ?? null) : null

    const status =
      lot.status === 'cancelled'
        ? (STATUS.cancelled ?? FALLBACK_STATUS)
        : payout?.status === 'paid'
          ? PAID_STATUS
          : payout?.status === 'cancelled'
            ? REFUNDED_STATUS
            : (STATUS[lot.status] ?? FALLBACK_STATUS)

    return {
      lot,
      title: lot.title?.trim() || lot.variety || `Lot ${index + 1}`,
      meta: [lot.variety, lot.size_cm ? `${lot.size_cm} cm` : null].filter(Boolean).join(' · '),
      winner,
      winnerLabel:
        lot.status === 'cancelled'
          ? null
          : !isSold
            ? 'Pemenang —'
            : winner
              ? `Pemenang ${winner}`
              : props.bidsError
                ? 'Pemenang belum bisa dimuat'
                : 'Pemenang —',
      price: isSold ? lot.final_price : null,
      status,
      dateLabel: sold ? soldLotDateLabel(sold) : null,
      emptyPrice: lot.status === 'unsold' ? 'Tidak laku' : '—',
      href: lotHref(lot.id),
    }
  }),
)

const visibleCount = ref(5)
const visibleRows = computed(() => rows.value.slice(0, visibleCount.value))
const hiddenCount = computed(() => Math.max(0, rows.value.length - visibleCount.value))
</script>

<template>
  <section aria-labelledby="results-title" class="grid gap-2">
    <div class="flex items-baseline justify-between gap-3">
      <h2 id="results-title" class="text-lg font-bold">Hasil lelang</h2>
      <span class="text-sm text-subtle-foreground">{{ rows.length }} lot</span>
    </div>

    <div v-if="!rows.length" class="rounded-2xl bg-surface-soft px-4 py-6 text-center text-sm text-subtle-foreground">
      Belum ada lot.
    </div>

    <div v-else class="overflow-hidden rounded-2xl border border-border">
      <div
        v-for="(row, index) in visibleRows"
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
          <p v-if="row.winnerLabel" class="mt-0.5 text-xs text-subtle-foreground">{{ row.winnerLabel }}</p>
          <div class="mt-1 flex flex-wrap items-center gap-2 md:hidden">
            <b class="text-sm tabular-nums">{{ row.price !== null ? formatPrice(row.price) : row.emptyPrice }}</b>
            <span class="rounded-full px-2 py-0.5 text-xs font-semibold whitespace-nowrap" :class="row.status.tone">
              {{ row.status.label }}
            </span>
            <span v-if="row.dateLabel" class="text-xs text-subtle-foreground">{{ row.dateLabel }}</span>
          </div>
        </div>

        <div class="hidden w-28 shrink-0 text-right md:block">
          <b v-if="row.price !== null" class="block text-sm tabular-nums">{{ formatPrice(row.price) }}</b>
          <span v-else class="text-sm text-subtle-foreground">{{ row.emptyPrice }}</span>
          <span v-if="row.price !== null" class="block text-xs text-subtle-foreground">Harga akhir</span>
        </div>

        <div class="hidden w-36 shrink-0 md:block">
          <span class="rounded-full px-2 py-0.5 text-xs font-semibold whitespace-nowrap" :class="row.status.tone">
            {{ row.status.label }}
          </span>
          <span v-if="row.dateLabel" class="mt-0.5 block text-xs text-subtle-foreground">{{ row.dateLabel }}</span>
        </div>

        <NuxtLink
          :to="row.href"
          class="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:h-9 md:min-h-0 md:w-11 md:justify-end"
        >
          Detail
        </NuxtLink>
      </div>

      <button
        v-if="hiddenCount"
        type="button"
        class="flex min-h-11 w-full items-center justify-center border-t border-border px-4 text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        @click="visibleCount = rows.length"
      >
        Lihat {{ hiddenCount }} lot lainnya
      </button>
    </div>
  </section>
</template>
