<script setup lang="ts">
type FilterChipProps = {
  active?: boolean
}
defineProps<FilterChipProps>()
const activeClassnames = 'border-primary bg-brand-soft font-semibold text-primary'
const inactiveClassnames = 'border-border text-subtle-foreground hover:bg-surface-soft'
</script>

<template>
  <button
    type="button"
    :aria-pressed="active"
    class="inline-flex h-8 shrink-0 items-center rounded-full border px-[13px] text-[12.5px] whitespace-nowrap transition-colors md:h-[34px] md:px-3.5 md:text-[13.5px]"
    :class="
      active
        ? activeClassnames
        : inactiveClassnames
    "
  >
    <slot />
  </button>
</template>
