<script setup lang="ts">
import type { FarmSeller, FarmSummary } from '~/utils/farm'

const props = defineProps<{
  seller: FarmSeller
  summary: FarmSummary | null
  summaryLoading?: boolean
}>()

const emit = defineEmits<{ saved: [] }>()

const bankEditOpen = ref(false)
const bankSaved = ref(false)
const canEditBank = computed(() => props.seller.status === 'open')

const openBankEdit = () => {
  bankSaved.value = false
  bankEditOpen.value = true
}

const onBankSaved = () => {
  bankSaved.value = true
  emit('saved')
}

const YEAR = new Intl.DateTimeFormat('id-ID', { year: 'numeric', timeZone: 'Asia/Jakarta' })

const meta = computed(() => props.seller.metadata ?? {})

const location = computed(() => {
  const address = props.seller.address
  const fromAddress = [address?.city, address?.province].filter(Boolean).join(', ')
  if (fromAddress) return fromAddress
  const fromMeta = meta.value.location
  return typeof fromMeta === 'string' && fromMeta.trim() ? fromMeta.trim() : null
})

const approvedAt = computed(() => props.seller.approved_at ?? null)
const approvedShort = computed(() => (approvedAt.value ? formatDateTimeShort(approvedAt.value) : null))
const joined = computed(() =>
  approvedAt.value ? `${formatMonth(approvedAt.value)} ${YEAR.format(new Date(approvedAt.value))}` : null,
)

const initials = computed(() =>
  props.seller.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join(''),
)

const photos = computed(() =>
  (props.seller.custom_fields?.farm_photo_urls ?? []).filter((photo) => typeof photo === 'string' && photo),
)

const bank = computed(() => props.seller.payment_details ?? null)
const hasBank = computed(() => Boolean(bank.value?.bank_name || bank.value?.account_number || bank.value?.holder_name))

const ratingValue = computed(() => {
  const value = props.summary
  return value && !value.error && value.rating !== null ? `${formatRating(value.rating)} ★` : '—'
})
const ratingNote = computed(() => {
  const value = props.summary
  if (!value) return undefined
  if (value.error) return 'Belum bisa dimuat'
  return value.ratingCount ? `${formatCount(value.ratingCount)} ulasan` : 'Belum ada ulasan'
})
const soldValue = computed(() =>
  props.summary && !props.summary.error ? formatCount(props.summary.soldCount) : '—',
)
const soldNote = computed(() => {
  const value = props.summary
  if (!value) return undefined
  if (value.error) return 'Belum bisa dimuat'
  return value.soldCount ? 'Termasuk yang belum dibayar' : 'Belum ada lot terjual'
})
</script>

<template>
  <div class="mt-4">
    <div v-if="seller.banner" class="h-[110px] overflow-hidden rounded-2xl md:h-[150px]">
      <img :src="seller.banner" :alt="`Sampul ${seller.name}`" loading="lazy" class="size-full object-cover" />
    </div>
    <div v-else class="h-[110px] rounded-2xl bg-surface-soft md:h-[150px]" aria-hidden="true" />

    <div class="flex items-end gap-3 px-2.5 md:gap-[18px] md:px-[22px]">
      <span
        class="grid size-[68px] shrink-0 place-items-center overflow-hidden rounded-2xl border-4 border-background bg-brand-soft text-lg font-bold text-primary md:size-[88px] md:rounded-[22px]"
      >
        <AtomsKoiThumb v-if="seller.logo" :src="seller.logo" :alt="seller.name" class="size-full" />
        <span v-else aria-hidden="true">{{ initials }}</span>
      </span>

      <div class="min-w-0 pb-1">
        <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h2 class="text-[17px] font-extrabold tracking-[-0.02em] md:text-[22px]">{{ seller.name }}</h2>
          <span
            class="inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-0.5 text-[11.5px] font-semibold text-success"
          >
            <IconsCheck class="size-3" />
            Disetujui
          </span>
        </div>
        <p class="mt-0.5 text-[13px] text-subtle-foreground md:text-[13.5px]">
          {{ location ?? 'Lokasi belum diisi' }}<template v-if="joined"> · bergabung {{ joined }}</template>
        </p>
      </div>

      <NuxtLink
        :to="ROUTES.farmHome"
        class="ml-auto hidden h-10 shrink-0 items-center rounded-full bg-primary px-4 text-[13.5px] font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:inline-flex"
      >
        Buka area peternak
      </NuxtLink>
    </div>

    <div class="mt-4 grid grid-cols-2 gap-2.5 md:gap-4">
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
    </div>

    <div class="mt-5 grid gap-3 md:grid-cols-2 md:items-start md:gap-[18px]">
      <section class="rounded-2xl border border-border p-4 md:px-[22px]">
        <h3 class="text-[16px] font-bold">Data farm</h3>

        <dl class="mt-1">
          <div class="flex justify-between gap-4 border-t border-border py-2.5 text-[13.5px] first:border-0">
            <dt class="text-subtle-foreground">Nama farm</dt>
            <dd class="text-right font-semibold">{{ seller.name }}</dd>
          </div>
          <div class="flex justify-between gap-4 border-t border-border py-2.5 text-[13.5px]">
            <dt class="text-subtle-foreground">Lokasi kolam</dt>
            <dd class="text-right font-semibold">{{ location ?? 'Belum diisi' }}</dd>
          </div>
          <div class="flex justify-between gap-4 border-t border-border py-2.5 text-[13.5px]">
            <dt class="text-subtle-foreground">WhatsApp</dt>
            <dd class="text-right font-semibold">{{ seller.phone || 'Belum diisi' }}</dd>
          </div>
          <div class="flex justify-between gap-4 border-t border-border py-2.5 text-[13.5px]">
            <dt class="text-subtle-foreground">Disetujui</dt>
            <dd class="text-right font-semibold">{{ approvedShort ?? 'Belum disetujui' }}</dd>
          </div>
          <div class="border-t border-border py-2.5 text-[13.5px]">
            <dt class="text-subtle-foreground">Deskripsi</dt>
            <dd class="mt-1 leading-relaxed">{{ seller.description || 'Belum diisi' }}</dd>
          </div>
        </dl>

        <div v-if="photos.length" class="mt-3 border-t border-border pt-3">
          <h4 class="text-[13.5px] font-semibold">Foto farm</h4>
          <div class="mt-2 grid grid-cols-2 gap-2">
            <img
              v-for="(photo, index) in photos"
              :key="photo"
              :src="photo"
              :alt="`Foto farm ${index + 1}`"
              loading="lazy"
              class="aspect-[4/3] w-full rounded-xl border border-border object-cover"
            />
          </div>
        </div>
      </section>

      <section class="rounded-2xl border border-border p-4 md:px-[22px]">
        <div class="flex items-center justify-between gap-3">
          <h3 class="text-[16px] font-bold">Rekening pencairan</h3>
          <button
            v-if="canEditBank"
            type="button"
            class="inline-flex min-h-11 items-center rounded-full px-3 text-[13.5px] font-semibold text-primary hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            @click="openBankEdit"
          >
            Ubah rekening
          </button>
        </div>

        <dl v-if="hasBank" class="mt-1">
          <div class="flex justify-between gap-4 border-t border-border py-2.5 text-[13.5px] first:border-0">
            <dt class="text-subtle-foreground">Bank</dt>
            <dd class="text-right font-semibold">{{ bank?.bank_name || 'Belum diisi' }}</dd>
          </div>
          <div class="flex justify-between gap-4 border-t border-border py-2.5 text-[13.5px]">
            <dt class="text-subtle-foreground">Nomor rekening</dt>
            <dd class="text-right font-semibold tabular-nums">{{ bank?.account_number || 'Belum diisi' }}</dd>
          </div>
          <div class="flex justify-between gap-4 border-t border-border py-2.5 text-[13.5px]">
            <dt class="text-subtle-foreground">Atas nama</dt>
            <dd class="text-right font-semibold">{{ bank?.holder_name || 'Belum diisi' }}</dd>
          </div>
        </dl>
        <p v-else class="mt-2 text-[13.5px] text-subtle-foreground">Rekening pencairan belum diisi.</p>

        <p
          v-if="bankSaved"
          role="status"
          class="mt-3 rounded-xl bg-success-soft px-3 py-2 text-[13px] text-success"
        >
          Rekening pencairan diperbarui.
        </p>

        <MoleculesFarmBankDialog v-if="canEditBank" v-model:open="bankEditOpen" :seller @saved="onBankSaved" />
      </section>
    </div>

    <NuxtLink
      :to="ROUTES.farmHome"
      class="mt-4 flex h-12 items-center justify-center rounded-full border border-border text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden"
    >
      Buka area peternak
    </NuxtLink>
  </div>
</template>
