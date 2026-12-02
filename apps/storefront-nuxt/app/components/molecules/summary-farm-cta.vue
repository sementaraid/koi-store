<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
</script>

<template>
  <section aria-label="Daftar jadi farm" class="flex items-center gap-4 rounded-2xl border border-border p-4">
    <span class="grid size-11 shrink-0 place-items-center rounded-full bg-brand-soft text-primary">
      <IconsSprout class="size-5" />
    </span>
    <div class="min-w-0 flex-1">
      <b class="block text-sm font-bold">Punya kolam dan ingin melelang koi sendiri?</b>
      <p class="text-sm text-subtle-foreground">Daftarkan farm Anda untuk mulai membuat lelang.</p>
    </div>
    <Button as-child variant="outline" class="h-10 shrink-0 rounded-full px-4 text-sm font-semibold">
      <NuxtLink :to="ROUTES.farm">Daftar jadi farm</NuxtLink>
    </Button>
  </section>
</template>
