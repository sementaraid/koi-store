<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { claimFailureInfo, claimVideoError } from '~/utils/claim'

const props = defineProps<{ lotId: string }>()
const emit = defineEmits<{ done: []; cancel: [] }>()

const sdk = useSdk()
const remedy = ref<'refund' | 'replacement'>('refund')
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
  const invalid = claimVideoError(next)
  if (invalid) {
    error.value = invalid
    file.value = null
    input.value = ''
    return
  }
  file.value = next
}

const send = async () => {
  if (busy.value) return
  if (!file.value) {
    error.value = 'Video unboxing wajib diunggah.'
    return
  }
  const invalid = claimVideoError(file.value)
  if (invalid) {
    error.value = invalid
    return
  }

  busy.value = true
  error.value = ''
  try {
    const body = new FormData()
    body.append('video', file.value)
    body.append('remedy', remedy.value)
    await sdk.store.wonLots.$id.claims.mutate({
      $id: props.lotId,
      remedy: remedy.value,
      fetchOptions: { body },
    })
    file.value = null
    emit('done')
  } catch (cause) {
    const failure = claimFailureInfo(cause)
    error.value = failure.message
    if (failure.refresh) emit('done')
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <form class="grid gap-2.5 rounded-xl border border-border p-3" novalidate @submit.prevent="send">
    <p class="text-[12.5px] text-subtle-foreground">
      Ikan mati atau sakit saat diterima? Ajukan klaim dengan video unboxing.
    </p>

    <fieldset class="grid gap-1">
      <legend class="text-[13px] font-semibold">Pilihan penyelesaian</legend>
      <label class="flex min-h-11 cursor-pointer items-center gap-2 text-[13.5px]">
        <input v-model="remedy" type="radio" value="refund" name="remedy" class="size-4 accent-primary" />
        Pengembalian dana
      </label>
      <label class="flex min-h-11 cursor-pointer items-center gap-2 text-[13.5px]">
        <input v-model="remedy" type="radio" value="replacement" name="remedy" class="size-4 accent-primary" />
        Ikan pengganti
      </label>
    </fieldset>

    <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border px-3.5 py-3 text-[13px] hover:border-primary focus-within:outline-2 focus-within:outline-primary">
      <IconsUpload class="size-5 shrink-0 text-primary" />
      <span class="min-w-0 flex-1">
        <b class="block truncate font-semibold">{{ file ? file.name : 'Video unboxing' }}</b>
        <span class="text-[12px] text-muted-foreground">MP4, WebM, atau QuickTime · maks 100 MB</span>
      </span>
      <input type="file" accept="video/mp4,video/webm,video/quicktime" class="sr-only" @change="pick" />
    </label>

    <p v-if="error" role="alert" class="text-[12.5px] text-live">{{ error }}</p>

    <div class="flex gap-2">
      <Button type="button" variant="outline" class="h-11 rounded-full px-4 text-sm font-semibold" :disabled="busy" @click="emit('cancel')">
        Batal
      </Button>
      <Button type="submit" class="h-11 flex-1 rounded-full text-sm font-semibold" :disabled="busy">
        {{ busy ? 'Mengirim…' : 'Ajukan klaim' }}
      </Button>
    </div>
  </form>
</template>
