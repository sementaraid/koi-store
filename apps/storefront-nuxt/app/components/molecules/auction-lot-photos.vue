<script setup lang="ts">
// Photo grid for one lot. Each picked file is uploaded at once through `upload`;
// the model holds the uploaded URLs. The first photo is the main one.
const props = defineProps<{
  id: string
  upload: (file: File) => Promise<string>
  error?: string
  disabled?: boolean
}>()

const photos = defineModel<string[]>({ required: true })

const pending = ref(0)
const failure = ref('')

const pick = async (event: Event) => {
  const input = event.target as HTMLInputElement
  const files = Array.from(input.files ?? [])
  input.value = ''
  failure.value = ''
  for (const file of files) {
    const invalid = photoFileError(file)
    if (invalid) {
      failure.value = invalid
      continue
    }
    pending.value++
    try {
      photos.value = [...photos.value, await props.upload(file)]
    } catch (cause) {
      failure.value = auctionActionError(cause, 'Gagal mengunggah foto. Coba lagi.').message
    } finally {
      pending.value--
    }
  }
}

const remove = (index: number) => {
  photos.value = photos.value.filter((_, i) => i !== index)
}

const shown = computed(() => failure.value || props.error)
</script>

<template>
  <div class="grid gap-2">
    <div class="flex items-center justify-between text-sm font-semibold">
      <span :id="`${id}-label`">Foto lot</span>
      <span class="text-xs font-normal text-muted-foreground">{{ photos.length }} foto</span>
    </div>

    <ul class="grid grid-cols-4 gap-2" :aria-labelledby="`${id}-label`">
      <li v-for="(url, index) in photos" :key="url" class="relative aspect-square">
        <img :src="url" :alt="`Foto ${index + 1}`" class="size-full rounded-[10px] bg-surface-soft object-cover" />
        <span
          v-if="index === 0"
          class="absolute bottom-1 left-1 rounded-full bg-background/90 px-1.5 py-0.5 text-xs font-semibold"
        >
          Utama
        </span>
        <button
          type="button"
          :aria-label="`Hapus foto ${index + 1}`"
          :disabled
          class="absolute right-1 top-1 grid size-7 place-items-center rounded-full bg-foreground/70 text-background after:absolute after:-inset-2 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          @click="remove(index)"
        >
          <IconsClose class="size-3.5" />
        </button>
      </li>

      <li v-for="n in pending" :key="`pending-${n}`" class="aspect-square" aria-live="polite">
        <span class="grid size-full place-items-center rounded-[10px] bg-surface-soft px-1 text-center text-xs text-muted-foreground">
          Mengunggah…
        </span>
      </li>

      <li class="aspect-square">
        <label
          :for="`${id}-input`"
          class="flex size-full min-h-11 cursor-pointer flex-col items-center justify-center gap-1 rounded-[10px] border border-dashed border-border text-xs font-semibold text-primary focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary hover:border-primary"
          :class="disabled && 'pointer-events-none opacity-50'"
        >
          <IconsUpload class="size-5" />
          Tambah foto
          <input
            :id="`${id}-input`"
            type="file"
            multiple
            :accept="PHOTO_TYPES.join(',')"
            :disabled
            class="sr-only"
            @change="pick"
          />
        </label>
      </li>
    </ul>

    <p v-if="shown" role="alert" class="text-sm text-live">{{ shown }}</p>
    <p v-else class="text-sm text-muted-foreground">Foto pertama jadi gambar utama. JPG, PNG, atau WEBP.</p>
  </div>
</template>
