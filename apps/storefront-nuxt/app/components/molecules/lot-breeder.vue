<script setup lang="ts">
defineProps<{ seller: { name: string; handle: string } }>()
</script>

<template>
  <section aria-labelledby="lot-breeder">
    <div class="mb-2.5 flex items-center justify-between">
      <h2 id="lot-breeder" class="text-[16.5px] font-bold tracking-[-0.01em] md:text-[15px]">Breeder</h2>
      <NuxtLink :to="partnerHref(seller.handle)" class="text-[13px] font-semibold text-primary hover:underline">
        Profil
      </NuxtLink>
    </div>
    <div class="flex items-center gap-2.5 rounded-[14px] border border-border p-3.5 md:rounded-[18px] md:px-5 md:py-[18px]">
      <span class="grid size-[46px] shrink-0 place-items-center rounded-xl bg-brand-soft text-primary md:size-[52px] md:rounded-[14px]">
        <IconsFish class="size-6" />
      </span>
      <p class="flex min-w-0 items-center gap-1 text-sm font-bold md:text-[15px]">
        <span class="truncate">{{ seller.name }}</span>
        <IconsVerified class="size-3.5" />
      </p>
    </div>
  </section>
</template>
