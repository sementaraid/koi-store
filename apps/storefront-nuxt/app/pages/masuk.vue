<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Checkbox } from '@sementaraid/vue/checkbox'
import type { FieldErrors, LoginInput } from '~/utils/auth'

definePageMeta({ layout: 'auth' })
useSeoMeta({ title: `Masuk · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const route = useRoute()
const token = useCustomerToken()
const { login } = useAuth()

const target = computed(() => safeRedirect(route.query.redirect, ROUTES.account))
const context = useAuthLot(target)

if (token.value) await navigateTo(target.value, { replace: true })

const form = reactive<LoginInput>({ email: '', password: '' })
const remember = ref(true)
const submitted = ref(false)
const touched = reactive(new Set<keyof LoginInput>())
const live = computed(() => validateLogin(form))
const errors = computed<FieldErrors<LoginInput>>(() =>
  Object.fromEntries(
    Object.entries(live.value).filter(([field]) => submitted.value || touched.has(field as keyof LoginInput)),
  ),
)
const filled = (field: keyof LoginInput) => Boolean(form[field]) && !live.value[field]
const failure = ref('')
const submitting = ref(false)

const notice = computed(() => {
  const key = Object.keys(LOGIN_NOTICES).find((name) => route.query[name] === 'true')
  return key ? LOGIN_NOTICES[key] : null
})

const submit = async () => {
  if (submitting.value) return
  submitted.value = true
  failure.value = ''
  if (Object.keys(live.value).length) return

  submitting.value = true
  try {
    await login(form, remember.value)
    await navigateTo(target.value, { replace: true })
  } catch (error) {
    failure.value = authErrorMessage(error, 'Email atau kata sandi salah. Periksa kembali dan coba lagi.')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <MoleculesAuthFrame title="Masuk" lede="Selamat datang kembali di Koi Auction House." trust>
    <template #context>
      <MoleculesAuthContext :lot="context.data.value" mode="masuk" />
    </template>

    <p v-if="notice" role="status" class="mb-4 rounded-xl bg-surface-soft px-3 py-2 text-[13px] text-subtle-foreground">
      {{ notice }}
    </p>

    <form class="grid gap-4" novalidate @submit.prevent="submit">
      <MoleculesFormField
        id="login-email"
        v-model="form.email"
        @blur="touched.add('email')"
        label="Email"
        type="email"
        autocomplete="email"
        inputmode="email"
        placeholder="nama@email.com"
        :error="errors.email"
        :valid="filled('email')"
      />
      <MoleculesPasswordField
        id="login-password"
        v-model="form.password"
        @blur="touched.add('password')"
        label="Kata sandi"
        autocomplete="current-password"
        :error="errors.password"
      >
        <template #action>
          <NuxtLink :to="ROUTES.forgotPassword" class="-my-3.5 py-3.5 text-[13px] font-semibold text-primary hover:underline">
            Lupa kata sandi?
          </NuxtLink>
        </template>
      </MoleculesPasswordField>

      <label class="mt-1 flex items-start gap-2.5 text-[13px] text-subtle-foreground">
        <Checkbox
          id="login-remember"
          :model-value="remember"
          class="mt-0.5 size-5 rounded-[6px]"
          @update:model-value="remember = $event === true"
        />
        Tetap masuk di perangkat ini
      </label>

      <p v-if="failure" role="alert" class="rounded-xl bg-live-soft px-3 py-2 text-[13px] text-live">
        {{ failure }}
      </p>

      <Button type="submit" class="h-[46px] w-full rounded-full text-sm font-semibold md:h-10" :disabled="submitting">
        {{ submitting ? 'Memproses…' : 'Masuk' }}
      </Button>
    </form>

    <p class="mt-5 text-center text-[13.5px] text-subtle-foreground">
      Belum punya akun?
      <NuxtLink
        :to="{ path: ROUTES.signup, query: route.query.redirect ? { redirect: target } : {} }"
        class="font-semibold text-primary hover:underline"
      >
        Daftar sekarang
      </NuxtLink>
    </p>
  </MoleculesAuthFrame>
</template>
