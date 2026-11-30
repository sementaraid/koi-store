<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'
</script>

<template>
  <div aria-hidden="true">
    <Skeleton class="h-[150px] w-full rounded-xl md:h-[180px] md:rounded-[14px]" />
    <Skeleton class="mt-2 h-3.5 w-4/5 md:mt-2.5 md:h-4" />
    <Skeleton class="mt-2 h-3 w-1/2" />
    <Skeleton class="mt-3 h-4 w-2/5 md:mt-4" />
  </div>
</template>
