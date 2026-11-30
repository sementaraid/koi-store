<script setup lang="ts">
defineProps<{ title: string; lede: string; trust?: boolean; wide?: boolean }>()
</script>

<template>
  <div :class="CONTAINER">
    <div class="mx-auto w-full" :class="wide ? 'max-w-[440px]' : 'max-w-[400px]'">
      <slot name="context" />

      <h1 class="mt-6 text-[26px] font-extrabold tracking-[-0.03em] md:mt-10 md:text-[28px]">{{ title }}</h1>
      <p class="mt-1.5 text-[15px] text-subtle-foreground">{{ lede }}</p>

      <div class="mt-6">
        <slot />
      </div>

      <p class="mt-4 text-center text-[12.5px] text-muted-foreground">
        Dengan melanjutkan, Anda menyetujui
        <NuxtLink :to="ROUTES.terms" class="text-subtle-foreground underline">Syarat lelang</NuxtLink>
        dan
        <NuxtLink :to="ROUTES.privacy" class="text-subtle-foreground underline">Kebijakan privasi</NuxtLink>.
      </p>

      <div v-if="trust" class="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-border py-5 text-[13px] text-subtle-foreground">
        <span class="flex items-center gap-1.5"><IconsLock class="size-[18px] text-primary" /> Dana ditahan rekening bersama</span>
        <span class="flex items-center gap-1.5"><IconsShield class="size-[18px] text-primary" /> Breeder terverifikasi</span>
        <span class="flex items-center gap-1.5"><IconsTruck class="size-[18px] text-primary" /> Garansi ikan tiba hidup</span>
      </div>
    </div>
  </div>
</template>
