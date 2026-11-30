<script setup lang="ts">
const query = ref('')

const submit = () => {
  const q = query.value.trim()
  return navigateTo(catalogHref(q ? { q } : {}))
}
</script>

<template>
  <form
    role="search"
    class="flex h-[50px] items-center gap-2.5 rounded-full border border-border bg-background pr-1.5 pl-4 shadow-[0_1px_6px_rgb(32_33_36/0.08)] focus-within:ring-2 focus-within:ring-ring/40 md:h-14 md:w-[680px] md:max-w-full md:gap-3 md:pr-2 md:pl-[22px]"
    @submit.prevent="submit"
  >
    <IconsSearch class="size-[18px] shrink-0 text-muted-foreground md:size-5" />
    <label for="home-search" class="sr-only">Cari koi</label>
    <input
      id="home-search"
      v-model="query"
      type="search"
      placeholder="Cari varietas, ukuran, atau breeder"
      class="min-w-0 flex-1 bg-transparent text-[14.5px] text-ellipsis outline-none placeholder:text-muted-foreground md:text-base"
    />
    <button
      type="submit"
      class="grid size-[38px] shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90 md:flex md:h-[42px] md:w-auto md:px-[18px] md:text-sm md:font-semibold"
    >
      <IconsSearch class="size-[18px] md:hidden" />
      <span class="sr-only md:not-sr-only">Cari koi</span>
    </button>
  </form>
</template>
