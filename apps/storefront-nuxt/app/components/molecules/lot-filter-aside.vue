<script setup lang="ts">
import type { LotFacets, LotFilterState } from '~/utils/auction-filters'

defineProps<{ state: LotFilterState; facets: LotFacets }>()
defineEmits<{ 'update:state': [state: LotFilterState] }>()
</script>

<template>
  <aside class="hidden w-[240px] shrink-0 md:block">
    <h2 class="mb-3 text-base font-bold">Filter</h2>
    <MoleculesLotFilterFields :state :facets @update:state="$emit('update:state', $event)" />
  </aside>
</template>
