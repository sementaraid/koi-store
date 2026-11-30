<script setup lang="ts">
import type { StoreLotDetail } from '~/utils/bidding'

const props = defineProps<{ lot: StoreLotDetail; name: string }>()

const track = ref<HTMLElement | null>(null)
const active = ref(0)
const zoomOpen = ref(false)

const photos = computed(() => props.lot.photos)
const result = computed(() => lotResult(props.lot))
const number = computed(() => `Lot ${String(props.lot.lot_number).padStart(2, '0')}`)

const show = (index: number, smooth = true) => {
  const el = track.value
  if (!el) return
  el.scrollTo({ left: index * el.clientWidth, behavior: smooth ? 'smooth' : 'instant' })
}

const step = (delta: number) => show((active.value + delta + photos.value.length) % photos.value.length)

const onScroll = () => {
  const el = track.value
  if (el) active.value = Math.round(el.scrollLeft / el.clientWidth)
}

const zoom = (index: number) => {
  active.value = index
  zoomOpen.value = true
}

watch(active, (index) => {
  if (zoomOpen.value) show(index, false)
})
</script>

<template>
  <div>
    <div class="relative -mx-4 overflow-hidden bg-pond md:mx-0 md:rounded-[18px]">
      <div
        v-if="photos.length"
        ref="track"
        class="no-scrollbar flex aspect-square snap-x snap-mandatory overflow-x-auto md:aspect-[4/3]"
        tabindex="0"
        aria-label="Foto lot, geser untuk melihat foto lain"
        @scroll.passive="onScroll"
      >
        <button
          v-for="(photo, index) in photos"
          :key="photo"
          type="button"
          class="size-full shrink-0 snap-center cursor-zoom-in"
          :aria-label="`Perbesar foto ${index + 1}`"
          @click="zoom(index)"
        >
          <img
            :src="photo"
            :alt="`${name}, foto ${index + 1}`"
            :loading="index === 0 ? 'eager' : 'lazy'"
            class="size-full object-cover"
          />
        </button>
      </div>
      <div v-else class="aspect-square md:aspect-[4/3]">
        <AtomsKoiThumb :alt="name" />
      </div>

      <div class="pointer-events-none absolute top-3 left-3 flex gap-1.5 md:top-3.5 md:left-3.5">
        <span
          v-if="result === 'open'"
          class="flex items-center gap-1 rounded-md bg-live px-2 py-0.5 text-[11px] font-bold text-white md:text-xs"
        >
          <IconsPulse />
          LIVE
        </span>
        <span v-else class="rounded-md bg-foreground/80 px-2 py-0.5 text-[11px] font-bold text-white md:text-xs">
          {{ LOT_RESULT_LABELS[result] }}
        </span>
        <span class="rounded-md bg-foreground/70 px-2 py-0.5 text-[11px] font-bold text-white md:text-xs">
          {{ number }}
        </span>
      </div>

      <button
        v-if="photos.length"
        type="button"
        aria-label="Perbesar foto"
        class="absolute top-2 right-2 grid size-11 place-items-center rounded-full bg-white/95 text-foreground shadow-sm hover:text-primary md:top-3 md:right-3"
        @click="zoom(active)"
      >
        <IconsZoom class="size-4" />
      </button>

      <template v-if="photos.length > 1">
        <button
          type="button"
          aria-label="Foto sebelumnya"
          class="absolute top-1/2 left-3 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-foreground shadow-sm hover:text-primary md:grid"
          @click="step(-1)"
        >
          <IconsChevronDown class="size-5 rotate-90" />
        </button>
        <button
          type="button"
          aria-label="Foto berikutnya"
          class="absolute top-1/2 right-3 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-foreground shadow-sm hover:text-primary md:grid"
          @click="step(1)"
        >
          <IconsChevronDown class="size-5 -rotate-90" />
        </button>
        <span
          class="pointer-events-none absolute right-3 bottom-3 rounded-md bg-foreground/70 px-2 py-0.5 text-[11.5px] text-white tabular-nums md:text-[12.5px]"
        >
          {{ active + 1 }} / {{ photos.length }}
        </span>
      </template>
    </div>

    <div
      v-if="photos.length > 1 || lot.video_url"
      class="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto p-0.5 md:mt-3 md:gap-2.5"
    >
      <button
        v-for="(photo, index) in photos"
        :key="photo"
        type="button"
        :aria-label="`Lihat foto ${index + 1}`"
        :aria-current="index === active"
        class="size-[60px] shrink-0 overflow-hidden rounded-[10px] bg-pond outline-offset-2 md:size-[84px] md:rounded-xl"
        :class="index === active ? 'outline-2 outline-primary' : 'opacity-80 hover:opacity-100'"
        @click="show(index)"
      >
        <img :src="photo" alt="" loading="lazy" class="size-full object-cover" />
      </button>
      <a
        v-if="lot.video_url"
        :href="lot.video_url"
        target="_blank"
        rel="noopener noreferrer"
        class="grid size-[60px] shrink-0 place-items-center rounded-[10px] bg-surface-soft text-[10.5px] font-bold text-subtle-foreground hover:text-primary md:size-[84px] md:rounded-xl md:text-xs"
      >
        <span class="flex flex-col items-center gap-1">
          <IconsPlay class="size-4" />
          Video
        </span>
      </a>
    </div>

    <MoleculesLotLightbox v-if="photos.length" v-model:open="zoomOpen" v-model:index="active" :photos :name />
  </div>
</template>
