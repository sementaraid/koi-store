<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'
import type { FarmSeller } from '~/utils/farm'

useSeoMeta({ title: `Farm · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.farm } }, { replace: true })
}

// Awaited so the server renders the final branch, not a skeleton the client replaces (hydration).
const farm = await useFarm()
const { data: customer, status: customerStatus, refresh: refreshCustomer } = await useFarmRegisterCustomer()
const { logout } = useAuth()

const seller = computed<FarmSeller | null>(() => farm.data.value?.seller ?? null)
const approved = computed(() => (seller.value ? farmStatus(seller.value).approved : false))
const status = computed(() => (seller.value ? farmStatus(seller.value) : null))
const sellerId = computed(() => seller.value?.id ?? null)
const summary = await useFarmSummary(sellerId)

const loading = computed(() => farm.status.value === 'idle' || farm.status.value === 'pending')
const summaryLoading = computed(() => summary.status.value === 'idle' || summary.status.value === 'pending')
const registering = computed(() => !loading.value && !seller.value && farm.status.value !== 'error')
const customerLoading = computed(() => customerStatus.value === 'idle' || customerStatus.value === 'pending')

const title = computed(() => {
  if (registering.value) return 'Daftar jadi farm'
  return approved.value ? 'Profil farm' : 'Farm'
})
const subtitle = computed(() => {
  if (registering.value) return 'Lelang koi dari kolam Anda sendiri.'
  return approved.value
    ? 'Ini yang dilihat pembeli di halaman farm dan setiap lot Anda.'
    : 'Kelola lelang dan lot dari farm Anda.'
})
</script>

<template>
  <div :class="CONTAINER" class="pb-10 md:pb-16">
    <div class="grid pt-5 md:grid-cols-[232px_minmax(0,1fr)] md:gap-12 md:pt-8">
      <OrganismsAccountSidebar
        :farm="approved"
        @logout="logout"
      />

      <div class="min-w-0">
        <NuxtLink
          v-if="registering || approved"
          :to="registering ? ROUTES.account : ROUTES.farmHome"
          class="mb-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-subtle-foreground md:hidden"
        >
          <IconsArrowLeft class="size-4" />
          {{ registering ? 'Akun' : 'Area peternak' }}
        </NuxtLink>
        <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">
          {{ title }}
        </h1>
        <p class="mt-0.5 text-[14.5px] text-subtle-foreground">
          {{ subtitle }}
        </p>

        <div v-if="loading && !farm.data.value" aria-busy="true" aria-label="Memuat farm" class="mt-5 grid gap-3">
          <Skeleton class="h-[140px] rounded-2xl" />
        </div>

        <MoleculesStatePanel
          v-else-if="farm.status.value === 'error'"
          error
          class="mt-4"
          message="Status farm belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="farm.refresh()"
        />

        <OrganismsFarmProfileView
          v-else-if="seller && approved"
          :seller
          :summary="summary.data.value ?? null"
          :summary-loading="summaryLoading"
        />

        <div v-else-if="seller && status" class="mt-4 rounded-2xl border border-border p-4">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <b class="block text-[16px]">{{ seller.name }}</b>
              <p class="text-[13px] text-subtle-foreground">Status pendaftaran farm Anda.</p>
            </div>
            <span class="shrink-0 rounded-full px-2 py-0.5 text-[11.5px] font-semibold" :class="status.tone">
              {{ status.label }}
            </span>
          </div>
          <p v-if="seller.status_reason" class="mt-2 rounded-xl bg-surface-soft px-3 py-2 text-[13px] text-subtle-foreground">
            {{ seller.status_reason }}
          </p>
        </div>

        <div v-else-if="customerLoading" aria-busy="true" aria-label="Memuat akun" class="mt-5 grid gap-3">
          <Skeleton class="h-[260px] rounded-2xl" />
        </div>

        <MoleculesStatePanel
          v-else-if="!customer"
          error
          class="mt-4"
          message="Data akun belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="refreshCustomer()"
        />

        <OrganismsFarmRegister v-else :email="customer.email" :phone="customer.phone || null" @registered="farm.refresh()" />
      </div>
    </div>
  </div>
</template>
