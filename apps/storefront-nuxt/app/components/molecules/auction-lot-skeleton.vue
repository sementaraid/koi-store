<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'
</script>

<template>
  <div aria-hidden="true" class="flex gap-3 border-b border-border py-3.5 md:block md:border-0 md:py-0">
    <Skeleton class="size-[118px] shrink-0 rounded-xl md:h-[200px] md:w-full md:rounded-[14px]" />
    <div class="flex flex-1 flex-col gap-2 md:mt-2.5">
      <Skeleton class="h-4 w-4/5" />
      <Skeleton class="h-3 w-1/2" />
      <Skeleton class="mt-auto h-5 w-2/5 md:mt-3" />
    </div>
  </div>
</template>
