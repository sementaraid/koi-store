<script setup lang="ts">
const props = defineProps<{ initial?: string; suggest?: boolean }>()

const LIMIT = 5

const id = useId()
const query = ref(props.initial ?? '')
const open = ref(false)
const active = ref(-1)

watch(
  () => props.initial,
  (value) => {
    query.value = value ?? ''
  },
)

const live = props.suggest ? useLiveLots({ immediate: false }) : null
const now = useNow()

const term = computed(() => query.value.trim())
const matches = computed(() => (live && term.value ? searchLots(live.data.value ?? [], term.value) : []))
const shown = computed(() => matches.value.slice(0, LIMIT))
const loading = computed(() => live?.status.value === 'idle' || live?.status.value === 'pending')
const expanded = computed(() => Boolean(props.suggest && open.value && term.value))
const optionCount = computed(() => shown.value.length + 1)
const optionId = (index: number) => `${id}-option-${index}`

const load = () => {
  if (live && live.status.value === 'idle') live.execute()
}

const onInput = () => {
  open.value = true
  active.value = -1
  load()
}

const move = (step: number) => {
  if (!expanded.value) {
    open.value = true
    return
  }
  active.value = (active.value + step + optionCount.value) % optionCount.value
}

const close = () => {
  open.value = false
  active.value = -1
}

const submit = () => {
  const lot = expanded.value && active.value >= 0 ? shown.value[active.value] : undefined
  close()
  return navigateTo(lot ? lotHref(lot.id) : lotSearchHref(query.value))
}

const onBlur = (event: FocusEvent) => {
  const next = event.relatedTarget as Node | null
  if (!next || !(event.currentTarget as HTMLElement).contains(next)) close()
}
</script>

<template>
  <div class="relative md:max-w-full" @focusout="onBlur">
    <form
      role="search"
      class="flex h-[50px] items-center gap-2.5 rounded-full border border-border bg-background pr-1.5 pl-4 shadow-[0_1px_6px_rgb(32_33_36/0.08)] focus-within:ring-2 focus-within:ring-ring/40 md:h-14 md:gap-3 md:pr-2 md:pl-[22px]"
      @submit.prevent="submit"
    >
      <IconsSearch class="size-[18px] shrink-0 text-muted-foreground md:size-5" />
      <label :for="`${id}-input`" class="sr-only">Cari koi</label>
      <input
        :id="`${id}-input`"
        v-model="query"
        type="search"
        autocomplete="off"
        enterkeyhint="search"
        placeholder="Cari varietas, ukuran, atau breeder"
        :role="suggest ? 'combobox' : undefined"
        :aria-expanded="suggest ? expanded : undefined"
        :aria-controls="suggest ? `${id}-list` : undefined"
        :aria-autocomplete="suggest ? 'list' : undefined"
        :aria-activedescendant="expanded && active >= 0 ? optionId(active) : undefined"
        class="min-w-0 flex-1 bg-transparent text-[14.5px] text-ellipsis outline-none placeholder:text-muted-foreground md:text-base"
        @input="onInput"
        @focus="load"
        @keydown.down.prevent="move(1)"
        @keydown.up.prevent="move(-1)"
        @keydown.esc="close"
        @keydown.enter.prevent="submit"
      />
      <button
        type="submit"
        class="grid size-[38px] shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90 md:flex md:h-[42px] md:w-auto md:px-[18px] md:text-sm md:font-semibold"
      >
        <IconsSearch class="size-[18px] md:hidden" />
        <span class="sr-only md:not-sr-only">Cari koi</span>
      </button>
    </form>

    <div
      v-if="expanded"
      class="absolute inset-x-0 top-[calc(100%+6px)] z-30 overflow-hidden rounded-2xl border border-border bg-background text-left shadow-[0_8px_24px_rgb(16_24_40/0.12)]"
    >
      <p v-if="loading" role="status" class="px-4 py-3.5 text-[13.5px] text-subtle-foreground">Mencari lot…</p>
      <p v-else-if="live?.status.value === 'error'" role="status" class="px-4 py-3.5 text-[13.5px] text-subtle-foreground">
        Saran belum bisa dimuat. Tekan Enter untuk mencari.
      </p>
      <p v-else-if="!shown.length" role="status" class="px-4 py-3.5 text-[13.5px] text-subtle-foreground">
        Tidak ada lot live yang cocok dengan “{{ term }}”.
      </p>

      <ul :id="`${id}-list`" role="listbox" aria-label="Saran lot">
        <li
          v-for="(lot, index) in shown"
          :id="optionId(index)"
          :key="lot.id"
          role="option"
          :aria-selected="active === index"
        >
          <NuxtLink
            :to="lotHref(lot.id)"
            tabindex="-1"
            class="flex items-center gap-3 px-4 py-2.5 hover:bg-surface-soft"
            :class="active === index ? 'bg-surface-soft' : ''"
            @click="close"
          >
            <span class="size-11 shrink-0 overflow-hidden rounded-[10px] bg-pond">
              <AtomsKoiThumb :src="lot.image" :alt="lotName(lot)" />
            </span>
            <span class="min-w-0 flex-1">
              <span class="block truncate text-sm font-semibold">{{ lotName(lot) }}</span>
              <span class="block truncate text-[12.5px] text-muted-foreground">
                {{ lotNumberLabel(lot) }} · {{ lot.farm }}
              </span>
            </span>
            <span class="shrink-0 text-right">
              <span class="block text-[13.5px] font-bold tabular-nums">{{ formatPrice(lot.price) }}</span>
              <span class="block text-[12px] font-semibold text-live tabular-nums">
                {{ formatCountdown(Date.parse(lot.endTime) - now) }}
              </span>
            </span>
          </NuxtLink>
        </li>
        <li :id="optionId(shown.length)" role="option" :aria-selected="active === shown.length">
          <NuxtLink
            :to="lotSearchHref(term)"
            tabindex="-1"
            class="flex items-center gap-2 border-t border-border px-4 py-3 text-[13.5px] font-semibold text-primary hover:bg-surface-soft"
            :class="active === shown.length ? 'bg-surface-soft' : ''"
            @click="close"
          >
            <IconsSearch class="size-4" />
            {{ matches.length ? `Lihat semua ${matches.length} hasil` : 'Cari di semua lelang' }} untuk “{{ term }}”
          </NuxtLink>
        </li>
      </ul>
    </div>
  </div>
</template>
