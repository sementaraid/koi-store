<script setup lang="ts">
import type { WonLotRow } from '~/utils/account'

const props = defineProps<{ lot: WonLotRow; number?: number | null }>()

const title = computed(() => props.lot.product.title ?? 'Lot')
const copied = ref(false)

const copyResi = async () => {
  if (!props.lot.tracking_number) return
  try {
    await navigator.clipboard.writeText(props.lot.tracking_number)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <article class="rounded-2xl border border-border p-4">
    <div class="flex items-center gap-3">
      <span class="size-14 shrink-0 overflow-hidden rounded-xl bg-pond">
        <AtomsKoiThumb :src="lot.product.thumbnail ?? undefined" :alt="title" />
      </span>
      <div class="min-w-0 flex-1">
        <b class="block truncate text-sm font-bold">{{ title }}</b>
        <p class="truncate text-xs text-muted-foreground">
          <template v-if="number">Lot {{ String(number).padStart(2, '0') }} · </template>{{ formatPrice(lot.final_price ?? 0) }}
        </p>
      </div>
      <span class="shrink-0 rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-primary">
        {{ wonStatusLabel(lot) }}
      </span>
    </div>

    <MoleculesWonSteps :steps="wonSteps(lot)" class="mt-3.5" />

    <div v-if="lot.tracking_number" class="mt-3 flex items-center gap-2 text-sm text-subtle-foreground">
      <IconsTruck class="size-4 shrink-0" />
      <span class="min-w-0 flex-1 truncate">Resi <b class="font-semibold tabular-nums text-foreground">{{ lot.tracking_number }}</b></span>
      <button
        type="button"
        class="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center px-2 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        @click="copyResi"
      >
        {{ copied ? 'Tersalin' : 'Salin' }}
      </button>
      <span class="sr-only" role="status">{{ copied ? 'Nomor resi tersalin' : '' }}</span>
    </div>
  </article>
</template>
