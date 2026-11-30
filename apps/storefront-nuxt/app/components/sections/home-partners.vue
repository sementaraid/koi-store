<script setup lang="ts">
import type { HomeLot } from '~/utils/home-data'

const SKELETON_COUNT = 6

const { data, status, refresh } = useHomePartners()
const loading = computed(() => status.value === 'idle' || status.value === 'pending')

const { data: liveLots } = useNuxtData<{ lots: HomeLot[] }>('home-lots')

const liveBySeller = computed(() => {
  const counts = new Map<string, number>()
  for (const lot of liveLots.value?.lots ?? []) {
    if (lot.sellerId) counts.set(lot.sellerId, (counts.get(lot.sellerId) ?? 0) + 1)
  }
  return counts
})
</script>

<template>
  <section class="pt-9 md:pt-14">
    <MoleculesSectionHeader
      title="Breeder terverifikasi"
      subtitle="Farm mitra yang lotnya sudah melewati verifikasi"
      link-label="Semua breeder →"
      link-label-short="Semua"
      :to="ROUTES.partners"
    />

    <ul
      v-if="loading"
      aria-busy="true"
      aria-label="Memuat breeder"
      class="grid gap-3 md:grid-cols-3 md:gap-5"
    >
      <li v-for="n in SKELETON_COUNT" :key="n">
        <MoleculesPartnerCardSkeleton />
      </li>
    </ul>

    <MoleculesStatePanel
      v-else-if="status === 'error'"
      error
      message="Daftar breeder belum bisa dimuat. Coba lagi sebentar lagi."
      @retry="refresh()"
    />

    <MoleculesStatePanel
      v-else-if="!data?.length"
      message="Belum ada breeder yang bergabung."
      :to="ROUTES.partners"
      link-label="Lihat semua mitra"
    />

    <ul v-else class="grid gap-3 md:grid-cols-3 md:gap-5">
      <li v-for="partner in data" :key="partner.id">
        <MoleculesPartnerCard :partner :live-lots="liveBySeller.get(partner.id) ?? 0" />
      </li>
    </ul>
  </section>
</template>
