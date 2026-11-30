<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Skeleton } from '@sementaraid/vue/skeleton'
import type { JoinFailure, StoreLotDetail } from '~/utils/bidding'
import type { LotDetail } from '~/composables/use-lot-detail'

const props = defineProps<{ detail: LotDetail; lot: StoreLotDetail; name: string; inSheet?: boolean }>()
const emit = defineEmits<{ done: [] }>()

const route = useRoute()

const joining = ref(false)
const joinFailure = ref<JoinFailure | null>(null)

const mode = computed(() => props.detail.mode.value)
const viewer = computed(() => props.detail.viewer.data.value)
const fee = computed(() => viewer.value?.fee ?? props.lot.auction.join_fee)
const balance = computed(() => viewer.value?.balance ?? null)
const shortfall = computed(() => (balance.value === null ? 0 : Math.max(fee.value - balance.value, 0)))
const position = computed(() => viewer.value?.myBid?.position)
const caption = computed(() =>
  [`Lot ${String(props.lot.lot_number).padStart(2, '0')}`, props.lot.auction.seller?.name].filter(Boolean).join(' · '),
)
const loginHref = computed(() => ({ path: ROUTES.login, query: { redirect: route.fullPath } }))

const join = async () => {
  if (joining.value) return
  joining.value = true
  joinFailure.value = null
  joinFailure.value = await props.detail.join()
  joining.value = false
}
</script>

<template>
  <div class="grid gap-3">
    <template v-if="mode === 'closed'">
      <MoleculesLotNotice v-if="position === 'won'" tone="success" title="Anda memenangkan lot ini." />
      <MoleculesLotNotice
        v-else-if="position === 'lost'"
        tone="info"
        title="Lot ini dimenangkan penawar lain."
      />
      <p v-else class="text-center text-[13px] text-muted-foreground">Lelang lot ini sudah selesai.</p>
    </template>

    <p v-else-if="mode === 'ending'" role="status" class="text-center text-[13px] text-muted-foreground">
      Waktu habis. Hasil lot sedang diproses.
    </p>

    <p v-else-if="mode === 'unavailable'" class="text-center text-[13px] text-muted-foreground">
      Lot ini sedang tidak menerima bid.
    </p>

    <div v-else-if="mode === 'loading'" aria-busy="true" aria-label="Memuat status akun" class="grid gap-2">
      <Skeleton class="h-10 w-full rounded-full" />
      <Skeleton class="h-[52px] w-full rounded-full" />
    </div>

    <template v-else-if="mode === 'guest'">
      <p class="text-[13.5px] text-subtle-foreground">{{ joinGuestCopy(fee) }}</p>
      <Button as-child class="h-[52px] w-full rounded-full text-base font-bold">
        <NuxtLink :to="loginHref">Masuk untuk ikut lelang</NuxtLink>
      </Button>
    </template>

    <template v-else-if="mode === 'join'">
      <div v-if="fee > 0" class="rounded-xl bg-surface-soft px-3.5 py-3 text-[13.5px]">
        <div class="flex justify-between py-0.5 text-subtle-foreground">
          <span>Biaya ikut lot</span>
          <b class="text-foreground tabular-nums">{{ formatPrice(fee) }}</b>
        </div>
        <div v-if="balance !== null" class="flex justify-between py-0.5 text-subtle-foreground">
          <span>Saldo Anda</span>
          <b class="text-foreground tabular-nums">{{ formatPrice(balance) }}</b>
        </div>
      </div>
      <p v-if="shortfall > 0" role="alert" class="text-sm text-live">
        Saldo kurang {{ formatPrice(shortfall) }}. Isi saldo dulu untuk ikut lot ini.
      </p>
      <p v-if="joinFailure" role="alert" class="text-sm text-live">{{ joinFailure.message }}</p>
      <Button
        class="h-[52px] w-full rounded-full text-base font-bold"
        :disabled="joining || shortfall > 0"
        @click="join"
      >
        {{ joining ? 'Memproses…' : joinConfirmLabel(fee) }}
      </Button>
      <p v-if="fee > 0" class="text-[13px] text-muted-foreground">{{ JOIN_FEE_NOTE }}</p>
    </template>

    <p v-else-if="mode === 'waiting'" class="text-center text-[13px] text-muted-foreground">
      Anda sudah ikut. Bid dibuka saat lelang dimulai.
    </p>

    <MoleculesLotPlaceBid
      v-else
      :input-id="inSheet ? 'lot-bid-amount-sheet' : 'lot-bid-amount'"
      :name
      :caption
      :thumb="lot.photos[0]"
      :minimum="detail.minimum.value"
      :step="lot.kb"
      :standing="detail.standing.value"
      :accepted="detail.accepted.value"
      :balance
      :extend-minutes="lot.auction.extend_window_minutes"
      :disconnected="detail.disconnected.value"
      :inline-confirm="inSheet"
      :submit="detail.placeBid"
      @done="emit('done')"
    />
  </div>
</template>
