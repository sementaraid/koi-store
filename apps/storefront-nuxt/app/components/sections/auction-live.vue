<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Skeleton } from '@sementaraid/vue/skeleton'
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@sementaraid/vue/sheet'
import type { AuctionLot } from '~/utils/auction'
import type { LotFilterState, LotSortId } from '~/utils/auction-filters'

const props = defineProps<{
  lots: AuctionLot[] | undefined
  loading: boolean
  failed: boolean
  now: number
  initialQuery?: string
}>()
defineEmits<{ retry: [] }>()

const PAGE_SIZE = 12
const SKELETON_COUNT = 6

const filters = ref<LotFilterState>(emptyFilters(props.initialQuery))
const sort = ref<LotSortId>('ending')
const view = ref<'grid' | 'list'>('grid')
const visible = ref(PAGE_SIZE)
const sheetOpen = ref(false)

const allLots = computed(() => props.lots ?? [])
const ready = computed(() => !props.loading && !props.failed && allLots.value.length > 0)
const facets = computed(() => lotFacets(allLots.value))
const matches = computed(() =>
  sortLots(filterLots(allLots.value, filters.value, props.now), sort.value),
)
const shown = computed(() => matches.value.slice(0, visible.value))
const chips = computed(() => filterChips(filters.value, facets.value))
const sortLabel = computed(
  () => LOT_SORT_OPTIONS.find((option) => option.id === sort.value)?.label ?? '',
)

watch(
  [filters, sort],
  () => {
    visible.value = PAGE_SIZE
  },
  { deep: true },
)

watch(
  () => props.initialQuery,
  (value) => {
    filters.value = { ...filters.value, query: value ?? '' }
  },
)

const route = useRoute()

const dropQuery = () => {
  if (route.query.q) navigateTo({ query: { ...route.query, q: undefined } }, { replace: true })
}

const remove = (id: string) => {
  filters.value = removeChip(filters.value, id)
  if (id === 'query') dropQuery()
}

const clear = () => {
  filters.value = emptyFilters()
  dropQuery()
}
</script>

<template>
  <div>

    <MoleculesAuctionRuleNote v-if="ready" :minutes="allLots[0].extendMinutes" class="md:mt-0" />
    <Skeleton v-else-if="loading" class="mt-3.5 h-[37px] rounded-[10px] md:mt-0 md:h-10 md:rounded-xl" />

    <div v-if="ready" class="mt-3.5 flex gap-2 md:hidden">
      <Sheet v-model:open="sheetOpen">
        <SheetTrigger as-child>
          <button
            type="button"
            class="flex h-10 flex-1 items-center justify-center gap-[7px] rounded-full border border-border text-[13.5px] font-semibold"
          >
            <IconsFilter class="size-4" />
            Filter
            <span
              v-if="chips.length"
              class="rounded-full bg-primary px-1.5 text-[11px] leading-[17px] text-primary-foreground"
            >
              {{ chips.length }}
            </span>
          </button>
        </SheetTrigger>
        <SheetContent side="bottom" class="max-h-[88dvh] gap-0 rounded-t-2xl">
          <SheetHeader class="border-b border-border">
            <SheetTitle>Filter lot</SheetTitle>
          </SheetHeader>
          <div class="overflow-y-auto px-4 pt-4">
            <MoleculesLotFilterFields v-model:state="filters" :facets />
          </div>
          <SheetFooter class="flex-row border-t border-border">
            <Button variant="outline" class="h-11 flex-1 rounded-full" @click="clear">
              Hapus semua
            </Button>
            <Button class="h-11 flex-1 rounded-full" @click="sheetOpen = false">
              Tampilkan {{ matches.length }} lot
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <label
        class="relative flex h-10 flex-1 items-center justify-center gap-[7px] rounded-full border border-border text-[13.5px] font-semibold"
      >
        <IconsSort class="size-4" />
        {{ sortLabel }}
        <select v-model="sort" aria-label="Urutkan lot" class="absolute inset-0 opacity-0">
          <option v-for="option in LOT_SORT_OPTIONS" :key="option.id" :value="option.id">
            {{ option.label }}
          </option>
        </select>
      </label>
    </div>
    <div v-else-if="loading" class="mt-3.5 flex gap-2 md:hidden">
      <Skeleton class="h-10 flex-1 rounded-full" />
      <Skeleton class="h-10 flex-1 rounded-full" />
    </div>

    <div
      v-if="ready && chips.length"
      class="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 md:hidden"
    >
      <button
        v-for="chip in chips"
        :key="chip.id"
        type="button"
        class="inline-flex h-[30px] shrink-0 items-center gap-[5px] rounded-full bg-brand-soft pr-[9px] pl-[11px] text-[12.5px] font-semibold whitespace-nowrap text-primary"
        @click="remove(chip.id)"
      >
        {{ chip.label }}
        <IconsClose class="size-[11px]" />
      </button>
    </div>

    <div class="mt-4 md:mt-6 md:flex md:gap-9">
      <MoleculesLotFilterAside v-if="ready" v-model:state="filters" :facets />
      <Skeleton v-else-if="loading" class="hidden w-[240px] shrink-0 rounded-2xl md:block" />

      <div class="min-w-0 flex-1">
        <MoleculesAuctionToolbar
          v-if="ready"
          v-model:sort="sort"
          v-model:view="view"
          :count="matches.length"
          :chips
          class="mb-[18px]"
          @remove="remove"
          @clear="clear"
        />
        <Skeleton v-else-if="loading" class="mb-[18px] hidden h-8 w-72 md:block" />
        <p v-if="ready" class="mb-1 text-[13px] text-subtle-foreground md:hidden">
          <b class="text-foreground">{{ matches.length }} lot</b> cocok
        </p>
        <p v-else-if="loading" class="mb-1 flex h-5 items-center md:hidden">
          <Skeleton class="h-3.5 w-28" />
        </p>

        <ul
          v-if="loading"
          aria-busy="true"
          aria-label="Memuat lot"
          class="md:grid md:grid-cols-2 md:gap-x-5 md:gap-y-7 lg:grid-cols-3"
        >
          <li v-for="n in SKELETON_COUNT" :key="n">
            <MoleculesAuctionLotSkeleton />
          </li>
        </ul>

        <MoleculesStatePanel
          v-else-if="failed"
          error
          message="Daftar lot belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="$emit('retry')"
        />

        <MoleculesStatePanel
          v-else-if="!allLots.length"
          message="Belum ada lot yang sedang dilelang."
          :to="auctionsTabHref('upcoming')"
          link-label="Lihat lelang mendatang"
        />

        <div
          v-else-if="!matches.length"
          class="flex flex-col items-center gap-3 rounded-2xl bg-surface-soft px-4 py-8 text-center"
        >
          <p class="text-sm text-subtle-foreground">Tidak ada lot yang cocok dengan filter ini.</p>
          <Button variant="outline" class="rounded-full px-4" @click="clear">Hapus semua filter</Button>
        </div>

        <template v-else>
          <ul class="md:hidden">
            <li v-for="lot in shown" :key="lot.id">
              <MoleculesAuctionLotRow :lot :now />
            </li>
          </ul>
          <ul
            class="hidden"
            :class="view === 'grid' ? 'md:grid md:grid-cols-2 md:gap-x-5 md:gap-y-7 lg:grid-cols-3' : 'md:block'"
          >
            <li v-for="lot in shown" :key="lot.id">
              <MoleculesAuctionLotCard v-if="view === 'grid'" :lot :now />
              <MoleculesAuctionLotRow v-else :lot :now />
            </li>
          </ul>

          <div
            class="mt-5 flex flex-col-reverse items-center gap-1.5 md:mt-10 md:flex-row md:justify-center md:gap-3.5"
          >
            <p class="text-xs text-muted-foreground md:text-sm md:text-subtle-foreground">
              Menampilkan {{ shown.length }} dari {{ matches.length }} lot
            </p>
            <Button
              v-if="shown.length < matches.length"
              variant="outline"
              class="h-11 w-full rounded-full px-7 text-sm font-semibold md:w-auto"
              @click="visible += PAGE_SIZE"
            >
              Muat lebih banyak
            </Button>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
