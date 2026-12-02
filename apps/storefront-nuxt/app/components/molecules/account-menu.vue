<script setup lang="ts">
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@sementaraid/vue/dropdown-menu'

const props = defineProps<{ name: string; email: string }>()

const { logout } = useAuth()
const { data: account } = useAccount()
const member = useMemberToken()

const balance = computed(() => account.value?.balance ?? null)
const unpaid = computed(() => account.value?.wonLots.filter((lot) => lot.status === 'won').length ?? 0)
const farmItem = computed(() => (member.value ? farmMenu[0] : joinFarmItem))

const initials = computed(
  () =>
    props.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('') || props.email[0].toUpperCase(),
)

const itemClass = 'min-h-11 gap-3 md:min-h-9'
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger
      :aria-label="`Akun ${name || email}`"
      class="grid size-11 place-items-center rounded-full bg-brand-soft text-sm font-bold text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:size-[34px] md:text-[13px]"
    >
      {{ initials }}
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-64">
      <DropdownMenuLabel>
        <p class="truncate text-sm font-semibold">{{ name || 'Akun saya' }}</p>
        <p class="truncate text-xs font-normal text-muted-foreground">{{ email }}</p>
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem :class="[itemClass, 'justify-between']" @select="navigateTo(ROUTES.topup)">
        <span>
          <span class="block text-xs text-muted-foreground">Saldo</span>
          <b v-if="balance !== null" class="text-sm">{{ formatPrice(balance) }}</b>
        </span>
        <span class="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-primary">Top-up</span>
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem :class="itemClass" @select="navigateTo(ROUTES.account)">
        <AtomsMenuIcon icon="home" class="size-[18px]" />
        Ringkasan akun
      </DropdownMenuItem>
      <DropdownMenuItem :class="itemClass" @select="navigateTo(ROUTES.myBids)">
        <AtomsMenuIcon icon="gavel" class="size-[18px]" />
        Bid Saya
        <span v-if="unpaid" class="ml-auto rounded-full bg-live px-[7px] text-xs leading-[19px] font-bold text-white">
          {{ unpaid }} perlu bayar
        </span>
      </DropdownMenuItem>
      <DropdownMenuItem :class="itemClass" @select="navigateTo(ROUTES.orders)">
        <AtomsMenuIcon icon="box" class="size-[18px]" />
        Pesanan katalog
      </DropdownMenuItem>
      <DropdownMenuItem :class="itemClass" @select="navigateTo(ROUTES.settings)">
        <AtomsMenuIcon icon="gear" class="size-[18px]" />
        Pengaturan
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem :class="[itemClass, 'font-semibold text-primary']" @select="navigateTo(farmItem.to)">
        <AtomsMenuIcon :icon="farmItem.icon" class="size-[18px]" />
        {{ farmItem.label }}
      </DropdownMenuItem>
      <DropdownMenuItem :class="itemClass" @select="logout">
        <IconsLogout class="size-[18px]" />
        Keluar
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
