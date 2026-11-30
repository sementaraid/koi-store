<script setup lang="ts">
import type { WonStep } from '~/utils/my-bids'

defineProps<{ steps: WonStep[] }>()
</script>

<template>
  <ol class="grid grid-cols-4 gap-1.5">
    <li v-for="step in steps" :key="step.label">
      <span
        class="block h-1 rounded-sm"
        :class="step.state === 'done' ? 'bg-primary' : step.state === 'current' ? 'bg-[linear-gradient(90deg,var(--primary)_50%,var(--border)_50%)]' : 'bg-border'"
      />
      <span
        class="mt-1.5 block text-[11.5px] md:text-[12px]"
        :class="step.state === 'pending' ? 'text-muted-foreground' : 'font-semibold text-foreground'"
      >
        {{ step.label }}
      </span>
      <span class="block truncate text-[11px] text-muted-foreground">
        {{ step.date ? formatDate(step.date) : step.state === 'current' ? 'Menunggu' : '' }}
      </span>
    </li>
  </ol>
</template>
