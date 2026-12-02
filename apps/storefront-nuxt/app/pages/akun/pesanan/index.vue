<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Skeleton } from '@sementaraid/vue/skeleton'
import { bidTabHref } from '~/utils/my-bids'
import { ORDER_TABS, orderStatus, type OrderTab } from '~/utils/orders'

useSeoMeta({ title: `Pesanan katalog · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.orders } }, { replace: true })
}

const data = useOrders()
const { logout } = useAuth()

const orders = computed(() => data.data.value?.orders ?? [])
const pending = computed(() => data.status.value === 'idle' || data.status.value === 'pending')

const tab = ref<OrderTab>('all')
const filtered = computed(() =>
  tab.value === 'all' ? orders.value : orders.value.filter((order) => orderStatus(order).tab === tab.value),
)
// Counts are exact only when every order is loaded (the list stops at 20).
const counts = computed(() =>
  (data.data.value?.count ?? 0) > orders.value.length
    ? null
    : Object.fromEntries(
        ORDER_TABS.map(({ id }) => [
          id,
          id === 'all' ? orders.value.length : orders.value.filter((order) => orderStatus(order).tab === id).length,
        ]),
      ),
)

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
        <p class="mt-0.5 text-sm text-subtle-foreground">
          Pembelian langsung dari katalog: pakan, perlengkapan, dan koi harga tetap.
        </p>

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

        <template v-else>
          <div
            role="group"
            aria-label="Filter status pesanan"
            class="mt-4 flex gap-5 overflow-x-auto border-b border-border text-sm text-subtle-foreground md:mt-5 md:gap-6"
          >
            <button
              v-for="item in ORDER_TABS"
              :key="item.id"
              type="button"
              :aria-pressed="tab === item.id"
              class="flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-primary"
              :class="[
                tab === item.id ? 'font-bold text-foreground shadow-[inset_0_-2px_0_var(--primary)]' : 'hover:text-foreground',
                item.id === 'packing' ? 'hidden md:flex' : '',
              ]"
              @click="tab = item.id"
            >
              {{ item.label }}
              <span
                v-if="counts"
                class="hidden rounded-full px-1.5 text-xs font-semibold md:inline"
                :class="tab === item.id ? 'bg-brand-soft text-primary' : 'bg-surface-soft text-subtle-foreground'"
              >
                {{ counts[item.id] }}
              </span>
            </button>
          </div>

          <div v-if="filtered.length" class="mt-4 grid gap-2.5">
            <article v-for="order in filtered" :key="order.id" class="min-w-0 rounded-2xl border border-border p-4">
              <div class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <p class="text-xs text-muted-foreground">
                    Pesanan #{{ order.display_id }} · {{ formatDateTimeShort(new Date(order.created_at).toISOString()) }}
                  </p>
                  <b class="mt-0.5 block text-base tabular-nums">{{ formatPrice(orderTotal(order)) }}</b>
                </div>
                <span
                  class="shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold"
                  :class="orderStatus(order).tone"
                >
                  {{ orderStatus(order).label }}
                </span>
              </div>

              <ul class="mt-3 grid gap-2 border-t border-border pt-3">
                <li v-for="item in order.items" :key="item.id" class="flex items-center gap-2.5">
                  <span class="size-10 shrink-0 overflow-hidden rounded-lg bg-pond">
                    <AtomsKoiThumb :src="item.thumbnail ?? undefined" :alt="item.product_title ?? 'Item'" />
                  </span>
                  <span class="min-w-0 flex-1">
                    <span class="block truncate text-sm font-semibold">{{ item.product_title ?? item.title }}</span>
                    <span class="block text-xs text-muted-foreground">
                      {{ item.quantity }} × {{ formatPrice(Number(item.unit_price ?? 0)) }}
                    </span>
                  </span>
                </li>
              </ul>
            </article>
          </div>

          <div
            v-else-if="orders.length"
            class="mt-4 rounded-2xl border border-border px-4 py-8 text-center text-sm text-subtle-foreground"
          >
            Tidak ada pesanan dengan status ini.
          </div>

          <div
            v-else
            class="mt-4 rounded-2xl border border-border px-4 py-8 text-center text-sm text-subtle-foreground"
          >
            <b class="block text-base text-foreground">Belum ada pesanan katalog</b>
            <p class="mx-auto mt-1 max-w-sm">
              Lot lelang yang Anda menangkan ada di Bid Saya › Menang. Di sini hanya untuk pembelian harga tetap.
            </p>
            <Button as-child variant="outline" class="mt-4 h-11 rounded-full px-5 text-sm font-semibold">
              <NuxtLink :to="bidTabHref('menang')">Lihat lot menang</NuxtLink>
            </Button>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
