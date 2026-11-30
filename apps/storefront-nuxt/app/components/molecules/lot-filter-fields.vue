<script setup lang="ts">
import { Checkbox } from '@sementaraid/vue/checkbox'
import { Slider } from '@sementaraid/vue/slider'
import { Switch } from '@sementaraid/vue/switch'
import type { LotFacets, LotFilterState, PriceRange } from '~/utils/auction-filters'

const props = defineProps<{ state: LotFilterState; facets: LotFacets }>()
const emit = defineEmits<{ 'update:state': [state: LotFilterState] }>()

const PRICE_STEP = 500_000
const LIST_LIMIT = 6

const expanded = ref({ varieties: false, breeders: false })

const shown = (key: 'varieties' | 'breeders') =>
  expanded.value[key] ? props.facets[key] : props.facets[key].slice(0, LIST_LIMIT)

const hiddenCount = (key: 'varieties' | 'breeders') =>
  Math.max(0, props.facets[key].length - LIST_LIMIT)

const price = computed<PriceRange>(() => props.state.price ?? [0, props.facets.priceCeiling])

const patch = (next: Partial<LotFilterState>) => emit('update:state', { ...props.state, ...next })

type ListKey = 'varieties' | 'breeders' | 'sizes' | 'ages'
type ToggleKey = 'endsToday' | 'noBids' | 'hasVideo'

const has = (key: ListKey, value: string) => props.state[key].includes(value)

const toggle = (key: ListKey, value: string) => {
  const next = { ...props.state }
  next[key] = toggleValue(next[key], value)
  emit('update:state', next)
}

const setToggle = (key: ToggleKey, value: boolean) => {
  const next = { ...props.state }
  next[key] = value
  emit('update:state', next)
}

const setPrice = (range?: number[]) => {
  if (!range) return
  const [min = 0, max = props.facets.priceCeiling] = range
  patch({ price: min === 0 && max === props.facets.priceCeiling ? null : [min, max] })
}

const resetVarieties = () => patch({ varieties: [] })

const sectionTitle = 'mb-2.5 text-sm font-bold'
const section = 'border-b border-border py-[18px] first:pt-0 last:border-0'
const row = 'flex items-center gap-2.5 py-[5px] text-sm text-muted-foreground'
const count = 'ml-auto text-xs text-muted-foreground'
const swatch = 'size-3.5 shrink-0 rounded-full border border-black/10 bg-surface-soft'
const more = 'mt-1 text-[13px] font-semibold text-primary'
</script>

<template>
  <div class="text-sm">
    <section :class="section">
      <h3 :class="[sectionTitle, 'flex items-center justify-between']">
        Varietas
        <button
          v-if="state.varieties.length"
          type="button"
          class="text-xs font-semibold text-primary"
          @click="resetVarieties"
        >
          Reset
        </button>
      </h3>
      <label v-for="option in shown('varieties')" :key="option.value" class="cursor-pointer" :class="row">
        <Checkbox
          :model-value="has('varieties', option.value)"
          class="size-[18px] rounded-[5px]"
          @update:model-value="toggle('varieties', option.value)"
        />
        <span :class="swatch" :style="{ background: option.swatch }" />
        <span :class="has('varieties', option.value) ? 'font-medium text-foreground' : undefined">
          {{ option.label }}
        </span>
        <span :class="count">{{ option.count }}</span>
      </label>
      <button
        v-if="hiddenCount('varieties')"
        type="button"
        :class="more"
        @click="expanded.varieties = !expanded.varieties"
      >
        {{ expanded.varieties ? 'Tampilkan lebih sedikit' : `+ ${hiddenCount('varieties')} varietas lain` }}
      </button>
      <p v-if="!facets.varieties.length" class="text-xs text-muted-foreground">
        Belum ada lot dengan data varietas.
      </p>
    </section>

    <section :class="section">
      <h3 :class="sectionTitle">Harga saat ini</h3>
      <Slider
        :model-value="price"
        :min="0"
        :max="facets.priceCeiling"
        :step="PRICE_STEP"
        :min-steps-between-thumbs="1"
        class="mx-1.5 my-4"
        @update:model-value="setPrice"
      />
      <div class="flex gap-2 text-[13px] text-subtle-foreground">
        <span class="flex-1 rounded-lg border border-border px-2.5 py-1.5">
          {{ formatShortPrice(price[0]) }}
        </span>
        <span class="flex-1 rounded-lg border border-border px-2.5 py-1.5">
          {{ formatShortPrice(price[1]) }}
        </span>
      </div>
    </section>

    <section :class="section">
      <h3 :class="sectionTitle">Ukuran</h3>
      <div class="flex flex-wrap gap-1.5">
        <AtomsFilterChip
          v-for="band in SIZE_BANDS"
          :key="band.id"
          :active="has('sizes', band.id)"
          @click="toggle('sizes', band.id)"
        >
          {{ band.label }}
        </AtomsFilterChip>
      </div>
    </section>

    <section :class="section">
      <h3 :class="sectionTitle">Umur</h3>
      <div class="flex flex-wrap gap-1.5">
        <AtomsFilterChip
          v-for="band in AGE_BANDS"
          :key="band.id"
          :active="has('ages', band.id)"
          @click="toggle('ages', band.id)"
        >
          {{ band.label }}
        </AtomsFilterChip>
      </div>
    </section>

    <section :class="section">
      <h3 :class="sectionTitle">Breeder</h3>
      <label v-for="option in shown('breeders')" :key="option.value" class="cursor-pointer" :class="row">
        <Checkbox
          :model-value="has('breeders', option.value)"
          class="size-[18px] rounded-[5px]"
          @update:model-value="toggle('breeders', option.value)"
        />
        <span class="min-w-0 truncate" :class="has('breeders', option.value) ? 'font-medium text-foreground' : undefined">
          {{ option.label }}
        </span>
        <span :class="count">{{ option.count }}</span>
      </label>
      <button
        v-if="hiddenCount('breeders')"
        type="button"
        :class="more"
        @click="expanded.breeders = !expanded.breeders"
      >
        {{ expanded.breeders ? 'Tampilkan lebih sedikit' : `+ ${hiddenCount('breeders')} breeder lain` }}
      </button>
    </section>

    <section :class="section">
      <h3 :class="sectionTitle">Lainnya</h3>
      <label v-for="toggleItem in FILTER_TOGGLES" :key="toggleItem.key" class="cursor-pointer" :class="row">
        <span class="flex-1">{{ toggleItem.label }}</span>
        <Switch
          :model-value="state[toggleItem.key]"
          @update:model-value="setToggle(toggleItem.key, $event)"
        />
      </label>
    </section>
  </div>
</template>
