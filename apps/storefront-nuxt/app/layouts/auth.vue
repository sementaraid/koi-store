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
    <header class="flex h-14 items-center justify-between pr-3 pl-2 md:h-[68px] md:border-b md:border-border md:px-20">
      <button type="button" aria-label="Kembali" class="grid size-11 place-items-center md:hidden" @click="back">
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

      <div class="flex items-center gap-3.5 text-[14.5px] text-subtle-foreground">
        <span class="hidden md:inline">{{ onLogin ? 'Belum punya akun?' : 'Sudah punya akun?' }}</span>
        <NuxtLink
          :to="switchTo"
          class="px-2 font-semibold text-primary md:h-[38px] md:content-center md:rounded-full md:border md:border-border md:px-[18px] md:text-sm md:text-foreground md:hover:border-primary md:hover:text-primary"
        >
          {{ onLogin ? 'Daftar' : 'Masuk' }}
        </NuxtLink>
      </div>
    </header>

    <main>
      <slot />
    </main>
  </div>
</template>
