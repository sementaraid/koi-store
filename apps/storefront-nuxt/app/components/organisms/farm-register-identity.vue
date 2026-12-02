<script setup lang="ts">
defineProps<{ errors: FarmRegisterErrors; fileErrors: { ktp?: string; photos?: string } }>()
const emit = defineEmits<{ ktp: [file: File | null]; photos: [files: File[]]; removePhoto: [index: number] }>()
const form = defineModel<FarmRegisterInput>({ required: true })
const files = defineModel<FarmRegisterFiles>('files', { required: true })

const nikFocused = ref(false)
const nikShown = computed(() => (nikFocused.value ? form.value.nik : maskNik(form.value.nik)))
const onNik = (value: string) => {
  form.value.nik = value.replace(/\D/g, '').slice(0, 16)
}

const pickKtp = (event: Event) => {
  const input = event.target as HTMLInputElement
  emit('ktp', input.files?.[0] ?? null)
  input.value = ''
}
const pickPhotos = (event: Event) => {
  const input = event.target as HTMLInputElement
  emit('photos', Array.from(input.files ?? []))
  input.value = ''
}
</script>

<template>
  <div class="grid gap-4">
    <MoleculesFormField
      id="farm-nik"
      :model-value="nikShown"
      label="NIK KTP"
      :error="errors.nik"
      inputmode="numeric"
      autocomplete="off"
      hint="Hanya dilihat admin"
      @update:model-value="onNik"
      @focus="nikFocused = true"
      @blur="nikFocused = false"
    />

    <div class="grid gap-1.5">
      <span id="farm-ktp-label" class="text-[13.5px] font-semibold">Foto KTP</span>
      <label
        class="flex min-h-[56px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 text-[13.5px] focus-within:ring-2 focus-within:ring-primary hover:border-primary"
        :class="files.ktp ? 'border-border' : 'border-dashed border-border'"
      >
        <span class="grid size-9 shrink-0 place-items-center rounded-[10px]" :class="files.ktp ? 'bg-success-soft text-success' : 'bg-brand-soft text-primary'">
          <IconsCheck v-if="files.ktp" class="size-4" />
          <IconsUpload v-else class="size-[18px]" />
        </span>
        <span class="min-w-0 flex-1">
          <b class="block truncate font-semibold">{{ files.ktp ? files.ktp.name : 'Pilih foto KTP' }}</b>
          <small class="text-[12.5px] text-muted-foreground">
            {{ files.ktp ? farmFileSize(files.ktp.size) : 'JPG, PNG, atau WEBP · maks 5 MB' }}
          </small>
        </span>
        <span v-if="files.ktp" class="text-[13.5px] font-semibold text-primary">Ganti</span>
        <input type="file" accept="image/jpeg,image/png,image/webp" class="sr-only" aria-labelledby="farm-ktp-label" @change="pickKtp" />
      </label>
      <p v-if="fileErrors.ktp || errors.ktp" role="alert" class="text-[12.5px] text-live">{{ fileErrors.ktp || errors.ktp }}</p>
    </div>

    <div class="grid gap-1.5">
      <span id="farm-photos-label" class="text-[13.5px] font-semibold">Foto kolam</span>
      <label
        v-if="files.photos.length < MAX_FARM_PHOTOS"
        class="flex min-h-[56px] cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border px-3.5 py-3 text-[13.5px] focus-within:ring-2 focus-within:ring-primary hover:border-primary"
      >
        <span class="grid size-9 shrink-0 place-items-center rounded-[10px] bg-brand-soft text-primary"><IconsUpload class="size-[18px]" /></span>
        <span class="min-w-0 flex-1">
          <b class="block font-semibold">Tambah foto kolam</b>
          <small class="text-[12.5px] text-muted-foreground">1 sampai {{ MAX_FARM_PHOTOS }} foto · JPG, PNG, atau WEBP · maks 5 MB</small>
        </span>
        <input type="file" accept="image/jpeg,image/png,image/webp" multiple class="sr-only" aria-labelledby="farm-photos-label" @change="pickPhotos" />
      </label>
      <ul v-if="files.photos.length" class="grid gap-1.5">
        <li v-for="(photo, index) in files.photos" :key="`${photo.name}-${photo.size}-${index}`" class="flex items-center gap-3 rounded-xl border border-border px-3.5 py-2 text-[13.5px]">
          <span class="min-w-0 flex-1">
            <b class="block truncate font-semibold">{{ photo.name }}</b>
            <small class="text-[12.5px] text-muted-foreground">{{ farmFileSize(photo.size) }}</small>
          </span>
          <button
            type="button"
            class="grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground hover:text-live focus-visible:outline-2 focus-visible:outline-primary"
            :aria-label="`Hapus foto ${photo.name}`"
            @click="emit('removePhoto', index)"
          >
            <IconsClose class="size-4" />
          </button>
        </li>
      </ul>
      <p v-if="fileErrors.photos || errors.photos" role="alert" class="text-[12.5px] text-live">{{ fileErrors.photos || errors.photos }}</p>
    </div>

    <div class="border-t border-border pt-4">
      <MoleculesPasswordField
        id="farm-password"
        v-model="form.password"
        label="Kata sandi akun"
        :error="errors.password"
        autocomplete="current-password"
      />
      <p class="mt-1.5 text-[12.5px] text-muted-foreground">Masukkan kata sandi akun ini untuk mengonfirmasi pendaftaran.</p>
    </div>
  </div>
</template>
