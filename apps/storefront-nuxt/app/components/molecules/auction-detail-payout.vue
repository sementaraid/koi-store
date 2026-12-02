<script setup lang="ts">
type Summary = {
  sold: number
  unsold: number
  totalSales: number
  paid: number
  pending: number
  refunded: number
  bankFees: number
  paidLots: number
}

defineProps<{
  summary: Summary
  soldLotsError: boolean
}>()

const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="grid gap-4">
    <section aria-labelledby="payout-title" class="rounded-2xl border border-border p-4">
      <h2 id="payout-title" class="text-base font-bold">Pencairan dana</h2>

      <div v-if="soldLotsError" role="status" class="mt-2 grid gap-2">
        <p class="text-sm text-subtle-foreground">Data pencairan belum bisa dimuat. Hasil lot di samping tetap tersimpan.</p>
        <button
          type="button"
          class="inline-flex min-h-11 w-fit items-center text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:min-h-9"
          @click="emit('retry')"
        >
          Coba lagi
        </button>
      </div>

      <template v-else>
        <dl class="mt-2 grid gap-1.5 text-sm">
          <div class="flex items-baseline justify-between gap-3">
            <dt class="text-subtle-foreground">Total terjual</dt>
            <dd class="font-semibold tabular-nums">{{ formatPrice(summary.totalSales) }}</dd>
          </div>
          <div class="flex items-baseline justify-between gap-3">
            <dt class="text-subtle-foreground">Sudah cair</dt>
            <dd class="font-semibold text-success tabular-nums">{{ formatPrice(summary.paid) }}</dd>
          </div>
          <div class="flex items-baseline justify-between gap-3">
            <dt class="text-subtle-foreground">Menunggu</dt>
            <dd class="font-semibold tabular-nums">{{ formatPrice(summary.pending) }}</dd>
          </div>
          <div v-if="summary.refunded" class="flex items-baseline justify-between gap-3">
            <dt class="text-subtle-foreground">Dikembalikan ke pemenang</dt>
            <dd class="font-semibold tabular-nums">{{ formatPrice(summary.refunded) }}</dd>
          </div>
          <div v-if="summary.bankFees" class="flex items-baseline justify-between gap-3">
            <dt class="text-subtle-foreground">Biaya transfer</dt>
            <dd class="font-semibold tabular-nums">{{ formatPrice(summary.bankFees) }}</dd>
          </div>
        </dl>

        <p v-if="summary.sold === 0" class="mt-2 text-sm text-subtle-foreground">Belum ada lot terjual di lelang ini.</p>
        <p v-else class="mt-2 text-xs text-muted-foreground">
          Admin mentransfer dana secara manual setelah koi diterima sehat, atau 3 hari setelah lot ditandai dikirim bila
          pemenang tidak mengirim bukti. Biaya transfer bank dipotong dari pembayaran.
        </p>
      </template>
    </section>

    <section v-if="summary.unsold" aria-labelledby="unsold-title" class="rounded-2xl border border-border p-4">
      <h2 id="unsold-title" class="text-base font-bold">{{ summary.unsold }} lot tidak laku</h2>
      <p class="mt-1 text-sm text-subtle-foreground">Lot tanpa pemenang tidak menghasilkan penjualan.</p>
    </section>

    <section aria-labelledby="closed-readonly-title" class="rounded-2xl bg-surface-soft p-4">
      <h2 id="closed-readonly-title" class="flex items-center gap-2 text-base font-bold">
        <IconsLock class="size-4 shrink-0" />
        Hanya bisa dilihat
      </h2>
      <p class="mt-1 text-sm text-subtle-foreground">
        Lelang sudah selesai. Pengiriman dan klaim dikelola di Lot terjual.
      </p>
      <NuxtLink
        :to="ROUTES.farmSold"
        class="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:min-h-9"
      >
        Buka Lot terjual
      </NuxtLink>
    </section>
  </div>
</template>
