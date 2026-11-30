<script setup lang="ts">
import type { Component } from 'vue'
import type { TabIcon } from '~/utils/navigation'
import IconsChat from '~/components/icons/chat.vue'
import IconsGavel from '~/components/icons/gavel.vue'
import IconsHome from '~/components/icons/home.vue'
import IconsStar from '~/components/icons/star.vue'
import IconsUser from '~/components/icons/user.vue'

const ICONS: Record<TabIcon, Component> = {
  home: IconsHome,
  gavel: IconsGavel,
  star: IconsStar,
  chat: IconsChat,
  user: IconsUser,
}

const route = useRoute()
const isActive = (to: string) => (to === '/' ? route.path === to : route.path === to || route.path.startsWith(`${to}/`))
</script>

<template>
  <nav
    aria-label="Navigasi bawah"
    class="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-border bg-background px-1 pt-2 pb-[max(env(safe-area-inset-bottom),0.375rem)] md:hidden"
  >
    <NuxtLink
      v-for="item in TAB_NAV"
      :key="item.to"
      :to="item.to"
      class="relative flex flex-col items-center gap-[3px] text-[10.5px]"
      :class="isActive(item.to) ? 'font-bold text-primary' : 'font-medium text-muted-foreground'"
      :aria-current="isActive(item.to) ? 'page' : undefined"
    >
      <component :is="ICONS[item.icon]" class="size-[22px]" />
      {{ item.label }}
      <span
        v-if="item.badge"
        class="absolute -top-[3px] left-[calc(50%+6px)] rounded-full bg-live px-[5px] text-[9.5px] leading-[15px] font-bold text-white"
      >
        {{ item.badge }}
      </span>
    </NuxtLink>
  </nav>
</template>
