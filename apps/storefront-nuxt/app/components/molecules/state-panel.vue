<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import { Button } from '@sementaraid/vue/button'

defineProps<{ message: string; error?: boolean; linkLabel?: string; to?: RouteLocationRaw }>()
defineEmits<{ retry: [] }>()
</script>

<template>
  <div
    :role="error ? 'alert' : undefined"
    class="flex flex-col items-center gap-3 rounded-2xl bg-surface-soft px-4 py-8 text-center"
  >
    <p class="text-sm text-subtle-foreground">{{ message }}</p>
    <Button v-if="error" variant="outline" class="rounded-full px-4" @click="$emit('retry')">
      Coba lagi
    </Button>
    <NuxtLink
      v-else-if="to && linkLabel"
      :to
      class="text-sm font-semibold text-primary hover:underline"
    >
      {{ linkLabel }}
    </NuxtLink>
  </div>
</template>
