<script setup lang="ts">
defineProps<{ errors: FarmRegisterErrors; phone: string | null }>()
const form = defineModel<FarmRegisterInput>({ required: true })
</script>

<template>
  <div class="grid gap-4">
    <MoleculesFormField id="farm-name" v-model="form.name" label="Nama farm" :error="errors.name" maxlength="100" autocomplete="organization" />
    <MoleculesFormField id="farm-address" v-model="form.address1" label="Alamat kolam" :error="errors.address1" maxlength="200" autocomplete="street-address" />
    <div class="grid gap-4 md:grid-cols-2">
      <MoleculesFormField id="farm-city" v-model="form.city" label="Kota" :error="errors.city" maxlength="100" />
      <MoleculesFormField id="farm-province" v-model="form.province" label="Provinsi" :error="errors.province" maxlength="100" />
    </div>

    <div class="grid gap-1.5">
      <label for="farm-phone" class="text-[13.5px] font-semibold">WhatsApp farm</label>
      <input
        id="farm-phone"
        type="tel"
        readonly
        aria-readonly="true"
        :value="phone ?? ''"
        aria-describedby="farm-phone-hint"
        class="h-[50px] rounded-xl border border-border bg-surface-soft px-3.5 text-[15px] text-subtle-foreground"
        :class="errors.phone ? 'border-live' : ''"
      />
      <p id="farm-phone-hint" class="text-[12.5px]" :class="errors.phone ? 'text-live' : 'text-muted-foreground'">
        <template v-if="phone">Memakai nomor telepon akun Anda dan tidak bisa diubah di sini.</template>
        <template v-else>
          Akun Anda belum punya nomor telepon.
          <NuxtLink :to="ROUTES.settings" class="font-semibold text-primary underline">Tambahkan di Pengaturan</NuxtLink>,
          karena nomor ini dipakai sebagai WhatsApp farm.
        </template>
      </p>
    </div>

    <div class="grid gap-1.5">
      <label for="farm-about" class="text-[13.5px] font-semibold">
        Tentang farm <span class="font-normal text-muted-foreground">opsional</span>
      </label>
      <textarea
        id="farm-about"
        v-model="form.description"
        rows="3"
        maxlength="1000"
        placeholder="Ceritakan pengalaman, jumlah kolam, dan indukan"
        :aria-invalid="errors.description ? true : undefined"
        class="w-full resize-none rounded-xl border border-border bg-background px-3.5 py-3 text-[15px] outline-none placeholder:text-muted-foreground focus:border-primary focus:shadow-[0_0_0_4px_var(--brand-soft)]"
      />
      <p v-if="errors.description" class="text-[12.5px] text-live">{{ errors.description }}</p>
    </div>
  </div>
</template>
