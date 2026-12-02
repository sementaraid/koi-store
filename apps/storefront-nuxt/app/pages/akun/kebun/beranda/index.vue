<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'
import { FARM_FILTERS, farmEmptyState } from '~/utils/farm'

useSeoMeta({ title: `Area peternak · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.farmHome } }, { replace: true })
} else if (!useMemberToken().value) {
  await navigateTo(ROUTES.farm, { replace: true })
}

const route = useRoute()
const current = computed(() => {
  const value = typeof route.query.status === 'string' ? route.query.status : ''
  return FARM_FILTERS.some((filter) => filter.id === value) ? value : ''
})

const farm = await useFarm()
const { logout } = useAuth()

const seller = computed(() => farm.data.value?.seller ?? null)
const sellerId = computed(() => seller.value?.id ?? null)
const approved = computed(() => (seller.value ? farmStatus(seller.value).approved : false))
const allAuctions = computed(() => farm.data.value?.auctions ?? [])
const auctions = computed(() =>
  current.value ? allAuctions.value.filter((auction) => auction.status === current.value) : allAuctions.value,
)
const stats = computed(() => farmStats(allAuctions.value))
const counts = computed(() => farmFilterCounts(allAuctions.value))
const summary = await useFarmSummary(sellerId)

const loading = computed(() => farm.status.value === 'idle' || farm.status.value === 'pending')
const summaryLoading = computed(() => summary.status.value === 'idle' || summary.status.value === 'pending')
const summaryData = computed(() => summary.data.value)

watch(
  [() => farm.status.value, approved],
  ([state, ok]) => {
    if (state === 'success' && !ok) navigateTo(ROUTES.farm, { replace: true })
  },
  { immediate: true },
)

const filterHref = (id: string) => (id ? { path: ROUTES.farmHome, query: { status: id } } : ROUTES.farmHome)
const empty = computed(() => farmEmptyState(current.value))

const monthLabel = computed(() =>
  formatMonth(new Date(summaryData.value?.asOf ?? Date.now()).toISOString()),
)

const subtitle = computed(() => {
  if (!seller.value) return 'Kelola lelang dan lot dari farm Anda.'
  const value = summaryData.value
  if (!value || value.error) return seller.value.name
  if (value.rating === null) return `${seller.value.name} · belum ada ulasan`
  return `${seller.value.name} · rating ${formatRating(value.rating)} dari ${formatCount(value.ratingCount)} ulasan`
})

const ratingValue = computed(() => {
  const value = summaryData.value
  return value && !value.error && value.rating !== null ? `${formatRating(value.rating)} ★` : '—'
})
const ratingNote = computed(() => {
  const value = summaryData.value
  if (!value) return undefined
  if (value.error) return 'Belum bisa dimuat'
  return value.ratingCount ? `${formatCount(value.ratingCount)} ulasan` : 'Belum ada ulasan'
})

const soldValue = computed(() =>
  summaryData.value && !summaryData.value.error ? formatCount(summaryData.value.soldCount) : '—',
)
const soldNote = computed(() => {
  const value = summaryData.value
  if (!value) return undefined
  if (value.error) return 'Belum bisa dimuat'
  return value.soldCount ? 'Termasuk yang belum dibayar' : 'Belum ada lot terjual'
})

const paidValue = computed(() =>
  summaryData.value && !summaryData.value.error ? formatPrice(summaryData.value.paidThisMonth) : '—',
)
const paidNote = computed(() => {
  const value = summaryData.value
  if (!value) return undefined
  if (value.error) return 'Belum bisa dimuat'
  return value.paidLotsThisMonth
    ? `${formatCount(value.paidLotsThisMonth)} lot · ${monthLabel.value}`
    : 'Belum ada dana cair bulan ini'
})

const liveValue = computed(() => `${stats.value.live} lelang`)
const liveNote = computed(() => (stats.value.liveLots ? `${stats.value.liveLots} lot` : 'Belum ada lelang live'))
</script>

<template>
  <div :class="CONTAINER" class="pb-10 md:pb-16">
    <div class="grid pt-5 md:grid-cols-[232px_minmax(0,1fr)] md:gap-12 md:pt-8">
      <OrganismsAccountSidebar
        farm
        @logout="logout"
      />

      <div class="min-w-0">
        <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div class="min-w-0">
            <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Area peternak</h1>
            <p class="mt-0.5 text-[14.5px] text-subtle-foreground">{{ subtitle }}</p>
          </div>
          <div class="flex gap-2 md:shrink-0">
            <NuxtLink
              :to="ROUTES.farmSold"
              class="flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-border px-4 text-[13.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:h-10 md:flex-none"
            >
              <IconsBox class="size-4" />
              Lot terjual
            </NuxtLink>
            <NuxtLink
              :to="ROUTES.farmAuctionNew"
              class="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 text-[13.5px] font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:h-10 md:flex-none"
            >
              <IconsGavel class="size-4" />
              Buat lelang
            </NuxtLink>
          </div>
        </div>

        <div
          v-if="loading && !farm.data.value"
          aria-busy="true"
          aria-label="Memuat area peternak"
          class="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4"
        >
          <Skeleton v-for="n in 4" :key="n" class="h-[97px] rounded-2xl md:h-[105px]" />
        </div>

        <MoleculesStatePanel
          v-else-if="farm.status.value === 'error'"
          error
          class="mt-4"
          message="Data farm belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="farm.refresh()"
        />

        <div v-else class="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
          <MoleculesFarmStatCard
            icon="star"
            label="Rating"
            :value="ratingValue"
            :note="ratingNote"
            :loading="summaryLoading"
          />
          <MoleculesFarmStatCard
            icon="box"
            label="Lot terjual"
            :value="soldValue"
            :note="soldNote"
            :loading="summaryLoading"
          />
          <MoleculesFarmStatCard
            icon="wallet"
            label="Dana cair bulan ini"
            :value="paidValue"
            :note="paidNote"
            :loading="summaryLoading"
            highlight
          />
          <MoleculesFarmStatCard
            icon="gavel"
            label="Sedang live"
            :value="liveValue"
            :note="liveNote"
          />
        </div>

        <template v-if="farm.status.value !== 'error'">
          <h2 class="mt-7 text-[17px] font-bold tracking-[-0.01em]">Lelang</h2>

          <nav aria-label="Filter status lelang" class="no-scrollbar -mx-4 mt-2.5 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0">
            <NuxtLink
              v-for="filter in FARM_FILTERS"
              :key="filter.id || 'semua'"
              :to="filterHref(filter.id)"
              :aria-current="current === filter.id ? 'page' : undefined"
              class="flex h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:h-9"
              :class="current === filter.id ? 'bg-brand-soft text-primary' : 'border border-border text-subtle-foreground'"
            >
              <span class="md:hidden">{{ filter.short }}</span>
              <span class="hidden md:inline">{{ filter.label }}</span>
              <Skeleton v-if="!farm.data.value" class="h-3 w-4 rounded-full" />
              <span
                v-else
                class="rounded-full px-1.5 text-[11px] font-semibold"
                :class="current === filter.id ? 'bg-background/70 text-primary' : 'bg-surface-soft text-subtle-foreground'"
              >
                {{ counts[filter.id] ?? 0 }}
              </span>
            </NuxtLink>
          </nav>

          <div v-if="loading && !farm.data.value" class="mt-3 overflow-hidden rounded-2xl border border-border">
            <div
              v-for="n in 5"
              :key="n"
              class="flex h-[84px] items-center gap-3 px-3.5 md:h-[92px] md:px-4"
              :class="n > 1 ? 'border-t border-border' : ''"
            >
              <Skeleton class="size-10 shrink-0 rounded-[10px] md:size-12" />
              <div class="grid flex-1 gap-2">
                <Skeleton class="h-4 w-40" />
                <Skeleton class="h-3 w-28" />
              </div>
              <Skeleton class="h-5 w-16 shrink-0 rounded-full" />
            </div>
          </div>

          <div v-else-if="auctions.length" class="mt-3 overflow-hidden rounded-2xl border border-border">
            <MoleculesFarmAuctionRow
              v-for="(auction, index) in auctions"
              :key="auction.id"
              :auction
              :class="index ? 'border-t border-border' : ''"
            />
          </div>

          <MoleculesFarmEmptyState
            v-else
            :title="empty.title"
            :body="empty.body"
            cta="Buat lelang"
            :to="ROUTES.farmAuctionNew"
          />
        </template>
      </div>
    </div>
  </div>
</template>
