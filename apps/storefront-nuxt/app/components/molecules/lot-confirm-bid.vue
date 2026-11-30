<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'

defineProps<{
  amount: number
  name: string
  caption: string
  thumb?: string
  pending: boolean
  disconnected: boolean
}>()
defineEmits<{ confirm: []; cancel: [] }>()
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center gap-3 rounded-xl border border-border p-3">
      <img v-if="thumb" :src="thumb" alt="" class="h-12 w-16 shrink-0 rounded-xl object-cover" />
      <div class="min-w-0">
        <p class="truncate text-sm font-bold">{{ name }}</p>
        <p class="truncate text-sm text-muted-foreground">{{ caption }}</p>
      </div>
    </div>

    <dl class="rounded-xl bg-brand-soft px-4 py-1 text-sm">
      <div class="flex items-baseline justify-between gap-4 border-b border-primary/15 py-3">
        <dt class="text-subtle-foreground">Nominal bid</dt>
        <dd class="text-base font-bold tabular-nums">{{ formatPrice(amount) }}</dd>
      </div>
      <div class="flex items-baseline justify-between gap-4 py-3">
        <dt class="text-subtle-foreground">Jika menang, Anda transfer</dt>
        <dd class="text-right font-semibold tabular-nums">
          {{ formatPrice(amount) }}
          <span class="block text-xs font-normal text-subtle-foreground">
            ke rekening {{ SITE_NAME }} dalam 1×24 jam.
          </span>
        </dd>
      </div>
    </dl>

    <p class="text-sm text-subtle-foreground">Bid tidak bisa dibatalkan setelah dipasang.</p>

    <div class="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
      <Button variant="outline" class="h-11 rounded-full px-5" :disabled="pending" @click="$emit('cancel')">
        Batal
      </Button>
      <Button class="h-11 rounded-full px-5" :disabled="pending || disconnected" @click="$emit('confirm')">
        {{ pending ? 'Mengirim bid…' : disconnected ? 'Menunggu koneksi…' : `Pasang bid ${formatPrice(amount)}` }}
      </Button>
    </div>
  </div>
</template>
