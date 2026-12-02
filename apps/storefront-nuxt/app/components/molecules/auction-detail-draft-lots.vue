<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import type { AuctionDetail, LotDraft, LotPayload } from '~/utils/auction-form'
import {
  MAX_LOTS_PER_AUCTION,
  auctionActionError,
  canRemoveLot,
  emptyLot,
  toLotPayload,
  validateLot,
} from '~/utils/auction-form'

// Draft lots: saved lots can only be removed and re-added (the backend has no
// edit-lot route), and new lots go through the shared create-form editor.
const props = defineProps<{
  auction: AuctionDetail
  // All resolve with the refreshed detail (the lots routes return it).
  addLots: (lots: LotPayload[]) => Promise<AuctionDetail>
  removeLot: (lotId: string) => Promise<AuctionDetail>
  upload: (file: File) => Promise<string>
}>()
const emit = defineEmits<{ updated: [auction: AuctionDetail]; stale: [] }>()

// A module counter numbers `emptyLot` keys, and it differs between the SSR and
// client module instances. Pin the first key so hydration stays in step; the
// reset after an add runs on the client only.
const freshLot = () => {
  const lot = emptyLot()
  lot.key = 'draft-lot-new'
  return lot
}
const draft = ref<LotDraft>(freshLot())
const showLotErrors = ref(false)
const adding = ref(false)
const addError = ref<string | null>(null)
const message = ref<string | null>(null)

const canAdd = computed(() => props.auction.lots.length < MAX_LOTS_PER_AUCTION)
const removable = computed(() => canRemoveLot(props.auction.lots.length))

const add = async () => {
  showLotErrors.value = true
  addError.value = null
  message.value = null
  if (Object.keys(validateLot(draft.value)).length) return
  if (adding.value) return

  adding.value = true
  try {
    const updated = await props.addLots([toLotPayload(draft.value)])
    emit('updated', updated)
    message.value = 'Lot ditambahkan.'
    draft.value = emptyLot()
    showLotErrors.value = false
  } catch (cause) {
    const info = auctionActionError(cause, 'Gagal menambah lot. Coba lagi.')
    addError.value = info.message
    if (info.status === 409) emit('stale')
  } finally {
    adding.value = false
  }
}

const pendingRemove = ref<{ id: string; title: string } | null>(null)
const confirmOpen = ref(false)
const removing = ref(false)
const removeError = ref<string | null>(null)

const askRemove = (lot: AuctionDetail['lots'][number]) => {
  if (!removable.value || removing.value) return
  pendingRemove.value = { id: lot.id, title: lot.title ?? 'Lot tanpa judul' }
  removeError.value = null
  confirmOpen.value = true
}

const confirmRemove = async () => {
  const target = pendingRemove.value
  if (!target || removing.value) return
  removing.value = true
  removeError.value = null
  message.value = null
  try {
    const updated = await props.removeLot(target.id)
    emit('updated', updated)
    message.value = 'Lot dihapus.'
    confirmOpen.value = false
    pendingRemove.value = null
  } catch (cause) {
    const info = auctionActionError(cause, 'Gagal menghapus lot. Coba lagi.')
    removeError.value = info.message
    if (info.status === 409) {
      confirmOpen.value = false
      emit('stale')
    }
  } finally {
    removing.value = false
  }
}
</script>

<template>
  <section aria-labelledby="draft-lots-title" class="grid gap-4">
    <div class="flex items-baseline justify-between gap-3">
      <h2 id="draft-lots-title" class="text-base font-bold md:text-[17px]">Lot</h2>
      <span class="text-sm text-subtle-foreground">{{ auction.lots.length }} dari {{ MAX_LOTS_PER_AUCTION }}</span>
    </div>
    <p class="text-sm text-subtle-foreground">
      Lot yang sudah tersimpan tidak bisa diubah isinya. Hapus lalu tambahkan ulang.
    </p>

    <p v-if="message" role="status" class="text-sm font-semibold text-success">{{ message }}</p>

    <ul class="grid gap-2">
      <li v-for="(lot, index) in auction.lots" :key="lot.id" class="min-w-0">
        <p class="mb-1 text-xs font-semibold text-subtle-foreground">Lot {{ index + 1 }}</p>
        <MoleculesAuctionDetailDraftLot
          :lot="lot"
          :removable="removable"
          :disabled="removing || adding"
          @remove="askRemove(lot)"
        />
      </li>
    </ul>
    <p v-if="!removable" class="rounded-xl bg-surface-soft px-3 py-2 text-xs text-subtle-foreground">
      Lelang harus punya minimal satu lot, jadi lot terakhir tidak bisa dihapus.
    </p>

    <div v-if="canAdd" class="grid gap-3 rounded-2xl border border-border p-4 md:p-5">
      <div>
        <h3 class="text-base font-bold">Tambah lot</h3>
        <p class="mt-1 text-sm text-subtle-foreground">
          Maksimal {{ MAX_LOTS_PER_AUCTION }} lot per lelang ({{ auction.lots.length }}/{{ MAX_LOTS_PER_AUCTION }} sekarang).
        </p>
      </div>

      <MoleculesAuctionLotEditor
        v-model="draft"
        :index="auction.lots.length"
        :upload
        :show-errors="showLotErrors"
        :removable="false"
        :disabled="adding"
      />

      <p v-if="addError" role="alert" class="text-sm text-live">{{ addError }}</p>

      <div>
        <Button type="button" class="h-11 rounded-full px-5" :disabled="adding" @click="add">
          {{ adding ? 'Menambah…' : 'Tambah lot' }}
        </Button>
      </div>
    </div>
    <p v-else class="rounded-xl bg-surface-soft px-3 py-2 text-sm text-subtle-foreground">
      Jumlah lot sudah mencapai maksimal {{ MAX_LOTS_PER_AUCTION }}.
    </p>

    <MoleculesConfirmDialog
      v-model:open="confirmOpen"
      title="Hapus lot ini?"
      :description="`${pendingRemove?.title ?? 'Lot'} akan dihapus dari draf. Anda bisa menambahkannya lagi lewat formulir tambah lot.`"
      confirm-label="Hapus lot"
      :busy="removing"
      :error="removeError"
      @confirm="confirmRemove"
    />
  </section>
</template>
