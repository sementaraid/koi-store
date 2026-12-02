<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import type { VendorClaim } from '~/utils/sold-lots'

type ClaimAction = 'accept' | 'dispute' | 'resolve'

const props = defineProps<{
  claim: VendorClaim
  decide: (action: ClaimAction) => Promise<unknown>
  video: () => Promise<string>
}>()
const emit = defineEmits<{ done: [] }>()

const status = computed(() => claimStatus(props.claim.status))
const remedy = computed(() => remedyLabel(props.claim.remedy))

const videoUrl = ref<string | null>(null)
const videoBusy = ref(false)
const videoError = ref('')

const loadVideo = async () => {
  videoBusy.value = true
  videoError.value = ''
  try {
    if (videoUrl.value) URL.revokeObjectURL(videoUrl.value)
    videoUrl.value = await props.video()
  } catch (cause) {
    videoError.value = soldActionError(cause, 'Gagal memuat video unboxing.').message
  } finally {
    videoBusy.value = false
  }
}

onBeforeUnmount(() => {
  if (videoUrl.value) URL.revokeObjectURL(videoUrl.value)
})

const action = ref<ClaimAction | null>(null)
const busy = ref(false)
const failure = ref<string | null>(null)

const dialog = computed(() => {
  if (action.value === 'accept') {
    return {
      title: 'Setujui klaim?',
      description:
        props.claim.remedy === 'refund'
          ? 'Klaim disetujui. Admin mengurus pengembalian dana ke pemenang.'
          : 'Klaim disetujui. Siapkan ikan pengganti untuk pemenang.',
      label: 'Setujui',
    }
  }
  if (action.value === 'dispute') {
    return { title: 'Ajukan sengketa?', description: 'Admin akan meninjau klaim ini.', label: 'Ajukan sengketa' }
  }
  const description =
    props.claim.remedy === 'replacement'
      ? 'Pastikan Anda sudah mengirim ikan pengganti. Klaim ditutup dan pemenang diminta mengonfirmasi.'
      : 'Pastikan admin sudah memproses pengembalian dana ke pemenang. Klaim ditutup dan pemenang diminta mengonfirmasi.'
  return {
    title: 'Tandai klaim selesai?',
    description,
    label: 'Tandai selesai',
  }
})

const open = computed({
  get: () => action.value !== null,
  set: (value: boolean) => {
    if (!value) action.value = null
  },
})

const ask = (next: ClaimAction) => {
  failure.value = null
  action.value = next
}

const confirm = async () => {
  if (!action.value) return
  busy.value = true
  failure.value = null
  try {
    await props.decide(action.value)
    action.value = null
    emit('done')
  } catch (cause) {
    const info = soldActionError(cause, 'Gagal memproses klaim. Coba lagi.')
    failure.value = info.message
    if (info.refresh) emit('done')
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section class="mt-3 rounded-xl border border-border bg-surface-soft p-3" aria-label="Klaim DOA">
    <div class="flex flex-wrap items-center gap-2">
      <b class="text-[13.5px]">Klaim DOA</b>
      <span class="rounded-full px-2 py-0.5 text-[11.5px] font-semibold" :class="status.tone">{{ status.label }}</span>
      <span class="text-[12.5px] text-subtle-foreground">{{ remedy }}</span>
    </div>
    <p class="mt-1 text-[12.5px] text-muted-foreground">
      Diajukan {{ formatDateTimeShort(claim.opened_at) }} oleh pemenang
    </p>

    <div v-if="claim.has_video" class="mt-2.5 grid gap-2">
      <video
        v-if="videoUrl"
        :src="videoUrl"
        controls
        class="max-h-80 w-fit max-w-full rounded-lg border border-border bg-black"
      />
      <Button
        variant="outline"
        class="h-11 w-full rounded-full bg-background text-sm font-semibold md:h-9 md:w-auto md:justify-self-start md:px-4"
        :disabled="videoBusy"
        @click="loadVideo"
      >
        <IconsPlay class="size-4" />
        {{ videoBusy ? 'Memuat video…' : videoUrl ? 'Muat ulang video' : 'Lihat video unboxing' }}
      </Button>
      <p v-if="videoError" role="alert" class="text-[12.5px] text-live">{{ videoError }}</p>
    </div>

    <div v-if="claim.status === 'open'" class="mt-2.5 flex gap-2">
      <Button class="h-11 flex-1 rounded-full text-sm font-semibold md:h-9 md:flex-none md:px-4" @click="ask('accept')">
        Setujui klaim
      </Button>
      <Button
        variant="outline"
        class="h-11 flex-1 rounded-full bg-background text-sm font-semibold md:h-9 md:flex-none md:px-4"
        @click="ask('dispute')"
      >
        Ajukan sengketa
      </Button>
    </div>

    <Button
      v-else-if="claim.status === 'approved'"
      class="mt-2.5 h-11 w-full rounded-full text-sm font-semibold md:h-9 md:w-auto md:px-4"
      @click="ask('resolve')"
    >
      Tandai klaim selesai
    </Button>

    <MoleculesConfirmDialog
      v-model:open="open"
      :title="dialog.title"
      :description="dialog.description"
      :confirm-label="dialog.label"
      :busy
      :error="failure"
      @confirm="confirm"
    />
  </section>
</template>
