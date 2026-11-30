<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'
import type { LiveSummary } from '~/utils/auction'

const props = defineProps<{ summary: LiveSummary | null; loading: boolean; failed: boolean; query: string }>()

const closing = computed(() => {
  const summary = props.summary
  if (!summary) return null
  const staggered = jakartaDay(Date.parse(summary.firstEnd)) !== jakartaDay(Date.parse(summary.lastEnd))
  return {
    text: `${staggered ? 'Lot ditutup bertahap' : 'Lot ditutup'}, ${formatDateRange(summary.firstEnd, summary.lastEnd)}`,
    short: `${staggered ? 'tutup bertahap' : 'tutup'} ${formatDateRange(summary.firstEnd, summary.lastEnd, false)}`,
  }
})
</script>

<template>
  <div class="pt-[18px] md:pt-7">
    <nav aria-label="Breadcrumb" class="hidden text-[13px] text-muted-foreground md:block">
      <NuxtLink :to="ROUTES.home" class="hover:text-foreground">Beranda</NuxtLink>
      <span aria-hidden="true"> / </span>
      <span aria-current="page">Lelang</span>
    </nav>

    <div class="md:mt-1.5 md:flex md:items-center md:gap-2">
      <span
        v-if="summary"
        class="inline-flex items-center gap-1.5 rounded-full bg-live-soft px-[9px] py-[3px] text-[11.5px] font-semibold text-live md:gap-[7px] md:px-[11px] md:py-1 md:text-[12.5px]"
      >
        <IconsPulse />
        Live
      </span>
      <Skeleton v-else-if="loading" class="mt-0.5 inline-block h-[23px] w-[53px] rounded-full align-top md:mt-0 md:h-[27px] md:w-[61px]" />
      <h1 class="mt-2 text-2xl font-extrabold tracking-[-0.03em] md:mt-0 md:text-[30px]">Lelang</h1>
    </div>

    <p v-if="query" class="mt-0.5 text-[13px] text-subtle-foreground md:text-[14.5px]">
      Hasil untuk <b class="font-semibold text-foreground">“{{ query }}”</b> ·
      <NuxtLink :to="ROUTES.auctions" class="font-semibold text-primary hover:underline">Hapus</NuxtLink>
    </p>

    <p v-if="loading" class="mt-0.5 flex h-5 items-center md:h-[22px]">
      <Skeleton class="h-3.5 w-64 md:h-4 md:w-96" />
    </p>
    <p v-else-if="failed" class="mt-0.5 text-[13px] text-subtle-foreground md:text-[14.5px]">
      Ringkasan lelang belum bisa dimuat.
    </p>
    <p v-else-if="summary && closing" class="mt-0.5 text-[13px] text-subtle-foreground md:text-[14.5px]">
      <AtomsResponsiveText
        :text="`${summary.lots} lot dari ${summary.breeders} breeder · ${closing.text}`"
        :short="`${summary.lots} lot · ${summary.breeders} breeder · ${closing.short}`"
      />
    </p>
    <p v-else class="mt-0.5 text-[13px] text-subtle-foreground md:text-[14.5px]">
      Belum ada lot yang sedang dilelang.
    </p>
  </div>
</template>
