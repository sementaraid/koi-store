<script setup lang="ts">
import type { SpecRow } from '~/utils/bidding'

defineProps<{ rows: SpecRow[] }>()
</script>

<template>
  <dl class="grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-2.5">
    <div
      v-for="row in rows"
      :key="row.label"
      class="rounded-[10px] bg-surface-soft px-3 py-[9px] md:rounded-xl md:px-3.5 md:py-3"
    >
      <dt class="text-[11px] text-muted-foreground md:text-xs">{{ row.label }}</dt>
      <dd v-if="row.value" class="text-[13.5px] font-bold md:text-[14.5px]">{{ row.value }}</dd>
      <dd v-else class="text-[13px] text-subtle-foreground italic md:text-sm">Belum diisi farm</dd>
    </div>
  </dl>
</template>
