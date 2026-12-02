<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@sementaraid/vue/dialog'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@sementaraid/vue/sheet'
import type { WonLotRow } from '~/utils/account'

const props = defineProps<{ lot: WonLotRow; number?: number | null }>()
const emit = defineEmits<{ done: [] }>()
const open = defineModel<boolean>('open', { required: true })

const desktop = ref(false)
onMounted(() => {
  const query = window.matchMedia('(min-width: 768px)')
  desktop.value = query.matches
  query.addEventListener('change', (event) => (desktop.value = event.matches))
})

const title = computed(() => `Nilai ${props.lot.seller.name}`)
const subtitle = computed(() => {
  const base = wonLotTitle(props.lot)
  return props.number ? `${base} · ${bidLotNumberLabel(props.number)}` : base
})
const thumb = computed(() => props.lot.product.thumbnail ?? undefined)

const done = () => {
  open.value = false
  emit('done')
}
</script>

<template>
  <Dialog v-if="desktop" v-model:open="open">
    <DialogContent class="gap-5 rounded-[20px] p-6 sm:max-w-[480px]">
      <DialogHeader class="flex-row items-start gap-3 pr-8">
        <span class="size-[54px] shrink-0 overflow-hidden rounded-xl bg-pond">
          <AtomsKoiThumb :src="thumb" :alt="subtitle" />
        </span>
        <div class="min-w-0">
          <DialogTitle>{{ title }}</DialogTitle>
          <DialogDescription>
            {{ subtitle }}. Penilaian ini hanya bisa dikirim sekali untuk lot ini.
          </DialogDescription>
        </div>
      </DialogHeader>

      <MoleculesLotRatingForm :lot compact @done="done">
        <template #cancel>
          <Button type="button" variant="outline" class="h-11 rounded-full px-4 text-sm font-semibold" @click="open = false">
            Nanti saja
          </Button>
        </template>
      </MoleculesLotRatingForm>

      <p class="text-[11.5px] text-muted-foreground">Ulasan tampil di halaman farm dengan nama depan Anda.</p>
    </DialogContent>
  </Dialog>

  <Sheet v-else v-model:open="open">
    <SheetContent side="bottom" class="max-h-[92dvh] gap-0 rounded-t-2xl pb-7">
      <SheetHeader class="px-4 pt-4">
        <SheetTitle>{{ title }}</SheetTitle>
        <SheetDescription>
          {{ subtitle }}. Penilaian ini hanya bisa dikirim sekali untuk lot ini.
        </SheetDescription>
      </SheetHeader>
      <div class="grid gap-3 px-4">
        <MoleculesLotRatingForm :lot compact @done="done">
          <template #cancel>
            <Button type="button" variant="outline" class="h-11 rounded-full px-4 text-sm font-semibold" @click="open = false">
              Nanti saja
            </Button>
          </template>
        </MoleculesLotRatingForm>
        <p class="text-[11.5px] text-muted-foreground">Ulasan tampil di halaman farm dengan nama depan Anda.</p>
      </div>
    </SheetContent>
  </Sheet>
</template>
