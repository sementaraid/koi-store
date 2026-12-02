<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { auctionActionError } from '~/utils/auction-form'
import { useFarmAuction } from '~/composables/use-farm-auction'

const ALLOWED_HOSTS = ['youtube.com', 'youtu.be', 'instagram.com']

// Same rule as the backend (D-061): https only, YouTube or Instagram, and a
// path to follow. A bare host carries no stream.
const isLiveStreamUrl = (value: string) => {
  let url: URL
  try {
    url = new URL(value)
  } catch {
    return false
  }
  if (url.protocol !== 'https:') return false
  const host = url.hostname.toLowerCase().replace(/^(www\.|m\.)/, '')
  if (!ALLOWED_HOSTS.includes(host)) return false
  return url.pathname.length > 1
}

const props = defineProps<{
  auctionId: string
  sellerId: string
  url: string | null
}>()
const emit = defineEmits<{ saved: [url: string | null] }>()

const sellerId = computed<string | null>(() => props.sellerId || null)
const api = useFarmAuction(sellerId)

const input = ref(props.url ?? '')
const busy = ref<'save' | 'clear' | null>(null)
const fieldError = ref('')
const actionError = ref('')

watch(
  () => props.url,
  (value) => {
    input.value = value ?? ''
  },
)

const validate = (value: string) => {
  if (!value) return 'Masukkan tautan siaran.'
  if (value.length > 2048) return 'Tautan maksimal 2048 karakter.'
  return isLiveStreamUrl(value) ? '' : 'Tautan harus dari YouTube atau Instagram (https).'
}

const save = async () => {
  if (busy.value) return
  const value = input.value.trim()
  const error = validate(value)
  fieldError.value = error
  if (error) return

  actionError.value = ''
  busy.value = 'save'
  try {
    const auction = await api.setLiveLink(props.auctionId, value)
    emit('saved', auction.live_stream_url ?? null)
  } catch (cause) {
    actionError.value = auctionActionError(cause, 'Gagal menyimpan tautan siaran. Coba lagi.').message
  } finally {
    busy.value = null
  }
}

const clear = async () => {
  if (busy.value) return
  fieldError.value = ''
  actionError.value = ''
  busy.value = 'clear'
  try {
    const auction = await api.setLiveLink(props.auctionId, null)
    input.value = ''
    emit('saved', auction.live_stream_url ?? null)
  } catch (cause) {
    actionError.value = auctionActionError(cause, 'Gagal menghapus tautan siaran. Coba lagi.').message
  } finally {
    busy.value = null
  }
}
</script>

<template>
  <section aria-labelledby="live-link-title" class="grid gap-3 rounded-2xl border border-border p-4">
    <div>
      <h2 id="live-link-title" class="text-base font-bold">Siaran langsung</h2>
      <p class="mt-1 text-sm text-subtle-foreground">
        Tautan YouTube atau Instagram, tampil di halaman lelang.
      </p>
    </div>

    <a
      v-if="url"
      :href="url"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex min-h-11 items-center break-all text-sm font-semibold text-primary underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {{ url }}
    </a>
    <p v-else class="text-sm text-subtle-foreground">Belum ada tautan.</p>

    <form class="grid gap-3" novalidate @submit.prevent="save">
      <MoleculesFormField
        id="live-stream-url"
        v-model="input"
        label="Tautan siaran"
        type="url"
        inputmode="url"
        placeholder="https://www.youtube.com/live/…"
        :error="fieldError || undefined"
        :disabled="busy !== null"
      />
      <p v-if="actionError" role="alert" class="text-sm text-live">{{ actionError }}</p>
      <div class="flex flex-wrap gap-2">
        <Button type="submit" class="h-11 rounded-full px-4 text-sm font-semibold" :disabled="busy !== null">
          {{ busy === 'save' ? 'Menyimpan…' : 'Simpan tautan' }}
        </Button>
        <Button
          v-if="url"
          type="button"
          variant="outline"
          class="h-11 rounded-full px-4 text-sm font-semibold"
          :disabled="busy !== null"
          @click="clear"
        >
          {{ busy === 'clear' ? 'Menghapus…' : 'Hapus tautan' }}
        </Button>
      </div>
    </form>
  </section>
</template>
