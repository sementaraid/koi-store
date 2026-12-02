<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import type { WonLotRow } from '~/utils/account'

const props = defineProps<{ lot: WonLotRow; compact?: boolean }>()
const emit = defineEmits<{ done: [] }>()

const sdk = useSdk()
const stars = ref(0)
const comment = ref('')
const busy = ref(false)
const failure = ref('')

const NOTE_MAX = 300
const RATING_WORDS = ['', 'Buruk', 'Kurang', 'Cukup', 'Bagus', 'Sangat bagus']

const title = computed(() => wonLotTitle(props.lot))
const delivery = computed(() => reviewDeliveryLabel(props.lot))
const commentId = computed(() => `rating-comment-${props.lot.id}`)
const word = computed(() => RATING_WORDS[stars.value] ?? '')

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
      comment: comment.value.trim().slice(0, NOTE_MAX) || null,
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
  <article :class="compact ? 'min-w-0' : 'min-w-0 rounded-2xl border border-border p-4'">
    <div v-if="!compact" class="flex items-start gap-3">
      <span class="size-[54px] shrink-0 overflow-hidden rounded-xl bg-pond">
        <AtomsKoiThumb :src="lot.product.thumbnail ?? undefined" :alt="title" />
      </span>
      <div class="min-w-0 flex-1">
        <p class="truncate text-[12.5px] text-muted-foreground">
          <template v-if="delivery">{{ delivery }} · </template>{{ lot.seller.name }}
        </p>
        <h3 class="truncate text-[15px] font-bold">{{ title }}</h3>
      </div>
    </div>

    <form class="grid" :class="compact ? 'gap-4' : 'mt-3 gap-2.5'" novalidate @submit.prevent="submit">
      <div class="grid gap-1">
        <div class="flex justify-center [&_button]:p-2.5">
          <MoleculesStarRating v-model="stars" interactive aria-label="Nilai farm" />
        </div>
        <p v-if="word" aria-live="polite" class="text-center text-[13.5px] font-semibold text-subtle-foreground">
          {{ word }}
        </p>
      </div>

      <div class="grid gap-1.5">
        <div class="flex items-center justify-between gap-2">
          <label :for="commentId" class="text-[13px] font-semibold">Komentar (opsional)</label>
          <span class="text-[11.5px] tabular-nums text-muted-foreground">{{ comment.length }}/{{ NOTE_MAX }}</span>
        </div>
        <textarea
          :id="commentId"
          v-model="comment"
          rows="3"
          :maxlength="NOTE_MAX"
          placeholder="Ceritakan pengalaman Anda (opsional)"
          class="w-full resize-none rounded-xl border border-border bg-background px-3 py-2.5 text-[13.5px] outline-none placeholder:text-muted-foreground focus:border-primary focus-visible:outline-2 focus-visible:outline-primary"
        />
      </div>

      <p v-if="failure" role="alert" class="text-[12.5px] text-live">{{ failure }}</p>

      <div :class="compact ? 'flex gap-2' : 'flex gap-2 md:justify-end'">
        <slot name="cancel" />
        <Button
          type="submit"
          class="h-11 rounded-full text-sm font-semibold"
          :class="compact ? 'flex-1' : 'flex-1 md:flex-none md:px-4'"
          :disabled="busy"
        >
          {{ busy ? 'Mengirim…' : 'Kirim ulasan' }}
        </Button>
      </div>
    </form>
  </article>
</template>
