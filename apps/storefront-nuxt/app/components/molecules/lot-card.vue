<script setup lang="ts">
import type { HomeLot } from '~/utils/home-data'

const props = defineProps<{ lot: HomeLot }>()

const name = computed(() =>
  props.lot.sizeCm ? `${props.lot.title} · ${props.lot.sizeCm} cm` : props.lot.title,
)
const closingSoon = computed(() => endsWithinADay(props.lot.endsInMinutes))
</script>

<template>
  <article class="relative">
    <div class="relative h-[150px] overflow-hidden rounded-xl md:h-[180px] md:rounded-[14px]">
      <AtomsKoiThumb :src="lot.image" :alt="name" />
      <span
        class="absolute top-2 left-2 flex items-center gap-1 rounded-[5px] bg-live px-1.5 py-0.5 text-[10px] font-bold text-white md:top-2.5 md:left-2.5 md:gap-[5px] md:rounded-md md:px-2 md:text-[11.5px]"
      >
        <IconsPulse />
        LIVE
      </span>
      <NuxtLink
        :to="ROUTES.login"
        aria-label="Pantau lot ini"
        class="absolute top-2 right-2 z-10 grid size-7 place-items-center rounded-full bg-white/95 text-foreground transition-colors hover:text-primary md:top-2.5 md:right-2.5 md:size-[30px]"
      >
        <IconsStar class="size-3.5 md:size-[15px]" />
      </NuxtLink>
    </div>

    <h3 class="mt-2 truncate text-[13.5px] font-bold tracking-[-0.005em] md:mt-2.5 md:text-[15px]">
      <NuxtLink :to="lotHref(lot.id)" class="after:absolute after:inset-0 focus-visible:underline">
        {{ name }}
      </NuxtLink>
    </h3>
    <p class="flex items-center gap-[5px] truncate text-xs text-muted-foreground md:mt-px md:text-[13px]">
      {{ lot.farm }}
      <IconsVerified class="hidden size-[13px] md:block" />
    </p>

    <div
      class="mt-1.5 flex flex-col md:mt-2.5 md:inline-flex md:flex-row md:items-center md:gap-2 md:rounded-lg md:bg-surface-soft md:px-2.5 md:py-[5px]"
    >
      <span class="text-sm font-bold md:text-[13px]">{{ formatPrice(lot.price) }}</span>
      <span
        class="flex items-center gap-1 text-xs md:text-[13px]"
        :class="closingSoon ? 'font-semibold text-live' : 'text-subtle-foreground'"
      >
        <IconsClock class="size-[11px] md:size-3" />
        {{ formatRemaining(lot.endsInMinutes) }}<span class="md:hidden">&nbsp;lagi</span>
      </span>
    </div>
  </article>
</template>
