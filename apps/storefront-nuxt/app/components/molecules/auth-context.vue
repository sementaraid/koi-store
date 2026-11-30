<script setup lang="ts">
defineProps<{
  lot: { number: string; title: string; photo?: string } | null | undefined
  mode: 'masuk' | 'daftar'
}>()
</script>

<template>
  <div v-if="lot" class="mt-6 flex items-center gap-3 rounded-2xl bg-surface-soft px-3.5 py-3 text-[13px] text-subtle-foreground md:mt-8">
    <span class="size-11 shrink-0 overflow-hidden rounded-[10px] bg-pond">
      <AtomsKoiThumb :src="lot.photo" :alt="`${lot.title} ${lot.number}`" />
    </span>
    <div class="min-w-0">
      <b class="block truncate text-sm text-foreground">{{ lot.number }} · {{ lot.title }}</b>
      <template v-if="mode === 'masuk'">Masuk untuk pasang bid. Anda akan kembali ke lot ini.</template>
      <template v-else>Setelah daftar, Anda kembali ke lot ini.</template>
    </div>
  </div>
</template>
