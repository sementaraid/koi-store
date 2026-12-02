<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Skeleton } from '@sementaraid/vue/skeleton'
import type { AuctionFields, FeeCategory, LotDraft } from '~/utils/auction-form'
import {
  DELIVERY_OPTIONS,
  MAX_LOTS_PER_AUCTION,
  auctionActionError,
  auctionDuration,
  auctionLabel,
  auctionLengthError,
  canRemoveLot,
  emptyLot,
  feeCategoryLabel,
  firstLotsError,
  jakartaIso,
  lotIsComplete,
  toLotPayload,
  totalListingFee,
  validateAuctionFields,
  validateLot,
} from '~/utils/auction-form'
import { useFarmAuction } from '~/composables/use-farm-auction'

useSeoMeta({ title: `Buat lelang · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.farmAuctionNew } }, { replace: true })
} else if (!useMemberToken().value) {
  await navigateTo(ROUTES.farm, { replace: true })
}

const STEPS = ['Jadwal', 'Lot', 'Cek', 'Ajukan'] as const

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
const wallet = useWallet()

const fields = reactive<AuctionFields>({
  fee_category_id: '',
  start_at: '',
  end_at: '',
  delivery_method: '',
})
// `emptyLot` numbers keys from a module counter, which differs between the SSR and
// client module instances. A stable key on the first lot keeps hydration in step.
const initialLot = emptyLot()
initialLot.key = 'lot-new-1'
const lots = ref<LotDraft[]>([initialLot])
const step = ref(0)
const activeIndex = ref(0)
const showScheduleErrors = ref(false)
const showLotErrors = ref(false)
const busy = ref<'save' | 'submit' | null>(null)
const draftId = ref<string | null>(null)
const actionError = ref<string | null>(null)
const topUp = ref(false)

const {
  data: categoryData,
  status: categoryStatus,
  refresh: refreshCategories,
} = await useAsyncData<FeeCategory[]>(
  'farm-fee-categories',
  () => (sellerId.value ? auctionApi.feeCategories() : Promise.resolve([])),
  { watch: [sellerId] },
)

const categories = computed(() => categoryData.value ?? [])
const feeLoading = computed(() => categoryStatus.value === 'idle' || categoryStatus.value === 'pending')
const feeError = computed(() => categoryStatus.value === 'error')
const selectedCategory = computed(() => categories.value.find((item) => item.id === fields.fee_category_id) ?? null)
const listingFee = computed(() => selectedCategory.value?.listing_fee ?? 0)
const totalFee = computed(() => totalListingFee(listingFee.value, lots.value.length))

watch(
  categories,
  (list) => {
    if (!list.some((item) => item.id === fields.fee_category_id)) fields.fee_category_id = list[0]?.id ?? ''
  },
  { immediate: true },
)

const scheduleErrors = computed(() => (showScheduleErrors.value ? validateAuctionFields(fields) : {}))
const lotsError = computed(() => firstLotsError(lots.value))
const fieldValid = computed(() => Object.keys(validateAuctionFields(fields)).length === 0)
const photosOk = computed(() => lots.value.every((lot) => lot.photos.length > 0))
const pricesOk = computed(() =>
  lots.value.every((lot) => {
    const errors = validateLot(lot)
    return !errors.ob && !errors.kb
  }),
)
const checklist = computed(() => [
  { label: 'Kategori dan jadwal', done: fieldValid.value },
  { label: `${lots.value.length} lot dengan foto`, done: photosOk.value },
  { label: 'Harga awal dan kenaikan', done: pricesOk.value },
])

const balance = computed(() => wallet.data.value?.balance ?? null)
const walletLoading = computed(() => wallet.status.value === 'idle' || wallet.status.value === 'pending')

const durationHint = computed(() => auctionDuration(fields.start_at, fields.end_at))
const previewLabel = computed(() => {
  if (!fields.start_at || !fields.end_at) return null
  if (auctionLengthError(fields.start_at, fields.end_at)) return null
  return auctionLabel(lots.value.length, jakartaIso(fields.start_at))
})
const reviewSchedule = computed(() => {
  if (!fields.start_at || !fields.end_at) return 'Belum diisi'
  if (auctionLengthError(fields.start_at, fields.end_at)) return 'Belum valid'
  return formatDateRange(jakartaIso(fields.start_at), jakartaIso(fields.end_at))
})
const deliveryLabel = computed(
  () => DELIVERY_OPTIONS.find((option) => option.value === fields.delivery_method)?.label ?? 'Belum dipilih',
)

const disabled = computed(() => busy.value !== null || draftId.value !== null)
const mobileCta = computed(() => {
  if (step.value === 0) return 'Lanjut isi lot'
  if (step.value === 1) return `Lanjut cek · ${formatPrice(totalFee.value)}`
  return 'Lanjut ajukan'
})
const control =
  'h-[50px] w-full min-w-0 rounded-xl border border-border bg-background px-3.5 text-base outline-none focus:border-primary focus:shadow-[0_0_0_4px_var(--brand-soft)] aria-[invalid=true]:border-live disabled:opacity-50'

const obText = (lot: LotDraft) => (/^\d+$/.test(lot.ob) ? `OB ${formatPrice(Number(lot.ob))}` : 'OB belum diisi')

const addLot = () => {
  if (lots.value.length >= MAX_LOTS_PER_AUCTION) return
  lots.value.push(emptyLot())
  activeIndex.value = lots.value.length - 1
}

const removeLot = (index: number) => {
  if (!canRemoveLot(lots.value.length)) return
  lots.value.splice(index, 1)
  if (index < activeIndex.value) activeIndex.value -= 1
  activeIndex.value = Math.min(activeIndex.value, lots.value.length - 1)
}

const firstInvalidIndex = () => lots.value.findIndex((lot) => !lotIsComplete(lot))
const firstInvalidPriceIndex = () =>
  lots.value.findIndex((lot) => {
    const errors = validateLot(lot)
    return Boolean(errors.ob || errors.kb)
  })

const focusFirstError = () => {
  if (Object.keys(validateAuctionFields(fields)).length) {
    step.value = 0
    return
  }
  const index = firstInvalidIndex() >= 0 ? firstInvalidIndex() : firstInvalidPriceIndex()
  if (index >= 0) {
    activeIndex.value = index
    step.value = 1
  }
}

const goLots = () => {
  showScheduleErrors.value = true
  if (!fieldValid.value) return
  step.value = 1
}

const goReview = () => {
  showLotErrors.value = true
  if (lotsError.value) {
    activeIndex.value = Math.max(firstInvalidIndex() >= 0 ? firstInvalidIndex() : firstInvalidPriceIndex(), 0)
    step.value = 1
    return
  }
  step.value = 2
}

const mobileNext = () => {
  if (step.value === 0) goLots()
  else if (step.value === 1) goReview()
  else step.value = 3
}

const buildBody = (delivery: DeliveryMethod) => ({
  fee_category_id: fields.fee_category_id,
  start_at: jakartaIso(fields.start_at),
  end_at: jakartaIso(fields.end_at),
  delivery_method: delivery,
  lots: lots.value.map(toLotPayload),
})

const saveDraft = async () => {
  if (disabled.value) return
  if (draftId.value) {
    await navigateTo(farmAuctionHref(draftId.value))
    return
  }
  showScheduleErrors.value = true
  showLotErrors.value = true
  if (!fieldValid.value || lotsError.value) {
    focusFirstError()
    return
  }
  const delivery = fields.delivery_method
  if (!delivery) return

  busy.value = 'save'
  actionError.value = null
  try {
    const auction = await auctionApi.create(buildBody(delivery))
    await navigateTo(farmAuctionHref(auction.id))
  } catch (cause) {
    actionError.value = auctionActionError(cause, 'Gagal menyimpan draf. Coba lagi.').message
  } finally {
    busy.value = null
  }
}

const submitAuction = async () => {
  if (disabled.value) return
  if (!draftId.value) {
    showScheduleErrors.value = true
    showLotErrors.value = true
    if (!fieldValid.value || lotsError.value) {
      focusFirstError()
      return
    }
  }
  const delivery = fields.delivery_method
  if (!draftId.value && !delivery) return

  busy.value = 'submit'
  actionError.value = null
  topUp.value = false
  try {
    let id = draftId.value
    if (!id) {
      if (!delivery) return
      const created = await auctionApi.create(buildBody(delivery))
      id = created.id
      draftId.value = id
    }
    const auction = await auctionApi.submit(id)
    await navigateTo(farmAuctionHref(auction.id))
  } catch (cause) {
    const info = auctionActionError(cause, 'Gagal mengajukan lelang. Coba lagi.')
    topUp.value = info.topUp
    actionError.value = info.topUp
      ? null
      : draftId.value
        ? `${info.message} Draf lelang sudah tersimpan.`
        : info.message
  } finally {
    busy.value = null
  }
}

watch(step, () => {
  if (import.meta.client) window.scrollTo({ top: 0 })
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
          <span aria-current="page">Buat lelang</span>
        </nav>
        <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Buat lelang</h1>
        <p class="mt-0.5 text-sm text-subtle-foreground">Lelang diperiksa admin sebelum tayang.</p>

        <MoleculesStatePanel
          v-if="farm.status.value === 'error'"
          error
          class="mt-4"
          message="Data farm belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="farm.refresh()"
        />

        <div
          v-else-if="farmLoading && !farm.data.value"
          aria-busy="true"
          aria-label="Memuat data farm"
          class="mt-4 grid gap-3"
        >
          <Skeleton class="h-[380px] rounded-2xl" />
        </div>

        <template v-else>
          <ol class="mt-4 grid grid-cols-4 gap-1.5 md:hidden" aria-label="Tahap buat lelang">
            <li
              v-for="(item, index) in STEPS"
              :key="item"
              class="text-[12px] font-semibold"
              :class="index === step ? 'text-primary' : index < step ? 'text-subtle-foreground' : 'text-muted-foreground'"
              :aria-current="index === step ? 'step' : undefined"
            >
              <i class="mb-1 block h-1 rounded-sm" :class="index <= step ? 'bg-primary' : 'bg-border'" />
              {{ item }}
            </li>
          </ol>
          <p class="mt-4 text-[12.5px] font-bold tracking-wide text-subtle-foreground uppercase md:hidden" aria-live="polite">
            Langkah {{ step + 1 }} dari 4 · {{ STEPS[step] }}
          </p>

          <div class="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
            <div class="grid gap-4">
              <section
                class="md:block"
                :class="step === 0 ? '' : 'hidden'"
                aria-labelledby="schedule-title"
              >
                <div class="grid gap-4 rounded-2xl border border-border p-4 md:p-5">
                  <div>
                    <h2 id="schedule-title" class="flex items-center gap-2 text-base font-bold md:text-[17px]">
                      <span class="grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-primary">1</span>
                      Kategori dan jadwal
                    </h2>
                    <p class="mt-1 text-sm text-subtle-foreground">Satu kategori untuk semua lot. Lama lelang 1–7 hari.</p>
                  </div>

                  <div class="grid gap-1.5">
                    <span id="fee-category-label" class="text-[13.5px] font-semibold">Kategori biaya</span>
                    <div v-if="feeLoading" aria-busy="true" aria-label="Memuat kategori biaya" class="flex flex-wrap gap-2">
                      <Skeleton v-for="n in 3" :key="n" class="h-11 w-36 rounded-full" />
                    </div>
                    <MoleculesStatePanel
                      v-else-if="feeError"
                      error
                      message="Kategori biaya belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
                      @retry="refreshCategories()"
                    />
                    <div v-else-if="!categories.length" class="rounded-xl bg-surface-soft p-3 text-sm text-subtle-foreground">
                      Kategori biaya belum tersedia.
                      <button type="button" class="font-semibold text-primary underline underline-offset-2" @click="refreshCategories()">
                        Muat ulang
                      </button>
                    </div>
                    <div v-else role="group" aria-labelledby="fee-category-label" class="flex flex-wrap gap-2">
                      <button
                        v-for="category in categories"
                        :key="category.id"
                        type="button"
                        :aria-pressed="fields.fee_category_id === category.id"
                        :disabled="disabled"
                        class="min-h-11 rounded-full border px-3.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
                        :class="
                          fields.fee_category_id === category.id
                            ? 'border-primary bg-brand-soft text-primary'
                            : 'border-border text-subtle-foreground'
                        "
                        @click="fields.fee_category_id = category.id"
                      >
                        {{ feeCategoryLabel(category.name) }}
                      </button>
                    </div>
                    <p v-if="scheduleErrors.fee_category_id" class="text-sm text-live">{{ scheduleErrors.fee_category_id }}</p>
                  </div>

                  <dl v-if="selectedCategory" class="grid gap-1 rounded-xl bg-surface-soft p-3 text-sm">
                    <div class="flex items-baseline justify-between gap-3">
                      <dt class="text-subtle-foreground">Biaya pasang per lot</dt>
                      <dd class="font-semibold">{{ formatPrice(selectedCategory.listing_fee) }}</dd>
                    </div>
                    <div class="flex items-baseline justify-between gap-3">
                      <dt class="text-subtle-foreground">Biaya ikut pembeli per lot</dt>
                      <dd class="font-semibold">{{ formatPrice(selectedCategory.join_fee) }}</dd>
                    </div>
                    <p class="text-xs text-muted-foreground">Biaya ditetapkan dari tabel biaya platform.</p>
                  </dl>

                  <div class="grid gap-3 md:grid-cols-3">
                    <MoleculesFormField
                      id="auction-start"
                      v-model="fields.start_at"
                      label="Mulai"
                      type="datetime-local"
                      :error="scheduleErrors.start_at"
                      :disabled="disabled"
                    />
                    <MoleculesFormField
                      id="auction-end"
                      v-model="fields.end_at"
                      label="Selesai"
                      type="datetime-local"
                      :error="scheduleErrors.end_at"
                      :disabled="disabled"
                    />
                    <div class="grid min-w-0 content-start gap-1.5">
                      <label for="auction-delivery" class="text-[13.5px] font-semibold">Pengiriman</label>
                      <select
                        id="auction-delivery"
                        v-model="fields.delivery_method"
                        :class="control"
                        :aria-invalid="scheduleErrors.delivery_method ? true : undefined"
                        :aria-describedby="scheduleErrors.delivery_method ? 'auction-delivery-error' : undefined"
                        :disabled="disabled"
                      >
                        <option value="">Pilih metode</option>
                        <option v-for="option in DELIVERY_OPTIONS" :key="option.value" :value="option.value">
                          {{ option.label }}
                        </option>
                      </select>
                      <p v-if="scheduleErrors.delivery_method" id="auction-delivery-error" class="text-sm text-live">
                        {{ scheduleErrors.delivery_method }}
                      </p>
                    </div>
                  </div>
                  <div class="grid gap-1">
                    <p v-if="durationHint" class="text-sm text-muted-foreground">Lama lelang {{ durationHint }}.</p>
                    <p class="text-xs text-muted-foreground">Waktu Indonesia Barat (WIB).</p>
                  </div>
                </div>
              </section>

              <section
                class="md:block"
                :class="step === 1 ? '' : 'hidden'"
                aria-labelledby="lots-title"
              >
                <div class="grid gap-3">
                  <div class="flex items-center justify-between gap-3 rounded-2xl border border-border p-4 md:border-0 md:p-0">
                    <h2 id="lots-title" class="flex items-center gap-2 text-base font-bold md:text-[17px]">
                      <span class="grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-primary">2</span>
                      Lot
                    </h2>
                    <span class="text-sm text-subtle-foreground">{{ lots.length }} dari {{ MAX_LOTS_PER_AUCTION }}</span>
                  </div>
                  <p class="hidden text-sm text-subtle-foreground md:block">Foto pertama jadi gambar utama di daftar lelang.</p>
                </div>

                <p v-if="showLotErrors && lotsError" role="alert" class="mt-2 text-sm text-live">{{ lotsError }}</p>

                <div class="mt-3 grid gap-3">
                  <div
                    v-for="(lot, index) in lots"
                    :key="lot.key"
                    :class="index === activeIndex ? '' : 'hidden md:block'"
                  >
                    <MoleculesAuctionLotEditor
                      v-model="lots[index]"
                      :index="index"
                      :upload="auctionApi.uploadPhoto"
                      :show-errors="showLotErrors"
                      :removable="canRemoveLot(lots.length)"
                      :disabled="disabled"
                      @remove="removeLot(index)"
                    />
                  </div>

                  <div v-if="lots.length > 1" class="grid gap-2 md:hidden">
                    <MoleculesAuctionLotSummary
                      v-for="(lot, index) in lots"
                      v-show="index !== activeIndex"
                      :key="lot.key"
                      :lot="lot"
                      :index="index"
                      :removable="canRemoveLot(lots.length)"
                      :disabled="disabled"
                      @edit="activeIndex = index"
                      @remove="removeLot(index)"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  class="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-border px-4 text-sm font-semibold text-primary transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
                  :disabled="disabled || lots.length >= MAX_LOTS_PER_AUCTION"
                  @click="addLot"
                >
                  <span aria-hidden="true" class="text-lg leading-none">+</span>
                  Tambah lot · {{ lots.length }} dari {{ MAX_LOTS_PER_AUCTION }}
                </button>
              </section>

              <section
                class="md:hidden"
                :class="step === 2 ? '' : 'hidden'"
                aria-labelledby="review-title"
              >
                <div class="grid gap-4 rounded-2xl border border-border p-4">
                  <div>
                    <h2 id="review-title" class="flex items-center gap-2 text-base font-bold">
                      <span class="grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-primary">3</span>
                      Cek lelang
                    </h2>
                    <p class="mt-1 text-sm text-subtle-foreground">Periksa lagi sebelum mengajukan ke admin.</p>
                  </div>

                  <dl class="grid gap-2 text-sm">
                    <div class="flex items-baseline justify-between gap-3">
                      <dt class="text-subtle-foreground">Nama lelang</dt>
                      <dd class="text-right font-semibold">{{ previewLabel ?? '—' }}</dd>
                    </div>
                    <div class="flex items-baseline justify-between gap-3">
                      <dt class="text-subtle-foreground">Kategori</dt>
                      <dd class="text-right font-semibold">{{ selectedCategory ? feeCategoryLabel(selectedCategory.name) : '—' }}</dd>
                    </div>
                    <div class="flex items-baseline justify-between gap-3">
                      <dt class="text-subtle-foreground">Jadwal</dt>
                      <dd class="text-right font-semibold">{{ reviewSchedule }}</dd>
                    </div>
                    <div class="flex items-baseline justify-between gap-3">
                      <dt class="text-subtle-foreground">Lama lelang</dt>
                      <dd class="text-right font-semibold">{{ durationHint ?? '—' }}</dd>
                    </div>
                    <div class="flex items-baseline justify-between gap-3">
                      <dt class="text-subtle-foreground">Pengiriman</dt>
                      <dd class="text-right font-semibold">{{ deliveryLabel }}</dd>
                    </div>
                  </dl>

                  <div>
                    <h3 class="text-sm font-bold">Lot</h3>
                    <ul class="mt-2 grid gap-2">
                      <li
                        v-for="(lot, index) in lots"
                        :key="lot.key"
                        class="flex items-center gap-3 rounded-xl border border-border p-2.5"
                      >
                        <span class="size-11 shrink-0 overflow-hidden rounded-lg bg-pond">
                          <AtomsKoiThumb :src="lot.photos[0]" :alt="`Foto lot ${index + 1}`" />
                        </span>
                        <div class="min-w-0 flex-1">
                          <b class="block truncate text-sm">Lot {{ index + 1 }} · {{ lot.title.trim() || 'Tanpa judul' }}</b>
                          <small class="block truncate text-xs text-subtle-foreground">{{ obText(lot) }} · {{ lot.photos.length }} foto</small>
                        </div>
                        <span
                          class="shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold"
                          :class="lotIsComplete(lot) ? 'bg-success-soft text-success' : 'bg-live-soft text-live'"
                        >
                          {{ lotIsComplete(lot) ? 'Lengkap' : 'Belum lengkap' }}
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>
            </div>

            <div class="md:block lg:sticky lg:top-24" :class="step === 3 ? '' : 'hidden'">
              <MoleculesAuctionNewSummary
                :label="previewLabel"
                :lot-count="lots.length"
                :listing-fee="listingFee"
                :total-fee="totalFee"
                :balance="balance"
                :balance-loading="walletLoading"
                :checklist="checklist"
                :busy="busy"
                :draft-id="draftId"
                :error="actionError"
                :top-up="topUp"
                @save="saveDraft"
                @submit="submitAuction"
              />
            </div>
          </div>

          <div
            v-if="step < 3"
            class="sticky bottom-[calc(78px+env(safe-area-inset-bottom))] z-20 mt-4 border-t border-border bg-background/95 px-4 py-3 backdrop-blur md:hidden -mx-4"
          >
            <Button class="h-11 w-full rounded-full" @click="mobileNext">{{ mobileCta }}</Button>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
