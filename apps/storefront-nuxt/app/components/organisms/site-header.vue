<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'

const { data: customer } = useCustomer()
</script>

<template>
  <header class="border-b border-border bg-background md:border-b-0">
    <div :class="[CONTAINER, 'flex h-14 items-center gap-2.5 md:h-[68px] md:gap-8']">
      <NuxtLink
        :to="ROUTES.home"
        class="flex items-center gap-2 text-[15.5px] font-extrabold tracking-[-0.02em] md:gap-2.5 md:text-[17px]"
      >
        <span
          class="grid size-7 place-items-center rounded-lg bg-primary text-primary-foreground md:size-[30px] md:rounded-[9px]"
        >
          <IconsFish class="size-4 md:size-[17px]" />
        </span>
        {{ SITE_NAME }}
      </NuxtLink>

      <nav aria-label="Menu utama" class="hidden gap-6 text-[14.5px] text-subtle-foreground md:flex">
        <NuxtLink
          v-for="item in MAIN_NAV"
          :key="item.to"
          :to="item.to"
          class="transition-colors hover:text-foreground"
          active-class="font-semibold text-foreground"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="ml-auto flex items-center gap-3.5 md:gap-2.5">
        <NuxtLink :to="ROUTES.catalogs" aria-label="Cari koi" class="text-foreground md:hidden">
          <IconsSearch class="size-[22px]" />
        </NuxtLink>
        <MoleculesAccountMenu
          v-if="customer"
          :name="[customer.first_name, customer.last_name].filter(Boolean).join(' ')"
          :email="customer.email"
        />
        <template v-else>
          <NuxtLink
            :to="ROUTES.login"
            class="hidden px-2 text-[14.5px] transition-colors hover:text-primary md:block"
          >
            Masuk
          </NuxtLink>
          <Button
            as-child
            class="h-[34px] rounded-full px-3.5 text-[13.5px] font-semibold md:h-10 md:px-[18px] md:text-sm"
          >
            <NuxtLink :to="ROUTES.signup">Daftar</NuxtLink>
          </Button>
        </template>
      </div>
    </div>
  </header>
</template>
