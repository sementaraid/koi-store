<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Checkbox } from '@sementaraid/vue/checkbox'
import type { AddressErrors, AddressInput, AddressRecord } from '~/utils/address'

const props = defineProps<{
  address: AddressRecord | null
  save: (input: AddressInput) => Promise<string | null>
}>()
const emit = defineEmits<{ saved: []; cancel: [] }>()

const form = reactive<AddressInput>(props.address ? addressToInput(props.address) : emptyAddress())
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
  emit('saved')
}
</script>

<template>
  <form class="grid gap-3.5 overflow-y-auto px-4 py-4" novalidate @submit.prevent="submit">
    <MoleculesAddressLabelField v-model="form.name" :error="errors.name" />
    <MoleculesFormField
      id="address-full-name"
      v-model="form.fullName"
      label="Nama penerima"
      autocomplete="name"
      :error="errors.fullName"
      @blur="touched.add('fullName')"
    />
    <MoleculesFormField
      id="address-phone"
      v-model="form.phone"
      label="No. HP"
      prefix="+62"
      type="tel"
      inputmode="tel"
      autocomplete="tel-national"
      placeholder="812 1111 0001"
      :error="errors.phone"
      @blur="touched.add('phone')"
    />
    <MoleculesFormField
      id="address-line"
      v-model="form.address1"
      label="Alamat lengkap"
      autocomplete="street-address"
      placeholder="Nama jalan, nomor rumah, RT/RW"
      :error="errors.address1"
      @blur="touched.add('address1')"
    />
    <div class="grid grid-cols-2 gap-3">
      <MoleculesFormField
        id="address-city"
        v-model="form.city"
        label="Kota"
        autocomplete="address-level2"
        :error="errors.city"
        @blur="touched.add('city')"
      />
      <MoleculesFormField
        id="address-province"
        v-model="form.province"
        label="Provinsi"
        autocomplete="address-level1"
        :error="errors.province"
        @blur="touched.add('province')"
      />
    </div>
    <MoleculesFormField
      id="address-postal"
      v-model="form.postalCode"
      label="Kode pos"
      inputmode="numeric"
      autocomplete="postal-code"
      :error="errors.postalCode"
      @blur="touched.add('postalCode')"
    />
    <MoleculesFormField
      id="address-note"
      v-model="form.address2"
      label="Catatan kurir (opsional)"
      placeholder="Contoh: pagar hijau, dekat masjid"
      :error="errors.address2"
    />

    <label class="flex min-h-11 items-center gap-2.5 text-sm text-subtle-foreground">
      <Checkbox
        id="address-default"
        :model-value="form.isDefault"
        class="size-5 rounded-[6px]"
        @update:model-value="form.isDefault = $event === true"
      />
      Jadikan alamat utama
    </label>

    <p v-if="failure" role="alert" class="text-[13px] text-live">{{ failure }}</p>

    <div class="flex gap-2 border-t border-border pt-4">
      <Button variant="outline" type="button" class="h-11 flex-1 rounded-full" @click="emit('cancel')">Batal</Button>
      <Button type="submit" class="h-11 flex-1 rounded-full" :disabled="saving">
        {{ saving ? 'Menyimpan…' : address ? 'Simpan perubahan' : 'Simpan alamat' }}
      </Button>
    </div>
  </form>
</template>
