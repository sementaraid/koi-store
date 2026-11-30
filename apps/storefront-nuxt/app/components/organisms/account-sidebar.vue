<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'

const props = defineProps<{ farm?: boolean }>()
defineEmits<{ logout: [] }>()

const { data: customer } = useCustomer()
const name = computed(() => (customer.value ? accountName(customer.value) : ''))
const initials = computed(() => (customer.value ? accountInitials(customer.value) : ''))
const caption = computed(() =>
  props.farm
    ? 'Farm terverifikasi'
    : ['Pembeli', customer.value ? primaryAddress(customer.value)?.city : null].filter(Boolean).join(' · '),
)
const route = useRoute()
const member = useMemberToken()
const showFarm = computed(() => props.farm || Boolean(member.value))
const badge = useActiveBidCount()
const back = computed(() => accountBackLink(route.path))
</script>

<template>
  <div :class="back ? '' : 'hidden md:block'">
    <NuxtLink
      v-if="back"
      :to="back.to"
      class="-mt-2.5 mb-1 inline-flex min-h-11 items-center gap-1 pr-3 text-[14px] font-semibold text-primary md:hidden"
    >
      <IconsChevronDown class="size-4 rotate-90" />
      {{ back.label }}
    </NuxtLink>

    <aside aria-label="Menu akun" class="hidden md:block">
      <div class="flex items-center gap-3 px-2.5 pb-5">
        <template v-if="name">
          <span class="grid size-11 shrink-0 place-items-center rounded-full bg-brand-soft text-[15px] font-bold text-primary">
            {{ initials }}
          </span>
          <div class="min-w-0">
            <b class="block truncate text-[15px] leading-[22px]">{{ name }}</b>
            <small class="block truncate text-[12.5px] leading-[19px] text-muted-foreground">{{ caption }}</small>
          </div>
        </template>
        <template v-else>
          <Skeleton class="size-11 shrink-0 rounded-full" />
          <div class="grid flex-1 gap-1.5">
            <Skeleton class="h-4 w-28" />
            <Skeleton class="h-3 w-20" />
          </div>
        </template>
      </div>

      <nav class="grid gap-1">
        <NuxtLink
          v-for="item in accountMenu"
          :key="item.to"
          :to="item.to"
          class="flex h-10 items-center gap-3 rounded-full px-3 text-[14.5px] text-subtle-foreground transition-colors hover:bg-surface-soft"
          exact-active-class="bg-brand-soft font-semibold text-primary"
        >
          <AtomsMenuIcon :icon="item.icon" class="size-[18px]" />
          {{ item.label }}
          <span
            v-if="item.icon === 'gavel' && badge"
            class="ml-auto rounded-full bg-live px-[6px] text-[11px] leading-[18px] font-bold text-white"
          >
            {{ badge }}
          </span>
        </NuxtLink>
      </nav>

      <nav v-if="showFarm" aria-labelledby="farm-menu-heading" class="grid gap-1">
        <h2 id="farm-menu-heading" class="px-3 pt-3.5 pb-1.5 text-[11.5px] font-semibold tracking-[0.02em] text-muted-foreground">
          FARM
        </h2>
        <NuxtLink
          v-for="item in farmMenu"
          :key="item.to"
          :to="item.to"
          class="flex h-10 items-center gap-3 rounded-full px-3 text-[14.5px] text-subtle-foreground transition-colors hover:bg-surface-soft"
          exact-active-class="bg-brand-soft font-semibold text-primary"
        >
          <AtomsMenuIcon :icon="item.icon" class="size-[18px]" />
          {{ item.label }}
        </NuxtLink>
      </nav>

      <hr class="mx-3 my-2.5 border-border" />

      <button
        type="button"
        class="flex h-10 w-full items-center gap-3 rounded-full px-3 text-[14.5px] text-subtle-foreground transition-colors hover:bg-live-soft hover:text-live"
        @click="$emit('logout')"
      >
        <IconsLogout class="size-[18px]" />
        Keluar
      </button>
    </aside>
  </div>
</template>
