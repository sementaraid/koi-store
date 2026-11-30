<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Checkbox } from '@sementaraid/vue/checkbox'
import type { FieldErrors, RegisterInput } from '~/utils/auth'

definePageMeta({ layout: 'auth' })
useSeoMeta({ title: `Daftar · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const route = useRoute()
const token = useCustomerToken()
const { register } = useAuth()

const target = computed(() => safeRedirect(route.query.redirect, ROUTES.account))
const context = useAuthLot(target)

if (token.value) await navigateTo(target.value, { replace: true })

const form = reactive<RegisterInput>({ fullName: '', email: '', phone: '', password: '' })
const terms = ref(false)
const submitted = ref(false)
const touched = reactive(new Set<keyof RegisterInput>())
const live = computed(() => validateRegister(form))
const errors = computed<FieldErrors<RegisterInput>>(() =>
  Object.fromEntries(
    Object.entries(live.value).filter(([field]) => submitted.value || touched.has(field as keyof RegisterInput)),
  ),
)
const filled = (field: keyof RegisterInput) => Boolean(form[field]) && !live.value[field]
const termsError = computed(() => (submitted.value && !terms.value ? 'Centang persetujuan Syarat lelang dulu.' : ''))
const failure = ref('')
const submitting = ref(false)

const submit = async () => {
  if (submitting.value) return
  submitted.value = true
  failure.value = ''
  if (Object.keys(live.value).length || !terms.value) return

  submitting.value = true
  try {
    await register(form)
    await navigateTo(target.value, { replace: true })
  } catch (error) {
    failure.value = authErrorMessage(error, 'Pendaftaran gagal. Coba lagi sebentar lagi.')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <MoleculesAuthFrame title="Buat akun" lede="Gratis. Untuk ikut lelang dan memasang bid." wide>
    <template #context>
      <MoleculesAuthContext :lot="context.data.value" mode="daftar" />
    </template>

    <form class="grid gap-4" novalidate @submit.prevent="submit">
      <MoleculesFormField
        id="register-name"
        v-model="form.fullName"
        @blur="touched.add('fullName')"
        label="Nama lengkap"
        autocomplete="name"
        placeholder="Nama sesuai identitas"
        :error="errors.fullName"
        :valid="filled('fullName')"
      />
      <MoleculesFormField
        id="register-phone"
        v-model="form.phone"
        @blur="touched.add('phone')"
        label="Nomor WhatsApp"
        type="tel"
        inputmode="numeric"
        autocomplete="tel-national"
        prefix="+62"
        placeholder="812 3456 7890"
        hint="Untuk kabar saat bid Anda tersalip."
        :error="errors.phone"
        :valid="filled('phone')"
      />
      <MoleculesFormField
        id="register-email"
        v-model="form.email"
        @blur="touched.add('email')"
        label="Email"
        type="email"
        inputmode="email"
        autocomplete="email"
        placeholder="nama@email.com"
        hint="Dipakai untuk masuk dan menerima tagihan."
        :error="errors.email"
        :valid="filled('email')"
      />
      <MoleculesPasswordField
        id="register-password"
        v-model="form.password"
        @blur="touched.add('password')"
        label="Kata sandi"
        autocomplete="new-password"
        strength
        :error="errors.password"
      />

      <div>
        <label class="flex items-start gap-2.5 text-[13px] text-subtle-foreground">
          <Checkbox
            id="register-terms"
            :model-value="terms"
            class="mt-0.5 size-5 rounded-[6px]"
            :aria-invalid="termsError ? true : undefined"
            @update:model-value="terms = $event === true"
          />
          <span>
            Saya setuju dengan
            <NuxtLink :to="ROUTES.terms" class="font-semibold text-primary hover:underline">Syarat lelang</NuxtLink>,
            termasuk bahwa bid yang sudah dipasang tidak bisa dibatalkan.
          </span>
        </label>
        <p v-if="termsError" class="mt-1 text-[12.5px] text-live">{{ termsError }}</p>
      </div>

      <p v-if="failure" role="alert" class="rounded-xl bg-live-soft px-3 py-2 text-[13px] text-live">
        {{ failure }}
      </p>

      <Button type="submit" class="h-[46px] w-full rounded-full text-sm font-semibold md:h-10" :disabled="submitting">
        {{ submitting ? 'Memproses…' : 'Daftar' }}
      </Button>
    </form>

    <p class="mt-5 text-center text-[13.5px] text-subtle-foreground">
      Sudah punya akun?
      <NuxtLink
        :to="{ path: ROUTES.login, query: route.query.redirect ? { redirect: target } : {} }"
        class="font-semibold text-primary hover:underline"
      >
        Masuk di sini
      </NuxtLink>
    </p>
  </MoleculesAuthFrame>
</template>
