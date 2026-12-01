<script setup lang="ts">
const HEADING = 'mb-2.5 text-[16.5px] font-bold tracking-[-0.01em] md:mb-3 md:text-lg'

const route = useRoute()
const id = String(route.params.id)

const detail = useLotDetail(id)
const live = useLiveLots()

if (import.meta.server) {
  await detail.lot
  if (!detail.lot.data.value && !detail.lot.error.value) {
    throw createError({ statusCode: 404, statusMessage: 'Lot tidak ditemukan', fatal: true })
  }
}

watch(
  () => detail.lot.status.value,
  (status) => {
    if (import.meta.client && status === 'success' && !detail.lot.data.value) {
      showError({ statusCode: 404, statusMessage: 'Lot tidak ditemukan', fatal: true })
    }
  },
  { immediate: true },
)

const lotPending = computed(() => detail.lot.status.value === 'idle' || detail.lot.status.value === 'pending')

const lot = computed(() => detail.lot.data.value)
const name = computed(() => {
  const current = lot.value
  if (!current) return ''
  const label = current.title ?? current.variety ?? `Lot #${String(current.lot_number).padStart(2, '0')}`
  return current.size_cm ? `${label} · ${current.size_cm} cm` : label
})
const price = computed(() => {
  const current = lot.value
  return current ? (current.final_price ?? current.current_price ?? current.ob) : 0
})
const priceLabel = computed(() => {
  const current = lot.value
  if (!current) return ''
  const result = lotResult(current)
  if (result === 'cancelled') return 'Lot dibatalkan'
  if (result === 'unsold') return 'Harga buka · tidak terjual'
  if (result === 'sold') return `Harga akhir · ${current.bid_count} bid`
  return current.bid_count ? `Bid tertinggi · ${current.bid_count} bid` : 'Harga buka · belum ada bid'
})
const related = computed(() =>
  (live.data.value ?? [])
    .filter((item) => item.id !== id && item.sellerId === lot.value?.auction.seller?.id)
    .slice(0, 4),
)
const notes = computed(() =>
  [
    { title: 'Catatan breeder', text: lot.value?.breeder_notes },
    { title: 'Catatan farm', text: lot.value?.description },
  ].filter((note): note is { title: string; text: string } => Boolean(note.text)),
)

useSeoMeta({ title: () => `${name.value || 'Lot'} · ${SITE_NAME}` })
</script>

<template>
  <div :class="[CONTAINER, 'pb-28 md:pb-0']">
    <MoleculesLotDetailSkeleton v-if="!lot && lotPending" />

    <MoleculesStatePanel
      v-else-if="!lot"
      error
      class="mt-6"
      message="Lot belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
      @retry="detail.lot.refresh()"
    />

    <template v-else>
      <nav aria-label="Breadcrumb" class="hidden py-5 text-[13px] text-muted-foreground md:block">
        <NuxtLink :to="ROUTES.home" class="hover:text-foreground">Beranda</NuxtLink>
        <span aria-hidden="true"> / </span>
        <NuxtLink :to="ROUTES.auctions" class="hover:text-foreground">Lelang</NuxtLink>
        <span aria-hidden="true"> / </span>
        <span aria-current="page" class="font-medium text-foreground">{{ name }}</span>
      </nav>

      <div
        class="flex flex-col md:grid md:grid-cols-[minmax(0,1fr)_340px] md:items-start md:gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-10"
      >
        <div class="contents md:block">
          <SectionsLotGallery :lot :name class="order-1" />

          <div class="order-3 md:mt-8">
            <section aria-labelledby="lot-koi" class="pt-[26px] md:pt-0">
              <h2 id="lot-koi" :class="HEADING">Detail ikan</h2>
              <MoleculesLotSpec :rows="koiSpecRows(lot)" />
            </section>

            <section v-for="note in notes" :key="note.title" class="pt-[26px] md:pt-[30px]">
              <h2 :class="HEADING">{{ note.title }}</h2>
              <p
                class="rounded-r-[10px] border-l-[3px] border-primary bg-brand-soft px-3.5 py-3 text-[13.5px] leading-[1.55] whitespace-pre-line text-primary md:rounded-r-xl md:px-4 md:py-3.5 md:text-[14.5px]"
              >
                {{ note.text }}
              </p>
            </section>

            <section aria-labelledby="lot-auction" class="pt-[26px] md:pt-[30px]">
              <h2 id="lot-auction" :class="HEADING">Info lelang</h2>
              <MoleculesLotSpec :rows="auctionSpecRows(lot)" />
            </section>

            <section aria-labelledby="lot-rules" class="pt-[26px] md:pt-[30px]">
              <h2 id="lot-rules" :class="HEADING">Aturan lot</h2>
              <MoleculesLotRules :lot />
            </section>
          </div>
        </div>

        <aside class="contents md:sticky md:top-[92px] md:grid md:gap-5">
          <SectionsLotOverview :detail :lot :name :price :price-label="priceLabel" class="order-2" />
          <MoleculesLotBidHistory
            :bids="lot.bids"
            :my-bid="detail.viewer.data.value?.myBid"
            :now="detail.now.value"
            class="order-4 pt-[26px] md:pt-0"
          />
          <MoleculesLotBreeder v-if="lot.auction.seller" :seller="lot.auction.seller" class="order-5 pt-[26px] md:pt-0" />
        </aside>
      </div>

      <section v-if="related.length && lot.auction.seller" aria-labelledby="lot-related" class="pt-[26px] md:mt-14 md:pt-0">
        <div class="mb-3 flex items-center justify-between md:mb-4">
          <h2 id="lot-related" class="text-[16.5px] font-bold md:text-xl">Lot lain dari {{ lot.auction.seller.name }}</h2>
          <NuxtLink :to="ROUTES.auctions" class="text-[13px] font-semibold text-primary hover:underline md:text-sm">
            Lihat semua
          </NuxtLink>
        </div>
        <ul class="md:hidden">
          <li v-for="item in related" :key="item.id">
            <MoleculesAuctionLotRow :lot="item" :now="detail.now.value" />
          </li>
        </ul>
        <ul class="hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-4">
          <li v-for="item in related" :key="item.id">
            <MoleculesAuctionLotCard :lot="item" :now="detail.now.value" />
          </li>
        </ul>
      </section>

      <OrganismsLotMobileBar :detail :lot :name :price :price-label="priceLabel" />
    </template>
  </div>
</template>
