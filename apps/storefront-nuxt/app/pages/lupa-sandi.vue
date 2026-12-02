<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'

definePageMeta({ layout: 'auth' })
useSeoMeta({ title: `Lupa kata sandi · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const sdk = useSdk()

const email = ref('')
const touched = ref(false)
const submitted = ref(false)
const sent = ref(false)
const failure = ref('')
const submitting = ref(false)

const live = computed(() => validateForgotEmail(email.value))
const error = computed(() => (touched.value || submitted.value ? live.value : undefined))

const submit = async () => {
  if (submitting.value) return
  submitted.value = true
  failure.value = ''
  if (live.value) return

  submitting.value = true
  try {
    await sdk.auth.$actorType.$authProvider.resetPassword.mutate({
      $actorType: 'customer',
      $authProvider: 'emailpass',
      identifier: email.value.trim(),
    } as never)
    sent.value = true
  } catch (e) {
    // Only a network failure is shown; any server answer stays neutral so the
    // page never reveals whether the email has an account.
    if (e instanceof TypeError) failure.value = authErrorMessage(e, '')
    else sent.value = true
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <MoleculesAuthFrame
    title="Lupa kata sandi"
    lede="Masukkan email akun Anda. Kami kirim tautan untuk membuat kata sandi baru."
  >
    <div v-if="sent" role="status" class="grid gap-4">
      <p class="rounded-xl bg-surface-soft px-3 py-3 text-[14px] text-foreground">{{ RESET_NEUTRAL_MESSAGE }}</p>
      <NuxtLink
        :to="ROUTES.login"
        class="grid h-[46px] w-full place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground md:h-10"
      >
        Kembali ke halaman masuk
      </NuxtLink>
    </div>

    <template v-else>
      <form class="grid gap-4" novalidate @submit.prevent="submit">
        <MoleculesFormField
          id="forgot-email"
          v-model="email"
          label="Email"
          type="email"
          autocomplete="email"
          inputmode="email"
          placeholder="nama@email.com"
          :error="error"
          :valid="Boolean(email) && !live"
          @blur="touched = true"
        />

        <p v-if="failure" role="alert" class="rounded-xl bg-live-soft px-3 py-2 text-[13px] text-live">
          {{ failure }}
        </p>

        <Button type="submit" class="h-[46px] w-full rounded-full text-sm font-semibold md:h-10" :disabled="submitting">
          {{ submitting ? 'Mengirim…' : 'Kirim tautan atur ulang' }}
        </Button>
      </form>

      <p class="mt-5 text-center text-[13.5px] text-subtle-foreground">
        Ingat kata sandi Anda?
        <NuxtLink :to="ROUTES.login" class="font-semibold text-primary hover:underline">Masuk di sini</NuxtLink>
      </p>
    </template>
  </MoleculesAuthFrame>
</template>
