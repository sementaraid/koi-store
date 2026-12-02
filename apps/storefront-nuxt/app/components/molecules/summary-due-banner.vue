<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import type { WonLotRow } from '~/utils/account'

defineProps<{ lots: WonLotRow[]; amount: number; dueBy: string | null }>()
</script>

<template>
  <section aria-label="Pembayaran tertunda" class="mt-4 flex flex-col gap-3 rounded-2xl bg-brand-soft p-4 md:flex-row md:items-center md:gap-4">
    <div class="flex min-w-0 flex-1 items-center gap-3">
      <span class="flex shrink-0 -space-x-2.5" aria-hidden="true">
        <span
          v-for="lot in lots.slice(0, 3)"
          :key="lot.id"
          class="size-11 overflow-hidden rounded-full border-2 border-brand-soft bg-pond"
        >
          <AtomsKoiThumb :src="lot.product.thumbnail ?? undefined" :alt="lot.product.title ?? 'Lot'" />
        </span>
      </span>
      <div class="min-w-0">
        <b class="block text-base font-bold">{{ lots.length }} lot menunggu pembayaran</b>
        <p class="text-sm text-primary">
          {{ formatPrice(amount) }}
          <template v-if="dueBy"> · bayar sebelum {{ formatDateTime(dueBy) }} WIB</template>
          <template v-else> · segera selesaikan pembayaran</template>
        </p>
      </div>
    </div>
    <Button as-child class="h-11 w-full rounded-full text-sm font-semibold md:h-10 md:w-auto md:shrink-0">
      <NuxtLink :to="bidTabHref('menang')">Bayar sekarang</NuxtLink>
    </Button>
  </section>
</template>
