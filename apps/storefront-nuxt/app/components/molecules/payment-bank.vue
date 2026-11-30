<script setup lang="ts">
import type { PlatformBank } from '~/utils/my-bids'

const props = defineProps<{ bank: PlatformBank | null; note?: string; title?: string }>()

const copied = ref('')
const lines = computed(() => (props.bank ? bankAccountLines(props.bank) : []))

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
  <section v-if="bank" aria-labelledby="payment-bank" class="rounded-2xl bg-brand-soft p-4">
    <h2 id="payment-bank" class="text-[13.5px] font-bold text-primary">{{ title ?? 'Transfer ke rekening' }}</h2>
    <p class="mt-1 text-[12.5px] text-primary">
      {{ note ?? 'Transfer sesuai harga lot, lalu unggah bukti di kartu lot yang belum dibayar.' }}
    </p>
    <dl class="mt-3 grid gap-2">
      <div v-for="line in lines" :key="line.label" class="rounded-xl bg-background px-3 py-2">
        <dt class="text-[11.5px] text-muted-foreground">{{ line.label }}</dt>
        <dd class="flex items-center justify-between gap-3">
          <span class="truncate text-[14px] font-semibold tabular-nums">{{ line.value }}</span>
          <button
            type="button"
            class="flex shrink-0 items-center gap-1 text-[12.5px] font-semibold text-primary hover:underline"
            @click="copy(line.label, line.value)"
          >
            {{ copied === line.label ? 'Tersalin' : 'Salin' }}
          </button>
        </dd>
      </div>
    </dl>
  </section>
</template>
