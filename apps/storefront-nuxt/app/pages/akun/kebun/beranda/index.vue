<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'
import { FARM_FILTERS } from '~/utils/farm'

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
const farm = useFarm()
const { data: customer } = useCustomer()
const { logout } = useAuth()

const seller = computed(() => farm.data.value?.seller ?? null)
const approved = computed(() => (seller.value ? farmStatus(seller.value).approved : false))
const allAuctions = computed(() => farm.data.value?.auctions ?? [])
const auctions = computed(() =>
  current.value ? allAuctions.value.filter((auction) => auction.status === current.value) : allAuctions.value,
)
const stats = computed(() => farmStats(allAuctions.value))
const loading = computed(() => farm.status.value === 'idle' || farm.status.value === 'pending')
watch(
  [() => farm.status.value, approved],
  ([state, ok]) => {
    if (state === 'success' && !ok) navigateTo(ROUTES.farm, { replace: true })
  },
  { immediate: true },
)

const filterHref = (id: string) => (id ? { path: ROUTES.farmHome, query: { status: id } } : ROUTES.farmHome)
</script>

<template>
  <div :class="CONTAINER" class="pb-10 md:pb-16">
    <div class="grid pt-5 md:grid-cols-[232px_minmax(0,1fr)] md:gap-12 md:pt-8">
      <OrganismsAccountSidebar
        farm
        @logout="logout"
      />

      <div class="min-w-0">
        <div class="flex items-end justify-between gap-3">
          <div class="min-w-0">
            <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Area peternak</h1>
            <p class="mt-0.5 text-[14.5px] text-subtle-foreground">
              <template v-if="seller">{{ seller.name }} · Farm terverifikasi</template>
              <template v-else>Kelola lelang dan lot dari farm Anda.</template>
            </p>
          </div>
          <NuxtLink
            :to="ROUTES.farmSold"
            class="flex h-11 shrink-0 items-center gap-2 rounded-full border border-border px-4 text-[13.5px] font-semibold md:h-10"
          >
            <IconsBox class="size-4" />
            Lot terjual
          </NuxtLink>
        </div>

        <div v-if="loading && !farm.data.value" aria-busy="true" aria-label="Memuat area peternak" class="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
          <Skeleton v-for="n in 4" :key="n" class="rounded-2xl md:h-[105px]" :class="n < 3 ? 'h-[116px]' : 'h-[97px]'" />
        </div>

        <MoleculesStatePanel
          v-else-if="farm.status.value === 'error'"
          error
          class="mt-4"
          message="Data farm belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="farm.refresh()"
        />

        <dl v-else class="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
            <MoleculesAccountStat icon="truck" label="Sedang live" :value="String(stats.live)" :note="`${stats.live} lelang`" />
            <MoleculesAccountStat icon="check" label="Menunggu persetujuan" :value="String(stats.pending)" note="Dicek admin" />
            <MoleculesAccountStat icon="gavel" label="Terjadwal" :value="String(stats.scheduled)" note="Akan mulai" />
            <MoleculesAccountStat icon="wallet" label="Total lelang" :value="String(stats.total)" note="Semua status" />
          </dl>

        <template v-if="farm.status.value !== 'error'">
          <h2 class="mt-7 text-[17px] font-bold tracking-[-0.01em]">Lelang</h2>

          <nav aria-label="Filter status lelang" class="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-1">
            <NuxtLink
              v-for="filter in FARM_FILTERS"
              :key="filter.id || 'semua'"
              :to="filterHref(filter.id)"
              class="flex h-8 shrink-0 items-center rounded-full px-3 text-[13px] font-semibold whitespace-nowrap"
              :class="current === filter.id ? 'bg-brand-soft text-primary' : 'border border-border text-subtle-foreground'"
            >
              {{ filter.label }}
            </NuxtLink>
          </nav>

          <div v-if="loading && !farm.data.value" class="mt-3 overflow-hidden rounded-2xl border border-border">
            <div v-for="n in 5" :key="n" class="flex h-[77px] items-center gap-3 px-3.5 md:h-[89px] md:px-4" :class="n > 1 ? 'border-t border-border' : ''">
              <Skeleton class="size-[52px] shrink-0 rounded-[10px] md:size-[64px] md:rounded-xl" />
              <div class="grid flex-1 gap-2">
                <Skeleton class="h-4 w-32" />
                <Skeleton class="h-3 w-48" />
              </div>
              <Skeleton class="h-5 w-16 shrink-0 rounded-full" />
            </div>
          </div>

          <div v-else-if="auctions.length" class="mt-3 overflow-hidden rounded-2xl border border-border">
            <div
              v-for="(auction, index) in auctions"
              :key="auction.id"
              class="flex items-center gap-3 px-3.5 py-3 md:px-4"
              :class="index ? 'border-t border-border' : ''"
            >
              <span class="grid size-[52px] shrink-0 place-items-center rounded-[10px] bg-pond text-white/80 md:size-[64px] md:rounded-xl">
                <IconsFish class="size-6" />
              </span>
              <div class="min-w-0 flex-1">
                <b class="block truncate text-[14px]">Lelang {{ auction.lot_count }} lot</b>
                <p class="truncate text-[12px] text-muted-foreground">{{ auctionPeriod(auction) }}</p>
              </div>
              <span
                class="shrink-0 rounded-full px-2 py-0.5 text-[11.5px] font-semibold"
                :class="AUCTION_STATUS_TONES[auction.status] ?? 'bg-surface-soft text-subtle-foreground'"
              >
                {{ AUCTION_STATUS_LABELS[auction.status] ?? auction.status }}
              </span>
            </div>
          </div>

          <div v-else class="mt-3 rounded-2xl border border-border px-4 py-6 text-center text-[13.5px] text-subtle-foreground">
            Belum ada lelang untuk filter ini.
            <NuxtLink :to="ROUTES.farmHome" class="font-semibold text-primary hover:underline">Lihat semua</NuxtLink>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
