<script setup lang="ts">
import type { MyBidRow } from '~/utils/account'
import type { StoreLotDetail } from '~/utils/bidding'

const props = defineProps<{ bids: StoreLotDetail['bids']; myBid: MyBidRow | null | undefined; now: number }>()

const PREVIEW = 4

const expanded = ref(false)
const shown = computed(() => (expanded.value ? props.bids : props.bids.slice(0, PREVIEW)))
</script>

<template>
  <section aria-labelledby="lot-history">
    <div class="mb-2.5 flex items-center justify-between">
      <h2 id="lot-history" class="text-[16.5px] font-bold tracking-[-0.01em] md:text-[15px]">Riwayat bid</h2>
      <button
        v-if="bids.length > PREVIEW"
        type="button"
        class="text-[13px] font-semibold text-primary hover:underline"
        :aria-expanded="expanded"
        @click="expanded = !expanded"
      >
        {{ expanded ? 'Ringkas' : `Semua ${bids.length}` }}
      </button>
    </div>

    <div class="rounded-[14px] border border-border px-3.5 md:rounded-[18px] md:px-5">
      <p v-if="!bids.length" class="py-4 text-[13.5px] text-subtle-foreground">
        Belum ada bid. Jadi yang pertama.
      </p>
      <ol v-else>
        <li
          v-for="bid in shown"
          :key="`${bid.created_at}-${bid.amount}`"
          class="grid grid-cols-[1fr_auto_56px] gap-2 border-b border-border py-2 text-[13px] last:border-0 md:gap-2.5 md:py-[9px] md:text-sm"
        >
          <span class="truncate">
            <b v-if="isOwnBid(bid, myBid)">Anda</b>
            <template v-else>{{ bid.bidder }}</template>
          </span>
          <span class="font-semibold tabular-nums">{{ formatPrice(bid.amount) }}</span>
          <span class="text-right text-[11.5px] text-muted-foreground md:text-[12.5px]">
            {{ formatAgo(bid.created_at, now) }}
          </span>
        </li>
      </ol>
    </div>
  </section>
</template>
