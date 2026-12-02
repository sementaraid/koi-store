<script setup lang="ts">
defineProps<{ balance: number; processing: number }>()
</script>

<template>
  <div class="rounded-2xl bg-primary p-4 text-primary-foreground md:flex md:items-end md:justify-between md:gap-8 md:p-5">
    <div>
      <p class="text-xs font-semibold opacity-85">Saldo tersedia</p>
      <p class="mt-0.5 text-3xl font-extrabold tracking-[-0.02em] tabular-nums">{{ formatPrice(balance) }}</p>
    </div>
    <p class="mt-2 text-xs md:mt-0 md:text-right">
      <span class="opacity-85">Diproses </span>
      <b class="text-sm font-bold tabular-nums md:block md:text-lg">{{ formatPrice(processing) }}</b>
    </p>
  </div>
</template>
