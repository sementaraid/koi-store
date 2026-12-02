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
const defaultBusy = ref('')
const defaultError = ref('')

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
  const payload = addressToPayload(input)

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

const makeDefault = async (address: AddressRecord) => {
  if (defaultBusy.value) return
  defaultBusy.value = address.id
  defaultError.value = ''
  try {
    await sdk.store.customers.me.addresses.$addressId.mutate({
      $addressId: address.id,
      is_default_shipping: true,
      is_default_billing: true,
    } as never)
    await refreshAll()
  } catch {
    defaultError.value = 'Gagal menjadikan alamat utama. Coba lagi.'
  } finally {
    defaultBusy.value = ''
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
        <NuxtLink
          :to="ROUTES.account"
          class="-ml-2 mb-1 inline-flex h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-subtle-foreground md:hidden"
        >
          <IconsArrowLeft class="size-4" />
          Akun
        </NuxtLink>
        <div class="flex items-end justify-between gap-3">
          <div class="min-w-0">
            <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Alamat</h1>
            <p class="mt-0.5 text-sm text-subtle-foreground">Alamat ini dipakai saat koi Anda dikirim.</p>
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
          <p v-if="defaultError" role="alert" class="mt-4 text-xs text-live">{{ defaultError }}</p>
          <div v-if="addresses.length" class="mt-4 grid gap-3 md:grid-cols-2">
            <MoleculesAddressCard
              v-for="address in addresses"
              :key="address.id"
              :address
              :busy="defaultBusy === address.id"
              @edit="openEdit(address)"
              @remove="deleting = address"
              @make-default="makeDefault(address)"
            />
          </div>

          <div v-else class="mt-4 rounded-2xl border border-border px-4 py-6 text-center text-sm text-subtle-foreground">
            Belum ada alamat.
            <button type="button" class="inline-flex min-h-11 items-center font-semibold text-primary hover:underline" @click="openCreate">
              Tambah alamat
            </button>
          </div>
        </template>

        <Button
          variant="outline"
          class="mt-4 h-12 w-full gap-2 rounded-full border-dashed text-sm font-semibold text-primary md:hidden"
          @click="openCreate"
        >
          <span aria-hidden="true" class="text-lg leading-none">+</span>
          Tambah alamat
        </Button>

        <div
          v-if="data.data.value"
          class="mt-4 flex items-start gap-2.5 rounded-xl bg-surface-soft px-3.5 py-3 text-sm text-subtle-foreground"
        >
          <IconsTruck class="mt-0.5 size-4 shrink-0" />
          Pastikan ada yang menerima dan merekam video unboxing.
        </div>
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
        <p v-if="deleteError" role="alert" class="text-xs text-live">{{ deleteError }}</p>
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
