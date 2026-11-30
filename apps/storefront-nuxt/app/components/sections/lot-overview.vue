<script setup lang="ts">
import type { StoreLotDetail } from '~/utils/bidding'
import type { LotDetail } from '~/composables/use-lot-detail'

const props = defineProps<{ detail: LotDetail; lot: StoreLotDetail; name: string; priceLabel: string; price: number }>()

const open = computed(() => lotResult(props.lot) === 'open')
const standing = computed(() => props.detail.standing.value)
</script>

<template>
  <div class="pt-4 md:rounded-[18px] md:border md:border-border md:p-[22px] md:pt-[22px]">
    <p class="text-[12.5px] text-muted-foreground md:text-[13px]">
      Lot {{ String(lot.lot_number).padStart(2, '0') }}
      <template v-if="lot.auction.category"> · {{ lot.auction.category.name }}</template>
    </p>
    <h1 class="mt-0.5 text-[23px] leading-[1.15] font-extrabold tracking-[-0.03em] md:mt-1 md:text-[28px]">
      {{ name }}
    </h1>
    <p v-if="lot.auction.seller" class="mt-1 flex items-center gap-[5px] text-[13px] text-subtle-foreground md:mt-1.5 md:text-sm">
      <NuxtLink :to="partnerHref(lot.auction.seller.handle)" class="hover:text-foreground hover:underline">
        {{ lot.auction.seller.name }}
      </NuxtLink>
      <IconsVerified class="size-[13px] md:size-3.5" />
      <template v-if="lot.age || lot.sex">· {{ [lot.age, lot.sex].filter(Boolean).join(' · ') }}</template>
    </p>

    <MoleculesLotCountdown
      v-if="open"
      :end-time="lot.end_time"
      :now="detail.now.value"
      :approximate="detail.disconnected.value"
      class="mt-3.5 md:mt-[18px]"
    />

    <div class="mt-3.5 flex items-end justify-between gap-3 border-t border-border pt-3.5 md:mt-[18px] md:pt-4">
      <div class="min-w-0">
        <small class="block text-[11.5px] text-muted-foreground md:text-[12.5px]">{{ priceLabel }}</small>
        <span class="text-2xl font-extrabold tracking-[-0.02em] tabular-nums md:text-[30px]">{{ formatPrice(price) }}</span>
      </div>
      <div v-if="open" class="shrink-0 text-right text-[11.5px] text-muted-foreground md:text-[12.5px]">
        Harga buka
        <b class="block text-[13px] text-subtle-foreground md:text-sm">{{ formatPrice(lot.ob) }}</b>
      </div>
    </div>

    <div class="mt-2.5 grid gap-2 md:mt-3">
      <MoleculesLotNotice v-if="detail.extension.value" tone="info" v-bind="detail.extension.value" />
      <MoleculesLotNotice
        v-if="detail.disconnected.value"
        tone="warning"
        title="Koneksi terputus."
        text="Harga dan waktu belum diperbarui. Kami terus mencoba."
      />
      <div class="md:hidden">
        <MoleculesLotNotice v-if="standing === 'highest'" tone="success" title="Anda penawar tertinggi." />
        <MoleculesLotNotice
          v-else-if="standing === 'outbid' && open"
          tone="warning"
          v-bind="outbidNotice(detail.minimum.value)"
        />
      </div>
    </div>

    <p v-if="open" class="mt-3 text-[12.5px] text-muted-foreground md:hidden">
      Kelipatan {{ formatPrice(lot.kb) }}
    </p>

    <OrganismsLotBidPanel :detail :lot :name class="mt-4 hidden md:grid" />
  </div>
</template>
