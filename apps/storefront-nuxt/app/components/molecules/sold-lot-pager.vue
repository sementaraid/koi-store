<script setup lang="ts">
import type { SoldLotTab } from '~/utils/sold-lots'

const props = defineProps<{ page: number; pageCount: number; tab: SoldLotTab }>()

const href = (target: number) => {
  const query: Record<string, string> = {}
  if (props.tab !== 'action') query.tab = props.tab
  if (target > 1) query.page = String(target)
  return { path: ROUTES.farmSold, query }
}
</script>

<template>
  <nav
    v-if="pageCount > 1"
    aria-label="Halaman lot terjual"
    class="mt-5 flex items-center justify-between gap-3 text-[13.5px]"
  >
    <NuxtLink
      v-if="page > 1"
      :to="href(page - 1)"
      class="flex h-11 items-center rounded-full border border-border px-4 font-semibold md:h-9"
    >
      Sebelumnya
    </NuxtLink>
    <span v-else />
    <span class="text-subtle-foreground">Halaman {{ Math.min(page, pageCount) }} dari {{ pageCount }}</span>
    <NuxtLink
      v-if="page < pageCount"
      :to="href(page + 1)"
      class="flex h-11 items-center rounded-full border border-border px-4 font-semibold md:h-9"
    >
      Berikutnya
    </NuxtLink>
    <span v-else />
  </nav>
</template>
