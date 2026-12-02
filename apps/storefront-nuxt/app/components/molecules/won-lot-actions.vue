<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import type { WonLotRow } from '~/utils/account'
import { claimConfirmFailure, claimWindowInfo, deliverFailureInfo } from '~/utils/claim'
import { claimStatusLabel, claimRemedyLabel } from '~/utils/my-bids'

const props = defineProps<{ lot: WonLotRow; number?: number | null; now: number }>()
const emit = defineEmits<{ refresh: [] }>()

const sdk = useSdk()
const deliverOpen = ref(false)
const deliverBusy = ref(false)
const deliverError = ref('')
const claimOpen = ref(false)
const confirmClaimOpen = ref(false)
const confirmClaimBusy = ref(false)
const confirmClaimError = ref('')
const rateOpen = ref(false)

const claimWindow = computed(() => claimWindowInfo(props.lot.claim_window_ends_at, props.now))
const claimable = computed(
  () => props.lot.status === 'delivered' && !props.lot.claim && claimWindow.value.open,
)
const resolvedClaim = computed(() => props.lot.claim?.status === 'resolved')
const refundCopy = computed(
  () =>
    props.lot.claim?.remedy === 'refund' &&
    ['approved', 'resolved', 'confirmed'].includes(props.lot.claim.status),
)
const showArrival = computed(() => ['shipped', 'delivered'].includes(props.lot.status))
const canRate = computed(
  () => !props.lot.rating && ['shipped', 'delivered', 'claimed'].includes(props.lot.status),
)
const showWindowLabel = computed(
  () => props.lot.status === 'delivered' && !props.lot.claim && !claimWindow.value.open && Boolean(claimWindow.value.label),
)
const hasFooter = computed(
  () =>
    showArrival.value ||
    claimable.value ||
    Boolean(props.lot.claim) ||
    canRate.value ||
    props.lot.status === 'shipped' ||
    showWindowLabel.value,
)

const deliver = async () => {
  if (deliverBusy.value) return
  deliverBusy.value = true
  deliverError.value = ''
  try {
    await sdk.store.wonLots.$id.delivered.mutate({ $id: props.lot.id })
    deliverOpen.value = false
    emit('refresh')
  } catch (cause) {
    const failure = deliverFailureInfo(cause)
    deliverError.value = failure.message
    if (failure.refresh) {
      deliverOpen.value = false
      emit('refresh')
    }
  } finally {
    deliverBusy.value = false
  }
}

const confirmClaim = async () => {
  if (confirmClaimBusy.value) return
  confirmClaimBusy.value = true
  confirmClaimError.value = ''
  try {
    await sdk.store.wonLots.$id.claims.confirm.mutate({ $id: props.lot.id })
    confirmClaimOpen.value = false
    emit('refresh')
  } catch (cause) {
    const failure = claimConfirmFailure(cause)
    confirmClaimError.value = failure.message
    if (failure.refresh) {
      confirmClaimOpen.value = false
      emit('refresh')
    }
  } finally {
    confirmClaimBusy.value = false
  }
}
</script>

<template>
  <div v-if="hasFooter" class="mt-3 grid gap-3 border-t border-border pt-3">
    <div v-if="lot.claim" class="grid gap-0.5">
      <p class="text-[12.5px] text-foreground">
        <b class="font-semibold">Klaim diajukan</b> — status: {{ claimStatusLabel(lot.claim.status) }}.
        Pilihan: {{ claimRemedyLabel(lot.claim.remedy) }}.
      </p>
      <p v-if="refundCopy" class="text-[12px] text-subtle-foreground">
        Dana dikembalikan lewat transfer bank oleh admin.
      </p>
    </div>
    <p v-else-if="showWindowLabel" class="text-[12px] text-subtle-foreground">{{ claimWindow.label }}</p>

    <MoleculesWonArrivalProof
      v-if="showArrival"
      :lot-id="lot.id"
      :proof="lot.arrival_proof"
      @refresh="emit('refresh')"
    />

    <div
      v-if="lot.status === 'shipped' || claimable || canRate || resolvedClaim"
      class="flex flex-wrap items-center gap-2"
    >
      <Button
        v-if="lot.status === 'shipped'"
        class="h-11 rounded-full px-4 text-[13px] font-semibold md:h-9"
        @click="deliverOpen = true"
      >
        Konfirmasi koi diterima
      </Button>
      <Button
        v-if="claimable"
        variant="outline"
        class="h-11 rounded-full px-4 text-[13px] font-semibold md:h-9"
        @click="claimOpen = !claimOpen"
      >
        {{ claimOpen ? 'Tutup laporan' : 'Laporkan' }}
      </Button>
      <Button
        v-if="canRate"
        variant="outline"
        class="h-11 rounded-full px-4 text-[13px] font-semibold md:h-9"
        @click="rateOpen = true"
      >
        <IconsStar class="size-3.5" />
        Nilai farm
      </Button>
      <Button
        v-if="resolvedClaim"
        class="h-11 rounded-full px-4 text-[13px] font-semibold md:h-9"
        @click="confirmClaimOpen = true"
      >
        Konfirmasi klaim selesai
      </Button>
    </div>

    <p v-if="claimable && !claimOpen" class="text-[12px] text-subtle-foreground">
      Koi tidak sesuai? Rekam video unboxing sebelum melapor.
      <template v-if="claimWindow.label"> {{ claimWindow.label }}.</template>
    </p>

    <MoleculesWonClaimForm
      v-if="claimOpen && claimable"
      :lot-id="lot.id"
      @done="(claimOpen = false), emit('refresh')"
      @cancel="claimOpen = false"
    />

    <MoleculesRateFarmDialog v-model:open="rateOpen" :lot :number @done="emit('refresh')" />
  </div>

  <MoleculesConfirmDialog
    v-model:open="deliverOpen"
    title="Tandai ikan sudah diterima?"
    description="Peternak melihat lot ini selesai setelah Anda menandainya diterima."
    confirm-label="Ya, sudah diterima"
    :busy="deliverBusy"
    :error="deliverError"
    @confirm="deliver"
  />

  <MoleculesConfirmDialog
    v-model:open="confirmClaimOpen"
    title="Konfirmasi klaim selesai"
    description="Peternak sudah mengembalikan dana atau mengirim ikan pengganti? Klaim akan ditutup."
    confirm-label="Ya, klaim selesai"
    :busy="confirmClaimBusy"
    :error="confirmClaimError"
    @confirm="confirmClaim"
  />
</template>
