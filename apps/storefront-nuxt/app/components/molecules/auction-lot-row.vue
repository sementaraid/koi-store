<script setup lang="ts">
import type { AuctionLot } from '~/utils/auction'

const props = defineProps<{ lot: AuctionLot; now: number }>()

const name = computed(() => lotName(props.lot))
const sex = computed(() => lotSex(props.lot))
const remaining = computed(() => Date.parse(props.lot.endTime) - props.now)
const open = computed(() => props.lot.result === 'open')
</script>

<template>
  <article class="relative flex gap-3 border-b border-border py-3.5 md:gap-4 md:py-4">
    <div class="size-[118px] shrink-0 overflow-hidden rounded-xl md:size-[136px]">
      <MoleculesLotPhoto :lot compact />
    </div>

    <div class="flex min-w-0 flex-1 flex-col">
      <div class="flex justify-between gap-1.5">
        <h3 class="min-w-0 text-[14.5px] font-bold tracking-[-0.005em] md:text-[15.5px]">
          <NuxtLink :to="lotHref(lot.id)" class="line-clamp-2 after:absolute after:inset-0 focus-visible:underline">
            {{ name }}
          </NuxtLink>
        </h3>
        <MoleculesWatchLink :name class="size-6 text-muted-foreground" />
      </div>
      <p class="flex items-center gap-1 truncate text-xs text-muted-foreground md:text-[13px]">
        <span class="truncate">{{ lot.farm }}</span>
        <IconsVerified class="size-3" />
        <template v-if="sex">· {{ sex }}</template>
      </p>

      <div class="mt-auto flex items-end justify-between gap-2 pt-2">
        <div class="min-w-0">
          <p class="truncate text-[11px] text-muted-foreground md:text-xs">{{ lotPriceLabel(lot) }}</p>
          <p class="text-[15.5px] font-bold md:text-[17px]">{{ formatPrice(lot.price) }}</p>
        </div>
        <p
          v-if="open"
          class="flex shrink-0 items-center gap-[3px] text-[12.5px] font-semibold tabular-nums md:text-[13px]"
          :class="withinADay(remaining) ? 'text-live' : 'text-subtle-foreground'"
        >
          <IconsClock class="size-[11px]" />
          {{ formatCountdown(remaining) }}
        </p>
        <p v-else class="shrink-0 text-[12.5px] text-subtle-foreground md:text-[13px]">
          {{ formatDate(lot.endTime) }}
        </p>
      </div>
    </div>
  </article>
</template>
