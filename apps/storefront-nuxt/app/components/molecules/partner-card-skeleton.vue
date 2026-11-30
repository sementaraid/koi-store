<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'
</script>

<template>
  <div aria-hidden="true" class="flex h-full flex-col gap-3 rounded-2xl border border-border p-4">
    <div class="flex items-center gap-3">
      <Skeleton class="size-11 shrink-0 rounded-xl" />
      <div class="flex-1">
        <Skeleton class="h-3.5 w-3/4" />
        <Skeleton class="mt-2 h-3 w-1/3" />
      </div>
      <Skeleton class="h-3 w-10" />
    </div>
    <Skeleton class="h-3 w-full" />
    <Skeleton class="mt-auto h-3.5 w-1/3" />
  </div>
</template>
