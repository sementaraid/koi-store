<script setup lang="ts">
import type { FilterChip, LotSortId } from '~/utils/auction-filters'

defineProps<{
  count: number
  chips: FilterChip[]
  sort: LotSortId
  view: 'grid' | 'list'
}>()

defineEmits<{
  remove: [id: string]
  clear: []
  'update:sort': [value: LotSortId]
  'update:view': [value: 'grid' | 'list']
}>()

const viewButton = 'grid size-[34px] place-items-center text-muted-foreground transition-colors'
</script>

<template>
  <div class="hidden items-center gap-2 md:flex">
    <p class="mr-1.5 text-sm text-muted-foreground"><b class="text-foreground">{{ count }} lot</b> cocok</p>

    <button
      v-for="chip in chips"
      :key="chip.id"
      type="button"
      class="inline-flex h-8 items-center gap-1.5 rounded-full bg-brand-soft pr-2.5 pl-3 text-[13px] font-semibold text-primary"
      @click="$emit('remove', chip.id)"
    >
      {{ chip.label }}
      <IconsClose class="size-3" />
    </button>
    <button
      v-if="chips.length"
      type="button"
      class="ml-1 text-[13px] text-muted-foreground hover:text-foreground"
      @click="$emit('clear')"
    >
      Hapus semua
    </button>

    <div class="ml-auto flex items-center gap-2">
      <label
        class="relative inline-flex h-9 items-center gap-1.5 rounded-full border border-border pr-3 pl-3.5 text-[13.5px] text-foreground"
      >
        <select
          :value="sort"
          class="appearance-none bg-transparent pr-5 outline-none"
          aria-label="Urutkan lot"
          @change="$emit('update:sort', ($event.target as HTMLSelectElement).value as LotSortId)"
        >
          <option v-for="option in LOT_SORT_OPTIONS" :key="option.id" :value="option.id">
            {{ option.label }}
          </option>
        </select>
        <IconsChevronDown class="pointer-events-none absolute right-3 size-3.5" />
      </label>

      <div class="flex overflow-hidden rounded-full border border-border">
        <button
          type="button"
          :class="[viewButton, view === 'grid' ? 'bg-surface-soft text-foreground' : undefined]"
          aria-label="Tampilan kisi"
          :aria-pressed="view === 'grid'"
          @click="$emit('update:view', 'grid')"
        >
          <IconsGrid class="size-[15px]" />
        </button>
        <button
          type="button"
          :class="[viewButton, view === 'list' ? 'bg-surface-soft text-foreground' : undefined]"
          aria-label="Tampilan daftar"
          :aria-pressed="view === 'list'"
          @click="$emit('update:view', 'list')"
        >
          <IconsList class="size-[15px]" />
        </button>
      </div>
    </div>
  </div>
</template>
