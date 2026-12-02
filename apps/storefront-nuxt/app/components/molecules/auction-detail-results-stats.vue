<script setup lang="ts">
type Summary = {
  total: number
  sold: number
  unsold: number
  cancelled: number
  totalSales: number
  obTotal: number
  paid: number
  pending: number
  paidLots: number
}

const props = defineProps<{
  summary: Summary
  soldLotsError: boolean
}>()

const soldNote = computed(() => {
  const parts = [
    props.summary.unsold ? `${props.summary.unsold} lot tidak laku` : null,
    props.summary.cancelled ? `${props.summary.cancelled} lot dibatalkan` : null,
  ].filter(Boolean)
  return parts.length ? parts.join(' · ') : 'Semua lot terjual'
})

const paidNote = computed(() => {
  if (props.soldLotsError) return 'Data pencairan belum bisa dimuat'
  return props.summary.paidLots ? `${props.summary.paidLots} lot selesai` : 'Belum ada pencairan'
})

const pendingNote = computed(() => {
  if (props.soldLotsError) return 'Data pencairan belum bisa dimuat'
  return props.summary.pending ? 'pembayaran / pengiriman' : 'Tidak ada yang menunggu'
})
</script>

<template>
  <section aria-labelledby="closed-stats-title" class="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
    <h2 id="closed-stats-title" class="sr-only">Ringkasan hasil lelang</h2>

    <div v-if="summary.total === 0" class="rounded-xl bg-surface-soft p-3 md:p-4">
      <p class="text-xs font-semibold tracking-wide text-subtle-foreground uppercase">Hasil lelang</p>
      <p class="mt-1 text-sm font-semibold text-subtle-foreground">Belum ada lot terjual</p>
    </div>
    <div v-else class="rounded-xl bg-success-soft p-3 text-success md:p-4">
      <p class="text-xs font-semibold tracking-wide uppercase">Terjual</p>
      <b class="mt-1 block text-xl leading-tight font-extrabold tabular-nums md:text-2xl">
        {{ summary.sold }} dari {{ summary.total }}
      </b>
      <p class="mt-0.5 text-xs">{{ soldNote }}</p>
    </div>

    <div class="rounded-xl bg-surface-soft p-3 md:p-4">
      <p class="text-xs font-semibold tracking-wide text-subtle-foreground uppercase">Total penjualan</p>
      <b class="mt-1 block text-xl leading-tight font-extrabold tabular-nums md:text-2xl">
        {{ formatShortPrice(summary.totalSales) }}
      </b>
      <p class="mt-0.5 text-xs text-subtle-foreground">OB total {{ formatShortPrice(summary.obTotal) }}</p>
    </div>

    <div class="rounded-xl bg-surface-soft p-3 md:p-4">
      <p class="text-xs font-semibold tracking-wide text-subtle-foreground uppercase">Sudah cair</p>
      <b class="mt-1 block text-xl leading-tight font-extrabold tabular-nums md:text-2xl">
        {{ soldLotsError ? '—' : formatShortPrice(summary.paid) }}
      </b>
      <p class="mt-0.5 text-xs text-subtle-foreground">{{ paidNote }}</p>
    </div>

    <div class="rounded-xl bg-surface-soft p-3 md:p-4">
      <p class="text-xs font-semibold tracking-wide text-subtle-foreground uppercase">Menunggu</p>
      <b class="mt-1 block text-xl leading-tight font-extrabold tabular-nums md:text-2xl">
        {{ soldLotsError ? '—' : formatShortPrice(summary.pending) }}
      </b>
      <p class="mt-0.5 text-xs text-subtle-foreground">{{ pendingNote }}</p>
    </div>
  </section>
</template>
