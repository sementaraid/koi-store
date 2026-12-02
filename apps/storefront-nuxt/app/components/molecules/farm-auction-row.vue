<script setup lang="ts">
import type { FarmAuction } from '~/utils/farm'

const props = defineProps<{ auction: FarmAuction }>()

const thumbs = computed(() => props.auction.lot_previews.slice(0, 3))
const varieties = computed(() => farmAuctionVarieties(props.auction))
const label = computed(() => AUCTION_STATUS_LABELS[props.auction.status] ?? props.auction.status)
const shortLabel = computed(() => AUCTION_STATUS_SHORT[props.auction.status] ?? label.value)
const tone = computed(() => AUCTION_STATUS_TONES[props.auction.status] ?? 'bg-surface-soft text-subtle-foreground')
</script>

<template>
  <NuxtLink
    :to="farmAuctionHref(auction.id)"
    class="flex items-center gap-3 px-3.5 py-3 transition-colors hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary md:px-4"
  >
    <span class="flex shrink-0 items-center" aria-hidden="true">
      <span
        v-for="(lot, index) in thumbs"
        :key="lot.id"
        class="size-10 overflow-hidden rounded-[10px] border-2 border-background md:size-12"
        :class="index ? '-ml-4 md:-ml-5' : ''"
      >
        <AtomsKoiThumb :src="lot.thumbnail ?? undefined" :alt="lot.variety ? `Foto ${lot.variety}` : 'Foto lot'" />
      </span>
      <span v-if="!thumbs.length" class="grid size-10 place-items-center rounded-[10px] bg-pond md:size-12">
        <IconsFish class="size-5 text-white/80" />
      </span>
    </span>

    <span class="min-w-0 flex-1">
      <b class="block truncate text-[14px]">{{ auctionLabel(auction.lot_count, auction.start_at) }}</b>
      <small class="block truncate text-[12px] text-muted-foreground">
        {{ varieties.length ? varieties.join(', ') : `${auction.lot_count} lot` }}
      </small>
      <small class="mt-0.5 block truncate text-[12px] text-subtle-foreground">
        <template v-if="auction.status === 'closed'">
          {{ auction.bid_count }} bid · {{ auction.sold_lot_count }} terjual · {{ auction.unsold_lot_count }} tidak laku
        </template>
        <template v-else-if="auction.bid_count">{{ auction.bid_count }} bid</template>
        <template v-else>Belum ada bid</template>
      </small>
    </span>

    <span class="flex shrink-0 flex-col items-end gap-1">
      <span class="rounded-full px-2 py-0.5 text-[11.5px] font-semibold whitespace-nowrap" :class="tone">
        <span class="md:hidden">{{ shortLabel }}</span>
        <span class="hidden md:inline">{{ label }}</span>
      </span>
      <b v-if="auction.max_current_price !== null" class="text-[12.5px] tabular-nums md:text-[13px]">
        {{ formatPrice(auction.max_current_price) }}
      </b>
    </span>
  </NuxtLink>
</template>
