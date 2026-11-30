<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Skeleton } from '@sementaraid/vue/skeleton'

useSeoMeta({ title: `Bid Saya · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.myBids } }, { replace: true })
}

const route = useRoute()
const data = useMyBids()
const now = useNow()
const { logout } = useAuth()

const tab = computed(() => toBidTab(route.query.tab))
const active = computed(() => (data.data.value ? activeBids(data.data.value.lots, now.value) : []))
const lost = computed(() => (data.data.value ? lostBids(data.data.value.lots) : []))
const won = computed(() =>
  [...(data.data.value?.won ?? [])].sort((a, b) => {
    const order = ['won', 'paid', 'shipped', 'delivered', 'claimed']
    return order.indexOf(a.status) - order.indexOf(b.status) || Date.parse(b.closed_at ?? '') - Date.parse(a.closed_at ?? '')
  }),
)
const counts = computed(() => bidCounts(active.value, won.value, lost.value))
const numbers = computed(
  () => new Map((data.data.value?.lots ?? []).map((row) => [row.lot_id, row.lot.lot_number])),
)
const pending = computed(() => data.status.value === 'idle' || data.status.value === 'pending')
</script>

<template>
  <div :class="CONTAINER" class="pb-10 md:pb-16">
    <div class="grid pt-5 md:grid-cols-[232px_minmax(0,1fr)] md:gap-12 md:pt-8">
      <OrganismsAccountSidebar
        @logout="logout"
      />

      <div class="min-w-0">
        <div class="flex items-end justify-between gap-3">
          <div class="min-w-0">
            <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Bid Saya</h1>
            <p class="mt-0.5 text-[14.5px] text-subtle-foreground">Lot yang Anda ikuti, menangkan, dan yang lepas.</p>
          </div>
          <Button as-child variant="outline" class="hidden h-10 shrink-0 rounded-full px-4 text-sm font-semibold md:flex">
            <NuxtLink :to="ROUTES.auctions">Cari lelang lain</NuxtLink>
          </Button>
        </div>

        <MoleculesBidTabs :tab :counts />

        <div v-if="pending && !data.data.value" aria-busy="true" aria-label="Memuat bid" class="mt-4 grid gap-2.5">
          <Skeleton v-for="n in 2" :key="n" class="h-[184px] rounded-2xl md:h-[178px]" />
        </div>

        <MoleculesStatePanel
          v-else-if="!data.data.value"
          error
          class="mt-4"
          message="Daftar bid belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="data.refresh()"
        />

        <template v-else-if="tab === 'aktif'">
          <div v-if="active.length" class="mt-4 grid gap-2.5">
            <MoleculesActiveBidCard v-for="row in active" :key="row.lot_id" :row :now />
          </div>
          <div v-else class="mt-4 rounded-2xl border border-border px-4 py-6 text-center text-[13.5px] text-subtle-foreground">
            Belum ada bid aktif.
            <NuxtLink :to="ROUTES.auctions" class="font-semibold text-primary hover:underline">Cari lot</NuxtLink>
          </div>
        </template>

        <template v-else-if="tab === 'menang'">
          <MoleculesPaymentBank :bank="data.data.value.bank" class="mt-4" />

          <div v-if="won.length" class="mt-4 grid gap-2.5">
            <MoleculesWonLotCard
              v-for="lot in won"
              :key="lot.id"
              :lot
              :number="numbers.get(lot.id) ?? null"
              @refresh="data.refresh()"
            />
          </div>
          <div v-else class="mt-4 rounded-2xl border border-border px-4 py-6 text-center text-[13.5px] text-subtle-foreground">
            Belum ada lot yang dimenangkan.
            <NuxtLink :to="ROUTES.auctions" class="font-semibold text-primary hover:underline">Ikuti lelang</NuxtLink>
          </div>
        </template>

        <template v-else>
          <div v-if="lost.length" class="mt-4 overflow-hidden rounded-2xl border border-border">
            <NuxtLink
              v-for="(row, index) in lost"
              :key="row.lot_id"
              :to="lotHref(row.lot_id)"
              class="flex items-center gap-3 px-3.5 py-3 hover:bg-surface-soft md:px-4"
              :class="index ? 'border-t border-border' : ''"
            >
              <span class="size-[52px] shrink-0 overflow-hidden rounded-[10px] bg-pond">
                <AtomsKoiThumb :src="row.lot.photos[0]" :alt="row.lot.title ?? 'Foto lot'" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block truncate text-sm font-semibold">{{ row.lot.title ?? row.lot.variety ?? 'Lot' }}</span>
                <span class="block truncate text-[12px] text-muted-foreground">
                  Lot {{ String(row.lot.lot_number).padStart(2, '0') }}
                  <template v-if="row.lot.auction.seller"> · {{ row.lot.auction.seller.name }}</template>
                </span>
              </span>
              <span class="shrink-0 text-right text-[12.5px]">
                <span class="block text-muted-foreground">Bid Anda</span>
                <b class="block tabular-nums">{{ formatPrice(row.my_highest_bid) }}</b>
                <span v-if="row.lot.final_price" class="block text-muted-foreground tabular-nums">
                  Akhir {{ formatPrice(row.lot.final_price) }}
                </span>
              </span>
            </NuxtLink>
          </div>
          <div v-else class="mt-4 rounded-2xl border border-border px-4 py-6 text-center text-[13.5px] text-subtle-foreground">
            Tidak ada lot yang lepas.
          </div>
        </template>

        <Button as-child variant="outline" class="mt-4 h-[46px] w-full rounded-full text-sm font-semibold md:hidden">
          <NuxtLink :to="ROUTES.auctions">Cari lelang lain</NuxtLink>
        </Button>
      </div>
    </div>
  </div>
</template>
