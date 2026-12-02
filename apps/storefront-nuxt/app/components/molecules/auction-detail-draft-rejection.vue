<script setup lang="ts">
// D-031: a rejection moves the auction back to `draft` with a reason, and the
// farmer fixes it and resubmits. D-015 (no resubmission) applies to farm
// registration, not auctions.
defineProps<{ reason: string }>()
</script>

<template>
  <section aria-labelledby="rejection-title" class="rounded-2xl border border-live/30 bg-live-soft/40 p-4">
    <h2 id="rejection-title" class="flex items-center gap-2 text-base font-bold text-live">
      <IconsInfo class="size-4 shrink-0" />
      Lelang dikembalikan admin
    </h2>
    <p class="mt-2 text-sm whitespace-pre-line text-foreground">{{ reason }}</p>
    <p class="mt-2 text-xs text-subtle-foreground">
      Perbaiki lelang sesuai catatan di atas, lalu ajukan lagi untuk persetujuan.
    </p>
  </section>
</template>
