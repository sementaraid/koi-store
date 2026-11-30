<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'

const props = defineProps<{ lotId: string }>()
const emit = defineEmits<{ done: [] }>()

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
  const invalid = proofFileError(next)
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
  busy.value = true
  error.value = ''
  try {
    const body = new FormData()
    body.append('proof', file.value)
    await sdk.store.wonLots.$id.proof.mutate({ $id: props.lotId, fetchOptions: { body } })
    file.value = null
    emit('done')
  } catch (unknownError) {
    const data = (unknownError as { data?: { message?: string } }).data
    error.value = data?.message || 'Gagal mengunggah bukti. Coba lagi.'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="mt-3 grid gap-2.5">
    <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border px-3.5 py-3 text-[13px] hover:border-primary">
      <IconsUpload class="size-5 shrink-0 text-primary" />
      <span class="min-w-0 flex-1">
        <b class="block truncate font-semibold">{{ file ? file.name : 'Unggah bukti transfer' }}</b>
        <span class="text-[12px] text-muted-foreground">JPG, PNG, atau WEBP · maks 5 MB</span>
      </span>
      <input type="file" accept="image/jpeg,image/png,image/webp" class="sr-only" @change="pick" />
    </label>

    <p v-if="error" role="alert" class="text-[12.5px] text-live">{{ error }}</p>

    <Button
      class="h-[44px] w-full rounded-full text-sm font-semibold md:h-10"
      :disabled="!file || busy"
      @click="send"
    >
      {{ busy ? 'Mengirim…' : 'Kirim bukti pembayaran' }}
    </Button>
  </div>
</template>
