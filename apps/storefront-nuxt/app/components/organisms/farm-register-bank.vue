<script setup lang="ts">
defineProps<{ errors: FarmRegisterErrors }>()
const form = defineModel<FarmRegisterInput>({ required: true })
</script>

<template>
  <div class="grid gap-4">
    <div class="grid gap-4 md:grid-cols-3">
      <div class="grid min-w-0 content-start gap-1.5">
        <label for="farm-bank" class="text-[13.5px] font-semibold">Bank</label>
        <select
          id="farm-bank"
          v-model="form.bankName"
          :aria-invalid="errors.bankName ? true : undefined"
          :aria-describedby="errors.bankName ? 'farm-bank-error' : undefined"
          class="h-[50px] rounded-xl border bg-background px-3 text-[15px] outline-none focus:border-primary focus:shadow-[0_0_0_4px_var(--brand-soft)]"
          :class="errors.bankName ? 'border-live' : 'border-border'"
        >
          <option value="" disabled>Pilih bank</option>
          <option v-for="bank in FARM_BANKS" :key="bank" :value="bank">{{ bank }}</option>
        </select>
        <p v-if="errors.bankName" id="farm-bank-error" class="text-[12.5px] text-live">{{ errors.bankName }}</p>
      </div>
      <MoleculesFormField
        id="farm-account"
        v-model="form.accountNumber"
        label="Nomor rekening"
        :error="errors.accountNumber"
        inputmode="numeric"
        autocomplete="off"
        maxlength="30"
      />
      <MoleculesFormField id="farm-holder" v-model="form.holderName" label="Atas nama" :error="errors.holderName" maxlength="100" autocomplete="off" />
    </div>
    <MoleculesFormField
      v-if="form.bankName === FARM_BANK_OTHER"
      id="farm-bank-other"
      v-model="form.bankOther"
      label="Nama bank"
      :error="errors.bankOther"
      maxlength="100"
    />
  </div>
</template>
