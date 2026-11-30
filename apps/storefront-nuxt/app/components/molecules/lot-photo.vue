<script setup lang="ts">
import type { AuctionLot } from '~/utils/auction'

const props = defineProps<{ lot: AuctionLot; compact?: boolean }>()

const resultLabel = computed(() =>
  props.lot.result === 'open' ? undefined : LOT_RESULT_LABELS[props.lot.result],
)
const badge = 'absolute rounded-md font-semibold text-white'
</script>

<template>
  <div class="relative size-full overflow-hidden bg-pond">
    <AtomsKoiThumb :src="lot.image" :alt="lotName(lot)" />

    <span
      v-if="!resultLabel"
      :class="[
        badge,
        'flex items-center gap-1 bg-live font-bold',
        compact ? 'top-1.5 left-1.5 rounded px-[5px] py-px text-[9.5px]' : 'top-2.5 left-2.5 px-2 py-0.5 text-[11.5px]',
      ]"
    >
      <IconsPulse />
      LIVE
    </span>
    <span
      v-else
      :class="[
        badge,
        'bg-foreground/80',
        compact ? 'top-1.5 left-1.5 rounded px-[5px] py-px text-[9.5px]' : 'top-2.5 left-2.5 px-2 py-0.5 text-[11.5px]',
      ]"
    >
      {{ resultLabel }}
    </span>

    <span
      :class="[
        badge,
        'bg-foreground/70',
        compact ? 'bottom-1.5 left-1.5 rounded px-1.5 py-px text-[10.5px]' : 'bottom-2.5 left-2.5 px-2 py-0.5 text-xs',
      ]"
    >
      {{ lotNumberLabel(lot) }}
    </span>

    <span
      v-if="lot.hasVideo"
      :class="[
        badge,
        'flex items-center gap-1 bg-foreground/70 font-normal',
        compact ? 'right-1.5 bottom-1.5 grid h-4 w-[18px] place-items-center rounded' : 'right-2.5 bottom-2.5 px-2 py-0.5 text-xs',
      ]"
    >
      <IconsPlay :class="compact ? 'size-2' : 'size-[9px]'" />
      <span :class="compact ? 'sr-only' : undefined">Video</span>
    </span>
  </div>
</template>
