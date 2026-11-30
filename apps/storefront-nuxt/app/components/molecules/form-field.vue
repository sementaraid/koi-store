<script setup lang="ts">
defineOptions({ inheritAttrs: false })

const props = defineProps<{
  id: string
  label: string
  error?: string
  hint?: string
  prefix?: string
  valid?: boolean
}>()
const model = defineModel<string>({ required: true })
const slots = useSlots()

const described = computed(
  () =>
    [props.error && `${props.id}-error`, (props.hint || slots.hint) && `${props.id}-hint`]
      .filter(Boolean)
      .join(' ') || undefined,
)
</script>

<template>
  <div class="grid min-w-0 gap-1.5">
    <div class="flex items-center justify-between text-[13.5px] font-semibold">
      <label :for="id">{{ label }}</label>
      <slot name="action" />
    </div>
    <div
      class="flex h-[50px] min-w-0 items-center gap-2.5 rounded-xl border bg-background px-3.5 transition-shadow focus-within:border-[1.5px] focus-within:shadow-[0_0_0_4px_var(--brand-soft)]"
      :class="error ? 'border-live focus-within:border-live' : valid ? 'border-success focus-within:border-primary' : 'border-border focus-within:border-primary'"
    >
      <span v-if="prefix" class="border-r border-border pr-2.5 text-[15px] font-semibold text-subtle-foreground">
        {{ prefix }}
      </span>
      <input
        :id
        v-model="model"
        v-bind="$attrs"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="described"
        class="h-full min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
      />
      <slot name="end">
        <IconsTick v-if="valid && !error" class="size-[18px] shrink-0 text-success" />
      </slot>
    </div>
    <p v-if="error" :id="`${id}-error`" class="text-[12.5px] text-live">{{ error }}</p>
    <div v-if="hint || $slots.hint" :id="`${id}-hint`" class="text-[12.5px] text-muted-foreground">
      <slot name="hint">{{ hint }}</slot>
    </div>
  </div>
</template>
