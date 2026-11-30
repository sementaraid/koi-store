<script setup lang="ts">
type StepItemProps = {
  step: number
  title: string
  body: string
}
defineProps<StepItemProps>()
</script>

<template>
  <li class="flex items-center gap-3 py-3 md:items-start md:gap-3.5 md:py-0">
    <span
      class="grid size-[30px] shrink-0 place-items-center rounded-full bg-brand-soft text-[13px] font-bold text-primary md:size-[34px] md:text-sm"
    >
      {{ step }}
    </span>
    <div class="min-w-0">
      <h3 class="text-sm font-bold md:text-[15px]">{{ title }}</h3>
      <p class="text-[12.5px] text-subtle-foreground md:text-[13.5px]">{{ body }}</p>
    </div>
  </li>
</template>
