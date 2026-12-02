<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'

// Draft submit (D-020, D-031, D-032): the balance is checked at submit and the
// fee is charged at approval. A short balance keeps the draft and offers a
// top-up; the farmer retries the same draft afterwards.
const props = defineProps<{
  lotCount: number
  listingFee: number
  totalFee: number
  busy?: boolean
  topUp?: boolean
  error?: string | null
}>()
defineEmits<{ submit: [] }>()

const hasFee = computed(() => props.listingFee > 0 && props.totalFee > 0)
</script>

<template>
  <section aria-labelledby="draft-submit-title" class="grid gap-4 rounded-2xl border border-border p-4 md:p-5">
    <div>
      <h2 id="draft-submit-title" class="text-base font-bold md:text-[17px]">Ajukan ke admin</h2>
      <p class="mt-1 text-sm text-subtle-foreground">
        Lelang diperiksa admin sebelum tayang. Setelah diajukan, lelang tidak bisa diubah sampai admin
        menyetujui atau mengembalikannya ke draf.
      </p>
    </div>

    <dl v-if="hasFee" class="grid gap-2 rounded-xl bg-surface-soft p-3 text-sm">
      <div class="flex items-baseline justify-between gap-3">
        <dt class="text-subtle-foreground">{{ lotCount }} lot × {{ formatPrice(listingFee) }}</dt>
        <dd class="font-semibold tabular-nums">{{ formatPrice(totalFee) }}</dd>
      </div>
      <div class="flex items-baseline justify-between gap-3 border-t border-border pt-2">
        <dt class="font-bold">Total biaya pasang</dt>
        <dd class="font-bold tabular-nums">{{ formatPrice(totalFee) }}</dd>
      </div>
      <p class="text-xs text-muted-foreground">
        Biaya dihitung ulang dari tabel biaya saat diajukan dan dipotong setelah lelang disetujui.
      </p>
    </dl>
    <p v-else class="text-sm text-subtle-foreground">
      Biaya pasang dihitung dari tabel biaya saat lelang diajukan, lalu dipotong setelah disetujui.
    </p>

    <div v-if="topUp" role="alert" class="grid gap-2 rounded-xl bg-live-soft p-3 text-sm">
      <p class="font-semibold text-live">Saldo belum cukup untuk biaya pasang lelang ini.</p>
      <p class="text-subtle-foreground">
        Draf tetap tersimpan dan tidak ada yang berubah. Top-up dulu, lalu kembali ke halaman ini dan
        ajukan lagi lelangnya.
      </p>
      <NuxtLink :to="ROUTES.topup" class="font-semibold text-primary underline underline-offset-2">
        Top-up saldo
      </NuxtLink>
    </div>
    <p v-else-if="error" role="alert" class="text-sm text-live">{{ error }}</p>

    <Button
      type="button"
      class="h-11 w-full rounded-full"
      :disabled="busy"
      @click="$emit('submit')"
    >
      {{ busy ? 'Mengirim…' : topUp ? 'Ajukan lagi' : 'Ajukan ke admin' }}
    </Button>
  </section>
</template>
