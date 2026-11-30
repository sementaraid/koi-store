<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'

const SKELETON_COUNT = 3

const { data, status, refresh } = useUpcomingAuctions()
const loading = computed(() => status.value === 'idle' || status.value === 'pending')
</script>

<template>
  <section class="pt-9 md:pt-14">
    <MoleculesSectionHeader
      title="Lelang mendatang"
      subtitle="Simpan tanggalnya, dapat pengingat sebelum dibuka"
      subtitle-short="Dapat pengingat sebelum dibuka"
      link-label="Jadwal lengkap →"
      link-label-short="Jadwal"
      :to="UPCOMING_HREF"
    />

    <ul
      v-if="loading"
      aria-busy="true"
      aria-label="Memuat lelang mendatang"
      class="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0"
    >
      <li v-for="n in SKELETON_COUNT" :key="n" class="w-[270px] shrink-0 md:w-auto">
        <Skeleton class="h-[80px] rounded-[14px] md:h-[96px] md:rounded-2xl" />
      </li>
    </ul>

    <MoleculesStatePanel
      v-else-if="status === 'error'"
      error
      message="Jadwal lelang belum bisa dimuat. Coba lagi sebentar lagi."
      @retry="refresh()"
    />

    <MoleculesStatePanel
      v-else-if="!data?.length"
      message="Belum ada lelang yang dijadwalkan."
      :to="ROUTES.auctions"
      link-label="Lihat lelang yang sedang berjalan"
    />

    <ul
      v-else
      class="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0"
    >
      <li v-for="auction in data" :key="auction.id" class="flex w-[270px] shrink-0 md:w-auto">
        <MoleculesUpcomingCard :auction class="min-w-0 flex-1" />
      </li>
    </ul>
  </section>
</template>
