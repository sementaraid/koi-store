<script setup lang="ts">
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@sementaraid/vue/sheet'
import type { AddressInput, AddressRecord } from '~/utils/address'

defineProps<{
  address: AddressRecord | null
  save: (input: AddressInput) => Promise<string | null>
}>()
const emit = defineEmits<{ done: [] }>()

const open = defineModel<boolean>('open', { required: true })

// Bottom sheet on phones, right-hand panel from md up.
const desktop = ref(false)
onMounted(() => {
  const query = window.matchMedia('(min-width: 768px)')
  desktop.value = query.matches
  query.addEventListener('change', (event) => (desktop.value = event.matches))
})
</script>

<template>
  <Sheet v-model:open="open">
    <SheetContent
      :side="desktop ? 'right' : 'bottom'"
      class="max-h-[92dvh] gap-0 rounded-t-2xl md:max-h-none md:w-[460px] md:max-w-[460px] md:rounded-none"
    >
      <SheetHeader class="border-b border-border">
        <SheetTitle>{{ address ? `Ubah alamat${address.address_name ? ` · ${address.address_name}` : ''}` : 'Tambah alamat' }}</SheetTitle>
        <SheetDescription>Alamat ini dipakai saat koi Anda dikirim.</SheetDescription>
      </SheetHeader>
      <MoleculesAddressForm
        :address
        :save
        @saved="(open = false), emit('done')"
        @cancel="open = false"
      />
    </SheetContent>
  </Sheet>
</template>
