<script setup lang="ts">
type ResponsiveTextProps = {
  text: string
  short?: string
}
defineProps<ResponsiveTextProps>()
</script>

<template>
  <template v-if="short">
    <span class="md:hidden">{{ short }}</span>
    <span class="hidden md:inline">{{ text }}</span>
  </template>
  <template v-else>{{ text }}</template>
</template>
