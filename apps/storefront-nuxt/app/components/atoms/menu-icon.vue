<script setup lang="ts">
defineProps<{ icon: 'home' | 'gavel' | 'box' | 'pin' | 'star' | 'wallet' | 'gear' | 'sprout' }>()
</script>

<template>
  <IconsGavel v-if="icon === 'gavel'" />
  <IconsBox v-else-if="icon === 'box'" />
  <IconsPin v-else-if="icon === 'pin'" />
  <IconsStar v-else-if="icon === 'star'" />
  <IconsWallet v-else-if="icon === 'wallet'" />
  <IconsGear v-else-if="icon === 'gear'" />
  <IconsSprout v-else-if="icon === 'sprout'" />
  <IconsHome v-else />
</template>
