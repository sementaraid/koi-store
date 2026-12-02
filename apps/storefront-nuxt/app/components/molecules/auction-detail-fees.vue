<script setup lang="ts">
import type { AuctionDetail, FeeCategory } from '~/utils/auction-form'

const props = defineProps<{
  auction: AuctionDetail
  category: FeeCategory | null
  status: 'pending_approval' | 'scheduled' | 'live'
}>()

// The stored listing_fee is the total charged at submit (D-032). Only show the
// per-lot multiplication when it agrees with that snapshot; an admin override
// would make the two differ.
const perLot = computed(() => {
  if (!props.category || props.auction.fee_override_listing_fee !== null) return null
  if (props.category.listing_fee * props.auction.lots.length !== props.auction.listing_fee) return null
  return props.category.listing_fee
})

const note = computed(() => {
  if (props.status === 'pending_approval') return 'Biaya pasang dipotong dari saldo setelah lelang disetujui.'
  if (props.status === 'scheduled') return 'Biaya pasang sudah dipotong dari saldo saat lelang disetujui.'
  return 'Biaya pasang sudah dipotong dari saldo.'
})
</script>

<template>
  <section aria-labelledby="fees-title" class="grid gap-2">
    <h2 id="fees-title" class="text-lg font-bold">Biaya</h2>
    <dl class="grid gap-2.5 rounded-2xl border border-border p-4 text-sm">
      <div class="flex items-baseline justify-between gap-3">
        <dt class="text-subtle-foreground">
          Biaya pasang
          <span v-if="perLot !== null">({{ auction.lots.length }} × {{ formatPrice(perLot) }})</span>
        </dt>
        <dd class="font-semibold tabular-nums">{{ formatPrice(auction.listing_fee) }}</dd>
      </div>
      <div class="flex items-baseline justify-between gap-3">
        <dt class="text-subtle-foreground">Biaya ikut pembeli per lot</dt>
        <dd class="font-semibold tabular-nums">{{ formatPrice(auction.join_fee) }}</dd>
      </div>
      <p class="text-xs text-muted-foreground">{{ note }}</p>
    </dl>
  </section>
</template>
