<script setup lang="ts">
defineProps<{
  icon: 'wallet' | 'gavel' | 'check' | 'truck'
  label: string
  shortLabel?: string
  value: string
}>()
</script>

<template>
  <div class="min-w-0 rounded-2xl border border-border px-3.5 py-3 md:px-4 md:py-3.5">
    <dt class="flex items-center gap-1.5 text-xs text-subtle-foreground">
      <IconsWallet v-if="icon === 'wallet'" class="size-4 shrink-0" />
      <IconsGavel v-else-if="icon === 'gavel'" class="size-4 shrink-0" />
      <IconsTick v-else-if="icon === 'check'" class="size-4 shrink-0" />
      <IconsTruck v-else class="size-4 shrink-0" />
      <template v-if="shortLabel">
        <span class="md:hidden">{{ shortLabel }}</span>
        <span class="hidden md:inline">{{ label }}</span>
      </template>
      <template v-else>{{ label }}</template>
    </dt>
    <dd>
      <b class="mt-1 block truncate text-xl font-extrabold tracking-[-0.02em] tabular-nums">{{ value }}</b>
      <span class="mt-0.5 block text-xs text-muted-foreground"><slot /></span>
    </dd>
  </div>
</template>
