<script setup lang="ts">
import type { UpcomingAuction } from '~/utils/home-data'

defineProps<{ auction: UpcomingAuction }>()
</script>

<template>
  <article
    class="flex items-center gap-3 rounded-[14px] bg-surface-soft p-3.5 md:gap-4 md:rounded-2xl md:p-[18px]"
  >
    <time
      :datetime="auction.startsAt"
      class="flex h-[52px] w-12 shrink-0 flex-col items-center justify-center rounded-[10px] bg-background md:h-[60px] md:w-14 md:rounded-xl"
    >
      <span class="text-[10px] font-bold text-primary uppercase md:text-[11px]">
        {{ formatMonth(auction.startsAt) }}
      </span>
      <span class="text-[19px] leading-tight font-bold md:text-[22px]">
        {{ formatDay(auction.startsAt) }}
      </span>
    </time>

    <div class="min-w-0">
      <h3 class="truncate text-sm font-bold md:text-[15px]">{{ auction.title }}</h3>
      <p class="truncate text-xs text-muted-foreground md:text-[13px]">
        {{ auction.lots }} lot
        <span v-if="auction.farm" class="hidden md:inline">· {{ auction.farm }}</span>
        · {{ formatTime(auction.startsAt) }}
      </p>
    </div>

    <NuxtLink
      :to="ROUTES.login"
      :aria-label="`Ingatkan saya untuk ${auction.title}`"
      class="ml-auto grid size-[34px] shrink-0 place-items-center rounded-full bg-background text-foreground transition-colors hover:text-primary md:flex md:w-auto md:px-3 md:text-[13px] md:font-semibold"
    >
      <IconsBell class="size-4 md:hidden" />
      <span class="hidden md:inline" aria-hidden="true">Ingatkan</span>
    </NuxtLink>
  </article>
</template>
