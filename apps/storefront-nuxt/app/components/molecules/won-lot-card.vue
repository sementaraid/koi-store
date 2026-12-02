<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import type { WonLotRow } from '~/utils/account'
import { bidLotNumberLabel, wonLotTitle, wonNeedsPayment, wonStatusLabel, wonSteps } from '~/utils/my-bids'

const props = defineProps<{ lot: WonLotRow; number?: number | null; now: number }>()
const emit = defineEmits<{ refresh: [] }>()

const title = computed(() => wonLotTitle(props.lot))
const lotNumber = computed(() => bidLotNumberLabel(props.number))
const steps = computed(() => wonSteps(props.lot))
const needsPayment = computed(() => wonNeedsPayment(props.lot))
const rejected = computed(() => props.lot.proof.status === 'rejected')
const showUpload = ref(false)
const uploadable = computed(() => needsPayment.value || props.lot.proof.status === 'pending')
const statusTone = computed(() => {
  if (props.lot.claim) {
    return ['open', 'disputed', 'rejected'].includes(props.lot.claim.status) ? 'text-red-700' : 'text-emerald-700'
  }
  return needsPayment.value || rejected.value ? 'text-red-700' : 'text-emerald-700'
})

watch(
  () => props.lot.id,
  () => {
    showUpload.value = false
  },
)
</script>

<template>
  <article class="min-w-0 rounded-2xl border border-border p-3.5 md:p-4">
    <div class="flex items-start gap-3">
      <span class="size-14 shrink-0 overflow-hidden rounded-xl bg-pond md:size-20">
        <AtomsKoiThumb :src="lot.product.thumbnail ?? undefined" :alt="title" />
      </span>

      <div class="min-w-0 flex-1">
        <p class="text-[12px] text-muted-foreground md:text-[12.5px]">
          {{ lotNumber }}
          <template v-if="lot.closed_at">
            <span aria-hidden> · </span>
            <span class="md:hidden">{{ lot.seller.name }}</span>
            <span class="hidden md:inline">menang {{ formatDateTimeShort(lot.closed_at) }}</span>
          </template>
        </p>
        <h3 class="truncate text-[15px] font-bold">{{ title }}</h3>
        <p class="truncate text-[12.5px] text-muted-foreground">
          <span class="hidden md:inline">{{ lot.seller.name }}<template v-if="lot.tracking_number"> · </template></span>
          <span v-if="lot.tracking_number">Resi {{ lot.tracking_number }}</span>
        </p>
      </div>

      <div class="shrink-0 text-right">
        <b class="block text-[15px] font-extrabold tabular-nums">{{ formatPrice(lot.final_price ?? 0) }}</b>
        <span class="mt-0.5 block text-[11.5px] font-semibold" :class="statusTone">
          {{ wonStatusLabel(lot) }}
        </span>
      </div>
    </div>

    <MoleculesWonSteps :steps class="mt-3.5" />

    <p v-if="needsPayment && lot.pay_by" class="mt-3 text-[12.5px] text-subtle-foreground">
      <IconsClock class="mr-1 inline size-3.5 align-[-2px]" />
      Bayar sebelum {{ formatDateTimeShort(lot.pay_by) }}.
    </p>
    <p v-else-if="lot.proof.status === 'pending'" class="mt-3 text-[12.5px] text-subtle-foreground">
      Bukti transfer sudah diunggah. Admin biasanya mengecek dalam 1 jam kerja.
    </p>
    <p v-else-if="lot.proof.status === 'rejected'" class="mt-3 text-[12.5px] text-live">
      {{ lot.proof.reason ?? 'Bukti transfer ditolak. Unggah ulang bukti yang benar.' }}
    </p>

    <template v-if="uploadable">
      <MoleculesWonPayment v-if="showUpload" :lot-id="lot.id" @done="emit('refresh')" />
      <Button
        v-else
        variant="outline"
        class="mt-3 h-11 w-full rounded-full text-sm font-semibold md:ml-auto md:flex md:h-9 md:w-auto md:px-4"
        @click="showUpload = true"
      >
        {{ lot.proof.status === 'pending' ? 'Ganti bukti' : rejected ? 'Unggah ulang bukti' : 'Unggah bukti transfer' }}
      </Button>
    </template>

    <MoleculesWonLotActions :lot :number :now @refresh="emit('refresh')" />

    <div v-if="lot.rating" class="mt-3 border-t border-border pt-3">
      <div class="flex flex-wrap items-center gap-1.5">
        <span class="text-[11.5px] font-semibold">Sudah dinilai</span>
        <MoleculesStarRating :model-value="lot.rating.stars" size="sm" />
      </div>
      <p v-if="lot.rating.comment" class="mt-1 text-[12.5px] leading-relaxed whitespace-pre-line text-subtle-foreground">
        {{ lot.rating.comment }}
      </p>
      <p class="mt-0.5 text-[11.5px] text-muted-foreground tabular-nums">
        {{ formatDateTimeShort(lot.rating.created_at) }}
      </p>
    </div>
  </article>
</template>
