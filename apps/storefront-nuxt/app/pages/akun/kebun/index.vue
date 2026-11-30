<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'
import type { FarmSeller } from '~/utils/farm'

useSeoMeta({ title: `Farm · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.farm } }, { replace: true })
}

const farm = useFarm()
const { data: customer } = useCustomer()
const { logout } = useAuth()

const seller = computed<FarmSeller | null>(() => farm.data.value?.seller ?? null)
const approved = computed(() => (seller.value ? farmStatus(seller.value).approved : false))
const status = computed(() => (seller.value ? farmStatus(seller.value) : null))
const loading = computed(() => farm.status.value === 'idle' || farm.status.value === 'pending')
watch(
  approved,
  (value) => {
    if (value) navigateTo(ROUTES.farmHome, { replace: true })
  },
  { immediate: true },
)

</script>

<template>
  <div :class="CONTAINER" class="pb-10 md:pb-16">
    <div class="grid pt-5 md:grid-cols-[232px_minmax(0,1fr)] md:gap-12 md:pt-8">
      <OrganismsAccountSidebar
        :farm="approved"
        @logout="logout"
      />

      <div class="min-w-0">
        <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Farm</h1>
        <p class="mt-0.5 text-[14.5px] text-subtle-foreground">Kelola lelang dan lot dari farm Anda.</p>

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

        <div v-else class="mt-4 rounded-2xl border border-border px-4 py-6 text-[13.5px] text-subtle-foreground">
          <b class="mb-1 block text-foreground">Akun ini belum terdaftar sebagai farm.</b>
          Pendaftaran farm belum tersedia di versi ini. Setelah farm terdaftar dan disetujui admin, area peternak
          terbuka di sini.
        </div>
      </div>
    </div>
  </div>
</template>
