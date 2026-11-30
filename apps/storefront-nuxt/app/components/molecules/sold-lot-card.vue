<script setup lang="ts">
import type { FullAddress, SoldLot, VendorClaim } from '~/utils/sold-lots'

const props = defineProps<{
  lot: SoldLot
  claim?: VendorClaim
  now: number
  reveal: () => Promise<FullAddress>
  ship: (tracking?: string) => Promise<unknown>
  decide: (action: 'accept' | 'dispute' | 'resolve') => Promise<unknown>
  video: () => Promise<string>
}>()
defineEmits<{ refresh: [] }>()

const title = computed(() => props.lot.product.title ?? 'Lot tanpa judul')
const status = computed(() => soldLotStatus(props.lot.status))
const steps = computed(() => wonSteps(props.lot))
const payout = computed(() => soldLotPayoutLabel(props.lot.payout))
const tracking = computed(() => shippedTrackingLabel(props.lot))
const unpaid = computed(() => soldLotUnpaidNotice(props.lot, props.now))
</script>

<template>
  <article class="min-w-0 rounded-2xl border border-border p-3.5 md:p-4">
    <div class="flex items-start gap-3">
      <span class="size-[66px] shrink-0 overflow-hidden rounded-xl bg-pond md:size-20">
        <AtomsKoiThumb :src="lot.product.thumbnail ?? undefined" :alt="title" />
      </span>

      <div class="min-w-0 flex-1">
        <p v-if="lot.closed_at" class="text-[12px] text-muted-foreground md:text-[12.5px]">
          Terjual {{ formatDateTimeShort(lot.closed_at) }}
        </p>
        <h3 class="truncate text-[15px] font-bold">{{ title }}</h3>
        <p class="truncate text-[12.5px] text-subtle-foreground">Pemenang: {{ lot.winner.name || '—' }}</p>
      </div>

      <div class="shrink-0 text-right">
        <b class="block text-[15px] font-extrabold tabular-nums">{{ lot.final_price ? formatPrice(lot.final_price) : '—' }}</b>
        <span class="mt-1 inline-block rounded-full px-2 py-0.5 text-[11.5px] font-semibold" :class="status.tone">
          {{ status.label }}
        </span>
      </div>
    </div>

    <MoleculesWonSteps :steps class="mt-3.5" />

    <div class="mt-3 grid gap-1.5">
      <MoleculesSoldLotAddress :address="lot.winner.address" :reveal />
      <p v-if="tracking" class="text-[12.5px] text-subtle-foreground">{{ tracking }}</p>
      <p v-if="payout" class="text-[12.5px] font-medium break-words">{{ payout }}</p>
      <p v-if="unpaid" class="text-[12.5px] font-medium text-live">{{ unpaid }}</p>
      <p v-else-if="lot.status === 'won' && lot.pay_by" class="text-[12.5px] text-subtle-foreground">
        <IconsClock class="mr-1 inline size-3.5 align-[-2px]" />
        Pemenang bayar sebelum {{ formatDateTimeShort(lot.pay_by) }}.
      </p>
    </div>

    <div v-if="lot.status === 'paid'" class="mt-3">
      <MoleculesSoldLotShip :lot-id="lot.id" :delivery-method="lot.auction.delivery_method" :ship @done="$emit('refresh')" />
    </div>

    <MoleculesSoldLotClaim v-if="claim" :claim :decide :video @done="$emit('refresh')" />
  </article>
</template>
