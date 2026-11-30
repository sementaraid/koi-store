<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import type { WonLotRow } from '~/utils/account'

const props = defineProps<{ lot: WonLotRow; number?: number | null }>()
const emit = defineEmits<{ refresh: [] }>()

const title = computed(() => props.lot.product.title ?? 'Lot')
const steps = computed(() => wonSteps(props.lot))
const needsPayment = computed(() => wonNeedsPayment(props.lot))
const rejected = computed(() => props.lot.proof.status === 'rejected')
const showUpload = ref(false)
const uploadable = computed(() => needsPayment.value || props.lot.proof.status === 'pending')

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
      <span class="size-[66px] shrink-0 overflow-hidden rounded-xl bg-pond md:size-20">
        <AtomsKoiThumb :src="lot.product.thumbnail ?? undefined" :alt="title" />
      </span>

      <div class="min-w-0 flex-1">
        <p class="text-[12px] text-muted-foreground md:text-[12.5px]">
          Lot {{ number ? String(number).padStart(2, '0') : '—' }} ·
          <template v-if="lot.closed_at">menang {{ formatDateTimeShort(lot.closed_at) }}</template>
        </p>
        <h3 class="truncate text-[15px] font-bold">{{ title }}</h3>
        <p class="truncate text-[12.5px] text-muted-foreground">{{ lot.seller.name }}</p>
      </div>

      <div class="shrink-0 text-right">
        <b class="block text-[15px] font-extrabold tabular-nums">{{ formatPrice(lot.final_price ?? 0) }}</b>
        <span
          class="mt-0.5 block text-[11.5px] font-semibold"
          :class="needsPayment || rejected ? 'text-live' : 'text-success'"
        >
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
    <p v-else-if="lot.tracking_number" class="mt-3 text-[12.5px] text-subtle-foreground">
      Resi {{ lot.tracking_number }}
    </p>

    <template v-if="uploadable">
      <MoleculesWonPayment v-if="showUpload" :lot-id="lot.id" @done="emit('refresh')" />
      <Button
        v-else
        variant="outline"
        class="mt-3 h-[44px] w-full rounded-full text-sm font-semibold md:ml-auto md:flex md:h-9 md:w-auto md:px-4"
        @click="showUpload = true"
      >
        {{ lot.proof.status === 'pending' ? 'Ganti bukti' : rejected ? 'Unggah ulang bukti' : 'Unggah bukti transfer' }}
      </Button>
    </template>
  </article>
</template>
