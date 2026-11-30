<script setup lang="ts">
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@sementaraid/vue/dialog'

const props = defineProps<{ photos: string[]; name: string }>()
const open = defineModel<boolean>('open', { required: true })
const index = defineModel<number>('index', { required: true })

const ZOOM = 2.5

const zoomed = ref(false)
const origin = ref('50% 50%')

const count = computed(() => props.photos.length)

const go = (step: number) => {
  zoomed.value = false
  index.value = (index.value + step + count.value) % count.value
}

const aim = (event: PointerEvent) => {
  const box = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const x = ((event.clientX - box.left) / box.width) * 100
  const y = ((event.clientY - box.top) / box.height) * 100
  origin.value = `${x}% ${y}%`
}

const toggleZoom = (event: PointerEvent) => {
  aim(event)
  zoomed.value = !zoomed.value
}

const onKey = (event: KeyboardEvent) => {
  if (count.value < 2) return
  if (event.key === 'ArrowRight') go(1)
  if (event.key === 'ArrowLeft') go(-1)
}

watch(open, (value) => {
  if (!value) zoomed.value = false
})
</script>

<template>
  <Dialog v-model:open="open">
    <DialogContent
      :show-close-button="false"
      class="flex h-dvh w-screen max-w-none! flex-col gap-0 rounded-none border-0 bg-black/95 p-0 text-white sm:max-w-none!"
      @keydown="onKey"
    >
      <div class="flex items-center gap-3 px-4 py-3">
        <DialogTitle class="min-w-0 flex-1 truncate text-sm font-semibold text-white">{{ name }}</DialogTitle>
        <DialogDescription class="text-sm text-white/70 tabular-nums">
          {{ index + 1 }} / {{ count }}
        </DialogDescription>
        <button
          type="button"
          :aria-pressed="zoomed"
          class="grid size-11 place-items-center rounded-full hover:bg-white/10"
          :aria-label="zoomed ? 'Perkecil foto' : 'Perbesar foto'"
          @click="zoomed = !zoomed"
        >
          <IconsZoom class="size-5" />
        </button>
        <DialogClose class="grid size-11 place-items-center rounded-full hover:bg-white/10" aria-label="Tutup">
          <IconsClose class="size-4" />
        </DialogClose>
      </div>

      <div class="relative min-h-0 flex-1 overflow-hidden">
        <img
          :src="photos[index]"
          :alt="`${name}, foto ${index + 1}`"
          draggable="false"
          class="size-full object-contain transition-transform duration-200 select-none"
          :class="zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'"
          :style="{ transform: zoomed ? `scale(${ZOOM})` : 'none', transformOrigin: origin }"
          @click="toggleZoom"
          @pointermove="zoomed && aim($event)"
        />
        <template v-if="count > 1">
          <button
            type="button"
            aria-label="Foto sebelumnya"
            class="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 hover:bg-white/25"
            @click="go(-1)"
          >
            <IconsChevronDown class="size-5 rotate-90" />
          </button>
          <button
            type="button"
            aria-label="Foto berikutnya"
            class="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 hover:bg-white/25"
            @click="go(1)"
          >
            <IconsChevronDown class="size-5 -rotate-90" />
          </button>
        </template>
      </div>

      <div v-if="count > 1" class="no-scrollbar flex justify-center gap-2 overflow-x-auto px-4 py-3">
        <button
          v-for="(photo, i) in photos"
          :key="photo"
          type="button"
          :aria-label="`Lihat foto ${i + 1}`"
          :aria-current="i === index"
          class="size-14 shrink-0 overflow-hidden rounded-lg outline-offset-2"
          :class="i === index ? 'outline-2 outline-white' : 'opacity-60 hover:opacity-100'"
          @click="index = i; zoomed = false"
        >
          <img :src="photo" alt="" class="size-full object-cover" />
        </button>
      </div>
    </DialogContent>
  </Dialog>
</template>
