<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'

definePageMeta({ layout: 'auth' })
useSeoMeta({ title: `Atur kata sandi · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const route = useRoute()
const sdk = useSdk()

// The reset token only comes from the emailed link; never trust it beyond use as a bearer.
const resetToken = computed(() => {
  const value = route.query.token
  return typeof value === 'string' ? value.trim() : ''
})

const form = reactive<NewPasswordInput>({ password: '', confirm: '' })
const submitted = ref(false)
const touched = reactive(new Set<keyof NewPasswordInput>())
const live = computed(() => validateNewPassword(form))
const errors = computed<FieldErrors<NewPasswordInput>>(() =>
  Object.fromEntries(
    Object.entries(live.value).filter(([field]) => submitted.value || touched.has(field as keyof NewPasswordInput)),
  ),
)
const filled = (field: keyof NewPasswordInput) => Boolean(form[field]) && !live.value[field]
const failure = ref('')
const submitting = ref(false)
const done = ref(false)

const submit = async () => {
  if (submitting.value || !resetToken.value) return
  submitted.value = true
  failure.value = ''
  if (Object.keys(live.value).length) return

  submitting.value = true
  try {
    await sdk.auth.$actorType.$authProvider.update.mutate({
      $actorType: 'customer',
      $authProvider: 'emailpass',
      password: form.password,
      fetchOptions: { headers: { authorization: `Bearer ${resetToken.value}` } },
    } as never)
    done.value = true
  } catch (error) {
    // authErrorMessage maps 401 to "wrong password", which is misleading here.
    failure.value =
      error instanceof TypeError
        ? authErrorMessage(error, '')
        : 'Tautan atur ulang tidak berlaku lagi atau sudah dipakai. Minta tautan baru.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <MoleculesAuthFrame
    v-if="done"
    title="Kata sandi baru tersimpan"
    lede="Silakan masuk dengan kata sandi baru Anda."
  >
    <NuxtLink
      :to="ROUTES.login"
      class="grid h-[46px] w-full place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground md:h-10"
    >
      Masuk
    </NuxtLink>
  </MoleculesAuthFrame>

  <MoleculesAuthFrame
    v-else-if="!resetToken"
    title="Tautan tidak lengkap"
    lede="Tautan atur ulang ini tidak membawa token. Minta tautan baru untuk melanjutkan."
  >
    <div class="grid gap-4">
      <p class="text-[14px] text-subtle-foreground">
        Tautan dari email hanya berlaku singkat. Jika sudah lewat, minta yang baru.
      </p>
      <NuxtLink
        :to="ROUTES.forgotPassword"
        class="grid h-[46px] w-full place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground md:h-10"
      >
        Minta tautan atur ulang
      </NuxtLink>
    </div>
  </MoleculesAuthFrame>

  <MoleculesAuthFrame
    v-else
    title="Buat kata sandi baru"
    lede="Pilih kata sandi yang belum pernah Anda pakai di tempat lain."
    wide
  >
    <form class="grid gap-4" novalidate @submit.prevent="submit">
      <MoleculesPasswordField
        id="reset-password"
        v-model="form.password"
        label="Kata sandi baru"
        autocomplete="new-password"
        strength
        :error="errors.password"
        @blur="touched.add('password')"
      />
      <MoleculesPasswordField
        id="reset-confirm"
        v-model="form.confirm"
        label="Ulangi kata sandi baru"
        autocomplete="new-password"
        :error="errors.confirm"
        @blur="touched.add('confirm')"
      />

      <div v-if="failure" role="alert" class="grid gap-1 rounded-xl bg-live-soft px-3 py-2 text-[13px] text-live">
        <p>{{ failure }}</p>
        <NuxtLink :to="ROUTES.forgotPassword" class="font-semibold underline">Minta tautan baru</NuxtLink>
      </div>

      <Button type="submit" class="h-[46px] w-full rounded-full text-sm font-semibold md:h-10" :disabled="submitting">
        {{ submitting ? 'Menyimpan…' : 'Simpan kata sandi' }}
      </Button>
    </form>
  </MoleculesAuthFrame>
</template>
