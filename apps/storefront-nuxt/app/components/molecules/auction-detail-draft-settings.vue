<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import type { AuctionDetail, AuctionFields, DeliveryMethod, FeeCategory } from '~/utils/auction-form'
import type { UpdateDraftInput } from '~/composables/use-farm-auction'
import {
  DELIVERY_OPTIONS,
  auctionActionError,
  auctionDuration,
  auctionLengthError,
  feeCategoryLabel,
  jakartaIso,
  jakartaInputValue,
  validateAuctionFields,
} from '~/utils/auction-form'

// Draft only (D-031): edit the schedule, fee category and delivery method.
// Fees themselves are not editable; the backend recomputes them on each submit (D-032).
const props = defineProps<{
  auction: AuctionDetail
  categories: FeeCategory[]
  categoriesError?: boolean
  // Resolves with the auction carrying the saved fields.
  update: (input: UpdateDraftInput) => Promise<AuctionDetail>
}>()
const emit = defineEmits<{ saved: [auction: AuctionDetail]; stale: []; retryCategories: [] }>()

// Seeded once: a lot mutation emits a new auction object but must not wipe
// schedule edits the farmer has not saved yet.
const fields = reactive<AuctionFields>({
  fee_category_id: props.auction.fee_category_id,
  start_at: jakartaInputValue(props.auction.start_at),
  end_at: jakartaInputValue(props.auction.end_at),
  delivery_method: (props.auction.delivery_method as DeliveryMethod) || '',
})

const showErrors = ref(false)
const busy = ref(false)
const error = ref<string | null>(null)
const message = ref<string | null>(null)

const errors = computed(() => (showErrors.value ? validateAuctionFields(fields) : {}))
const selectedCategory = computed(() => props.categories.find((item) => item.id === fields.fee_category_id) ?? null)
const durationHint = computed(() => auctionDuration(fields.start_at, fields.end_at))
const lengthHint = computed(() =>
  fields.start_at && fields.end_at && !auctionLengthError(fields.start_at, fields.end_at)
    ? null
    : 'Lama lelang 1–7 hari.',
)

const control =
  'h-[50px] w-full min-w-0 rounded-xl border border-border bg-background px-3.5 text-base outline-none focus:border-primary focus:shadow-[0_0_0_4px_var(--brand-soft)] aria-[invalid=true]:border-live disabled:opacity-50'

const persist = async (): Promise<boolean> => {
  showErrors.value = true
  message.value = null
  error.value = null
  if (Object.keys(validateAuctionFields(fields)).length) return false
  if (busy.value) return false

  const delivery = fields.delivery_method
  if (!delivery) return false

  busy.value = true
  try {
    const updated = await props.update({
      fee_category_id: fields.fee_category_id,
      start_at: jakartaIso(fields.start_at),
      end_at: jakartaIso(fields.end_at),
      delivery_method: delivery,
    })
    emit('saved', updated)
    message.value = 'Draf tersimpan.'
    return true
  } catch (cause) {
    const info = auctionActionError(cause, 'Gagal menyimpan draf. Coba lagi.')
    error.value = info.message
    if (info.status === 409) emit('stale')
    return false
  } finally {
    busy.value = false
  }
}

defineExpose({ persist })
</script>

<template>
  <section aria-labelledby="draft-settings-title" class="grid gap-4 rounded-2xl border border-border p-4 md:p-5">
    <div>
      <h2 id="draft-settings-title" class="text-base font-bold md:text-[17px]">Kategori dan jadwal</h2>
      <p class="mt-1 text-sm text-subtle-foreground">Satu kategori untuk semua lot. Lama lelang 1–7 hari.</p>
    </div>

    <div class="grid gap-1.5">
      <span id="draft-fee-category-label" class="text-[13.5px] font-semibold">Kategori biaya</span>
      <MoleculesStatePanel
        v-if="categoriesError"
        error
        message="Kategori biaya belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
        @retry="emit('retryCategories')"
      />
      <div v-else-if="!categories.length" class="rounded-xl bg-surface-soft p-3 text-sm text-subtle-foreground">
        Kategori biaya belum tersedia.
        <button
          type="button"
          class="font-semibold text-primary underline underline-offset-2"
          @click="emit('retryCategories')"
        >
          Muat ulang
        </button>
      </div>
      <div v-else role="group" aria-labelledby="draft-fee-category-label" class="flex flex-wrap gap-2">
        <button
          v-for="item in categories"
          :key="item.id"
          type="button"
          :aria-pressed="fields.fee_category_id === item.id"
          :disabled="busy"
          class="min-h-11 rounded-full border px-3.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
          :class="
            fields.fee_category_id === item.id
              ? 'border-primary bg-brand-soft text-primary'
              : 'border-border text-subtle-foreground'
          "
          @click="fields.fee_category_id = item.id"
        >
          {{ feeCategoryLabel(item.name) }}
        </button>
      </div>
      <p v-if="errors.fee_category_id" class="text-sm text-live">{{ errors.fee_category_id }}</p>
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
      <p class="text-xs text-muted-foreground">Biaya dihitung ulang dari tabel biaya setiap kali lelang diajukan.</p>
    </dl>

    <div class="grid gap-3 md:grid-cols-3">
      <MoleculesFormField
        id="draft-auction-start"
        v-model="fields.start_at"
        label="Mulai"
        type="datetime-local"
        :error="errors.start_at"
        :disabled="busy"
      />
      <MoleculesFormField
        id="draft-auction-end"
        v-model="fields.end_at"
        label="Selesai"
        type="datetime-local"
        :error="errors.end_at"
        :disabled="busy"
      />
      <div class="grid min-w-0 content-start gap-1.5">
        <label for="draft-auction-delivery" class="text-[13.5px] font-semibold">Pengiriman</label>
        <select
          id="draft-auction-delivery"
          v-model="fields.delivery_method"
          :class="control"
          :aria-invalid="errors.delivery_method ? true : undefined"
          :aria-describedby="errors.delivery_method ? 'draft-auction-delivery-error' : undefined"
          :disabled="busy"
        >
          <option value="">Pilih metode</option>
          <option v-for="option in DELIVERY_OPTIONS" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
        <p v-if="errors.delivery_method" id="draft-auction-delivery-error" class="text-sm text-live">
          {{ errors.delivery_method }}
        </p>
      </div>
    </div>

    <div class="grid gap-1">
      <p v-if="durationHint" class="text-sm text-muted-foreground">Lama lelang {{ durationHint }}.</p>
      <p v-else-if="lengthHint" class="text-sm text-muted-foreground">{{ lengthHint }}</p>
      <p class="text-xs text-muted-foreground">Waktu Indonesia Barat (WIB).</p>
    </div>

    <p v-if="message" role="status" class="text-sm font-semibold text-success">{{ message }}</p>
    <p v-else-if="error" role="alert" class="text-sm text-live">{{ error }}</p>

    <div>
      <Button type="button" class="h-11 rounded-full px-5" :disabled="busy" @click="persist">
        {{ busy ? 'Menyimpan…' : 'Simpan draf' }}
      </Button>
    </div>
  </section>
</template>
