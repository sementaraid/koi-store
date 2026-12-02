<script setup lang="ts">
import type { ReviewTab } from '~/utils/reviews'

defineProps<{ tab: ReviewTab; counts: { pending: number; done: number } }>()
defineEmits<{ select: [tab: ReviewTab] }>()

const REVIEW_TABS: { id: ReviewTab; label: string }[] = [
  { id: 'pending', label: 'Menunggu ulasan' },
  { id: 'done', label: 'Sudah ditulis' },
]
</script>

<template>
  <nav
    aria-label="Filter ulasan"
    class="no-scrollbar mt-3 flex gap-2 overflow-x-auto md:mt-5 md:gap-6 md:border-b md:border-border md:text-sm md:text-subtle-foreground"
  >
    <button
      v-for="item in REVIEW_TABS"
      :key="item.id"
      type="button"
      :aria-pressed="tab === item.id"
      class="flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-border px-3.5 text-[13.5px] whitespace-nowrap md:min-h-0 md:rounded-none md:border-0 md:px-0 md:pb-3"
      :class="
        tab === item.id
          ? 'border-primary bg-brand-soft font-semibold text-primary md:bg-transparent md:font-bold md:text-foreground md:shadow-[inset_0_-2px_0_var(--primary)]'
          : 'text-subtle-foreground hover:border-primary/40 hover:text-foreground'
      "
      @click="$emit('select', item.id)"
    >
      {{ item.label }}
      <span
        class="rounded-full px-1.5 text-[11.5px] font-semibold"
        :class="tab === item.id ? 'bg-white/70 text-primary md:bg-brand-soft' : 'bg-surface-soft text-subtle-foreground'"
      >
        {{ counts[item.id] }}
      </span>
    </button>
  </nav>
</template>
