<script setup lang="ts">
defineProps<{ minutes: number }>()
</script>

<template>
  <div
    class="mt-3.5 flex items-start gap-2 rounded-[10px] bg-brand-soft px-3 py-[9px] text-[12.5px] text-primary md:mt-5 md:items-center md:gap-2.5 md:rounded-xl md:px-3.5 md:py-2.5 md:text-[13.5px]"
  >
    <IconsInfo class="mt-px size-4 shrink-0 md:mt-0 md:size-[18px]" />
    <p>
      <span class="md:hidden">Bid di {{ minutes }} menit terakhir memperpanjang waktu {{ minutes }} menit.</span>
      <span class="hidden md:inline">
        Bid di {{ minutes }} menit terakhir akan memperpanjang waktu lot {{ minutes }} menit, jadi semua
        penawar punya kesempatan yang sama.
      </span>
      <NuxtLink :to="ROUTES.guide" class="ml-1 hidden font-semibold underline md:inline">Aturan lelang</NuxtLink>
    </p>
  </div>
</template>
