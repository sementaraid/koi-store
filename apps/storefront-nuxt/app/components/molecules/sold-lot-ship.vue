<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'

const props = defineProps<{ lotId: string; deliveryMethod: string; ship: (tracking?: string) => Promise<unknown> }>()
const emit = defineEmits<{ done: [] }>()

const editing = ref(false)
const tracking = ref('')
const error = ref('')
const confirming = ref(false)
const busy = ref(false)
const failure = ref<string | null>(null)
const parsed = ref<string | undefined>()

const required = computed(() => trackingRequired(props.deliveryMethod))

const submit = () => {
  const result = parseTrackingNumber(tracking.value, props.deliveryMethod)
  if ('error' in result) {
    error.value = result.error ?? ''
    return
  }
  error.value = ''
  failure.value = null
  parsed.value = result.value
  confirming.value = true
}

const confirm = async () => {
  busy.value = true
  failure.value = null
  try {
    await props.ship(parsed.value)
    confirming.value = false
    editing.value = false
    emit('done')
  } catch (cause) {
    const info = soldActionError(cause, 'Gagal menandai lot dikirim. Coba lagi.')
    failure.value = info.message
    if (info.refresh) emit('done')
  } finally {
    busy.value = false
  }
}

const cancel = () => {
  editing.value = false
  error.value = ''
  tracking.value = ''
}
</script>

<template>
  <Button
    v-if="!editing"
    class="h-[44px] w-full rounded-full text-sm font-semibold md:ml-auto md:flex md:h-9 md:w-auto md:px-4"
    @click="editing = true"
  >
    <IconsTruck class="size-4" />
    Tandai dikirim
  </Button>

  <form v-else class="grid gap-3 rounded-xl border border-border p-3" novalidate @submit.prevent="submit">
    <MoleculesFormField
      :id="`tracking-${lotId}`"
      v-model="tracking"
      :label="required ? 'Nomor resi' : 'Nomor resi (opsional)'"
      :error="error || undefined"
      :hint="required ? 'Wajib diisi untuk pengiriman kurir.' : 'Pengantaran sendiri tidak memerlukan resi.'"
      maxlength="100"
      autocomplete="off"
      :placeholder="required ? 'Contoh: JNE1234567890' : 'Kosongkan bila diantar sendiri'"
    />
    <div class="flex gap-2">
      <Button type="button" variant="outline" class="h-11 flex-1 rounded-full md:h-9 md:flex-none md:px-4" @click="cancel">
        Batal
      </Button>
      <Button type="submit" class="h-11 flex-1 rounded-full md:h-9 md:flex-none md:px-4">Lanjut</Button>
    </div>
  </form>

  <MoleculesConfirmDialog
    v-model:open="confirming"
    title="Tandai lot dikirim?"
    :description="parsed ? `Lot ini ditandai dikirim dengan resi ${parsed}. Pemenang akan melihat resi ini.` : 'Lot ini ditandai dikirim tanpa nomor resi.'"
    confirm-label="Ya, sudah dikirim"
    :busy
    :error="failure"
    @confirm="confirm"
  />
</template>
