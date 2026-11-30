<script setup lang="ts">
defineProps<{
  icon: 'wallet' | 'gavel' | 'check' | 'truck'
  label: string
  value: string
  note?: string
  noteTone?: 'primary' | 'success' | 'muted'
  noteTo?: string
}>()
</script>

<template>
  <div class="rounded-2xl border border-border px-3.5 py-3 md:px-4 md:py-3.5">
    <p class="flex items-center gap-1.5 text-[12.5px] text-subtle-foreground md:text-[13px]">
      <IconsWallet v-if="icon === 'wallet'" class="size-4" />
      <IconsGavel v-else-if="icon === 'gavel'" class="size-4" />
      <IconsTick v-else-if="icon === 'check'" class="size-4" />
      <IconsTruck v-else class="size-4" />
      {{ label }}
    </p>
    <b class="mt-1 block text-xl font-extrabold tracking-[-0.02em] tabular-nums md:text-[22px]">{{ value }}</b>
    <NuxtLink
      v-if="note && noteTo"
      :to="noteTo"
      class="mt-0.5 block text-[12px] font-semibold text-primary hover:underline md:text-[12.5px]"
    >
      {{ note }}
    </NuxtLink>
    <p
      v-else-if="note"
      class="mt-0.5 text-[12px] md:text-[12.5px]"
      :class="{
        'font-semibold text-primary': noteTone === 'primary',
        'font-semibold text-success': noteTone === 'success',
        'text-muted-foreground': !noteTone || noteTone === 'muted',
      }"
    >
      {{ note }}
    </p>
  </div>
</template>
