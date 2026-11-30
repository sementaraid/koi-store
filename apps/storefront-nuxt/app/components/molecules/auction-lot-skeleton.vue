<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'
</script>

<template>
  <div aria-hidden="true" class="flex gap-3 border-b border-border py-3.5 md:block md:border-0 md:py-0">
    <Skeleton class="size-[118px] shrink-0 rounded-xl md:h-[200px] md:w-full md:rounded-[14px]" />
    <div class="flex flex-1 flex-col gap-2 md:hidden">
      <Skeleton class="h-4 w-4/5" />
      <Skeleton class="h-3 w-1/2" />
      <Skeleton class="mt-auto h-5 w-2/5" />
    </div>
    <div class="hidden md:block">
      <div class="mt-2.5 flex h-[23px] items-center"><Skeleton class="h-4 w-4/5" /></div>
      <div class="mt-px flex h-5 items-center"><Skeleton class="h-3 w-1/2" /></div>
      <div class="mt-3 flex h-[55px] items-end justify-between border-t border-border pt-3">
        <div class="grid gap-2">
          <Skeleton class="h-3 w-16" />
          <Skeleton class="h-5 w-28" />
        </div>
        <div class="grid justify-items-end gap-2">
          <Skeleton class="h-3 w-14" />
          <Skeleton class="h-4 w-16" />
        </div>
      </div>
    </div>
  </div>
</template>
