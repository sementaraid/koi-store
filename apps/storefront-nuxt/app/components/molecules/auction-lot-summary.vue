<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'

// Collapsed lot card: "Lot 2 · title, OB Rp 4 jt · 4 foto, Lengkap / Belum lengkap, Ubah".
const props = defineProps<{
  lot: LotDraft
  index: number
  removable?: boolean
  disabled?: boolean
}>()
defineEmits<{ edit: []; remove: [] }>()

const complete = computed(() => lotIsComplete(props.lot))
const thumb = computed(() => props.lot.photos[0])
const detail = computed(() =>
  [
    /^\d+$/.test(props.lot.ob) ? `OB ${formatShortPrice(Number(props.lot.ob))}` : null,
    `${props.lot.photos.length} foto`,
  ]
    .filter(Boolean)
    .join(' · '),
)
</script>

<template>
  <div class="flex items-center gap-3 rounded-2xl border border-border p-3">
    <span class="size-[54px] shrink-0 overflow-hidden rounded-xl bg-pond">
      <img v-if="thumb" :src="thumb" alt="" class="size-full object-cover" />
    </span>
    <div class="min-w-0 flex-1">
      <b class="block truncate text-sm font-bold">Lot {{ index + 1 }} · {{ lot.title.trim() || 'Tanpa judul' }}</b>
      <small class="block truncate text-xs text-muted-foreground">{{ detail }}</small>
      <span
        class="mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold"
        :class="complete ? 'bg-success-soft text-success' : 'bg-live-soft text-live'"
      >
        {{ complete ? 'Lengkap' : 'Belum lengkap' }}
      </span>
    </div>
    <div class="flex shrink-0 flex-col gap-1.5 sm:flex-row">
      <Button type="button" variant="outline" class="h-11 rounded-full px-4" :disabled @click="$emit('edit')">Ubah</Button>
      <Button v-if="removable" type="button" variant="outline" class="h-11 rounded-full px-4" :disabled @click="$emit('remove')">
        Hapus
      </Button>
    </div>
  </div>
</template>
