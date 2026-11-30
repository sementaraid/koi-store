<script setup lang="ts">
const props = defineProps<{ endTime: string; now: number; approximate?: boolean }>()

const remaining = computed(() => Math.max(0, Date.parse(props.endTime) - props.now))
const parts = computed(() => {
  const total = Math.floor(remaining.value / 1000)
  return [
    { value: Math.floor(total / 86_400), label: 'hari' },
    { value: Math.floor((total % 86_400) / 3_600), label: 'jam' },
    { value: Math.floor((total % 3_600) / 60), label: 'menit' },
    { value: total % 60, label: 'detik' },
  ]
})
</script>

<template>
  <div>
    <div
      role="timer"
      :aria-label="`Sisa waktu ${formatCountdown(remaining)}`"
      class="grid grid-cols-4 gap-1.5 md:gap-2"
    >
      <div
        v-for="part in parts"
        :key="part.label"
        class="rounded-[10px] bg-live-soft py-1.5 text-center md:rounded-xl md:py-2"
      >
        <b class="block text-xl leading-[1.15] font-extrabold text-live tabular-nums md:text-2xl">
          {{ String(part.value).padStart(2, '0') }}
        </b>
        <small class="text-[10.5px] text-live md:text-[11.5px]">{{ part.label }}</small>
      </div>
    </div>
    <p class="mt-1.5 text-center text-xs text-muted-foreground md:mt-2 md:text-[12.5px]">
      <template v-if="approximate">Perkiraan, menunggu koneksi · </template>
      Ditutup {{ formatDateTime(endTime) }} WIB
    </p>
  </div>
</template>
