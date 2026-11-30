<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'

useSeoMeta({ title: `Akun · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.account } }, { replace: true })
}

const account = useAccount()
const now = useNow()
const { logout } = useAuth()

const data = computed(() => account.data.value)
const pending = computed(() => account.status.value === 'idle' || account.status.value === 'pending')
</script>

<template>
  <div :class="CONTAINER" class="pb-10 md:pb-16">
    <div class="grid pt-5 md:grid-cols-[232px_minmax(0,1fr)] md:gap-12 md:pt-8">
      <OrganismsAccountSidebar
        @logout="logout"
      />

      <div v-if="pending && !data" aria-busy="true" aria-label="Memuat akun" class="min-w-0">
        <Skeleton class="h-[32px] w-48 md:h-[37px]" />
        <p class="mt-0.5 text-[14.5px] text-subtle-foreground">Ini ringkasan lelang dan pesanan Anda.</p>

        <Skeleton class="mt-4 h-[208px] w-full rounded-2xl md:h-[76px]" />
        <div class="mt-3 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
          <Skeleton v-for="n in 4" :key="n" class="h-[97px] rounded-2xl md:h-[105px]" />
        </div>
        <Skeleton class="mt-7 h-[26px] w-28" />
        <Skeleton class="mt-2.5 h-[182px] w-full rounded-2xl md:h-[195px]" />
        <Skeleton class="mt-7 h-[26px] w-32" />
        <Skeleton class="mt-2.5 h-[112px] w-full rounded-2xl" />
      </div>

      <MoleculesStatePanel
        v-else-if="!data"
        error
        message="Ringkasan akun belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
        @retry="account.refresh()"
      />

      <SectionsAccountSummary v-else :data :now class="min-w-0" />
    </div>
  </div>
</template>
