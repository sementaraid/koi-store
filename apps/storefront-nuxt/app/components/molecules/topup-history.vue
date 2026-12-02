<script setup lang="ts">
import type { WalletHistoryRow } from '~/utils/topup'

defineProps<{ rows: WalletHistoryRow[] }>()
</script>

<template>
  <div v-if="rows.length" class="mt-3 overflow-hidden rounded-2xl border border-border">
    <div
      class="hidden grid-cols-[150px_minmax(0,1fr)_170px_140px] gap-3 border-b border-border bg-surface-soft px-4 py-2.5 text-xs font-semibold text-subtle-foreground md:grid"
      aria-hidden="true"
    >
      <span>Tanggal</span>
      <span>Keterangan</span>
      <span>Status</span>
      <span class="text-right">Jumlah</span>
    </div>
    <ul>
      <li
        v-for="row in rows"
        :key="row.id"
        class="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1 border-t border-border px-4 py-3 first:border-t-0 md:grid-cols-[150px_minmax(0,1fr)_170px_140px] md:items-center md:gap-3 md:py-3.5"
      >
        <div class="min-w-0 md:order-2">
          <p class="text-sm font-semibold break-words">{{ row.keterangan }}</p>
          <p v-if="row.reason" class="mt-0.5 text-xs text-live">{{ row.reason }}</p>
          <p class="mt-0.5 text-xs text-muted-foreground md:hidden">{{ formatDateTimeShort(row.created_at) }}</p>
        </div>
        <b
          class="text-sm tabular-nums whitespace-nowrap md:order-4 md:text-right"
          :class="row.amount < 0 ? 'text-foreground' : 'text-success'"
        >
          <span class="sr-only">Jumlah: </span>{{ formatSignedAmount(row.amount) }}
        </b>
        <span class="hidden text-xs text-muted-foreground tabular-nums md:order-1 md:block">
          {{ formatDateTimeShort(row.created_at) }}
        </span>
        <span
          class="col-span-2 w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold md:order-3 md:col-span-1"
          :class="row.tone"
        >
          <span class="sr-only">Status: </span>{{ row.label }}
        </span>
      </li>
    </ul>
  </div>
  <div v-else class="mt-3 rounded-2xl border border-border px-4 py-6 text-center text-sm text-subtle-foreground">
    Belum ada riwayat saldo.
  </div>
</template>
