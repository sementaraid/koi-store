<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'
import type { VendorClaim } from '~/utils/sold-lots'
import { SOLD_PER_PAGE } from '~/utils/sold-lots'

useSeoMeta({ title: `Lot terjual · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.farmSold } }, { replace: true })
} else if (!useMemberToken().value) {
  await navigateTo(ROUTES.farm, { replace: true })
}

const route = useRoute()
const page = computed(() => {
  const value = Number.parseInt(typeof route.query.page === 'string' ? route.query.page : '1', 10)
  return Number.isNaN(value) ? 1 : Math.max(value, 1)
})

const { data: customer } = useCustomer()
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

const { data: sold, reveal, ship, decideClaim, claimVideo } = useSoldLots(sellerId, page)
const now = useState('sold-now', () => Date.now())

const lots = computed(() => sold.data.value?.lots ?? [])
const claimsByLot = computed(
  () => new Map<string, VendorClaim>((sold.data.value?.claims ?? []).map((claim) => [claim.lot_id, claim])),
)
const pageCount = computed(() => Math.max(1, Math.ceil((sold.data.value?.count ?? 0) / SOLD_PER_PAGE)))
const toShip = computed(() => lots.value.filter((lot) => lot.status === 'paid').length)
const loading = computed(
  () => !sold.data.value && (farm.status.value !== 'success' || sold.status.value === 'idle' || sold.status.value === 'pending'),
)
const failed = computed(() => farm.status.value === 'error' || sold.status.value === 'error')

const refresh = () => {
  now.value = Date.now()
  return sold.refresh()
}
const retry = () => (farm.status.value === 'error' ? farm.refresh() : sold.refresh())

const pageHref = (target: number) =>
  target > 1 ? { path: ROUTES.farmSold, query: { page: target } } : ROUTES.farmSold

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
          <template v-if="toShip">{{ toShip }} lot perlu dikirim ke pemenang.</template>
          <template v-else>Kirim lot ke pemenang setelah admin mengonfirmasi pembayaran.</template>
        </p>

        <p
          v-if="seller?.status === 'suspended' && open"
          role="status"
          class="mt-4 rounded-xl bg-live-soft px-3.5 py-2.5 text-[13px] text-live"
        >
          Farm Anda ditangguhkan. Anda tetap bisa menyelesaikan lot yang sudah terjual.
        </p>

        <div v-if="loading" aria-busy="true" aria-label="Memuat lot terjual" class="mt-4 grid gap-3">
          <Skeleton v-for="n in 2" :key="n" class="h-[307px] rounded-2xl md:h-[241px]" />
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
            v-if="sold.data.value && !sold.data.value.claims"
            role="alert"
            class="mt-4 rounded-xl bg-surface-soft px-3.5 py-2.5 text-[13px] text-subtle-foreground"
          >
            Klaim DOA belum bisa dimuat. Muat ulang halaman untuk melihat klaim.
          </p>

          <div v-if="lots.length" class="mt-4 grid gap-3">
            <MoleculesSoldLotCard
              v-for="lot in lots"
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
          </div>

          <MoleculesStatePanel
            v-else
            class="mt-4"
            message="Belum ada lot terjual. Lot yang menang di lelang Anda muncul di sini, lengkap dengan nama pemenang dan alamat kirimnya."
            link-label="Kembali ke area peternak"
            :to="ROUTES.farmHome"
          />

          <nav
            v-if="pageCount > 1"
            aria-label="Halaman lot terjual"
            class="mt-5 flex items-center justify-between gap-3 text-[13.5px]"
          >
            <NuxtLink
              v-if="page > 1"
              :to="pageHref(page - 1)"
              class="flex h-11 items-center rounded-full border border-border px-4 font-semibold md:h-9"
            >
              Sebelumnya
            </NuxtLink>
            <span v-else />
            <span class="text-subtle-foreground">Halaman {{ Math.min(page, pageCount) }} dari {{ pageCount }}</span>
            <NuxtLink
              v-if="page < pageCount"
              :to="pageHref(page + 1)"
              class="flex h-11 items-center rounded-full border border-border px-4 font-semibold md:h-9"
            >
              Berikutnya
            </NuxtLink>
            <span v-else />
          </nav>
        </template>
      </div>
    </div>
  </div>
</template>
