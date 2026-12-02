<script setup lang="ts">
import { ADDRESS_LABELS } from '~/utils/address'

defineProps<{ error?: string }>()
const model = defineModel<string>({ required: true })

const other = ref(Boolean(model.value.trim()) && !(ADDRESS_LABELS as readonly string[]).includes(model.value))

const pick = (label: string) => {
  other.value = false
  model.value = model.value === label ? '' : label
}

const pickOther = () => {
  if (other.value) return
  other.value = true
  model.value = ''
}
</script>

<template>
  <div class="grid gap-1.5">
    <span id="address-label-title" class="text-[13.5px] font-semibold">Label <i class="font-normal text-muted-foreground not-italic">opsional</i></span>
    <div role="group" aria-labelledby="address-label-title" class="flex flex-wrap gap-2">
      <AtomsFilterChip
        v-for="label in ADDRESS_LABELS"
        :key="label"
        :active="!other && model === label"
        class="!h-11 !px-4 !text-sm"
        @click="pick(label)"
      >
        {{ label }}
      </AtomsFilterChip>
      <AtomsFilterChip :active="other" class="!h-11 !px-4 !text-sm" @click="pickOther">Lainnya</AtomsFilterChip>
    </div>
    <MoleculesFormField
      v-if="other"
      id="address-name"
      v-model="model"
      label="Nama label"
      placeholder="Contoh: Rumah orang tua"
      :error="error"
    />
    <p v-else-if="error" class="text-[12.5px] text-live">{{ error }}</p>
  </div>
</template>
