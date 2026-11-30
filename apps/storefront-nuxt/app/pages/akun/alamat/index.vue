<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@sementaraid/vue/dialog'
import { Skeleton } from '@sementaraid/vue/skeleton'
import type { AddressInput, AddressRecord } from '~/utils/address'

useSeoMeta({ title: `Alamat · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.addresses } }, { replace: true })
}

const sdk = useSdk()
const data = useAddresses()
const { logout } = useAuth()

const sheetOpen = ref(false)
const editing = ref<AddressRecord | null>(null)
const deleting = ref<AddressRecord | null>(null)
const deleteBusy = ref(false)
const deleteError = ref('')

const customer = computed(() => data.data.value?.customer ?? null)
const addresses = computed(() => data.data.value?.addresses ?? [])
const pending = computed(() => data.status.value === 'idle' || data.status.value === 'pending')

const refreshAll = () => Promise.all([data.refresh(), refreshNuxtData('account-summary')])

const openCreate = () => {
  editing.value = null
  sheetOpen.value = true
}

const openEdit = (address: AddressRecord) => {
  editing.value = address
  sheetOpen.value = true
}

const save = async (input: AddressInput): Promise<string | null> => {
  const payload = {
    address_name: input.name.trim() || undefined,
    first_name: input.firstName.trim(),
    last_name: input.lastName.trim(),
    address_1: input.address1.trim(),
    city: input.city.trim(),
    province: input.province.trim(),
    postal_code: input.postalCode.trim(),
    country_code: 'id',
    phone: input.phone.trim(),
    is_default_shipping: input.isDefault,
    is_default_billing: input.isDefault,
  }

  try {
    if (editing.value) {
      await sdk.store.customers.me.addresses.$addressId.mutate({
        $addressId: editing.value.id,
        ...payload,
      } as never)
    } else {
      await sdk.store.customers.me.addresses.mutate(payload as never)
    }
    await refreshAll()
    return null
  } catch {
    return 'Gagal menyimpan alamat. Periksa kembali data Anda.'
  }
}

const remove = async () => {
  if (!deleting.value || deleteBusy.value) return
  deleteBusy.value = true
  deleteError.value = ''
  try {
    await sdk.store.customers.me.addresses.$addressId.delete({ $addressId: deleting.value.id })
    deleting.value = null
    await refreshAll()
  } catch {
    deleteError.value = 'Gagal menghapus alamat. Coba lagi.'
  } finally {
    deleteBusy.value = false
  }
}
</script>

<template>
  <div :class="CONTAINER" class="pb-10 md:pb-16">
    <div class="grid pt-5 md:grid-cols-[232px_minmax(0,1fr)] md:gap-12 md:pt-8">
      <OrganismsAccountSidebar
        @logout="logout"
      />

      <div class="min-w-0">
        <div class="flex items-end justify-between gap-3">
          <div class="min-w-0">
            <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Alamat</h1>
            <p class="mt-0.5 text-[14.5px] text-subtle-foreground">Alamat ini dipakai saat koi Anda dikirim.</p>
          </div>
          <Button class="hidden h-10 shrink-0 rounded-full px-4 text-sm font-semibold md:flex" @click="openCreate">
            Tambah alamat
          </Button>
        </div>

        <div v-if="pending && !data.data.value" aria-busy="true" aria-label="Memuat alamat" class="mt-4 grid gap-3 md:grid-cols-2">
          <Skeleton v-for="n in 2" :key="n" class="h-[173px] rounded-2xl" :class="n > 1 ? 'hidden md:block' : ''" />
        </div>

        <MoleculesStatePanel
          v-else-if="!data.data.value"
          error
          class="mt-4"
          message="Alamat belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="data.refresh()"
        />

        <template v-else>
          <div v-if="addresses.length" class="mt-4 grid gap-3 md:grid-cols-2">
            <article
              v-for="address in addresses"
              :key="address.id"
              class="flex min-w-0 flex-col rounded-2xl border border-border p-4"
            >
              <div class="flex items-start justify-between gap-3">
                <p class="min-w-0 truncate text-sm font-bold">
                  {{ address.address_name || `${address.first_name ?? ''} ${address.last_name ?? ''}` }}
                </p>
                <span
                  v-if="address.is_default_shipping"
                  class="shrink-0 rounded-full bg-brand-soft px-2 py-0.5 text-[11.5px] font-semibold text-primary"
                >
                  Utama
                </span>
              </div>
              <p class="mt-1.5 text-[13px] leading-relaxed text-subtle-foreground">
                <template v-for="(line, index) in addressLines(address)" :key="index">
                  {{ line }}<br v-if="index < addressLines(address).length - 1" />
                </template>
              </p>
              <div class="mt-auto flex gap-2 pt-3">
                <Button variant="outline" class="h-9 flex-1 rounded-full px-3 text-[13px] md:flex-none" @click="openEdit(address)">
                  Ubah
                </Button>
                <Button
                  variant="outline"
                  class="h-9 flex-1 rounded-full px-3 text-[13px] md:flex-none"
                  @click="deleting = address"
                >
                  Hapus
                </Button>
              </div>
            </article>
          </div>

          <div v-else class="mt-4 rounded-2xl border border-border px-4 py-6 text-center text-[13.5px] text-subtle-foreground">
            Belum ada alamat.
            <button type="button" class="font-semibold text-primary hover:underline" @click="openCreate">
              Tambah alamat
            </button>
          </div>
        </template>

        <Button class="mt-4 h-[46px] w-full rounded-full text-sm font-semibold md:hidden" @click="openCreate">
          Tambah alamat
        </Button>
      </div>
    </div>

    <MoleculesAddressSheet v-model:open="sheetOpen" :address="editing" :save @done="data.refresh()" />

    <Dialog :open="Boolean(deleting)" @update:open="(open: boolean) => !open && (deleting = null)">
      <DialogContent class="gap-4 rounded-[20px] p-6 sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle>Hapus alamat?</DialogTitle>
          <DialogDescription>
            {{ deleting?.address_name || deleting?.address_1 }} akan dihapus dari akun Anda.
          </DialogDescription>
        </DialogHeader>
        <p v-if="deleteError" role="alert" class="text-[13px] text-live">{{ deleteError }}</p>
        <DialogFooter class="flex-row">
          <Button variant="outline" class="h-11 flex-1 rounded-full" :disabled="deleteBusy" @click="deleting = null">
            Batal
          </Button>
          <Button class="h-11 flex-1 rounded-full" :disabled="deleteBusy" @click="remove">
            {{ deleteBusy ? 'Menghapus…' : 'Hapus' }}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
