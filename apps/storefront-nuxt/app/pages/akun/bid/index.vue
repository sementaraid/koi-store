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
const active = computed(() => {
  if (!data.data.value) return []
  return [...activeBids(data.data.value.lots, now.value)].sort(
    (a, b) =>
      Number(b.position === 'outbid') - Number(a.position === 'outbid') ||
      Date.parse(a.lot.end_time) - Date.parse(b.lot.end_time),
  )
})
const lost = computed(() => (data.data.value ? lostBids(data.data.value.lots) : []))
const won = computed(() =>
  [...(data.data.value?.won ?? [])].sort((a, b) => {
    const order = ['won', 'paid', 'shipped', 'delivered', 'claimed']
    return order.indexOf(a.status) - order.indexOf(b.status) || Date.parse(b.closed_at ?? '') - Date.parse(a.closed_at ?? '')
  }),
)
const counts = computed(() => bidCounts(active.value, won.value, lost.value))
const lotNumbers = computed(
  () => new Map((data.data.value?.lots ?? []).map((row) => [row.lot_id, row.lot.lot_number])),
)
const due = computed(() => won.value.filter((lot) => lot.status === 'won'))
const dueTotal = computed(() => due.value.reduce((total, lot) => total + (lot.final_price ?? 0), 0))
const dueBy = computed(
  () => due.value.map((lot) => lot.pay_by).filter((value): value is string => Boolean(value)).sort()[0] ?? null,
)
const wonGroups = computed(() =>
  ['Perlu dibayar', 'Diproses', 'Selesai']
    .map((label) => ({ label, lots: won.value.filter((lot) => wonGroupLabel(lot) === label) }))
    .filter((group) => group.lots.length),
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
        <NuxtLink
          :to="ROUTES.account"
          class="-ml-2 mb-1 inline-flex h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-subtle-foreground md:hidden"
        >
          <IconsArrowLeft class="size-4" />
          Akun
        </NuxtLink>
        <div class="flex items-end justify-between gap-3">
          <div class="min-w-0">
            <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Bid Saya</h1>
            <p class="mt-0.5 hidden text-sm text-subtle-foreground md:block">Lot yang Anda ikuti, menangkan, dan yang lepas.</p>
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
          <div v-else class="mt-4 rounded-2xl border border-dashed border-border px-4 py-8 text-center">
            <b class="block text-[15px]">Belum ada bid aktif</b>
            <p class="mt-1 text-[13px] text-subtle-foreground">Bid yang masih berjalan muncul di sini.</p>
            <NuxtLink
              :to="ROUTES.auctions"
              class="mt-3 inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              Cari lot
            </NuxtLink>
          </div>
        </template>

        <template v-else-if="tab === 'menang'">
          <section v-if="due.length" aria-labelledby="due-title" class="mt-4 rounded-2xl border border-border p-4">
            <h2 id="due-title" class="text-[15px] font-bold">Bayar {{ due.length }} lot sekaligus</h2>
            <p class="mt-0.5 text-[12.5px] text-subtle-foreground">
              Satu kali transfer untuk semua lot yang belum dibayar.
              <template v-if="dueBy"> Batas bayar {{ formatDateTimeShort(dueBy) }}.</template>
            </p>

            <ul class="mt-3 grid gap-2">
              <li v-for="lot in due" :key="lot.id" class="flex items-center gap-2.5">
                <span class="size-9 shrink-0 overflow-hidden rounded-lg bg-pond">
                  <AtomsKoiThumb :src="lot.product.thumbnail ?? undefined" :alt="wonLotTitle(lot)" />
                </span>
                <span class="min-w-0 flex-1 truncate text-[13px]">{{ wonLotTitle(lot) }}</span>
                <b class="shrink-0 text-[13px] font-semibold tabular-nums">{{ formatPrice(lot.final_price ?? 0) }}</b>
              </li>
            </ul>

            <div class="mt-3 flex items-center justify-between border-t border-border pt-3 text-[13px]">
              <span class="text-muted-foreground">Jumlah tepat</span>
              <b class="text-[15px] font-extrabold tabular-nums">{{ formatPrice(dueTotal) }}</b>
            </div>

            <MoleculesPaymentBank
              :bank="data.data.value.bank"
              :amount="dueTotal"
              class="mt-3"
              title="Transfer ke rekening"
              note="Transfer sesuai jumlah tepat, lalu unggah bukti di kartu tiap lot."
            />
          </section>

          <div v-if="won.length" class="mt-5 grid gap-5">
            <section v-for="group in wonGroups" :key="group.label">
              <h2 class="mb-2 text-[11.5px] font-semibold uppercase tracking-[0.02em] text-muted-foreground">
                {{ group.label }} · {{ group.lots.length }}
              </h2>
              <div class="grid gap-2.5">
                <MoleculesWonLotCard
                  v-for="lot in group.lots"
                  :key="lot.id"
                  :lot
                  :number="lotNumbers.get(lot.id) ?? null"
                  :now
                  @refresh="data.refresh()"
                />
              </div>
            </section>
          </div>
          <div v-else class="mt-4 rounded-2xl border border-dashed border-border px-4 py-8 text-center">
            <b class="block text-[15px]">Belum ada lot yang dimenangkan</b>
            <p class="mt-1 text-[13px] text-subtle-foreground">Lot yang Anda menangkan muncul di sini, lengkap dengan status dan nama peternaknya.</p>
            <NuxtLink
              :to="ROUTES.auctions"
              class="mt-3 inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              Ikuti lelang
            </NuxtLink>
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
                  {{ bidLotNumberLabel(row.lot.lot_number) }}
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
          <MoleculesFarmEmptyState
            v-else
            title="Belum ada lot yang lepas"
            body="Lot yang Anda bid tapi dimenangkan orang lain akan muncul di sini, lengkap dengan harga akhirnya."
            cta="Cari lelang yang sedang live"
            :to="ROUTES.auctions"
          />
        </template>

        <Button as-child variant="outline" class="mt-4 h-[46px] w-full rounded-full text-sm font-semibold md:hidden">
          <NuxtLink :to="ROUTES.auctions">Cari lelang lain</NuxtLink>
        </Button>
      </div>
    </div>
  </div>
</template>
