<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'

// One lot of the auction form (create, or a lot added to a draft). The parent keeps its lots in a
// `ref`; this component edits the object in place through the v-model.
const props = defineProps<{
  index: number
  // Uploads one photo and resolves with its URL (`useFarmAuction().uploadPhoto`).
  upload: (file: File) => Promise<string>
  // Show validation messages (set after the first submit attempt).
  showErrors?: boolean
  // Offer "Hapus"; false when this is the only lot (canRemoveLot).
  removable?: boolean
  disabled?: boolean
}>()
defineEmits<{ remove: [] }>()

const lot = defineModel<LotDraft>({ required: true })

const errors = computed<LotErrors>(() => (props.showErrors ? validateLot(lot.value) : {}))

const fieldId = (name: string) => `${lot.value.key}-${name}`

const control =
  'h-[50px] w-full min-w-0 rounded-xl border border-border bg-background px-3.5 text-base outline-none focus:border-primary focus:shadow-[0_0_0_4px_var(--brand-soft)] aria-[invalid=true]:border-live disabled:opacity-50'
const area =
  'w-full resize-y rounded-xl border border-border bg-background px-3.5 py-3 text-base outline-none placeholder:text-muted-foreground focus:border-primary focus:shadow-[0_0_0_4px_var(--brand-soft)] aria-[invalid=true]:border-live disabled:opacity-50'

const extrasOpen = ref(false)
const extrasError = computed(
  () => !!(errors.value.description || errors.value.certificate_issuer || errors.value.pond_origin || errors.value.video_url),
)
</script>

<template>
  <section class="grid gap-4 rounded-2xl border border-border p-4" :aria-label="`Lot ${index + 1}`">
    <div class="flex items-center justify-between gap-3">
      <h3 class="text-base font-bold">Lot {{ index + 1 }}</h3>
      <Button v-if="removable" type="button" variant="outline" class="h-11 rounded-full px-4" :disabled @click="$emit('remove')">
        Hapus lot
      </Button>
    </div>

    <MoleculesAuctionLotPhotos
      :id="fieldId('photos')"
      v-model="lot.photos"
      :upload
      :error="errors.photos"
      :disabled
    />

    <MoleculesFormField
      :id="fieldId('title')"
      v-model="lot.title"
      label="Judul lot"
      placeholder="Contoh: Sanke Yonsai 55 cm, body tebal"
      maxlength="200"
      autocomplete="off"
      :error="errors.title"
      :disabled
    />

    <div class="grid grid-cols-2 gap-3">
      <div class="grid min-w-0 content-start gap-1.5">
        <label :for="fieldId('variety')" class="text-sm font-semibold">Varietas</label>
        <select
          :id="fieldId('variety')"
          v-model="lot.variety"
          :class="control"
          :aria-invalid="errors.variety ? true : undefined"
          :aria-describedby="errors.variety ? fieldId('variety-error') : undefined"
          :disabled
        >
          <option value="">Pilih varietas</option>
          <option v-for="variety in LOT_VARIETIES" :key="variety" :value="variety">{{ variety }}</option>
        </select>
        <p v-if="errors.variety" :id="fieldId('variety-error')" class="text-sm text-live">{{ errors.variety }}</p>
      </div>
      <MoleculesFormField
        :id="fieldId('size')"
        v-model="lot.size_cm"
        label="Ukuran"
        inputmode="numeric"
        placeholder="55"
        maxlength="3"
        autocomplete="off"
        :error="errors.size_cm"
        :disabled
      >
        <template #end><span class="text-sm text-muted-foreground">cm</span></template>
      </MoleculesFormField>
    </div>

    <div class="grid grid-cols-2 gap-3">
      <div class="grid min-w-0 content-start gap-1.5">
        <label :for="fieldId('age')" class="text-sm font-semibold">Umur <span class="font-normal text-muted-foreground">opsional</span></label>
        <select :id="fieldId('age')" v-model="lot.age" :class="control" :disabled>
          <option value="">Tidak diisi</option>
          <option v-for="age in LOT_AGES" :key="age" :value="age">{{ age }}</option>
        </select>
      </div>
      <div class="grid min-w-0 content-start gap-1.5">
        <label :for="fieldId('sex')" class="text-sm font-semibold">Kelamin <span class="font-normal text-muted-foreground">opsional</span></label>
        <select :id="fieldId('sex')" v-model="lot.sex" :class="control" :disabled>
          <option value="">Tidak diisi</option>
          <option v-for="sex in LOT_SEXES" :key="sex" :value="sex">{{ sex }}</option>
        </select>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-3">
      <MoleculesFormField
        :id="fieldId('ob')"
        v-model="lot.ob"
        label="Harga awal"
        prefix="Rp"
        inputmode="numeric"
        placeholder="2500000"
        autocomplete="off"
        :error="errors.ob"
        :disabled
      />
      <MoleculesFormField
        :id="fieldId('kb')"
        v-model="lot.kb"
        label="Kenaikan"
        prefix="Rp"
        inputmode="numeric"
        placeholder="100000"
        autocomplete="off"
        :error="errors.kb"
        :disabled
      />
    </div>
    <p class="-mt-2 text-sm text-muted-foreground">Kenaikan disarankan 2–5% dari harga awal.</p>

    <div class="grid gap-1.5">
      <label :for="fieldId('notes')" class="text-sm font-semibold">Catatan breeder <span class="font-normal text-muted-foreground">opsional</span></label>
      <textarea
        :id="fieldId('notes')"
        v-model="lot.breeder_notes"
        rows="3"
        maxlength="1000"
        placeholder="Indukan, pola, kondisi kolam"
        :class="area"
        :aria-invalid="errors.breeder_notes ? true : undefined"
        :aria-describedby="errors.breeder_notes ? fieldId('notes-error') : undefined"
        :disabled
      />
      <p v-if="errors.breeder_notes" :id="fieldId('notes-error')" class="text-sm text-live">{{ errors.breeder_notes }}</p>
    </div>

    <details
      class="rounded-xl border border-border px-3.5 py-1"
      :open="extrasOpen || extrasError"
      @toggle="extrasOpen = ($event.target as HTMLDetailsElement).open"
    >
      <summary class="flex min-h-11 cursor-pointer items-center text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
        Detail tambahan (opsional)
      </summary>
      <div class="grid gap-4 pb-3 pt-2">
        <div class="grid gap-1.5">
          <label :for="fieldId('description')" class="text-sm font-semibold">Deskripsi</label>
          <textarea
            :id="fieldId('description')"
            v-model="lot.description"
            rows="3"
            maxlength="2000"
            :class="area"
            :aria-invalid="errors.description ? true : undefined"
            :aria-describedby="errors.description ? fieldId('description-error') : undefined"
            :disabled
          />
          <p v-if="errors.description" :id="fieldId('description-error')" class="text-sm text-live">{{ errors.description }}</p>
        </div>

        <div class="grid gap-1.5">
          <label :for="fieldId('certificate')" class="text-sm font-semibold">Sertifikat</label>
          <select :id="fieldId('certificate')" v-model="lot.has_certificate" :class="control" :disabled>
            <option value="no">Tidak ada (koi lokal)</option>
            <option value="yes">Ya, ada sertifikat</option>
          </select>
        </div>
        <MoleculesFormField
          v-if="lot.has_certificate === 'yes'"
          :id="fieldId('issuer')"
          v-model="lot.certificate_issuer"
          label="Penerbit sertifikat"
          placeholder="Contoh: Nogyosai"
          maxlength="200"
          autocomplete="off"
          :error="errors.certificate_issuer"
          :disabled
        />

        <MoleculesFormField
          :id="fieldId('pond')"
          v-model="lot.pond_origin"
          label="Asal kolam"
          placeholder="Kota, provinsi"
          maxlength="200"
          autocomplete="off"
          :error="errors.pond_origin"
          :disabled
        />
        <MoleculesFormField
          :id="fieldId('video')"
          v-model="lot.video_url"
          label="Tautan video YouTube"
          type="url"
          inputmode="url"
          placeholder="https://youtu.be/…"
          hint="Tautan tonton, youtu.be, atau Shorts."
          autocomplete="off"
          :error="errors.video_url"
          :disabled
        />
      </div>
    </details>
  </section>
</template>
