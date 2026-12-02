<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { auctionActionError } from '~/utils/auction-form'

const props = defineProps<{
  // pending_approval keeps the join fee uncharged; scheduled has already
  // charged the listing fee (D-020).
  pending: boolean
  cancel: () => Promise<{ refund: { participants: number; total: number } }>
}>()
const emit = defineEmits<{
  done: [refund: { participants: number; total: number }]
  stale: []
}>()

const open = ref(false)
const busy = ref(false)
const failure = ref<string | null>(null)

const dialog = computed(() =>
  props.pending
    ? {
        title: 'Batalkan pengajuan?',
        description:
          'Lelang dibatalkan permanen dan tidak bisa diaktifkan lagi. Biaya pasang belum dipotong. Buat lelang baru jika ingin menjual lagi.',
        label: 'Ya, batalkan',
      }
    : {
        title: 'Batalkan lelang?',
        description:
          'Lelang dibatalkan permanen dan tidak bisa diaktifkan lagi. Biaya pasang tidak dikembalikan. Biaya ikut lelang yang sudah dibayar peserta dikembalikan ke saldo mereka. Buat lelang baru jika ingin menjual lagi.',
        label: 'Ya, batalkan',
      },
)

const ask = () => {
  failure.value = null
  open.value = true
}

const confirm = async () => {
  if (busy.value) return
  busy.value = true
  failure.value = null
  try {
    const result = await props.cancel()
    open.value = false
    emit('done', result.refund)
  } catch (cause) {
    const info = auctionActionError(cause, 'Gagal membatalkan lelang. Coba lagi.')
    if (info.status === 409) {
      failure.value = 'Lelang sudah berjalan, jadi tidak bisa dibatalkan sendiri.'
      emit('stale')
    } else {
      failure.value = info.message
    }
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section aria-labelledby="cancel-title" class="rounded-2xl border border-border p-4">
    <h2 id="cancel-title" class="text-base font-bold">Batalkan lelang</h2>
    <p class="mt-1 text-sm text-subtle-foreground">
      Pembatalan permanen. Lelang yang dibatalkan tidak bisa diaktifkan lagi.
    </p>
    <Button
      type="button"
      variant="outline"
      class="mt-3 h-11 w-full rounded-full border-live/40 px-4 text-sm font-semibold text-live md:w-auto"
      :disabled="busy"
      @click="ask"
    >
      {{ pending ? 'Batalkan pengajuan' : 'Batalkan lelang' }}
    </Button>

    <MoleculesConfirmDialog
      v-model:open="open"
      :title="dialog.title"
      :description="dialog.description"
      :confirm-label="dialog.label"
      :busy="busy"
      :error="failure"
      @confirm="confirm"
    />
  </section>
</template>
