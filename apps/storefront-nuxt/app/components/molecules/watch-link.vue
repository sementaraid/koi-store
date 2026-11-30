<script setup lang="ts">
defineProps<{ name: string }>()
</script>

<template>
  <NuxtLink
    :to="ROUTES.login"
    :aria-label="`Pantau ${name}`"
    class="relative z-10 grid shrink-0 place-items-center rounded-full transition-colors hover:text-primary"
  >
    <IconsStar class="size-[15px] md:size-[15px]" />
  </NuxtLink>
</template>
