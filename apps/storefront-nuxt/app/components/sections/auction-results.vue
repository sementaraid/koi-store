<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import type { LotsPage } from '~/utils/auction'

defineProps<{
  page: LotsPage | undefined
  loading: boolean
  failed: boolean
  loadingMore: boolean
  moreFailed: boolean
  now: number
}>()
defineEmits<{ retry: []; more: [] }>()

const SKELETON_COUNT = 8
</script>

<template>
  <div class="mt-4 md:mt-6">
    <ul
      v-if="loading"
      aria-busy="true"
      aria-label="Memuat hasil lelang"
      class="md:grid md:grid-cols-3 md:gap-x-5 md:gap-y-7 lg:grid-cols-4"
    >
      <li v-for="n in SKELETON_COUNT" :key="n">
        <MoleculesAuctionLotSkeleton />
      </li>
    </ul>

    <MoleculesStatePanel
      v-else-if="failed"
      error
      message="Hasil lelang belum bisa dimuat. Coba lagi sebentar lagi."
      @retry="$emit('retry')"
    />

    <MoleculesStatePanel
      v-else-if="!page?.lots.length"
      message="Belum ada lelang yang selesai."
      :to="ROUTES.auctions"
      link-label="Lihat lelang yang sedang berjalan"
    />

    <template v-else>
      <ul class="md:hidden">
        <li v-for="lot in page.lots" :key="lot.id">
          <MoleculesAuctionLotRow :lot :now />
        </li>
      </ul>
      <ul class="hidden md:grid md:grid-cols-3 md:gap-x-5 md:gap-y-7 lg:grid-cols-4">
        <li v-for="lot in page.lots" :key="lot.id">
          <MoleculesAuctionLotCard :lot :now />
        </li>
      </ul>

      <div
        class="mt-5 flex flex-col-reverse items-center gap-1.5 md:mt-10 md:flex-row md:justify-center md:gap-3.5"
      >
        <p class="text-xs text-muted-foreground md:text-sm md:text-subtle-foreground">
          Menampilkan {{ page.lots.length }} dari {{ formatCount(page.count) }} lot
        </p>
        <Button
          v-if="page.lots.length < page.count"
          variant="outline"
          class="h-11 w-full rounded-full px-7 text-sm font-semibold md:w-auto"
          :disabled="loadingMore"
          @click="$emit('more')"
        >
          {{ loadingMore ? 'Memuat…' : moreFailed ? 'Gagal memuat, coba lagi' : 'Muat lebih banyak' }}
        </Button>
      </div>
    </template>
  </div>
</template>
