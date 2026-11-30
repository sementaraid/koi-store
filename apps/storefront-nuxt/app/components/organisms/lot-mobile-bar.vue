<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@sementaraid/vue/sheet'
import type { StoreLotDetail } from '~/utils/bidding'
import type { LotDetail } from '~/composables/use-lot-detail'

const props = defineProps<{ detail: LotDetail; lot: StoreLotDetail; name: string; priceLabel: string; price: number }>()

const route = useRoute()
const open = ref(false)

const mode = computed(() => props.detail.mode.value)
const remaining = computed(() => Date.parse(props.lot.end_time) - props.detail.now.value)
const action = computed(() => {
  if (mode.value === 'bid') return props.detail.standing.value === 'highest' ? 'Status bid' : 'Pasang bid'
  if (mode.value === 'join') return 'Ikut lelang'
  return null
})
</script>

<template>
  <div
    class="fixed inset-x-0 bottom-[calc(50px+max(env(safe-area-inset-bottom),0.375rem))] z-20 flex items-center gap-3 border-t border-border bg-background px-4 py-2.5 md:hidden"
  >
    <div class="min-w-0">
      <small class="block text-[11px] text-muted-foreground">{{ priceLabel.split(' · ')[0] }}</small>
      <b class="text-[17px] font-extrabold tabular-nums">{{ formatPrice(price) }}</b>
      <p v-if="lotResult(lot) === 'open'" class="text-[11.5px] font-semibold text-live tabular-nums">
        Tutup {{ formatCountdown(remaining) }}
      </p>
    </div>

    <Button v-if="mode === 'guest'" as-child class="ml-auto h-12 rounded-full px-6 text-[15px] font-bold">
      <NuxtLink :to="{ path: ROUTES.login, query: { redirect: route.fullPath } }">Masuk untuk bid</NuxtLink>
    </Button>

    <Sheet v-else-if="action" v-model:open="open">
      <Button class="ml-auto h-12 rounded-full px-6 text-[15px] font-bold" @click="open = true">
        {{ action }}
      </Button>
      <SheetContent side="bottom" class="max-h-[88dvh] gap-0 overflow-y-auto rounded-t-2xl">
        <SheetHeader class="border-b border-border">
          <SheetTitle>{{ mode === 'join' ? 'Ikut lelang' : 'Pasang bid' }}</SheetTitle>
          <SheetDescription>{{ name }}</SheetDescription>
        </SheetHeader>
        <div class="p-4">
          <OrganismsLotBidPanel :detail :lot :name in-sheet @done="open = false" />
        </div>
      </SheetContent>
    </Sheet>
  </div>
</template>
