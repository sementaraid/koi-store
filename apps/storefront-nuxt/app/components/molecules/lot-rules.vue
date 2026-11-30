<script setup lang="ts">
import type { StoreLotDetail } from '~/utils/bidding'

const props = defineProps<{ lot: StoreLotDetail }>()

const rules = computed(() => lotRules(props.lot))
</script>

<template>
  <ul class="flex flex-col gap-2.5 text-[13.5px] leading-5 md:text-sm">
    <li v-for="rule in rules" :key="rule.title" class="flex gap-2.5">
      <IconsCheck class="mt-0.5 size-4 shrink-0" />
      <p>
        <span class="font-semibold">{{ rule.title }}</span>
        <span class="text-subtle-foreground"> {{ rule.detail }}</span>
      </p>
    </li>
  </ul>
</template>
