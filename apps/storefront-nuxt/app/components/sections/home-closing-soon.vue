<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'

const MOBILE_LIMIT = 4
const SKELETON_COUNT = 8

const filter = ref('all')
const sort = ref('ending')

const { data, status, refresh } = useHomeLots()

const loading = computed(() => status.value === 'idle' || status.value === 'pending')
const openLots = computed(() => data.value?.lots ?? [])
const lots = computed(() => viewLots(openLots.value, filter.value, sort.value))
const allLabel = computed(() =>
  data.value?.count ? `Lihat semua ${data.value.count} lot` : 'Lihat semua lot',
)
</script>

<template>
  <section class="pt-9 md:pt-14">
    <MoleculesSectionHeader
      title="Segera berakhir"
      subtitle="Bid sebelum waktunya habis"
      :link-label="`${allLabel} →`"
      link-label-short="Semua"
      :to="ROUTES.auctions"
    />

    <div
      v-if="status === 'success' && openLots.length"
      class="no-scrollbar -mx-4 mb-3.5 flex items-center gap-2 overflow-x-auto px-4 md:mx-0 md:mb-[18px] md:overflow-visible md:px-0"
    >
      <AtomsFilterChip
        v-for="option in LOT_FILTERS"
        :key="option.id"
        :active="filter === option.id"
        @click="filter = option.id"
      >
        <AtomsResponsiveText :text="option.label" :short="option.short" />
      </AtomsFilterChip>

      <label
        class="relative ml-auto hidden h-[34px] shrink-0 items-center gap-1.5 rounded-full border border-border pr-3 pl-3.5 text-[13.5px] text-subtle-foreground md:inline-flex"
      >
        Urutkan:
        <select v-model="sort" class="appearance-none bg-transparent pr-5 outline-none">
          <option v-for="option in LOT_SORTS" :key="option.id" :value="option.id">
            {{ option.label }}
          </option>
        </select>
        <IconsChevronDown class="pointer-events-none absolute right-3 size-3.5" />
      </label>
    </div>

    <ul
      v-if="loading"
      aria-busy="true"
      aria-label="Memuat lot"
      class="grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-4 md:gap-x-5 md:gap-y-7"
    >
      <li v-for="n in SKELETON_COUNT" :key="n" :class="{ 'hidden md:block': n > MOBILE_LIMIT }">
        <MoleculesLotCardSkeleton />
      </li>
    </ul>

    <div
      v-else-if="status === 'error'"
      role="alert"
      class="flex flex-col items-center gap-3 rounded-2xl bg-surface-soft px-4 py-8 text-center"
    >
      <p class="text-sm text-subtle-foreground">
        Daftar lot belum bisa dimuat. Periksa koneksi Anda lalu coba lagi.
      </p>
      <Button variant="outline" class="rounded-full px-4" @click="refresh()">Coba lagi</Button>
    </div>

    <div
      v-else-if="!openLots.length"
      class="flex flex-col items-center gap-2 rounded-2xl bg-surface-soft px-4 py-8 text-center"
    >
      <p class="text-sm text-subtle-foreground">Belum ada lot yang sedang dilelang.</p>
      <NuxtLink :to="UPCOMING_HREF" class="text-sm font-semibold text-primary hover:underline">
        Lihat lelang mendatang
      </NuxtLink>
    </div>

    <ul
      v-else-if="lots.length"
      class="grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-4 md:gap-x-5 md:gap-y-7"
    >
      <li
        v-for="(lot, index) in lots"
        :key="lot.id"
        :class="{ 'hidden md:block': index >= MOBILE_LIMIT }"
      >
        <MoleculesLotCard :lot />
      </li>
    </ul>

    <p
      v-else
      class="rounded-2xl bg-surface-soft px-4 py-8 text-center text-sm text-subtle-foreground"
    >
      Belum ada lot di rentang ini. Coba filter lain.
    </p>

    <Button
      v-if="status === 'success' && openLots.length"
      variant="outline"
      as-child
      class="mt-5 h-11 w-full rounded-full text-sm font-semibold md:hidden"
    >
      <NuxtLink :to="ROUTES.auctions">{{ allLabel }}</NuxtLink>
    </Button>
  </section>
</template>
