<script setup lang="ts">
import type { AuctionLot } from '~/utils/auction'

const props = defineProps<{ lot: AuctionLot; now: number }>()

const name = computed(() => lotName(props.lot))
const sex = computed(() => lotSex(props.lot))
const remaining = computed(() => Date.parse(props.lot.endTime) - props.now)
const open = computed(() => props.lot.result === 'open')
</script>

<template>
  <article class="relative">
    <div class="relative h-[200px] overflow-hidden rounded-[14px]">
      <MoleculesLotPhoto :lot />
      <MoleculesWatchLink
        :name
        class="absolute top-2.5 right-2.5 size-8 bg-white/95 text-foreground"
      />
    </div>

    <h3 class="mt-2.5 truncate text-[15.5px] font-bold tracking-[-0.005em]">
      <NuxtLink :to="lotHref(lot.id)" class="after:absolute after:inset-0 focus-visible:underline">
        {{ name }}
      </NuxtLink>
    </h3>
    <p class="mt-px flex items-center gap-[5px] truncate text-[13px] text-muted-foreground">
      <span class="truncate">{{ lot.farm }}</span>
      <IconsVerified class="size-[13px]" />
      <template v-if="sex">· {{ sex }}</template>
    </p>

    <div class="mt-3 flex items-center justify-between gap-3 border-t border-border pt-3">
      <div class="min-w-0">
        <p class="truncate text-xs text-muted-foreground">{{ lotPriceLabel(lot) }}</p>
        <p class="text-[17px] font-bold">{{ formatPrice(lot.price) }}</p>
      </div>
      <div class="shrink-0 text-right text-[13px] font-semibold tabular-nums">
        <p class="text-xs font-normal text-muted-foreground">{{ open ? 'Sisa waktu' : 'Selesai' }}</p>
        <p v-if="open" :class="withinADay(remaining) ? 'text-live' : 'text-subtle-foreground'">
          {{ formatCountdown(remaining) }}
        </p>
        <p v-else class="text-subtle-foreground">{{ formatDate(lot.endTime) }}</p>
      </div>
    </div>
  </article>
</template>
