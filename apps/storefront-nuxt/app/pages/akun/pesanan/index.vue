<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Skeleton } from '@sementaraid/vue/skeleton'

useSeoMeta({ title: `Pesanan katalog · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.orders } }, { replace: true })
}

const data = useOrders()
const { logout } = useAuth()

const orders = computed(() => data.data.value?.orders ?? [])
const pending = computed(() => data.status.value === 'idle' || data.status.value === 'pending')

const orderTotal = (order: (typeof orders.value)[number]) => Number(order.total ?? 0)
</script>

<template>
  <div :class="CONTAINER" class="pb-10 md:pb-16">
    <div class="grid pt-5 md:grid-cols-[232px_minmax(0,1fr)] md:gap-12 md:pt-8">
      <OrganismsAccountSidebar
        @logout="logout"
      />

      <div class="min-w-0">
        <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Pesanan katalog</h1>
        <p class="mt-0.5 text-[14.5px] text-subtle-foreground">Pembelian koi dan perlengkapan di luar lelang.</p>

        <div v-if="pending && !data.data.value" aria-busy="true" aria-label="Memuat pesanan" class="mt-4 grid gap-2.5">
          <Skeleton v-for="n in 2" :key="n" class="h-[130px] rounded-2xl" />
        </div>

        <MoleculesStatePanel
          v-else-if="!data.data.value"
          error
          class="mt-4"
          message="Pesanan belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="data.refresh()"
        />

        <div v-else-if="orders.length" class="mt-4 grid gap-2.5">
          <article v-for="order in orders" :key="order.id" class="min-w-0 rounded-2xl border border-border p-4">
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <p class="text-[12px] text-muted-foreground">
                  Pesanan #{{ order.display_id }} · {{ formatDateTimeShort(new Date(order.created_at).toISOString()) }}
                </p>
                <b class="mt-0.5 block text-[15px] tabular-nums">{{ formatPrice(orderTotal(order)) }}</b>
              </div>
              <span
                class="shrink-0 rounded-full px-2 py-0.5 text-[11.5px] font-semibold"
                :class="orderStatusTone(order)"
              >
                {{ orderStatusLabel(order) }}
              </span>
            </div>

            <ul class="mt-3 grid gap-2 border-t border-border pt-3">
              <li v-for="item in order.items" :key="item.id" class="flex items-center gap-2.5">
                <span class="size-10 shrink-0 overflow-hidden rounded-lg bg-pond">
                  <AtomsKoiThumb :src="item.thumbnail ?? undefined" :alt="item.product_title ?? 'Item'" />
                </span>
                <span class="min-w-0 flex-1">
                  <span class="block truncate text-[13px] font-semibold">{{ item.product_title ?? item.title }}</span>
                  <span class="block text-[12px] text-muted-foreground">
                    {{ item.quantity }} × {{ formatPrice(Number(item.unit_price ?? 0)) }}
                  </span>
                </span>
              </li>
            </ul>
          </article>
        </div>

        <div
          v-else
          class="mt-4 rounded-2xl border border-border px-4 py-8 text-center text-[13.5px] text-subtle-foreground"
        >
          <p>Belum ada pesanan katalog.</p>
          <Button as-child variant="outline" class="mt-3 h-10 rounded-full px-4 text-sm font-semibold">
            <NuxtLink :to="ROUTES.auctions">Lihat lelang</NuxtLink>
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>
