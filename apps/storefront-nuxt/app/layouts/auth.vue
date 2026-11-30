<script setup lang="ts">
const route = useRoute()
const router = useRouter()

const onLogin = computed(() => route.path === ROUTES.login)
const switchTo = computed(() => ({
  path: onLogin.value ? ROUTES.signup : ROUTES.login,
  query: route.query.redirect ? { redirect: route.query.redirect } : {},
}))

const back = () => {
  if (window.history.length > 1) router.back()
  else navigateTo(safeRedirect(route.query.redirect))
}
</script>

<template>
  <div class="min-h-dvh bg-background text-foreground antialiased">
    <header class="border-b border-border">
      <div :class="[CONTAINER, 'flex h-14 items-center justify-between md:h-[68px]']">
        <button type="button" aria-label="Kembali" class="grid size-10 place-items-center md:hidden" @click="back">
          <IconsChevronDown class="size-[22px] rotate-90" />
        </button>
        <NuxtLink
          :to="ROUTES.home"
          class="hidden items-center gap-2.5 text-[17px] font-extrabold tracking-[-0.02em] md:flex"
        >
          <span class="grid size-[30px] place-items-center rounded-[9px] bg-primary text-primary-foreground">
            <IconsFish class="size-[17px]" />
          </span>
          {{ SITE_NAME }}
        </NuxtLink>

        <div class="ml-auto flex items-center gap-3.5 text-[14.5px] text-subtle-foreground">
          <span class="hidden md:inline">{{ onLogin ? 'Belum punya akun?' : 'Sudah punya akun?' }}</span>
          <NuxtLink
            :to="switchTo"
            class="px-1 text-[14.5px] font-semibold text-primary md:grid md:h-[38px] md:place-items-center md:rounded-full md:border md:border-border md:px-[18px] md:text-sm md:font-semibold md:text-foreground md:hover:border-primary md:hover:text-primary"
          >
            {{ onLogin ? 'Daftar' : 'Masuk' }}
          </NuxtLink>
        </div>
      </div>
    </header>

    <main>
      <slot />
    </main>
  </div>
</template>
