<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import type { AuctionDetailLot } from '~/utils/auction-form'

// A lot already saved on the draft. There is no route that edits a saved lot
// (only remove + re-add), so this row offers Hapus and no Ubah.
defineProps<{
  lot: AuctionDetailLot
  // False for the last lot: the backend refuses to remove it.
  removable: boolean
  disabled?: boolean
}>()
defineEmits<{ remove: [] }>()
</script>

<template>
  <div class="flex items-center gap-3 rounded-2xl border border-border p-3">
    <span class="size-[54px] shrink-0 overflow-hidden rounded-xl bg-pond">
      <AtomsKoiThumb :src="lot.photos[0]" :alt="lot.title ? `Foto ${lot.title}` : 'Foto lot'" />
    </span>
    <div class="min-w-0 flex-1">
      <b class="block truncate text-sm font-bold">{{ lot.title ?? 'Lot tanpa judul' }}</b>
      <small class="block truncate text-xs text-muted-foreground">
        OB {{ formatPrice(lot.ob) }} · KB {{ formatPrice(lot.kb) }}
        <template v-if="lot.size_cm"> · {{ lot.size_cm }} cm</template>
      </small>
      <small class="mt-0.5 block text-xs text-subtle-foreground">{{ lot.photos.length }} foto</small>
    </div>
    <Button
      type="button"
      variant="outline"
      class="h-11 shrink-0 rounded-full px-4 text-live"
      :disabled="disabled || !removable"
      @click="$emit('remove')"
    >
      Hapus
    </Button>
  </div>
</template>
