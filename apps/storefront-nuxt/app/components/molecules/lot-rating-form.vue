<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import type { WonLotRow } from '~/utils/account'

const props = defineProps<{ lot: WonLotRow }>()
const emit = defineEmits<{ done: [] }>()

const sdk = useSdk()
const stars = ref(0)
const comment = ref('')
const busy = ref(false)
const failure = ref('')

const title = computed(() => props.lot.product.title ?? 'Lot')
const date = computed(() => props.lot.delivered_at ?? props.lot.shipped_at ?? props.lot.paid_at)

const submit = async () => {
  if (busy.value) return
  failure.value = ''
  const invalid = ratingError(stars.value)
  if (invalid) {
    failure.value = invalid
    return
  }

  busy.value = true
  try {
    await sdk.store.wonLots.$id.rating.mutate({
      $id: props.lot.id,
      stars: stars.value,
      comment: comment.value.trim() || null,
    })
    emit('done')
  } catch (error) {
    failure.value = ratingErrorMessage(error, 'Gagal mengirim penilaian. Coba lagi.')
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <article class="min-w-0 rounded-2xl border border-border p-4">
    <div class="flex items-start gap-3">
      <span class="size-[54px] shrink-0 overflow-hidden rounded-xl bg-pond">
        <AtomsKoiThumb :src="lot.product.thumbnail ?? undefined" :alt="title" />
      </span>
      <div class="min-w-0 flex-1">
        <h3 class="truncate text-[15px] font-bold">{{ title }}</h3>
        <p class="truncate text-[12.5px] text-muted-foreground">
          {{ lot.seller.name }}<template v-if="date"> · {{ formatDateTimeShort(date) }}</template>
        </p>
      </div>
    </div>

    <form class="mt-3 grid gap-2.5" novalidate @submit.prevent="submit">
      <MoleculesStarRating v-model="stars" interactive aria-label="Nilai farm" />
      <label class="sr-only" for="rating-comment">Catatan untuk farm (opsional)</label>
      <textarea
        id="rating-comment"
        v-model="comment"
        rows="2"
        maxlength="500"
        placeholder="Cerita singkat soal koi dan farm ini (opsional)"
        class="w-full resize-none rounded-xl border border-border bg-background px-3 py-2.5 text-[13.5px] outline-none placeholder:text-muted-foreground focus:border-primary"
      />
      <p v-if="failure" role="alert" class="text-[12.5px] text-live">{{ failure }}</p>
      <Button
        type="submit"
        class="h-[44px] w-full rounded-full text-sm font-semibold md:ml-auto md:flex md:h-9 md:w-auto md:px-4"
        :disabled="busy"
      >
        {{ busy ? 'Mengirim…' : 'Kirim penilaian' }}
      </Button>
    </form>
  </article>
</template>
