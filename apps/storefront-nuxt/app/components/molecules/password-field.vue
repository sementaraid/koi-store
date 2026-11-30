<script setup lang="ts">
defineOptions({ inheritAttrs: false })

defineProps<{ id: string; label: string; error?: string; strength?: boolean }>()
const model = defineModel<string>({ required: true })

const shown = ref(false)
const checks = computed(() => passwordChecks(model.value))
const score = computed(() => passwordScore(model.value))
</script>

<template>
  <MoleculesFormField :id v-model="model" :label :error v-bind="$attrs" :type="shown ? 'text' : 'password'">
    <template #action>
      <slot name="action" />
    </template>
    <template #end>
      <button
        type="button"
        class="-mr-2 grid size-10 shrink-0 place-items-center text-muted-foreground hover:text-foreground"
        :aria-label="shown ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'"
        :aria-pressed="shown"
        @click="shown = !shown"
      >
        <IconsEye class="size-5" :closed="shown" />
      </button>
    </template>
    <template v-if="strength" #hint>
      <div class="mt-0.5 grid grid-cols-4 gap-1" aria-hidden="true">
        <i
          v-for="index in 4"
          :key="index"
          class="h-1 rounded-sm"
          :class="index <= score ? (score >= 3 ? 'bg-success' : 'bg-rating') : 'bg-border'"
        />
      </div>
      <div class="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px]">
        <span
          v-for="check in checks"
          :key="check.id"
          class="flex items-center gap-1"
          :class="check.ok ? 'text-success' : 'text-muted-foreground'"
        >
          <IconsTick v-if="check.ok" class="size-3" />
          <span v-else aria-hidden="true" class="size-3 text-center leading-3">·</span>
          {{ check.label }}
          <span class="sr-only">{{ check.ok ? 'terpenuhi' : 'belum' }}</span>
        </span>
        <span
          v-if="model"
          class="ml-auto font-semibold"
          :class="score >= 3 ? 'text-success' : 'text-rating'"
          aria-live="polite"
        >
          {{ passwordLabel(score) }}
        </span>
      </div>
    </template>
  </MoleculesFormField>
</template>
