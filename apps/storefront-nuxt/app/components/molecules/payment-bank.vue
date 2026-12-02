<script setup lang="ts">
import type { PlatformBank } from '~/utils/my-bids'

const props = defineProps<{
  bank: PlatformBank | null
  note?: string
  title?: string
  /** Exact transfer amount in whole rupiah; adds a "Nominal transfer" row with a copy button. */
  amount?: number | null
}>()

const copied = ref('')
const lines = computed(() => {
  const rows = props.bank ? bankAccountLines(props.bank).map((line) => ({ ...line, display: line.value })) : []
  if (props.amount) {
    rows.push({ label: 'Nominal transfer', value: String(props.amount), display: formatPrice(props.amount) })
  }
  return rows
})

const copy = async (label: string, value: string) => {
  try {
    await navigator.clipboard.writeText(value)
    copied.value = label
    setTimeout(() => {
      if (copied.value === label) copied.value = ''
    }, 1800)
  } catch {
    copied.value = ''
  }
}
</script>

<template>
  <section aria-labelledby="payment-bank" class="rounded-2xl bg-brand-soft p-4">
    <h2 id="payment-bank" class="text-sm font-bold text-primary">{{ title ?? 'Transfer ke rekening' }}</h2>
    <template v-if="bank">
      <p class="mt-1 text-xs text-primary">
        {{ note ?? 'Transfer sesuai harga lot, lalu unggah bukti di kartu lot yang belum dibayar.' }}
      </p>
      <dl class="mt-3 grid gap-2">
        <div v-for="line in lines" :key="line.label" class="rounded-xl bg-background px-3 py-2">
          <dt class="text-xs text-muted-foreground">{{ line.label }}</dt>
          <dd class="flex items-center justify-between gap-3">
            <span class="truncate text-sm font-semibold tabular-nums">{{ line.display }}</span>
            <button
              type="button"
              class="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1 px-1 text-xs font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary"
              :aria-label="`Salin ${line.label}`"
              @click="copy(line.label, line.value)"
            >
              {{ copied === line.label ? 'Tersalin' : 'Salin' }}
            </button>
          </dd>
        </div>
      </dl>
    </template>
    <p v-else class="mt-1 text-sm text-primary">Rekening tujuan belum diatur.</p>
  </section>
</template>
