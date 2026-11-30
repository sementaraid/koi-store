<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'
import type { UpcomingAuction } from '~/utils/home-data'

defineProps<{ auctions: UpcomingAuction[] | undefined; loading: boolean; failed: boolean }>()
defineEmits<{ retry: [] }>()

const SKELETON_COUNT = 4
</script>

<template>
  <div class="mt-4 md:mt-6">
    <ul v-if="loading" aria-busy="true" aria-label="Memuat lelang mendatang" class="grid gap-2 md:grid-cols-2 md:gap-5">
      <li v-for="n in SKELETON_COUNT" :key="n">
        <Skeleton class="h-[80px] rounded-[14px] md:h-[96px] md:rounded-2xl" />
      </li>
    </ul>

    <MoleculesStatePanel
      v-else-if="failed"
      error
      message="Jadwal lelang belum bisa dimuat. Coba lagi sebentar lagi."
      @retry="$emit('retry')"
    />

    <MoleculesStatePanel
      v-else-if="!auctions?.length"
      message="Belum ada lelang yang dijadwalkan."
      :to="ROUTES.auctions"
      link-label="Lihat lelang yang sedang berjalan"
    />

    <ul v-else class="grid gap-2 md:grid-cols-2 md:gap-5">
      <li v-for="auction in auctions" :key="auction.id" class="flex">
        <MoleculesUpcomingCard :auction class="min-w-0 flex-1" />
      </li>
    </ul>
  </div>
</template>
