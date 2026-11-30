<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import type { AccountData, MyBidRow } from '~/utils/account'

const props = defineProps<{ data: AccountData; now: number }>()

const { logout } = useAuth()

const customer = computed(() => props.data.customer)
const name = computed(() => accountName(customer.value))
const firstName = computed(() => customer.value.first_name || name.value)
const address = computed(() => primaryAddress(customer.value))
const stats = computed(() => accountStats(props.data, props.now))
const bidPrice = (row: MyBidRow) => row.lot.current_price ?? row.my_highest_bid
const badge = useActiveBidCount()
const member = useMemberToken()
const menu = computed(() => [
  ...accountMenu.filter((item) => item.to !== ROUTES.account).map((item) => ({ ...item, farm: false })),
  ...(member.value ? farmMenu.map((item) => ({ ...item, farm: true })) : []),
])

</script>

<template>
  <div>
    <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Halo, {{ firstName }}</h1>
    <p class="mt-0.5 text-[14.5px] text-subtle-foreground">Ini ringkasan lelang dan pesanan Anda.</p>

    <div v-if="stats.due.length" class="mt-4 flex flex-col gap-3 rounded-2xl bg-brand-soft p-4 md:flex-row md:items-center md:gap-4">
      <span class="grid size-11 shrink-0 place-items-center rounded-full bg-background text-primary">
        <IconsReceipt class="size-5" />
      </span>
      <div class="min-w-0 flex-1">
        <b class="block text-[15px] font-bold">
          {{ stats.due.length }} lot menunggu pembayaran · {{ formatPrice(stats.dueAmount) }}
        </b>
        <p v-if="stats.dueBy" class="text-[13px] text-primary">
          Bayar sebelum {{ formatDateTime(stats.dueBy) }} WIB supaya koi segera dikirim breeder.
        </p>
        <p v-else class="text-[13px] text-primary">Segera selesaikan pembayaran lot Anda.</p>
      </div>
      <Button as-child class="h-[46px] w-full rounded-full text-sm font-semibold md:h-10 md:w-auto md:shrink-0">
        <NuxtLink :to="lotHref(stats.due[0].id)">Lihat lot</NuxtLink>
      </Button>
    </div>

    <dl class="mt-3 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
      <MoleculesAccountStat
        icon="wallet"
        label="Saldo"
        :value="formatPrice(data.balance ?? 0)"
        note="Top-up saldo"
        :note-to="ROUTES.topup"
      />
      <MoleculesAccountStat
        icon="gavel"
        label="Bid aktif"
        :value="String(stats.active.length)"
        :note="stats.active.length ? `${stats.highest} tertinggi · ${stats.outbid} tersalip` : 'Belum ada bid aktif'"
        :note-tone="stats.outbid ? 'muted' : 'success'"
      />
      <MoleculesAccountStat
        icon="check"
        label="Menang"
        :value="String(stats.wonCount)"
        :note="stats.unpaidCount ? `${stats.unpaidCount} perlu dibayar` : 'Semua sudah dibayar'"
        :note-tone="stats.unpaidCount ? 'muted' : 'success'"
      />
      <MoleculesAccountStat
        icon="truck"
        label="Dalam pengiriman"
        :value="String(stats.shippingCount)"
        :note="stats.shippingCount ? 'Sedang dikirim' : 'Belum ada kiriman'"
      />
    </dl>

    <section aria-labelledby="account-bids" class="mt-7">
      <div class="flex items-baseline justify-between">
        <h2 id="account-bids" class="text-[17px] font-bold tracking-[-0.01em]">Bid aktif</h2>
        <NuxtLink :to="ROUTES.myBids" class="text-[13px] font-semibold text-primary hover:underline md:text-[13.5px]">
          Lihat semua
        </NuxtLink>
      </div>

      <div v-if="!stats.active.length" class="mt-2.5 rounded-2xl border border-border px-4 py-5 text-[13.5px] text-subtle-foreground">
        Belum ada bid aktif.
        <NuxtLink :to="ROUTES.auctions" class="font-semibold text-primary hover:underline">Cari lot</NuxtLink>
      </div>

      <div v-else class="mt-2.5 overflow-hidden rounded-2xl border border-border">
        <NuxtLink
          v-for="(row, index) in stats.active.slice(0, 3)"
          :key="row.lot_id"
          :to="lotHref(row.lot_id)"
          class="flex items-center gap-3 px-3.5 py-3 hover:bg-surface-soft md:gap-4 md:px-4 md:py-3.5"
          :class="index ? 'border-t border-border' : ''"
        >
          <span class="size-[52px] shrink-0 overflow-hidden rounded-[10px] bg-pond md:size-[68px] md:rounded-xl">
            <AtomsKoiThumb :src="row.lot.photos[0]" :alt="row.lot.title ?? 'Foto lot'" />
          </span>
          <span class="min-w-0 flex-1">
            <span class="block truncate text-sm font-semibold">
              {{ row.lot.title ?? row.lot.variety ?? 'Lot' }}
            </span>
            <span class="block truncate text-[12px] text-muted-foreground md:text-[12.5px]">
              Lot {{ String(row.lot.lot_number).padStart(2, '0') }} · {{ row.lot.auction.seller?.name }}
            </span>
            <span
              class="mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11.5px] font-semibold"
              :class="row.position === 'highest' ? 'bg-success-soft text-success' : 'bg-live-soft text-live'"
            >
              <IconsTick v-if="row.position === 'highest'" class="size-3" />
              {{ bidStandingLabel(row.position) }}
            </span>
          </span>
          <span class="shrink-0 text-right">
            <b class="block text-[13.5px] font-bold tabular-nums md:text-[14px]">{{ formatPrice(bidPrice(row)) }}</b>
            <span class="block text-[12px] font-semibold text-live tabular-nums md:text-[12.5px]">
              {{ formatCountdown(Date.parse(row.lot.end_time) - now) }} lagi
            </span>
          </span>
        </NuxtLink>
      </div>
    </section>

    <nav aria-labelledby="account-menu-mobile" class="mt-7 md:hidden">
      <h2 id="account-menu-mobile" class="text-[17px] font-bold tracking-[-0.01em]">Akun</h2>
      <div class="mt-2.5 overflow-hidden rounded-2xl border border-border">
        <NuxtLink
          v-for="(item, index) in menu"
          :key="item.to"
          :to="item.to"
          class="flex h-[52px] items-center gap-3 px-3.5 text-[15px] active:bg-surface-soft"
          :class="[index ? 'border-t border-border' : '', item.farm ? 'text-primary' : '']"
        >
          <AtomsMenuIcon :icon="item.icon" class="size-[18px] shrink-0" :class="item.farm ? '' : 'text-subtle-foreground'" />
          {{ item.label }}
          <span
            v-if="item.icon === 'gavel' && badge"
            class="ml-auto rounded-full bg-live px-[6px] text-[11px] leading-[18px] font-bold text-white"
          >
            {{ badge }}
          </span>
          <span v-else-if="item.icon === 'pin' && address?.city" class="ml-auto truncate text-[12.5px] text-muted-foreground">
            {{ address.city }}
          </span>
          <IconsChevronDown
            class="size-4 shrink-0 -rotate-90 text-muted-foreground"
            :class="(item.icon === 'gavel' && badge) || (item.icon === 'pin' && address?.city) ? 'ml-1' : 'ml-auto'"
          />
        </NuxtLink>
      </div>
    </nav>

    <section aria-labelledby="account-data" class="mt-7">
      <h2 id="account-data" class="text-[17px] font-bold tracking-[-0.01em]">Data akun</h2>
      <div class="mt-2.5 grid gap-2.5 md:grid-cols-2 md:gap-4">
        <div class="flex gap-3 rounded-2xl border border-border px-3.5 py-3.5 md:px-4">
          <span class="grid size-10 shrink-0 place-items-center rounded-full bg-surface-soft text-subtle-foreground">
            <IconsPin class="size-[18px]" />
          </span>
          <div class="min-w-0">
            <p class="text-[12.5px] text-muted-foreground">Alamat utama</p>
            <template v-if="address">
              <b class="block text-sm">{{ address.city ?? 'Alamat tersimpan' }}</b>
              <p v-if="address.address" class="truncate text-[13px] text-subtle-foreground">{{ address.address }}</p>
            </template>
            <p v-else class="text-[13px] text-subtle-foreground">Belum ada alamat tersimpan.</p>
            <NuxtLink :to="ROUTES.addresses" class="mt-1 inline-block text-[12.5px] font-semibold text-primary hover:underline">
              Kelola alamat
            </NuxtLink>
          </div>
        </div>

        <div class="flex gap-3 rounded-2xl border border-border px-3.5 py-3.5 md:px-4">
          <span class="grid size-10 shrink-0 place-items-center rounded-full bg-surface-soft text-subtle-foreground">
            <IconsUser class="size-[18px]" />
          </span>
          <div class="min-w-0">
            <p class="text-[12.5px] text-muted-foreground">Kontak</p>
            <b class="block truncate text-sm">{{ customer.email }}</b>
            <p v-if="customer.phone" class="text-[13px] text-subtle-foreground">{{ customer.phone }}</p>
          </div>
        </div>
      </div>
    </section>

    <button
      type="button"
      class="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border text-sm font-semibold text-live md:hidden"
      @click="logout"
    >
      <IconsLogout class="size-[18px]" />
      Keluar
    </button>
  </div>
</template>
