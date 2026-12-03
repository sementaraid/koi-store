<script setup lang="ts">
const live = useLiveLots()

const liveText = computed(() => {
  const count = live.data.value?.length
  if (count === undefined) return 'Lot sedang dilelang sekarang'
  return count > 0 ? `${count} lot sedang dilelang sekarang` : 'Belum ada lot yang dibuka'
})
const liveShort = computed(() => {
  const count = live.data.value?.length
  if (count === undefined) return 'Lot sedang dilelang'
  return count > 0 ? `${count} lot sedang dilelang` : 'Belum ada lot dibuka'
})
</script>

<template>
  <section class="pt-7 text-center md:pt-14 md:pb-2">
    <span
      class="inline-flex items-center gap-[7px] rounded-full bg-live-soft px-[11px] py-1 text-xs font-semibold text-live md:gap-2 md:px-3 md:py-[5px] md:text-[13px]"
    >
      <IconsPulse />
      <AtomsResponsiveText :text="liveText" :short="liveShort" />
    </span>

    <h1
      class="mt-3.5 mb-2 text-[28px] leading-[1.15] font-extrabold tracking-[-0.03em] text-balance md:mt-[18px] md:mb-2.5 md:text-[44px] md:leading-[1.12] md:tracking-[-0.035em]"
    >
      Temukan koi impian Anda,<br class="hidden md:block" />
      langsung dari breeder<span class="hidden md:inline"> terverifikasi</span>.
    </h1>

    <p class="text-[14.5px] text-subtle-foreground md:text-[17px]">
      <AtomsResponsiveText
        text="Bid dari mana saja. Koi dikirim ke kolam Anda dengan garansi tiba hidup."
        short="Bid dari mana saja, dikirim dengan garansi tiba hidup."
      />
    </p>

    <MoleculesSearchBar suggest class="mt-5 md:mx-auto md:mt-[30px] md:w-[680px]" />

    <ul
      class="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:mt-[22px] md:flex-wrap md:justify-center md:gap-2.5 md:overflow-visible md:px-0"
    >
      <li v-for="variety in KOI_VARIETIES" :key="variety.name">
        <MoleculesVarietyChip
          :name="variety.name"
          :swatch="variety.swatch"
          :to="lotSearchHref(variety.name)"
        />
      </li>
      <li>
        <MoleculesVarietyChip name="Semua varietas" :to="ROUTES.auctions" />
      </li>
    </ul>

    <ul
      class="mt-5 grid grid-cols-2 gap-x-3 gap-y-2 text-left text-[12.5px] text-subtle-foreground md:mt-[26px] md:flex md:justify-center md:gap-7 md:text-[13.5px]"
    >
      <li v-for="mark in TRUST_MARKS" :key="mark.label" class="flex items-center gap-1.5">
        <IconsCheck class="size-[15px] shrink-0 md:size-4" />
        <AtomsResponsiveText :text="mark.label" :short="mark.short" />
      </li>
    </ul>
  </section>
</template>
