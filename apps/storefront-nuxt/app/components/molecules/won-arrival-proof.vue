<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import type { WonLotRow } from '~/utils/account'
import { arrivalProofError, arrivalProofFailure } from '~/utils/claim'

const props = defineProps<{ lotId: string; proof: WonLotRow['arrival_proof'] }>()
const emit = defineEmits<{ refresh: [] }>()

const sdk = useSdk()
const file = ref<File | null>(null)
const busy = ref(false)
const error = ref('')

const pick = (event: Event) => {
  const input = event.target as HTMLInputElement
  const next = input.files?.[0]
  error.value = ''
  if (!next) {
    file.value = null
    return
  }
  const invalid = arrivalProofError(next)
  if (invalid) {
    error.value = invalid
    file.value = null
    input.value = ''
    return
  }
  file.value = next
}

const send = async () => {
  if (!file.value || busy.value) return
  const invalid = arrivalProofError(file.value)
  if (invalid) {
    error.value = invalid
    return
  }

  busy.value = true
  error.value = ''
  try {
    const body = new FormData()
    body.append('file', file.value)
    await sdk.store.wonLots.$id.arrivalProof.mutate({ $id: props.lotId, fetchOptions: { body } })
    file.value = null
    emit('refresh')
  } catch (cause) {
    const failure = arrivalProofFailure(cause)
    error.value = failure.message
    if (failure.refresh) emit('refresh')
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div v-if="proof.has_file" class="grid gap-0.5">
    <p role="status" class="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-emerald-700">
      <IconsTick class="size-4 shrink-0" />
      Bukti diterima
      <span v-if="proof.uploaded_at" class="font-normal text-muted-foreground">{{ formatDateTimeShort(proof.uploaded_at) }}</span>
    </p>
    <p class="text-[12px] text-subtle-foreground">
      Dana ke peternak cair setelah masa klaim 4 jam berakhir tanpa klaim.
    </p>
  </div>

  <div v-else class="grid gap-2.5">
    <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border px-3.5 py-3 text-[13px] hover:border-primary focus-within:outline-2 focus-within:outline-primary">
      <IconsUpload class="size-5 shrink-0 text-primary" />
      <span class="min-w-0 flex-1">
        <b class="block truncate font-semibold">{{ file ? file.name : 'Unggah bukti koi diterima' }}</b>
        <span class="text-[12px] text-muted-foreground">Foto JPG, PNG, WEBP maks 5 MB, atau video MP4, WebM, QuickTime maks 100 MB.</span>
      </span>
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime"
        class="sr-only"
        @change="pick"
      />
    </label>

    <p class="text-[12px] text-subtle-foreground">
      Mengunggah bukti ini tidak menandai lot diterima dan tidak menghapus hak klaim.
    </p>
    <p v-if="error" role="alert" class="text-[12.5px] text-live">{{ error }}</p>

    <Button
      v-if="file"
      class="h-11 w-full rounded-full text-sm font-semibold md:ml-auto md:flex md:h-9 md:w-auto md:px-4"
      :disabled="busy"
      @click="send"
    >
      {{ busy ? 'Mengirim…' : 'Kirim bukti kondisi koi' }}
    </Button>
  </div>
</template>
