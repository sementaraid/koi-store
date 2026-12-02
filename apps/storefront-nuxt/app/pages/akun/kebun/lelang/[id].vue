<script setup lang="ts">
import { ClientError } from '@mercurjs/client'
import { Skeleton } from '@sementaraid/vue/skeleton'
import type { AuctionDetail, FeeCategory, LotPayload } from '~/utils/auction-form'
import {
  auctionActionError,
  auctionLabel,
  DELIVERY_OPTIONS,
  feeCategoryLabel,
  totalListingFee,
} from '~/utils/auction-form'
import type { StoreLotDetail } from '~/utils/bidding'
import type { SoldLot } from '~/utils/sold-lots'
import { AUCTION_STATUS_LABELS, AUCTION_STATUS_TONES, farmStatus } from '~/utils/farm'
import type { UpdateDraftInput } from '~/composables/use-farm-auction'
import { useFarmAuction } from '~/composables/use-farm-auction'

useSeoMeta({ title: `Ubah lelang · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const route = useRoute()
const id = String(route.params.id)

const token = useCustomerToken()

if (!token.value) {
  await navigateTo(
    { path: ROUTES.login, query: { redirect: farmAuctionHref(id) } },
    { replace: true },
  )
} else if (!useMemberToken().value) {
  await navigateTo(ROUTES.farm, { replace: true })
}

const farm = await useFarm()
const { logout } = useAuth()

const seller = computed(() => farm.data.value?.seller ?? null)
const approved = computed(() => (seller.value ? farmStatus(seller.value).approved : false))
const sellerId = computed(() => (approved.value ? (seller.value?.id ?? null) : null))
const farmLoading = computed(() => farm.status.value === 'idle' || farm.status.value === 'pending')

watch(
  [() => farm.status.value, approved],
  ([state, ok]) => {
    // The sign-in redirect above already ran; don't overwrite it with the farm redirect.
    if (token.value && state === 'success' && !ok) navigateTo(ROUTES.farm, { replace: true })
  },
  { immediate: true },
)

const auctionApi = useFarmAuction(sellerId)
const sdk = useSdk()

type AuctionView = {
  auction: AuctionDetail
  // Live only: `/store/lots/:id` gives the bid count and masked bidders.
  publicLots: Record<string, StoreLotDetail | null>
  bidsError: boolean
}
type AuctionResult = AuctionView | { notFound: true }

// A 404 means the id is unknown or belongs to another farm. The SDK's error
// object loses its class when Nuxt serialises it, so check the status fields
// too rather than relying on `instanceof` alone.
const isNotFoundError = (cause: unknown) => {
  if (cause instanceof ClientError && cause.status === 404) return true
  const error = cause as
    | { status?: number; statusCode?: number; response?: { status?: number } }
    | null
    | undefined
  return error?.status === 404 || error?.statusCode === 404 || error?.response?.status === 404
}

// The page branch grows per status: live, pending_approval, scheduled and
// cancelled now; FE-5b adds closed results and FE-5c adds the draft editor.
const view = await useAsyncData<AuctionResult | null>(
  () => `farm-auction-${id}`,
  async () => {
    if (!sellerId.value) return null

    let auction: AuctionDetail
    try {
      auction = await auctionApi.detail(id)
    } catch (cause) {
      if (isNotFoundError(cause)) return { notFound: true }
      throw cause
    }

    const publicLots: Record<string, StoreLotDetail | null> = {}
    let bidsError = false

    // Live needs bid counts; closed needs the masked winner (D-051), which
    // only the public lot history exposes.
    if (auction.status === 'live' || auction.status === 'closed') {
      await Promise.all(
        auction.lots.map(async (lot) => {
          try {
            const { lot: publicLot } = await sdk.store.lots.$id.query({ $id: lot.id })
            publicLots[lot.id] = publicLot
          } catch {
            publicLots[lot.id] = null
            bidsError = true
          }
        }),
      )
    }

    return { auction, publicLots, bidsError }
  },
  { watch: [sellerId] },
)

const categories = await useAsyncData<FeeCategory[]>(
  'farm-fee-categories',
  () => (sellerId.value ? auctionApi.feeCategories() : Promise.resolve([])),
  { watch: [sellerId] },
)

// Closed only: payout fields live on /vendor/sold-lots (BE-2). A failed read
// keeps the results table usable and shows the payout error on its own card.
type SoldLotsView = { lots: SoldLot[]; error: boolean }
const soldLots = await useAsyncData<SoldLotsView | null>(
  () => `farm-auction-sold-${id}`,
  async () => {
    const current = view.data.value
    if (!sellerId.value || !current || !('auction' in current) || current.auction.status !== 'closed') return null
    try {
      return { lots: await auctionApi.soldLots(id), error: false }
    } catch {
      return { lots: [], error: true }
    }
  },
  { watch: [sellerId] },
)

const auction = computed(() =>
  view.data.value && 'auction' in view.data.value ? view.data.value.auction : null,
)
const loading = computed(() => farmLoading.value || view.status.value === 'idle' || view.status.value === 'pending')
const missing = computed(() => Boolean(view.data.value && 'notFound' in view.data.value))
const status = computed(() => auction.value?.status ?? '')
const statusLabel = computed(() => AUCTION_STATUS_LABELS[status.value] ?? status.value)
const statusTone = computed(() => AUCTION_STATUS_TONES[status.value] ?? 'bg-surface-soft text-subtle-foreground')

const label = computed(() => (auction.value ? auctionLabel(auction.value.lots.length, auction.value.start_at) : ''))
const period = computed(() =>
  auction.value
    ? `${formatDateTimeShort(auction.value.start_at)} – ${formatDateTimeShort(auction.value.end_at)}`
    : '',
)
const category = computed(
  () => (categories.data.value ?? []).find((item) => item.id === auction.value?.fee_category_id) ?? null,
)
const categoryName = computed(() => (category.value ? feeCategoryLabel(category.value.name) : 'Kategori biaya'))
const deliveryLabel = computed(
  () => DELIVERY_OPTIONS.find((option) => option.value === auction.value?.delivery_method)?.label ?? '—',
)
const firstLot = computed(() => auction.value?.lots[0] ?? null)
const publicHref = computed(() =>
  auction.value && ['live', 'scheduled', 'closed'].includes(auction.value.status) && firstLot.value
    ? lotHref(firstLot.value.id)
    : null,
)

const now = useNow()
const cancelResult = ref<{ participants: number; total: number } | null>(null)

const cancel = () => auctionApi.cancel(id)

const cancelRefundMessage = computed(() => {
  if (!cancelResult.value) return ''
  return cancelResult.value.participants
    ? `${formatCount(cancelResult.value.participants)} biaya ikut lelang dikembalikan (${formatPrice(cancelResult.value.total)}).`
    : 'Tidak ada biaya ikut lelang yang dikembalikan.'
})

const onCancelled = (refund: { participants: number; total: number }) => {
  cancelResult.value = refund
  if (view.data.value && 'auction' in view.data.value) {
    view.data.value = {
      ...view.data.value,
      auction: { ...view.data.value.auction, status: 'cancelled' },
    }
  }
}

const onLiveLinkSaved = (url: string | null) => {
  if (view.data.value && 'auction' in view.data.value) {
    view.data.value = {
      ...view.data.value,
      auction: { ...view.data.value.auction, live_stream_url: url },
    }
  }
}

// ---- Draft editor (FE-5c) ----------------------------------------------------

const categoryList = computed(() => categories.data.value ?? [])
const rejectionReason = computed(() => auction.value?.rejection_reason?.trim() ?? '')
const draftListingFee = computed(() => category.value?.listing_fee ?? 0)
const draftTotalFee = computed(() =>
  totalListingFee(draftListingFee.value, auction.value?.lots.length ?? 0),
)

const draftSettings = ref<{ persist: () => Promise<boolean> } | null>(null)
const submitting = ref(false)
const submitError = ref<string | null>(null)
const submitTopUp = ref(false)

const applyDraftAuction = (updated: AuctionDetail) => {
  if (view.data.value && 'auction' in view.data.value) {
    view.data.value = { ...view.data.value, auction: updated }
  }
}

// POST /vendor/auctions/:id returns the auction without its lots, so keep the
// lots the page already has.
const updateDraftFields = async (input: UpdateDraftInput): Promise<AuctionDetail> => {
  const saved = await auctionApi.updateDraft(id, input)
  const current = auction.value
  return current ? { ...current, ...saved, lots: current.lots } : auctionApi.detail(id)
}

const addDraftLots = (lots: LotPayload[]) => auctionApi.addLots(id, lots)
const removeDraftLot = (lotId: string) => auctionApi.removeLot(id, lotId)

const onDraftStale = () => {
  submitTopUp.value = false
  view.refresh()
}

const submitDraft = async () => {
  if (submitting.value || !auction.value) return
  // Persist unsaved schedule/category/delivery edits first; the backend checks
  // the fee and status against what is stored (D-032).
  const prepared = await draftSettings.value?.persist()
  if (prepared === false) return

  submitting.value = true
  submitError.value = null
  submitTopUp.value = false
  try {
    applyDraftAuction(await auctionApi.submit(id))
  } catch (cause) {
    const info = auctionActionError(cause, 'Gagal mengajukan lelang. Coba lagi.')
    submitTopUp.value = info.topUp
    submitError.value = info.topUp ? null : info.message
    if (info.status === 409) view.refresh()
  } finally {
    submitting.value = false
  }
}

const publicLots = computed(() =>
  view.data.value && 'publicLots' in view.data.value ? view.data.value.publicLots : {},
)
const bidsError = computed(() =>
  Boolean(view.data.value && 'publicLots' in view.data.value && view.data.value.bidsError),
)

// Statuses that count as sold (D-035, same list as /vendor/sold-lots).
const SOLD_LOT_STATUSES = new Set(['won', 'paid', 'shipped', 'delivered', 'claimed'])

const soldLotsData = computed(() => soldLots.data.value)
const soldLotsError = computed(() => soldLotsData.value?.error ?? false)
const closedSoldLots = computed(() => soldLotsData.value?.lots ?? [])
const soldByLotId = computed(() => new Map(closedSoldLots.value.map((lot) => [lot.id, lot])))

// Totals for the closed view. Money stays integer rupiah (D-068); a paid payout
// counts as the net the farmer receives, the rest waits on the winner or admin.
const results = computed(() => {
  if (!auction.value) return null
  let sold = 0
  let unsold = 0
  let cancelled = 0
  let totalSales = 0
  let obTotal = 0
  let paid = 0
  let pending = 0
  let refunded = 0
  let bankFees = 0
  let paidLots = 0

  for (const lot of auction.value.lots) {
    if (lot.status === 'cancelled') {
      cancelled += 1
      continue
    }
    obTotal += lot.ob
    if (lot.status === 'unsold') {
      unsold += 1
      continue
    }
    if (!SOLD_LOT_STATUSES.has(lot.status)) continue

    sold += 1
    const price = lot.final_price ?? 0
    totalSales += price
    const payout = soldByLotId.value.get(lot.id)?.payout ?? null
    if (payout?.status === 'paid') {
      paid += payout.net_amount ?? payout.gross_amount
      bankFees += payout.bank_fee ?? 0
      paidLots += 1
    } else if (payout?.status === 'cancelled') {
      // D-075: the admin refunds the winner; this lot pays the farm nothing.
      refunded += payout.gross_amount
    } else {
      // No payout row yet (`won`) or pending/due: the money has not reached the farm.
      pending += price
    }
  }

  return {
    total: auction.value.lots.length,
    sold,
    unsold,
    cancelled,
    totalSales,
    obTotal,
    paid,
    pending,
    refunded,
    bankFees,
    paidLots,
  }
})
</script>

<template>
  <div :class="CONTAINER" class="pb-10 md:pb-16">
    <div class="grid pt-5 md:grid-cols-[232px_minmax(0,1fr)] md:gap-12 md:pt-8">
      <OrganismsAccountSidebar farm @logout="logout" />

      <div class="min-w-0">
        <NuxtLink
          :to="ROUTES.farmHome"
          class="mb-2 flex min-h-11 w-fit items-center gap-2 text-sm text-subtle-foreground md:hidden"
        >
          <IconsArrowLeft class="size-4" />
          Area peternak
        </NuxtLink>
        <nav aria-label="Breadcrumb" class="hidden items-center gap-1.5 text-sm text-subtle-foreground md:flex">
          <NuxtLink :to="ROUTES.farmHome" class="hover:text-foreground">Area peternak</NuxtLink>
          <span aria-hidden="true">/</span>
          <span aria-current="page" class="truncate">{{ label || 'Ubah lelang' }}</span>
        </nav>

        <MoleculesStatePanel
          v-if="farm.status.value === 'error'"
          error
          class="mt-4"
          message="Data farm belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="farm.refresh()"
        />

        <div
          v-else-if="loading && !auction"
          aria-busy="true"
          aria-label="Memuat lelang"
          class="mt-4 grid gap-3"
        >
          <Skeleton class="h-8 w-2/3 max-w-xs" />
          <Skeleton class="h-5 w-1/2 max-w-sm" />
          <Skeleton class="h-36 rounded-2xl" />
          <Skeleton class="h-64 rounded-2xl" />
          <Skeleton class="h-40 rounded-2xl" />
        </div>

        <MoleculesStatePanel
          v-else-if="missing"
          class="mt-4"
          message="Lelang tidak ditemukan atau bukan milik farm Anda."
          :to="ROUTES.farmHome"
          link-label="Kembali ke Area peternak"
        />

        <MoleculesStatePanel
          v-else-if="view.status.value === 'error' && !auction"
          error
          class="mt-4"
          message="Lelang belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="view.refresh()"
        />

        <template v-else-if="auction">
          <div class="mt-1 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-3xl">{{ label }}</h1>
                <span class="rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap" :class="statusTone">
                  {{ statusLabel }}
                </span>
              </div>
              <p class="mt-1 text-sm text-subtle-foreground">{{ period }} · {{ categoryName }} · {{ deliveryLabel }}</p>
            </div>
            <NuxtLink
              v-if="publicHref"
              :to="publicHref"
              class="flex h-11 w-fit shrink-0 items-center justify-center gap-2 rounded-full border border-border px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:h-10"
            >
              Lihat sebagai pembeli
            </NuxtLink>
          </div>

          <div
            v-if="cancelResult"
            role="status"
            class="mt-4 rounded-2xl border border-border bg-surface-soft p-4"
          >
            <b class="text-sm">Lelang dibatalkan.</b>
            <p class="mt-1 text-sm text-subtle-foreground">{{ cancelRefundMessage }}</p>
            <NuxtLink
              :to="ROUTES.farmAuctionNew"
              class="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Buat lelang baru
            </NuxtLink>
          </div>

          <!-- Live: stats, lots with bids, live link, fees, read-only lot note. -->
          <div v-if="status === 'live'" class="mt-4 grid gap-5">
            <MoleculesAuctionDetailLiveStats
              :auction="auction"
              :public-lots="publicLots"
              :bids-error="bidsError"
              :now="now"
            />
            <MoleculesAuctionDetailLots :auction="auction" :public-lots="publicLots" :bids-error="bidsError" />
            <MoleculesAuctionDetailLiveLink
              :auction-id="auction.id"
              :seller-id="sellerId ?? ''"
              :url="auction.live_stream_url"
              @saved="onLiveLinkSaved"
            />
            <MoleculesAuctionDetailFees :auction="auction" :category="category" status="live" />
            <p class="rounded-2xl bg-surface-soft px-4 py-3 text-sm text-subtle-foreground">
              Lot tidak bisa diubah setelah lelang tayang, supaya adil bagi bidder.
            </p>
          </div>

          <!-- Pending approval: read-only lots and schedule, live link, cancel (permanent). -->
          <div v-else-if="status === 'pending_approval'" class="mt-4 grid gap-5">
            <section aria-labelledby="pending-title" class="rounded-2xl border border-border p-4">
              <h2 id="pending-title" class="text-base font-bold">Sedang ditinjau admin</h2>
              <p class="mt-1 text-sm text-subtle-foreground">
                Lelang tidak bisa diubah sampai admin menyetujui atau mengembalikannya ke draf.
              </p>
              <dl class="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                <div class="flex items-baseline justify-between gap-3 rounded-xl bg-surface-soft px-3 py-2">
                  <dt class="text-subtle-foreground">Lot</dt>
                  <dd class="font-semibold">{{ auction.lots.length }} siap tayang</dd>
                </div>
                <div class="flex items-baseline justify-between gap-3 rounded-xl bg-surface-soft px-3 py-2">
                  <dt class="text-subtle-foreground">Mulai</dt>
                  <dd class="text-right font-semibold">{{ formatDateTimeShort(auction.start_at) }}</dd>
                </div>
              </dl>
            </section>
            <MoleculesAuctionDetailLots :auction="auction" />
            <MoleculesAuctionDetailLiveLink
              :auction-id="auction.id"
              :seller-id="sellerId ?? ''"
              :url="auction.live_stream_url"
              @saved="onLiveLinkSaved"
            />
            <MoleculesAuctionDetailFees :auction="auction" :category="category" status="pending_approval" />
            <MoleculesAuctionDetailCancel
              pending
              :cancel="cancel"
              @done="onCancelled"
              @stale="view.refresh()"
            />
          </div>

          <!-- Scheduled: schedule, read-only lots, live link, fees, cancel (permanent). -->
          <div v-else-if="status === 'scheduled'" class="mt-4 grid gap-5">
            <section aria-labelledby="scheduled-title" class="rounded-2xl border border-border p-4">
              <h2 id="scheduled-title" class="text-base font-bold">Terjadwal</h2>
              <p class="mt-1 text-sm text-subtle-foreground">Lelang tayang otomatis saat waktu mulai tiba.</p>
              <dl class="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                <div class="flex items-baseline justify-between gap-3 rounded-xl bg-surface-soft px-3 py-2">
                  <dt class="text-subtle-foreground">Mulai</dt>
                  <dd class="text-right font-semibold">{{ formatDateTimeShort(auction.start_at) }}</dd>
                </div>
                <div class="flex items-baseline justify-between gap-3 rounded-xl bg-surface-soft px-3 py-2">
                  <dt class="text-subtle-foreground">Selesai</dt>
                  <dd class="text-right font-semibold">{{ formatDateTimeShort(auction.end_at) }}</dd>
                </div>
              </dl>
            </section>
            <MoleculesAuctionDetailLots :auction="auction" />
            <MoleculesAuctionDetailLiveLink
              :auction-id="auction.id"
              :seller-id="sellerId ?? ''"
              :url="auction.live_stream_url"
              @saved="onLiveLinkSaved"
            />
            <MoleculesAuctionDetailFees :auction="auction" :category="category" status="scheduled" />
            <MoleculesAuctionDetailCancel
              :pending="false"
              :cancel="cancel"
              @done="onCancelled"
              @stale="view.refresh()"
            />
          </div>

          <!-- Cancelled: status and read-only lots. No actions. -->
          <div v-else-if="status === 'cancelled'" class="mt-4 grid gap-5">
            <section aria-labelledby="cancelled-title" class="rounded-2xl border border-border p-4">
              <h2 id="cancelled-title" class="text-base font-bold">Lelang dibatalkan</h2>
              <p class="mt-1 text-sm text-subtle-foreground">
                Lelang ini tidak tayang dan tidak bisa diaktifkan lagi. Buat lelang baru jika ingin menjual lagi.
              </p>
            </section>
            <MoleculesAuctionDetailLots :auction="auction" />
          </div>

          <!-- Closed: results, payout state and a link to manage the sold lots. -->
          <div v-else-if="status === 'closed' && results" class="mt-4 grid gap-5">
            <MoleculesAuctionDetailResultsStats :summary="results" :sold-lots-error="soldLotsError" />
            <div class="grid gap-5 md:grid-cols-[minmax(0,1fr)_320px] md:items-start">
              <MoleculesAuctionDetailResults
                :auction="auction"
                :public-lots="publicLots"
                :bids-error="bidsError"
                :sold-lots="closedSoldLots"
              />
              <MoleculesAuctionDetailPayout
                :summary="results"
                :sold-lots-error="soldLotsError"
                @retry="soldLots.refresh()"
              />
            </div>
          </div>

          <!-- Draft: rejection reason, editable schedule, add/remove lots, submit. -->
          <div v-else-if="status === 'draft'" class="mt-4 grid gap-5">
            <MoleculesAuctionDetailDraftRejection v-if="rejectionReason" :reason="rejectionReason" />

            <div class="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
              <div class="grid gap-5">
                <MoleculesAuctionDetailDraftSettings
                  ref="draftSettings"
                  :auction="auction"
                  :categories="categoryList"
                  :categories-error="categories.status.value === 'error'"
                  :update="updateDraftFields"
                  @saved="applyDraftAuction"
                  @stale="onDraftStale"
                  @retry-categories="categories.refresh()"
                />
                <MoleculesAuctionDetailDraftLots
                  :auction="auction"
                  :add-lots="addDraftLots"
                  :remove-lot="removeDraftLot"
                  :upload="auctionApi.uploadPhoto"
                  @updated="applyDraftAuction"
                  @stale="onDraftStale"
                />
              </div>
              <div class="lg:sticky lg:top-24">
                <MoleculesAuctionDetailDraftSubmit
                  :lot-count="auction.lots.length"
                  :listing-fee="draftListingFee"
                  :total-fee="draftTotalFee"
                  :busy="submitting"
                  :top-up="submitTopUp"
                  :error="submitError"
                  @submit="submitDraft"
                />
              </div>
            </div>

            <MoleculesAuctionDetailCancel
              :pending="false"
              :cancel="cancel"
              @done="onCancelled"
              @stale="view.refresh()"
            />
          </div>

          <!-- Unknown or new status: keep the page usable rather than blank. -->
          <MoleculesStatePanel
            v-else
            class="mt-4"
            message="Status lelang ini belum bisa ditampilkan di halaman ini."
            :to="ROUTES.farmHome"
            link-label="Kembali ke Area peternak"
          />
        </template>
      </div>
    </div>
  </div>
</template>
