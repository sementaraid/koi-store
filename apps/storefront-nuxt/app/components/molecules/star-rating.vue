<script setup lang="ts">
const props = defineProps<{ interactive?: boolean; size?: 'sm' | 'md' }>()
const value = defineModel<number>({ required: true })

const hovered = ref(0)
const shown = computed(() => (props.interactive && hovered.value ? hovered.value : value.value))
const starClass = computed(() => (props.size === 'sm' ? 'size-3.5' : 'size-6'))
</script>

<template>
  <div v-if="interactive" role="radiogroup" aria-label="Nilai bintang" class="flex gap-1" @mouseleave="hovered = 0">
    <button
      v-for="star in 5"
      :key="star"
      type="button"
      role="radio"
      :aria-checked="value === star"
      :aria-label="`${star} bintang`"
      class="rounded-full p-0.5"
      @click="value = star"
      @mouseenter="hovered = star"
    >
      <IconsStar :class="[starClass, star <= shown ? 'fill-rating text-rating' : 'text-border']" />
    </button>
  </div>
  <div v-else class="flex gap-0.5" :aria-label="`${value} dari 5 bintang`">
    <IconsStar
      v-for="star in 5"
      :key="star"
      :class="[starClass, star <= value ? 'fill-rating text-rating' : 'text-border']"
    />
  </div>
</template>
