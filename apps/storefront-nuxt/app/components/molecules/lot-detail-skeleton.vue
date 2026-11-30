<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'
</script>

<template>
  <div aria-busy="true" aria-label="Memuat lot">
    <div class="hidden h-[60px] items-center md:flex">
      <Skeleton class="h-4 w-72" />
    </div>

    <div
      class="flex flex-col md:grid md:grid-cols-[minmax(0,1fr)_340px] md:items-start md:gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-10"
    >
      <div>
        <Skeleton class="-mx-4 aspect-square rounded-none md:mx-0 md:aspect-[4/3] md:rounded-[18px]" />
        <div class="mt-2.5 flex gap-2 p-0.5 md:mt-3 md:gap-2.5">
          <Skeleton v-for="n in 4" :key="n" class="size-[60px] shrink-0 rounded-[10px] md:size-[84px] md:rounded-xl" />
        </div>
        <div class="hidden md:mt-8 md:block">
          <Skeleton class="mb-3 h-7 w-32" />
          <Skeleton class="h-[260px] rounded-2xl" />
        </div>
      </div>

      <div class="md:grid md:gap-5">
        <div class="pt-4 md:rounded-[18px] md:border md:border-border md:p-[22px]">
          <Skeleton class="h-[19px] w-40 md:h-5" />
          <Skeleton class="mt-0.5 h-[26px] w-3/4 md:mt-1 md:h-8" />
          <Skeleton class="mt-1 h-5 w-44 md:mt-1.5" />
          <Skeleton class="mt-3.5 h-[92px] rounded-xl md:mt-[18px]" />
          <div class="mt-3.5 border-t border-border pt-3.5 md:mt-[18px] md:pt-4">
            <Skeleton class="h-[17px] w-32" />
            <Skeleton class="mt-1.5 h-9 w-44" />
          </div>
          <Skeleton class="mt-7 hidden h-16 rounded-2xl md:block" />
        </div>
        <Skeleton class="hidden h-[151px] rounded-2xl md:block" />
        <Skeleton class="hidden h-[123px] rounded-2xl md:block" />
      </div>
    </div>

    <div
      class="fixed inset-x-0 bottom-[calc(50px+max(env(safe-area-inset-bottom),0.375rem))] z-20 flex h-20 items-center justify-between gap-3 border-t border-border bg-background px-4 md:hidden"
    >
      <div class="grid w-[103px] gap-0.5">
        <Skeleton class="h-[17px]" />
        <Skeleton class="h-[19px]" />
        <Skeleton class="h-[17px]" />
      </div>
      <Skeleton class="h-12 w-[123px] rounded-full" />
    </div>
  </div>
</template>
