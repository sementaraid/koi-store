<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Checkbox } from '@sementaraid/vue/checkbox'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '@sementaraid/vue/sheet'
import type { AddressErrors, AddressInput, AddressRecord } from '~/utils/address'

const props = defineProps<{
  address: AddressRecord | null
  save: (input: AddressInput) => Promise<string | null>
}>()
const emit = defineEmits<{ done: [] }>()

const open = defineModel<boolean>('open', { required: true })

const form = reactive<AddressInput>(emptyAddress())
const submitted = ref(false)
const touched = reactive(new Set<keyof AddressInput>())
const live = computed(() => validateAddress(form))
const errors = computed<AddressErrors>(() =>
  Object.fromEntries(
    Object.entries(live.value).filter(([field]) => submitted.value || touched.has(field as keyof AddressInput)),
  ) as AddressErrors,
)
const failure = ref('')
const saving = ref(false)

watch(open, (value) => {
  if (!value) return
  Object.assign(form, props.address ? addressToInput(props.address) : emptyAddress())
  submitted.value = false
  touched.clear()
  failure.value = ''
})

const submit = async () => {
  if (saving.value) return
  submitted.value = true
  failure.value = ''
  if (Object.keys(live.value).length) return

  saving.value = true
  const error = await props.save({ ...form })
  saving.value = false
  if (error) {
    failure.value = error
    return
  }
  open.value = false
  emit('done')
}
</script>

<template>
  <Sheet v-model:open="open">
    <SheetContent side="bottom" class="max-h-[92dvh] gap-0 rounded-t-2xl md:mx-auto md:max-w-[600px]">
      <SheetHeader class="border-b border-border">
        <SheetTitle>{{ address ? 'Ubah alamat' : 'Tambah alamat' }}</SheetTitle>
        <SheetDescription>Alamat ini dipakai saat koi Anda dikirim.</SheetDescription>
      </SheetHeader>

      <form class="grid gap-3.5 overflow-y-auto px-4 py-4" novalidate @submit.prevent="submit">
        <MoleculesFormField
          id="address-name"
          v-model="form.name"
          label="Nama alamat (opsional)"
          placeholder="Rumah, Kantor…"
          :error="errors.name"
        />
        <div class="grid grid-cols-2 gap-3">
          <MoleculesFormField
            id="address-first-name"
            v-model="form.firstName"
            label="Nama depan"
            autocomplete="given-name"
            :error="errors.firstName"
          />
          <MoleculesFormField
            id="address-last-name"
            v-model="form.lastName"
            label="Nama belakang"
            autocomplete="family-name"
            :error="errors.lastName"
          />
        </div>
        <MoleculesFormField
          id="address-line"
          v-model="form.address1"
          label="Alamat lengkap"
          autocomplete="street-address"
          placeholder="Jalan, nomor rumah, RT/RW"
          :error="errors.address1"
        />
        <div class="grid grid-cols-2 gap-3">
          <MoleculesFormField
            id="address-city"
            v-model="form.city"
            label="Kota"
            autocomplete="address-level2"
            :error="errors.city"
          />
          <MoleculesFormField
            id="address-province"
            v-model="form.province"
            label="Provinsi"
            autocomplete="address-level1"
            :error="errors.province"
          />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <MoleculesFormField
            id="address-postal"
            v-model="form.postalCode"
            label="Kode pos"
            inputmode="numeric"
            autocomplete="postal-code"
            :error="errors.postalCode"
          />
          <MoleculesFormField
            id="address-phone"
            v-model="form.phone"
            label="Telepon"
            type="tel"
            autocomplete="tel"
            :error="errors.phone"
          />
        </div>

        <label class="flex items-start gap-2.5 text-[13px] text-subtle-foreground">
          <Checkbox
            id="address-default"
            :model-value="form.isDefault"
            class="mt-0.5 size-5 rounded-[6px]"
            @update:model-value="form.isDefault = $event === true"
          />
          Jadikan alamat utama untuk pengiriman
        </label>

        <p v-if="failure" role="alert" class="text-[13px] text-live">{{ failure }}</p>

        <SheetFooter class="flex-row border-t border-border pt-4">
          <Button variant="outline" type="button" class="h-11 flex-1 rounded-full" @click="open = false">
            Batal
          </Button>
          <Button type="submit" class="h-11 flex-1 rounded-full" :disabled="saving">
            {{ saving ? 'Menyimpan…' : 'Simpan alamat' }}
          </Button>
        </SheetFooter>
      </form>
    </SheetContent>
  </Sheet>
</template>
