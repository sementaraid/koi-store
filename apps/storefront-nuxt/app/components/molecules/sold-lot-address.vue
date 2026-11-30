<script setup lang="ts">
import type { FullAddress, SoldLotAddress } from '~/utils/sold-lots'

const props = defineProps<{ address: SoldLotAddress | null; reveal: () => Promise<FullAddress> }>()

const full = ref<string[] | null>(null)
const busy = ref(false)
const error = ref('')

const show = async () => {
  busy.value = true
  error.value = ''
  try {
    full.value = fullAddressLines(await props.reveal())
  } catch (cause) {
    error.value = soldActionError(cause, 'Gagal menampilkan alamat.').message
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <p v-if="!address" class="text-[12.5px] text-muted-foreground">Alamat pemenang belum diisi</p>

  <div v-else-if="full" class="rounded-xl bg-surface-soft px-3 py-2.5">
    <p class="text-[12px] font-semibold text-subtle-foreground">Alamat kirim</p>
    <address class="mt-0.5 text-[13px] not-italic">
      <span v-for="line in full" :key="line" class="block">{{ line }}</span>
    </address>
    <button
      type="button"
      class="mt-1 min-h-8 text-[12.5px] font-semibold text-primary hover:underline"
      @click="full = null"
    >
      Sembunyikan
    </button>
  </div>

  <div v-else class="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px]">
    <span class="flex items-center gap-1 text-subtle-foreground">
      <IconsPin class="size-3.5" />
      {{ maskedAddressLabel(address) }}
    </span>
    <button
      type="button"
      class="min-h-8 font-semibold text-primary hover:underline disabled:opacity-60"
      :disabled="busy"
      aria-label="Tampilkan alamat lengkap pemenang"
      @click="show"
    >
      {{ busy ? 'Memuat…' : 'Lihat alamat lengkap' }}
    </button>
    <span v-if="error" role="alert" class="basis-full text-live">{{ error }}</span>
  </div>
</template>
