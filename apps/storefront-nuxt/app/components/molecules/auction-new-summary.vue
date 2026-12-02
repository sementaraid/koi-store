<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Skeleton } from '@sementaraid/vue/skeleton'

// Ringkasan on "Buat lelang": fee total, wallet balance, checklist, and the two actions.
// Used in the desktop aside and the mobile "Ajukan" step.
const props = defineProps<{
  label?: string | null
  lotCount: number
  listingFee: number
  totalFee: number
  balance: number | null
  balanceLoading?: boolean
  checklist: { label: string; done: boolean }[]
  busy?: 'save' | 'submit' | null
  draftId?: string | null
  error?: string | null
  topUp?: boolean
}>()
defineEmits<{ save: []; submit: [] }>()

const lowBalance = computed(() => props.balance !== null && props.totalFee > props.balance)
const busy = computed(() => props.busy ?? null)
</script>

<template>
  <section class="grid gap-4 rounded-2xl border border-border p-4 md:p-5" aria-labelledby="summary-title">
    <div>
      <h2 id="summary-title" class="text-base font-bold md:text-[17px]">Ringkasan</h2>
      <p v-if="label" class="mt-0.5 text-sm text-subtle-foreground">{{ label }}</p>
    </div>

    <dl class="grid gap-2 text-sm">
      <div class="flex items-baseline justify-between gap-3">
        <dt class="text-subtle-foreground">{{ lotCount }} lot × {{ formatPrice(listingFee) }}</dt>
        <dd class="font-semibold">{{ formatPrice(totalFee) }}</dd>
      </div>
      <div class="flex items-baseline justify-between gap-3">
        <dt class="text-subtle-foreground">Saldo Anda</dt>
        <dd class="font-semibold">
          <Skeleton v-if="balanceLoading" class="h-4 w-20" />
          <template v-else>{{ balance === null ? 'Tidak tersedia' : formatPrice(balance) }}</template>
        </dd>
      </div>
      <div class="flex items-baseline justify-between gap-3 border-t border-border pt-2">
        <dt class="font-bold">Total biaya pasang</dt>
        <dd class="font-bold">{{ formatPrice(totalFee) }}</dd>
      </div>
    </dl>

    <ul class="grid gap-1.5" aria-label="Kelengkapan lelang">
      <li
        v-for="item in checklist"
        :key="item.label"
        class="flex items-center gap-2 text-sm"
        :class="item.done ? 'text-foreground' : 'text-muted-foreground'"
      >
        <span
          class="grid size-5 shrink-0 place-items-center rounded-full"
          :class="item.done ? 'bg-success-soft text-success' : 'border border-border'"
        >
          <IconsCheck v-if="item.done" class="size-3" />
        </span>
        {{ item.label }}
      </li>
    </ul>

    <div v-if="topUp" role="alert" class="grid gap-2 rounded-xl bg-live-soft p-3 text-sm">
      <p class="font-semibold text-live">Saldo belum cukup untuk biaya pasang lelang ini.</p>
      <p class="text-subtle-foreground">
        Lelang sudah tersimpan sebagai draf. Top-up dulu, lalu kembali dan ajukan lagi lelangnya.
      </p>
      <NuxtLink :to="ROUTES.topup" class="font-semibold text-primary underline underline-offset-2">
        Top-up saldo
      </NuxtLink>
    </div>
    <p v-else-if="lowBalance" role="status" class="rounded-xl bg-live-soft p-3 text-sm text-subtle-foreground">
      Saldo belum cukup untuk biaya pasang.
      <NuxtLink :to="ROUTES.topup" class="font-semibold text-primary underline underline-offset-2">Top-up saldo</NuxtLink>
    </p>
    <p v-else-if="error" role="alert" class="text-sm text-live">{{ error }}</p>

    <div class="grid gap-2">
      <Button class="h-11 w-full rounded-full" :disabled="busy !== null" @click="$emit('submit')">
        {{ busy === 'submit' ? 'Mengirim…' : draftId ? 'Ajukan lagi' : 'Ajukan ke admin' }}
      </Button>
      <NuxtLink
        v-if="draftId"
        :to="farmAuctionHref(draftId)"
        class="flex h-11 w-full items-center justify-center rounded-full border border-border text-sm font-semibold"
      >
        Buka draf
      </NuxtLink>
      <Button
        v-else
        variant="outline"
        class="h-11 w-full rounded-full"
        :disabled="busy !== null"
        @click="$emit('save')"
      >
        {{ busy === 'save' ? 'Menyimpan…' : 'Simpan draf' }}
      </Button>
    </div>

    <p class="text-center text-xs text-muted-foreground">Biaya dipotong setelah lelang disetujui.</p>
  </section>
</template>
