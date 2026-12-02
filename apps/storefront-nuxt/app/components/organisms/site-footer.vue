<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="mt-10 bg-surface-soft md:mt-[72px]">
    <div
      :class="[
        CONTAINER,
        'flex flex-col gap-3 py-[22px] text-[12.5px] text-subtle-foreground md:flex-row-reverse md:items-center md:justify-between md:py-7 md:text-[13.5px]',
      ]"
    >
      <nav v-if="FOOTER_NAV.length" aria-label="Tautan bantuan" class="flex flex-wrap gap-x-[18px] gap-y-2 md:gap-6">
        <NuxtLink
          v-for="item in FOOTER_NAV"
          :key="item.to"
          :to="item.to"
          class="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>
      <p>© {{ year }} {{ SITE_NAME }}</p>
    </div>
  </footer>
</template>
