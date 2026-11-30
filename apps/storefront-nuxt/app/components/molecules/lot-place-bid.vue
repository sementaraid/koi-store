<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@sementaraid/vue/dialog'
import type { AcceptedBid, BidFailure, BidStanding } from '~/utils/bidding'

const props = defineProps<{
  inputId: string
  name: string
  caption: string
  thumb?: string
  minimum: number
  step: number
  standing: BidStanding
  accepted: AcceptedBid | null
  balance: number | null
  extendMinutes: number
  disconnected: boolean
  inlineConfirm?: boolean
  submit: (amount: number) => Promise<BidFailure | null>
}>()
const emit = defineEmits<{ done: [] }>()

const selected = ref<number | null>(null)
const typed = ref('')
const confirmAmount = ref<number | null>(null)
const pendingAmount = ref<number | null>(null)
const failure = ref<BidFailure | null>(null)

const pending = computed(() => pendingAmount.value !== null)
const locked = computed(() => pending.value || props.disconnected)
const options = computed(() => bidAmountOptions(props.minimum, props.step))
const amount = computed(() => (typed.value ? parseBidInput(typed.value) : (selected.value ?? props.minimum)))
const highest = computed(() => props.standing === 'highest')

const chipActive = (option: number) =>
  !typed.value && (selected.value === option || (selected.value === null && option === props.minimum))

const choose = (option: number) => {
  selected.value = option
  typed.value = ''
  failure.value = null
}

const onTyped = (event: Event) => {
  const input = event.target as HTMLInputElement
  typed.value = formatBidInput(input.value)
  input.value = typed.value
  failure.value = null
}

const keepVisible = (event: FocusEvent) => {
  if (window.innerWidth >= 768) return
  const input = event.target as HTMLElement
  setTimeout(() => input.scrollIntoView({ block: 'center', behavior: 'smooth' }), 300)
}

const send = async (value: number) => {
  if (pending.value) return
  pendingAmount.value = value
  failure.value = null
  confirmAmount.value = null
  const result = await props.submit(value).catch(() => BID_NETWORK_FAILURE)
  pendingAmount.value = null
  failure.value = result
  if (!result) {
    selected.value = null
    typed.value = ''
    emit('done')
  }
}

const label = computed(() => {
  if (pending.value) return 'Mengirim bid…'
  if (props.disconnected) return 'Menunggu koneksi…'
  return amount.value ? `Pasang bid ${formatPrice(amount.value)}` : 'Pasang bid'
})
</script>

<template>
  <div class="grid gap-3">
    <p v-if="pendingAmount !== null" role="status" aria-live="polite" class="text-sm font-semibold">
      Mengirim bid {{ formatPrice(pendingAmount) }}…
    </p>

    <template v-if="highest">
      <MoleculesLotNotice
        v-if="accepted"
        tone="success"
        v-bind="acceptedNotice(accepted.amount)"
      />
      <MoleculesLotNotice v-else tone="success" title="Anda penawar tertinggi." />
      <p v-if="balance !== null" class="text-center text-xs text-muted-foreground">
        Saldo tersedia <b class="font-semibold text-foreground tabular-nums">{{ formatPrice(balance) }}</b>
      </p>
    </template>

    <template v-else-if="inlineConfirm && confirmAmount !== null">
      <MoleculesLotConfirmBid
        :amount="confirmAmount"
        :name
        :caption
        :thumb
        :pending
        :disconnected
        @confirm="send(confirmAmount)"
        @cancel="confirmAmount = null"
      />
    </template>

    <template v-else>
      <MoleculesLotNotice v-if="standing === 'outbid'" tone="warning" v-bind="outbidNotice(minimum)" />

      <div class="flex items-baseline justify-between gap-2 text-sm">
        <span class="font-semibold">Pilih nominal bid</span>
        <span v-if="balance !== null" class="text-muted-foreground">
          Saldo <b class="font-semibold text-foreground tabular-nums">{{ formatPrice(balance) }}</b>
        </span>
      </div>

      <div role="group" aria-label="Pilih nominal bid" class="grid grid-cols-3 gap-2">
        <button
          v-for="option in options"
          :key="option"
          type="button"
          :disabled="locked"
          :aria-pressed="chipActive(option)"
          :aria-label="`Bid ${formatPrice(option)}`"
          class="h-10 rounded-full border text-[13px] font-semibold tabular-nums disabled:opacity-50 md:text-sm"
          :class="chipActive(option) ? 'border-primary bg-brand-soft text-primary' : 'border-border'"
          @click="choose(option)"
        >
          {{ formatCount(option) }}
        </button>
      </div>

      <label :for="inputId" class="text-[13px] text-subtle-foreground">
        Atau ketik nominal (minimal {{ formatPrice(minimum) }})
      </label>
      <div
        class="-mt-1 flex h-[52px] items-center rounded-[14px] border-[1.5px] border-foreground px-4 focus-within:ring-2 focus-within:ring-ring"
      >
        <span class="mr-2 text-sm font-medium text-muted-foreground">Rp</span>
        <input
          :id="inputId"
          :value="typed"
          inputmode="numeric"
          autocomplete="off"
          :placeholder="formatCount(minimum)"
          :disabled="locked"
          class="w-full min-w-0 bg-transparent text-base font-bold outline-none placeholder:text-muted-foreground md:text-xl"
          @input="onTyped"
          @focus="keepVisible"
        />
      </div>

      <p v-if="failure" role="alert" class="text-sm text-live">{{ failure.message }}</p>

      <Button
        class="h-[52px] w-full rounded-full text-base font-bold"
        :disabled="!amount || locked"
        @click="confirmAmount = amount"
      >
        {{ label }}
      </Button>
      <p class="text-[13px] leading-[18px] text-muted-foreground">
        Ada konfirmasi sebelum bid dikirim.
        <template v-if="extendMinutes > 0">
          Bid di {{ extendMinutes }} menit terakhir memperpanjang lot ini {{ extendMinutes }} menit.
        </template>
      </p>

      <Dialog
        v-if="!inlineConfirm"
        :open="confirmAmount !== null"
        @update:open="(open: boolean) => !open && (confirmAmount = null)"
      >
        <DialogContent class="gap-5 rounded-[20px] p-7 sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>Konfirmasi bid</DialogTitle>
            <DialogDescription>Periksa nominal sebelum bid dipasang.</DialogDescription>
          </DialogHeader>
          <MoleculesLotConfirmBid
            v-if="confirmAmount !== null"
            :amount="confirmAmount"
            :name
            :caption
            :thumb
            :pending
            :disconnected
            @confirm="send(confirmAmount)"
            @cancel="confirmAmount = null"
          />
        </DialogContent>
      </Dialog>
    </template>
  </div>
</template>
