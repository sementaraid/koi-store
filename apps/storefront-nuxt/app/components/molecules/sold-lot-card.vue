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
const when = computed(() => soldLotDateLabel(props.lot))
const city = computed(() => maskedAddressLabel(props.lot.winner.address))
</script>

<template>
  <article class="min-w-0 p-3 md:p-4">
    <div class="flex items-start gap-3">
      <span class="size-[56px] shrink-0 overflow-hidden rounded-[10px] bg-pond md:size-[60px]">
        <AtomsKoiThumb :src="lot.product.thumbnail ?? undefined" :alt="title" />
      </span>

      <div class="min-w-0 flex-1">
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <h3 class="truncate text-[14px] font-bold md:text-[14.5px]">{{ title }}</h3>
            <p class="truncate text-[12px] text-subtle-foreground md:text-[12.5px]">{{ city }}</p>
          </div>
          <b class="shrink-0 text-[14px] font-extrabold tabular-nums md:text-[14.5px]">
            {{ lot.final_price ? formatPrice(lot.final_price) : '—' }}
          </b>
        </div>

        <div class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-muted-foreground md:text-[12.5px]">
          <span class="rounded-full px-2 py-0.5 text-[11.5px] font-semibold" :class="status.tone">
            {{ status.label }}
          </span>
          <span v-if="when">{{ when }}</span>
          <span v-if="tracking">· {{ tracking }}</span>
        </div>

        <p v-if="unpaid" class="mt-1 text-[12px] font-medium text-live">{{ unpaid }}</p>
        <p v-else-if="lot.status === 'won' && lot.pay_by" class="mt-1 text-[12px] text-subtle-foreground">
          Pemenang bayar sebelum {{ formatDateTimeShort(lot.pay_by) }}.
        </p>
        <p v-if="payout" class="mt-1 text-[12.5px] font-medium break-words">{{ payout }}</p>
      </div>
    </div>

    <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
      <MoleculesSoldLotAddress :address="lot.winner.address" :reveal />
    </div>

    <div v-if="lot.status === 'paid'" class="mt-2.5">
      <MoleculesSoldLotShip :lot-id="lot.id" :delivery-method="lot.auction.delivery_method" :ship @done="$emit('refresh')" />
    </div>

    <MoleculesSoldLotClaim v-if="claim" :claim :decide :video @done="$emit('refresh')" />

    <details class="mt-2 text-[12px] text-subtle-foreground">
      <summary class="flex min-h-11 cursor-pointer list-none items-center font-semibold text-primary hover:underline md:min-h-8">Rincian</summary>
      <MoleculesWonSteps :steps class="mt-2" />
    </details>
  </article>
</template>
