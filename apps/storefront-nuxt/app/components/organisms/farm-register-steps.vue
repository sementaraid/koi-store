<script setup lang="ts">
defineProps<{ step: number }>()
</script>

<template>
  <div>
    <ol class="hidden gap-2 md:grid md:grid-cols-4" aria-label="Tahap pendaftaran">
      <li
        v-for="(item, index) in FARM_REGISTER_STEPS"
        :key="item.title"
        class="rounded-xl border border-border px-3 py-2.5 text-[13.5px] font-semibold"
        :class="index < step ? 'bg-brand-soft text-primary' : ''"
      >
        {{ index + 1 }} · {{ item.title }}
      </li>
      <li class="rounded-xl border border-dashed border-border px-3 py-2.5 text-[13.5px] font-semibold text-muted-foreground">
        4 · Ditinjau admin
      </li>
    </ol>

    <div class="md:hidden">
      <ol class="grid grid-cols-4 gap-1.5" aria-label="Tahap pendaftaran">
        <li
          v-for="(item, index) in FARM_REGISTER_STEPS"
          :key="item.title"
          class="text-[12px] font-semibold"
          :class="index === step ? 'text-primary' : index < step ? 'text-subtle-foreground' : 'text-muted-foreground'"
          :aria-current="index === step ? 'step' : undefined"
        >
          <i class="mb-1 block h-1 rounded-sm" :class="index <= step ? 'bg-primary' : 'bg-border'" />
          {{ item.short }}
        </li>
        <li class="text-[12px] font-semibold text-muted-foreground">
          <i class="mb-1 block h-1 rounded-sm bg-border" />
          Ditinjau
        </li>
      </ol>
      <p class="mt-4 text-[12.5px] font-bold uppercase tracking-wide text-subtle-foreground" aria-live="polite">
        Langkah {{ step + 1 }} dari 3 · {{ FARM_REGISTER_STEPS[step]?.title }}
      </p>
    </div>
  </div>
</template>
