<script setup lang="ts">
import { ClientError } from '@mercurjs/client'
import { Button } from '@sementaraid/vue/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@sementaraid/vue/dialog'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@sementaraid/vue/sheet'
import type { FarmSeller } from '~/utils/farm'

const props = defineProps<{ seller: FarmSeller }>()
const emit = defineEmits<{ saved: [] }>()
const open = defineModel<boolean>('open', { required: true })

const sdk = useVendorSdk()
const member = useMemberToken()

const desktop = ref(false)
onMounted(() => {
  const query = window.matchMedia('(min-width: 768px)')
  desktop.value = query.matches
  query.addEventListener('change', (event) => (desktop.value = event.matches))
})

const form = reactive<FarmRegisterInput>(emptyFarmRegister())
const submitted = ref(false)
const saving = ref(false)
const failure = ref('')
const expired = ref(false)

const live = computed(() => validateFarmStep(1, form, { ktp: null, photos: [] }, null))
const errors = computed<FarmRegisterErrors>(() => (submitted.value ? live.value : {}))

const reset = () => {
  const bank = props.seller.payment_details ?? null
  const stored = (bank?.bank_name ?? '').trim()
  const known = stored !== FARM_BANK_OTHER && FARM_BANKS.some((bank) => bank === stored)
  Object.assign(form, emptyFarmRegister(), {
    bankName: stored ? (known ? stored : FARM_BANK_OTHER) : '',
    bankOther: stored && !known ? stored : '',
    accountNumber: bank?.account_number ?? '',
    holderName: bank?.holder_name ?? '',
  })
  submitted.value = false
  failure.value = ''
  expired.value = false
}

watch(open, (value) => {
  if (value) reset()
})

const submit = async () => {
  if (saving.value) return
  submitted.value = true
  failure.value = ''
  expired.value = false
  if (Object.keys(live.value).length) return

  if (!member.value) {
    expired.value = true
    return
  }

  saving.value = true
  try {
    await sdk.vendor.sellers.$id.paymentDetails.mutate({
      $id: props.seller.id,
      holder_name: form.holderName.trim(),
      bank_name: farmBankName(form),
      account_number: form.accountNumber.trim(),
      fetchOptions: {
        headers: { authorization: `Bearer ${member.value}`, 'x-seller-id': props.seller.id },
      },
    })
    open.value = false
    emit('saved')
  } catch (error) {
    if (error instanceof ClientError && error.status === 401) {
      expired.value = true
    } else if (error instanceof ClientError && error.status === 400) {
      failure.value = 'Periksa kembali data rekening.'
    } else {
      failure.value = 'Gagal menyimpan rekening. Coba lagi.'
    }
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <Dialog v-if="desktop" v-model:open="open">
    <DialogContent class="gap-4 rounded-[20px] p-6 sm:max-w-[560px]">
      <DialogHeader>
        <DialogTitle>Ubah rekening pencairan</DialogTitle>
        <DialogDescription>Rekening ini menerima pencairan hasil penjualan Anda.</DialogDescription>
      </DialogHeader>

      <form class="grid gap-3.5" novalidate @submit.prevent="submit">
        <OrganismsFarmRegisterBank v-model="form" :errors="errors" />

        <p v-if="expired" role="alert" class="text-[13px] text-live">
          Sesi peternak berakhir.
          <NuxtLink :to="ROUTES.login" class="font-semibold underline">Masuk ulang</NuxtLink>.
        </p>
        <p v-else-if="failure" role="alert" class="text-[13px] text-live">{{ failure }}</p>

        <div class="flex gap-2 border-t border-border pt-4">
          <Button type="button" variant="outline" class="h-11 flex-1 rounded-full" :disabled="saving" @click="open = false">
            Batal
          </Button>
          <Button type="submit" class="h-11 flex-1 rounded-full" :disabled="saving">
            {{ saving ? 'Menyimpan...' : 'Simpan perubahan' }}
          </Button>
        </div>
      </form>
    </DialogContent>
  </Dialog>

  <Sheet v-else v-model:open="open">
    <SheetContent side="bottom" class="max-h-[92dvh] gap-0 rounded-t-2xl pb-7">
      <SheetHeader class="px-4 pt-4">
        <SheetTitle>Ubah rekening pencairan</SheetTitle>
        <SheetDescription>Rekening ini menerima pencairan hasil penjualan Anda.</SheetDescription>
      </SheetHeader>
      <form class="grid gap-3.5 overflow-y-auto px-4 py-4" novalidate @submit.prevent="submit">
        <OrganismsFarmRegisterBank v-model="form" :errors="errors" />

        <p v-if="expired" role="alert" class="text-[13px] text-live">
          Sesi peternak berakhir.
          <NuxtLink :to="ROUTES.login" class="font-semibold underline">Masuk ulang</NuxtLink>.
        </p>
        <p v-else-if="failure" role="alert" class="text-[13px] text-live">{{ failure }}</p>

        <div class="flex gap-2 border-t border-border pt-4">
          <Button type="button" variant="outline" class="h-11 flex-1 rounded-full" :disabled="saving" @click="open = false">
            Batal
          </Button>
          <Button type="submit" class="h-11 flex-1 rounded-full" :disabled="saving">
            {{ saving ? 'Menyimpan...' : 'Simpan perubahan' }}
          </Button>
        </div>
      </form>
    </SheetContent>
  </Sheet>
</template>
