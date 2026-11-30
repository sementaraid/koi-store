<script setup lang="ts">
type KoiThumbProps = {
  src?: string
  alt: string
}

defineProps<KoiThumbProps>()
</script>

<template>
  <img v-if="src" :src :alt loading="lazy" class="size-full object-cover" />
  <div v-else role="img" :aria-label="alt" class="grid size-full place-items-center bg-pond">
    <IconsFish class="size-2/5 text-white/70" />
  </div>
</template>
