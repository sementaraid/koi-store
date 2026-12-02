<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'
import type { SoldLot, SoldLotTab } from '~/utils/sold-lots'
import {
  SOLD_GROUP_STATUSES,
  SOLD_PER_PAGE,
  SOLD_TABS,
  soldLotClaimActionable,
  soldLotPayoutSettled,
  soldLotTab,
} from '~/utils/sold-lots'

useSeoMeta({ title: `Lot terjual · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.farmSold } }, { replace: true })
} else if (!useMemberToken().value) {
  await navigateTo(ROUTES.farm, { replace: true })
}

const route = useRoute()
const tab = computed(() => soldLotTab(route.query.tab))
const page = computed(() => {
  const value = Number.parseInt(typeof route.query.page === 'string' ? route.query.page : '1', 10)
  return Number.isNaN(value) ? 1 : Math.max(value, 1)
})

const farm = await useFarm()
const { logout } = useAuth()

const seller = computed(() => farm.data.value?.seller ?? null)
const open = computed(() => (seller.value ? soldLotsOpen(seller.value) : false))
const sellerId = computed(() => (open.value ? (seller.value?.id ?? null) : null))

watch(
  [() => farm.status.value, open],
  ([state, ok]) => {
    if (state === 'success' && !ok) navigateTo(ROUTES.farm, { replace: true })
  },
  { immediate: true },
)

const { data: paidQuery } = useSoldLots(sellerId, SOLD_GROUP_STATUSES.toShip, page)
const { data: wonQuery } = useSoldLots(sellerId, SOLD_GROUP_STATUSES.unpaid, page)
const { data: doneQuery } = useSoldLots(sellerId, SOLD_GROUP_STATUSES.done, page)
const { data: claimsQuery } = useSoldLotClaims(sellerId)
const { reveal, ship, decideClaim, claimVideo } = useSoldLotActions(sellerId)
const now = useState('sold-now', () => Date.now())

const claims = computed(() => claimsQuery.data.value?.claims ?? [])
const claimsByLot = computed(() => new Map(claims.value.map((claim) => [claim.lot_id, claim])))
const actionableClaims = computed(() => claims.value.filter(soldLotClaimActionable))
const actionableLotIds = computed(() => new Set(actionableClaims.value.map((claim) => claim.lot_id)))

const lotsPaid = computed(() => paidQuery.data.value?.lots ?? [])
const lotsWon = computed(() => wonQuery.data.value?.lots ?? [])
const doneLots = computed(() => doneQuery.data.value?.lots ?? [])
const claimLots = computed(() => doneLots.value.filter((lot) => actionableLotIds.value.has(lot.id)))
const shippedLots = computed(() =>
  doneLots.value.filter((lot) => !actionableLotIds.value.has(lot.id) && !soldLotPayoutSettled(lot)),
)
const settledLots = computed(() =>
  doneLots.value.filter((lot) => !actionableLotIds.value.has(lot.id) && soldLotPayoutSettled(lot)),
)

const paidCount = computed(() => paidQuery.data.value?.count ?? 0)
const wonCount = computed(() => wonQuery.data.value?.count ?? 0)
const doneCount = computed(() => doneQuery.data.value?.count ?? 0)
const claimCount = computed(() => actionableClaims.value.length)
const actionCount = computed(() => paidCount.value + claimCount.value)
const doneTabCount = computed(() => Math.max(0, doneCount.value - claimCount.value))
const totalCount = computed(() => paidCount.value + wonCount.value + doneCount.value)

const tabs = computed(() => {
  const counts: Record<SoldLotTab, number> = {
    action: actionCount.value,
    unpaid: wonCount.value,
    done: doneTabCount.value,
  }
  return SOLD_TABS.map((item) => ({ ...item, count: counts[item.id] }))
})

type SoldLotGroup = {
  key: string
  tab: SoldLotTab
  title: string
  count?: number
  note: string
  lots: SoldLot[]
}

const groups = computed<SoldLotGroup[]>(() => [
  {
    key: 'to-ship',
    tab: 'action',
    title: 'Perlu dikirim',
    count: paidCount.value,
    note: 'Pemenang sudah bayar. Kirim koi, lalu input resi.',
    lots: lotsPaid.value,
  },
  {
    key: 'claims',
    tab: 'action',
    title: 'Klaim perlu ditindak',
    count: claimCount.value,
    note: 'Klaim DOA dari pemenang. Cek video unboxing sebelum memutuskan.',
    lots: claimLots.value,
  },
  {
    key: 'unpaid',
    tab: 'unpaid',
    title: 'Menunggu pembayaran pemenang',
    count: wonCount.value,
    note: 'Pemenang membayar ke rekening perusahaan. Admin mengonfirmasi pembayaran.',
    lots: lotsWon.value,
  },
  {
    key: 'shipped',
    tab: 'done',
    title: 'Dikirim & diterima',
    note: 'Dana ditransfer admin setelah koi diterima sehat.',
    lots: shippedLots.value,
  },
  {
    key: 'settled',
    tab: 'done',
    title: 'Selesai',
    note: 'Lot yang dananya sudah diselesaikan admin.',
    lots: settledLots.value,
  },
])

const anyLots = computed(() => groups.value.some((group) => group.lots.length > 0))
const activeEmpty = computed(() => {
  if (tab.value === 'action') return !lotsPaid.value.length && !claimLots.value.length
  if (tab.value === 'unpaid') return !lotsWon.value.length
  return !shippedLots.value.length && !settledLots.value.length
})
const emptyCopy = computed(() => {
  if (tab.value === 'action') return 'Tidak ada lot yang perlu ditindak saat ini.'
  if (tab.value === 'unpaid') return 'Tidak ada lot yang menunggu pembayaran pemenang.'
  return 'Belum ada lot yang selesai.'
})

const loading = computed(() => {
  if (!farm.data.value) return farm.status.value === 'idle' || farm.status.value === 'pending'
  return [paidQuery, wonQuery, doneQuery].some(
    (query) => !query.data.value && (query.status.value === 'idle' || query.status.value === 'pending'),
  )
})
const failed = computed(
  () =>
    farm.status.value === 'error' ||
    [paidQuery, wonQuery, doneQuery].some((query) => query.status.value === 'error'),
)
const claimsFailed = computed(() => open.value && !loading.value && !claimsQuery.data.value)

const activeCount = computed(() => {
  if (tab.value === 'unpaid') return wonCount.value
  if (tab.value === 'done') return doneTabCount.value
  return actionCount.value
})
const desktopCount = computed(() => Math.max(paidCount.value, wonCount.value, doneTabCount.value))
const mobilePageCount = computed(() => Math.max(1, Math.ceil(activeCount.value / SOLD_PER_PAGE)))
const desktopPageCount = computed(() => Math.max(1, Math.ceil(desktopCount.value / SOLD_PER_PAGE)))

const tabHref = (id: SoldLotTab) =>
  id === 'action' ? ROUTES.farmSold : { path: ROUTES.farmSold, query: { tab: id } }

const refresh = () => {
  now.value = Date.now()
  return Promise.all([paidQuery.refresh(), wonQuery.refresh(), doneQuery.refresh(), claimsQuery.refresh()])
}
const retry = () => (farm.status.value === 'error' ? farm.refresh() : refresh())
</script>

<template>
  <div :class="CONTAINER" class="pb-10 md:pb-16">
    <div class="grid pt-5 md:grid-cols-[232px_minmax(0,1fr)] md:gap-12 md:pt-8">
      <OrganismsAccountSidebar
        farm
        @logout="logout"
      />

      <div class="min-w-0">
        <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Lot terjual</h1>
        <p class="mt-0.5 text-[14.5px] text-subtle-foreground">
          Dari lelang yang sudah selesai. Kirim koi setelah pemenang membayar.
        </p>

        <p
          v-if="seller?.status === 'suspended' && open"
          role="status"
          class="mt-4 rounded-xl bg-live-soft px-3.5 py-2.5 text-[13px] text-live"
        >
          Farm Anda ditangguhkan. Anda tetap bisa menyelesaikan lot yang sudah terjual.
        </p>

        <div v-if="loading" aria-busy="true" aria-label="Memuat lot terjual" class="mt-4 grid gap-3">
          <Skeleton v-for="n in 3" :key="n" class="h-[140px] rounded-2xl" />
        </div>

        <MoleculesStatePanel
          v-else-if="failed"
          error
          class="mt-4"
          message="Daftar lot terjual belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="retry"
        />

        <template v-else>
          <p
            v-if="claimsFailed"
            role="alert"
            class="mt-4 rounded-xl bg-surface-soft px-3.5 py-2.5 text-[13px] text-subtle-foreground"
          >
            Klaim DOA belum bisa dimuat. Muat ulang halaman untuk melihat klaim.
          </p>

          <dl class="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
            <MoleculesAccountStat
              icon="truck"
              label="Perlu dikirim"
              :value="`${paidCount} lot`"
              note="Siap dikirim ke pemenang"
            />
            <MoleculesAccountStat
              icon="gavel"
              label="Klaim perlu ditindak"
              :value="`${claimCount} lot`"
              note="Cek video unboxing"
            />
            <MoleculesAccountStat
              icon="wallet"
              label="Belum dibayar pemenang"
              :value="`${wonCount} lot`"
              note="Menunggu pembayaran"
            />
            <MoleculesAccountStat
              icon="check"
              label="Selesai"
              :value="`${doneTabCount} lot`"
              note="Termasuk yang belum cair"
              note-tone="muted"
            />
          </dl>

          <MoleculesStatePanel
            v-if="totalCount === 0"
            class="mt-4"
            message="Belum ada lot terjual. Lot yang menang di lelang Anda muncul di sini, lengkap dengan alamat kirim pemenang."
            link-label="Kembali ke area peternak"
            :to="ROUTES.farmHome"
          />

          <template v-else>
            <nav
              aria-label="Filter lot terjual"
              class="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto border-b border-border px-4 text-[13.5px] md:hidden"
            >
              <NuxtLink
                v-for="item in tabs"
                :key="item.id"
                :to="tabHref(item.id)"
                class="flex min-h-11 shrink-0 items-center gap-1.5 border-b-2 pb-2.5 font-semibold whitespace-nowrap"
                :class="tab === item.id ? 'border-primary text-foreground' : 'border-transparent text-subtle-foreground'"
                :aria-current="tab === item.id ? 'page' : undefined"
              >
                {{ item.label }}
                <span
                  class="rounded-full px-1.5 text-[11.5px] font-semibold"
                  :class="tab === item.id ? 'bg-brand-soft text-primary' : 'bg-surface-soft text-subtle-foreground'"
                >
                  {{ item.count }}
                </span>
              </NuxtLink>
            </nav>

            <p v-if="activeEmpty && anyLots" class="mt-5 text-[13.5px] text-subtle-foreground md:hidden">
              {{ emptyCopy }}
            </p>

            <template v-for="group in groups" :key="group.key">
              <MoleculesSoldLotGroup
                v-if="group.lots.length"
                :title="group.title"
                :count="group.count"
                :note="group.note"
                :class="group.tab === tab ? '' : 'hidden md:block'"
              >
                <MoleculesSoldLotCard
                  v-for="lot in group.lots"
                  :key="lot.id"
                  :lot
                  :claim="claimsByLot.get(lot.id)"
                  :now
                  :reveal="() => reveal(lot.id)"
                  :ship="(tracking?: string) => ship(lot.id, tracking)"
                  :decide="(action) => decideClaim(claimsByLot.get(lot.id)?.id ?? '', action)"
                  :video="() => claimVideo(claimsByLot.get(lot.id)?.id ?? '')"
                  @refresh="refresh"
                />
              </MoleculesSoldLotGroup>
            </template>

            <p v-if="!anyLots" class="mt-5 text-[13.5px] text-subtle-foreground">
              Tidak ada lot di halaman ini.
              <NuxtLink :to="tabHref(tab)" class="font-semibold text-primary hover:underline">
                Kembali ke halaman pertama
              </NuxtLink>
            </p>

            <div class="md:hidden">
              <MoleculesSoldLotPager :page :page-count="mobilePageCount" :tab />
            </div>
            <div class="hidden md:block">
              <MoleculesSoldLotPager :page :page-count="desktopPageCount" :tab />
            </div>
          </template>
        </template>
      </div>
    </div>
  </div>
</template>
