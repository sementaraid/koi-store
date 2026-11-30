<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@sementaraid/vue/dialog'

defineProps<{ title: string; description: string; confirmLabel: string; busy?: boolean; error?: string | null }>()
defineEmits<{ confirm: [] }>()

const open = defineModel<boolean>('open', { required: true })
</script>

<template>
  <Dialog :open @update:open="(value: boolean) => !busy && (open = value)">
    <DialogContent class="gap-4 rounded-[20px] p-6 sm:max-w-[420px]">
      <DialogHeader>
        <DialogTitle>{{ title }}</DialogTitle>
        <DialogDescription>{{ description }}</DialogDescription>
      </DialogHeader>
      <p v-if="error" role="alert" class="text-[13px] text-live">{{ error }}</p>
      <DialogFooter class="flex-row">
        <Button variant="outline" class="h-11 flex-1 rounded-full" :disabled="busy" @click="open = false">
          Batal
        </Button>
        <Button class="h-11 flex-1 rounded-full" :disabled="busy" @click="$emit('confirm')">
          {{ busy ? 'Memproses…' : confirmLabel }}
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
