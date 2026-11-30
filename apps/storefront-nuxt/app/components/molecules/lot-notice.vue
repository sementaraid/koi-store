<script setup lang="ts">
defineProps<{ title: string; text?: string; tone: 'success' | 'warning' | 'info' }>()
</script>

<template>
  <div
    role="status"
    class="flex items-start gap-2 rounded-[10px] px-3 py-2 text-[13px] md:text-[13.5px]"
    :class="{
      'bg-success-soft text-success': tone === 'success',
      'bg-live-soft text-live': tone === 'warning',
      'bg-brand-soft text-primary': tone === 'info',
    }"
  >
    <IconsCheck v-if="tone === 'success'" class="mt-px size-4 shrink-0" />
    <IconsInfo v-else class="mt-px size-4 shrink-0" />
    <p>
      <b class="font-semibold">{{ title }}</b>
      <template v-if="text"> {{ text }}</template>
    </p>
  </div>
</template>
