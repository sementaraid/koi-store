<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'

defineProps<{
  icon: 'star' | 'box' | 'wallet' | 'gavel'
  label: string
  value: string
  note?: string
  loading?: boolean
  highlight?: boolean
}>()
</script>

<template>
  <div
    class="rounded-2xl border px-3.5 py-3 md:px-4 md:py-3.5"
    :class="highlight ? 'border-brand-soft bg-brand-soft' : 'border-border'"
  >
    <p
      class="flex items-center gap-1.5 text-[12.5px] md:text-[13px]"
      :class="highlight ? 'text-primary' : 'text-subtle-foreground'"
    >
      <IconsStar v-if="icon === 'star'" class="size-4" />
      <IconsBox v-else-if="icon === 'box'" class="size-4" />
      <IconsWallet v-else-if="icon === 'wallet'" class="size-4" />
      <IconsGavel v-else class="size-4" />
      {{ label }}
    </p>
    <Skeleton v-if="loading" class="mt-1 h-6 w-20" />
    <b v-else class="mt-1 block text-xl font-extrabold tracking-[-0.02em] tabular-nums md:text-[22px]">
      {{ value }}
    </b>
    <p
      v-if="note && !loading"
      class="mt-0.5 text-[12px] md:text-[12.5px]"
      :class="highlight ? 'font-medium text-primary' : 'text-muted-foreground'"
    >
      {{ note }}
    </p>
  </div>
</template>
