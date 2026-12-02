<script setup lang="ts">
import type { AccountData } from '~/utils/account'

const props = defineProps<{ data: AccountData; now: number }>()

const { logout } = useAuth()

const customer = computed(() => props.data.customer)
const name = computed(() => accountName(customer.value))
const firstName = computed(() => customer.value.first_name || name.value)
const address = computed(() => primaryAddress(customer.value))
const caption = computed(() => ['Pembeli', address.value?.city].filter(Boolean).join(' · '))
const stats = computed(() => accountStats(props.data, props.now))
const member = useMemberToken()

const inProgress = ['paid', 'shipped', 'delivered']
const lastOrder = computed(
  () =>
    props.data.wonLots
      .filter((lot) => inProgress.includes(lot.status))
      .sort((a, b) => Date.parse(b.closed_at ?? '') - Date.parse(a.closed_at ?? ''))[0] ?? null,
)
const lotNumber = computed(() => {
  const row = props.data.myBids.find((item) => item.lot_id === lastOrder.value?.id)
  return row?.lot.lot_number ?? null
})

const hiddenInMobileList = ['home', 'gavel', 'wallet']
const menu = computed(() => [
  ...accountMenu.filter((item) => !hiddenInMobileList.includes(item.icon)).map((item) => ({ ...item, farm: false })),
  ...(member.value
    ? farmMenu.map((item) => ({ ...item, farm: true }))
    : [{ label: 'Daftar jadi farm', to: ROUTES.farm, icon: 'sprout' as const, farm: true }]),
])
</script>

<template>
  <div>
    <div class="flex items-center gap-3">
      <span class="grid size-12 shrink-0 place-items-center rounded-full bg-brand-soft text-base font-bold text-primary md:hidden">
        {{ accountInitials(customer) }}
      </span>
      <div class="min-w-0">
        <h1 class="truncate text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Halo, {{ firstName }}</h1>
        <p class="truncate text-sm text-subtle-foreground md:hidden">{{ caption }}</p>
        <p class="mt-0.5 hidden text-sm text-subtle-foreground md:block">Ini ringkasan lelang dan pesanan Anda.</p>
      </div>
    </div>

    <MoleculesSummaryDueBanner v-if="stats.due.length" :lots="stats.due" :amount="stats.dueAmount" :due-by="stats.dueBy" />

    <dl class="mt-3 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
      <MoleculesSummaryStat icon="wallet" label="Saldo" :value="formatPrice(data.balance ?? 0)">
        <NuxtLink :to="ROUTES.topup" class="-my-3 flex min-h-11 items-center font-semibold text-primary hover:underline">
          Top-up<span class="hidden md:inline"> saldo</span>
        </NuxtLink>
      </MoleculesSummaryStat>
      <MoleculesSummaryStat icon="gavel" label="Bid aktif" :value="String(stats.active.length)">
        <template v-if="stats.active.length">
          <span class="font-semibold" :class="stats.outbid ? 'text-muted-foreground' : 'text-success'">
            {{ stats.highest }} tertinggi
          </span>
          <span :class="stats.outbid ? '' : 'hidden md:inline'"> · {{ stats.outbid }} tersalip</span>
        </template>
        <template v-else>Belum ada bid aktif</template>
      </MoleculesSummaryStat>
      <MoleculesSummaryStat icon="check" label="Menang" :value="String(stats.wonCount)">
        <span v-if="stats.unpaidCount">{{ stats.unpaidCount }} perlu dibayar</span>
        <span v-else class="font-semibold text-success">Semua sudah dibayar</span>
      </MoleculesSummaryStat>
      <MoleculesSummaryStat icon="truck" label="Dalam pengiriman" short-label="Dikirim" :value="String(stats.shippingCount)">
        {{ stats.shippingCount ? 'Sedang dikirim' : 'Belum ada kiriman' }}
      </MoleculesSummaryStat>
    </dl>

    <div class="mt-7 md:grid md:grid-cols-2 md:items-start md:gap-5">
      <section aria-labelledby="account-bids">
        <div class="flex items-center justify-between">
          <h2 id="account-bids" class="text-lg font-bold tracking-[-0.01em]">Bid aktif</h2>
          <NuxtLink :to="ROUTES.myBids" class="-my-3 flex min-h-11 items-center text-sm font-semibold text-primary hover:underline">
            <span class="md:hidden">Semua</span><span class="hidden md:inline">Lihat semua</span>
          </NuxtLink>
        </div>

        <div v-if="!stats.active.length" class="mt-2.5 rounded-2xl border border-border px-4 py-5 text-sm text-subtle-foreground">
          Belum ada bid aktif.
          <NuxtLink :to="ROUTES.auctions" class="font-semibold text-primary hover:underline">Cari lot</NuxtLink>
        </div>

        <div v-else class="mt-2.5 divide-y divide-border overflow-hidden rounded-2xl border border-border">
          <MoleculesSummaryBidRow v-for="row in stats.active.slice(0, 3)" :key="row.lot_id" :row :now />
        </div>
      </section>

      <section aria-labelledby="account-last-order" class="mt-7 hidden md:mt-0 md:block">
        <div class="flex items-center justify-between">
          <h2 id="account-last-order" class="text-lg font-bold tracking-[-0.01em]">Pesanan terakhir</h2>
          <NuxtLink :to="bidTabHref('menang')" class="-my-3 flex min-h-11 items-center text-sm font-semibold text-primary hover:underline">
            Semua pesanan
          </NuxtLink>
        </div>
        <div class="mt-2.5">
          <MoleculesSummaryLastOrder v-if="lastOrder" :lot="lastOrder" :number="lotNumber" />
          <p v-else class="rounded-2xl border border-border px-4 py-5 text-sm text-subtle-foreground">
            Belum ada pesanan yang sedang diproses.
          </p>
        </div>
      </section>
    </div>

    <nav aria-labelledby="account-menu-mobile" class="mt-7 md:hidden">
      <h2 id="account-menu-mobile" class="text-lg font-bold tracking-[-0.01em]">Akun</h2>
      <div class="mt-2.5 overflow-hidden rounded-2xl border border-border">
        <NuxtLink
          v-for="(item, index) in menu"
          :key="item.to"
          :to="item.to"
          class="flex h-[52px] items-center gap-3 px-3.5 text-base active:bg-surface-soft"
          :class="[index ? 'border-t border-border' : '', item.farm ? 'text-primary' : '']"
        >
          <AtomsMenuIcon :icon="item.icon" class="size-[18px] shrink-0" :class="item.farm ? '' : 'text-subtle-foreground'" />
          {{ item.label }}
          <span v-if="item.icon === 'pin' && address?.city" class="ml-auto truncate text-sm text-muted-foreground">
            {{ address.city }}
          </span>
          <IconsChevronDown
            class="size-4 shrink-0 -rotate-90 text-muted-foreground"
            :class="item.icon === 'pin' && address?.city ? 'ml-1' : 'ml-auto'"
          />
        </NuxtLink>
      </div>
    </nav>

    <section aria-labelledby="account-data" class="mt-7">
      <h2 id="account-data" class="text-lg font-bold tracking-[-0.01em]">Data akun</h2>
      <div class="mt-2.5 grid gap-2.5 md:grid-cols-2 md:gap-5">
        <div class="flex gap-3 rounded-2xl border border-border px-3.5 py-3.5 md:px-4">
          <span class="grid size-10 shrink-0 place-items-center rounded-full bg-surface-soft text-subtle-foreground">
            <IconsPin class="size-[18px]" />
          </span>
          <div class="min-w-0">
            <p class="text-xs text-muted-foreground">Alamat utama</p>
            <template v-if="address">
              <b class="block text-sm">{{ address.city ?? 'Alamat tersimpan' }}</b>
              <p v-if="address.address" class="truncate text-sm text-subtle-foreground">{{ address.address }}</p>
            </template>
            <p v-else class="text-sm text-subtle-foreground">Belum ada alamat tersimpan.</p>
            <NuxtLink :to="ROUTES.addresses" class="-my-3 flex min-h-11 items-center text-sm font-semibold text-primary hover:underline">
              Kelola alamat
            </NuxtLink>
          </div>
        </div>

        <div class="flex gap-3 rounded-2xl border border-border px-3.5 py-3.5 md:px-4">
          <span class="grid size-10 shrink-0 place-items-center rounded-full bg-surface-soft text-subtle-foreground">
            <IconsUser class="size-[18px]" />
          </span>
          <div class="min-w-0">
            <p class="text-xs text-muted-foreground">Kontak</p>
            <b class="block truncate text-sm">{{ customer.email }}</b>
            <p v-if="customer.phone" class="text-sm text-subtle-foreground">{{ customer.phone }}</p>
            <NuxtLink :to="ROUTES.settings" class="-my-3 flex min-h-11 items-center text-sm font-semibold text-primary hover:underline">
              Ubah data akun
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <div v-if="!member" class="mt-5 hidden md:block">
      <MoleculesSummaryFarmCta />
    </div>

    <button
      type="button"
      class="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border text-sm font-semibold text-live focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden"
      @click="logout"
    >
      <IconsLogout class="size-[18px]" />
      Keluar
    </button>
  </div>
</template>
