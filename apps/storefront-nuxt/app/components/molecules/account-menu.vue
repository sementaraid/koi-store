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

const initials = computed(
  () =>
    props.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('') || props.email[0].toUpperCase(),
)
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger
      :aria-label="`Akun ${name || email}`"
      class="grid size-[34px] place-items-center rounded-full bg-brand-soft text-[13px] font-bold text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      {{ initials }}
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-56">
      <DropdownMenuLabel>
        <p class="truncate text-sm font-semibold">{{ name || 'Akun saya' }}</p>
        <p class="truncate text-xs font-normal text-muted-foreground">{{ email }}</p>
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem @select="navigateTo(ROUTES.account)">Ringkasan</DropdownMenuItem>
      <DropdownMenuItem @select="logout">Keluar</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
