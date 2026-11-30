<script setup lang="ts">
import type { HomePartner } from '~/utils/home-data'

const props = withDefaults(defineProps<{ partner: HomePartner; liveLots?: number }>(), {
  liveLots: 0,
})

const initials = computed(() => initialsOf(props.partner.name))
</script>

<template>
  <NuxtLink
    :to="partnerHref(partner.handle)"
    class="flex h-full flex-col gap-3 rounded-2xl border border-border p-4 transition-colors hover:border-primary/40 hover:bg-surface-soft/60"
  >
    <div class="flex items-center gap-3">
      <span
        class="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-brand-soft text-sm font-bold text-primary"
      >
        <AtomsKoiThumb
          v-if="partner.logo"
          :src="partner.logo"
          :alt="partner.name"
          class="size-full"
        />
        <span v-else aria-hidden="true">{{ initials }}</span>
      </span>

      <div class="min-w-0 flex-1">
        <p class="flex items-center gap-1 text-sm font-bold md:text-[15px]">
          <span class="truncate">{{ partner.name }}</span>
          <IconsVerified class="size-3.5 shrink-0" />
        </p>
        <p class="truncate text-xs text-muted-foreground md:text-[13px]">
          {{ partner.location ?? 'Lokasi belum diisi' }}
        </p>
      </div>

      <div
        v-if="partner.rating !== null"
        class="flex shrink-0 flex-col items-end text-xs text-subtle-foreground md:text-[13px]"
      >
        <span class="font-semibold text-foreground">
          <span class="text-rating" aria-hidden="true">★</span>
          {{ formatRating(partner.rating) }}
        </span>
        <span class="text-muted-foreground">{{ partner.ratingCount }} ulasan</span>
      </div>
      <span v-else class="shrink-0 text-xs text-muted-foreground">Belum ada ulasan</span>
    </div>

    <p class="line-clamp-2 text-xs leading-relaxed text-subtle-foreground md:text-[13px]">
      {{ partner.speciality ?? 'Spesialisasi belum diisi.' }}
    </p>

    <div class="mt-auto flex items-center justify-between gap-2 text-[13px]">
      <span class="font-semibold text-primary">Lihat farm →</span>
      <span v-if="liveLots" class="inline-flex items-center gap-1.5 font-semibold text-live">
        <IconsPulse />
        {{ liveLots }} lot live
      </span>
    </div>
  </NuxtLink>
</template>
