<script setup lang="ts">
import { ClientError } from '@mercurjs/client'
import { Button } from '@sementaraid/vue/button'

const props = defineProps<{ email: string; phone: string | null }>()
const emit = defineEmits<{ registered: [] }>()

const sdk = useSdk()
const { signInMemberRaw, saveMemberToken, logout } = useAuth()

const form = ref<FarmRegisterInput>(emptyFarmRegister())
const files = ref<FarmRegisterFiles>({ ktp: null, photos: [] })
const fileErrors = reactive<{ ktp?: string; photos?: string }>({})
const step = ref(0)
const attempted = reactive(new Set<number>())
const submitting = ref(false)
const phase = ref('')
const failure = ref('')
const relogin = ref(false)
const top = ref<HTMLElement | null>(null)

// Uploads that already succeeded survive a failed attempt, so a retry does not upload again.
const uploaded: { ktp: string | null; photos: string[] } = { ktp: null, photos: [] }
// A failed sign-in or registration keeps the form; the password error sits on the last step.
const serverErrors = reactive<FarmRegisterErrors>({})

const errors = computed<FarmRegisterErrors>(() => {
  const all: FarmRegisterErrors = {}
  FARM_REGISTER_STEPS.forEach((_, index) => {
    if (attempted.has(index)) Object.assign(all, validateFarmStep(index, form.value, files.value, props.phone))
  })
  return { ...all, ...serverErrors }
})

watch(() => form.value.password, () => delete serverErrors.password)

const summary = computed(() =>
  [
    step.value > 0 && { label: 'Data farm', value: [form.value.name.trim(), form.value.city.trim()].filter(Boolean).join(' · ') },
    step.value > 1 && {
      label: 'Rekening',
      value: [farmBankName(form.value), `••${form.value.accountNumber.trim().slice(-4)}`].filter(Boolean).join(' '),
    },
  ].filter((row): row is { label: string; value: string } => Boolean(row)),
)

const narrow = () => !window.matchMedia('(min-width: 768px)').matches

const goTo = async (next: number) => {
  step.value = next
  await nextTick()
  top.value?.scrollIntoView({ block: 'start' })
}

const next = () => {
  attempted.add(step.value)
  if (Object.keys(validateFarmStep(step.value, form.value, files.value, props.phone)).length) return
  goTo(step.value + 1)
}

const setKtp = (file: File | null) => {
  fileErrors.ktp = undefined
  if (!file) return
  const invalid = farmFileError(file)
  if (invalid) {
    fileErrors.ktp = invalid
    return
  }
  files.value.ktp = file
  uploaded.ktp = null
}

const addPhotos = (picked: File[]) => {
  fileErrors.photos = undefined
  const room = MAX_FARM_PHOTOS - files.value.photos.length
  const valid = picked.filter((file) => {
    const invalid = farmFileError(file)
    if (invalid) fileErrors.photos = `${file.name}: ${invalid}`
    return !invalid
  })
  if (valid.length > room) fileErrors.photos = `Maksimal ${MAX_FARM_PHOTOS} foto kolam.`
  files.value.photos = [...files.value.photos, ...valid.slice(0, room)]
}

const removePhoto = (index: number) => {
  fileErrors.photos = undefined
  files.value.photos = files.value.photos.filter((_, i) => i !== index)
  uploaded.photos = []
}

const fail = (message: string, field?: keyof FarmRegisterErrors) => {
  if (field) serverErrors[field] = message
  else failure.value = message
}

// The route's input type lists only `purpose`; the file travels as multipart (same call as storefront-koi).
const upload = (purpose: 'ktp' | 'farm', file: File) => {
  const payload = { purpose, file }
  return sdk.store.farmUploads.mutate(payload)
}

const submit = async () => {
  if (submitting.value) return
  failure.value = ''
  FARM_REGISTER_STEPS.forEach((_, index) => attempted.add(index))
  const invalid = firstInvalidFarmStep(form.value, files.value, props.phone)
  if (invalid >= 0) {
    await goTo(invalid)
    return
  }
  const { ktp } = files.value
  if (!ktp) return

  submitting.value = true
  try {
    phase.value = 'Memeriksa kata sandi…'
    let memberToken: string
    try {
      memberToken = await signInMemberRaw(props.email, form.value.password)
    } catch (error) {
      fail(authErrorMessage(error, 'Email atau kata sandi akun salah. Periksa kembali dan coba lagi.'), 'password')
      await goTo(2)
      return
    }

    phase.value = 'Mengunggah berkas…'
    try {
      if (!uploaded.ktp) uploaded.ktp = (await upload('ktp', ktp)).file_key
      for (let i = uploaded.photos.length; i < files.value.photos.length; i++) {
        const result = await upload('farm', files.value.photos[i]!)
        if (!result.url) throw new Error('Foto farm tidak mendapat tautan dari server.')
        uploaded.photos.push(result.url)
      }
    } catch (error) {
      fail(error instanceof ClientError ? error.message : 'Gagal mengunggah berkas. Coba lagi.')
      await goTo(2)
      return
    }

    phase.value = 'Mendaftarkan farm…'
    try {
      await sdk.vendor.sellers.mutate({
        name: form.value.name.trim(),
        email: props.email,
        currency_code: 'idr',
        description: form.value.description.trim(),
        member_email: props.email,
        address: {
          address_1: form.value.address1.trim(),
          city: form.value.city.trim(),
          province: form.value.province.trim(),
        },
        payment_details: {
          holder_name: form.value.holderName.trim(),
          bank_name: farmBankName(form.value),
          account_number: form.value.accountNumber.trim(),
        },
        additional_data: { ktp_photo_key: uploaded.ktp, ktp_nik: form.value.nik.trim(), farm_photo_urls: uploaded.photos },
        fetchOptions: { headers: { authorization: `Bearer ${memberToken}` } },
      })
    } catch (error) {
      fail(error instanceof ClientError ? error.message : 'Pendaftaran gagal. Coba lagi sebentar lagi.')
      await goTo(2)
      return
    }

    // D-030: a fresh member token carries the new seller's actor id.
    try {
      const token = await signInMemberRaw(props.email, form.value.password)
      if (!tokenActorId(token)) throw new Error('member actor missing')
      saveMemberToken(token)
    } catch {
      relogin.value = true
      fail('Pendaftaran tersimpan, tetapi sesi peternak belum aktif. Masuk ulang dengan akun yang sama, lalu buka status pendaftaran.')
      return
    }
    emit('registered')
  } finally {
    submitting.value = false
    phase.value = ''
  }
}

const onSubmit = () => (narrow() && step.value < 2 ? next() : submit())

const loginAgain = async () => {
  await logout()
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.farm } })
}
</script>

<template>
  <div ref="top" class="scroll-mt-4">
    <OrganismsFarmRegisterSteps :step="step" class="mt-4" />

    <div class="mt-4 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
      <form novalidate class="grid min-w-0 gap-4" @submit.prevent="onSubmit">
        <section
          v-for="(item, index) in FARM_REGISTER_STEPS"
          :key="item.title"
          :aria-labelledby="`farm-step-${index}`"
          :class="step === index ? 'block' : 'hidden md:block'"
          class="md:rounded-2xl md:border md:border-border md:p-5"
        >
          <h2 :id="`farm-step-${index}`" class="mb-4 hidden items-center gap-2.5 text-[16px] font-bold md:flex">
            <span class="grid size-7 place-items-center rounded-full bg-brand-soft text-[13px] text-primary">{{ index + 1 }}</span>
            {{ item.title }}
          </h2>
          <OrganismsFarmRegisterFarm v-if="index === 0" v-model="form" :errors :phone />
          <OrganismsFarmRegisterBank v-else-if="index === 1" v-model="form" :errors />
          <OrganismsFarmRegisterIdentity
            v-else
            v-model="form"
            v-model:files="files"
            :errors
            :file-errors
            @ktp="setKtp"
            @photos="addPhotos"
            @remove-photo="removePhoto"
          />
        </section>

        <div v-if="summary.length" class="md:hidden">
          <p class="mb-2 text-[12.5px] font-bold uppercase tracking-wide text-subtle-foreground">Sudah diisi</p>
          <dl class="rounded-2xl border border-border px-3.5">
            <div v-for="row in summary" :key="row.label" class="flex items-center justify-between gap-3 border-t border-border py-3 text-[13.5px] first:border-t-0">
              <dt class="text-subtle-foreground">{{ row.label }}</dt>
              <dd class="min-w-0 truncate font-semibold">{{ row.value }}</dd>
            </div>
          </dl>
        </div>

        <p v-if="failure" role="alert" class="rounded-xl bg-live-soft px-3 py-2 text-[13px] text-live">{{ failure }}</p>

        <Button v-if="relogin" type="button" class="h-12 w-full rounded-full text-sm font-semibold" @click="loginAgain">
          Masuk ulang
        </Button>
        <div v-else class="flex gap-2.5 md:block">
          <Button
            v-if="step > 0"
            type="button"
            variant="outline"
            class="h-12 w-[100px] shrink-0 rounded-full text-sm font-semibold md:hidden"
            :disabled="submitting"
            @click="goTo(step - 1)"
          >
            Kembali
          </Button>
          <div v-if="step < 2" class="flex-1 md:hidden">
            <Button type="submit" class="h-12 w-full rounded-full text-sm font-semibold">Lanjut</Button>
          </div>
          <div :class="step < 2 ? 'hidden md:block' : 'flex-1 md:block'">
            <Button type="submit" class="h-12 w-full rounded-full text-sm font-semibold" :disabled="submitting">
              {{ submitting ? phase || 'Mengirim…' : 'Kirim pendaftaran' }}
            </Button>
          </div>
        </div>
      </form>

      <OrganismsFarmRegisterAside class="hidden lg:block" />
    </div>
  </div>
</template>
