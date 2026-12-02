<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import type { AddressRecord } from '~/utils/address'

const props = defineProps<{ address: AddressRecord; busy?: boolean }>()
const emit = defineEmits<{ edit: []; remove: []; makeDefault: [] }>()

const title = computed(
  () => props.address.address_name || [props.address.first_name, props.address.last_name].filter(Boolean).join(' '),
)
const lines = computed(() => addressLines(props.address))
const contact = computed(() => addressContact(props.address))
</script>

<template>
  <article
    class="flex min-w-0 flex-col rounded-2xl border p-4"
    :class="address.is_default_shipping ? 'border-primary shadow-[0_0_0_3px_var(--brand-soft)]' : 'border-border'"
  >
    <div class="flex items-center gap-2">
      <p class="min-w-0 truncate text-base font-bold">{{ title }}</p>
      <span
        v-if="address.is_default_shipping"
        class="shrink-0 rounded-full bg-brand-soft px-2 py-0.5 text-xs font-semibold text-primary"
      >
        Utama
      </span>
    </div>
    <p v-if="contact" class="mt-1 text-sm text-subtle-foreground">{{ contact }}</p>
    <p class="mt-1 text-sm leading-relaxed text-subtle-foreground">
      <template v-for="(line, index) in lines" :key="index">
        {{ line }}<br v-if="index < lines.length - 1" />
      </template>
    </p>
    <p v-if="address.address_2" class="mt-1 text-sm text-muted-foreground">Catatan: {{ address.address_2 }}</p>
    <div class="mt-auto flex flex-wrap items-center gap-x-2 pt-2">
      <Button
        v-if="!address.is_default_shipping"
        variant="ghost"
        class="h-11 rounded-full px-3 text-sm font-semibold text-primary"
        :disabled="busy"
        @click="emit('makeDefault')"
      >
        {{ busy ? 'Menyimpan…' : 'Jadikan utama' }}
      </Button>
      <span class="ml-auto flex items-center gap-1">
        <Button variant="ghost" class="h-11 rounded-full px-3 text-sm font-semibold text-primary" @click="emit('edit')">
          Ubah
        </Button>
        <Button variant="ghost" class="h-11 rounded-full px-3 text-sm font-semibold text-subtle-foreground" @click="emit('remove')">
          Hapus
        </Button>
      </span>
    </div>
  </article>
</template>
