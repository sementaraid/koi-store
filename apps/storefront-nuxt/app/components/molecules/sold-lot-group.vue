<script setup lang="ts">
defineProps<{ title: string; count?: number; note?: string }>()
</script>

<template>
  <section class="mt-6">
    <div class="flex items-baseline justify-between gap-3">
      <h2 class="flex items-center gap-2 text-[17px] font-bold tracking-[-0.01em]">
        {{ title }}
        <span
          v-if="count !== undefined"
          class="rounded-full bg-surface-soft px-2 py-0.5 text-[11.5px] font-semibold text-subtle-foreground"
        >
          {{ count }}
        </span>
      </h2>
      <p v-if="note" class="hidden max-w-[52ch] text-right text-[12.5px] text-muted-foreground md:block">
        {{ note }}
      </p>
    </div>
    <div class="mt-2.5 divide-y divide-border overflow-hidden rounded-2xl border border-border">
      <slot />
    </div>
  </section>
</template>
