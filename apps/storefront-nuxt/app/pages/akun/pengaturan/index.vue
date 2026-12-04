<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Skeleton } from '@sementaraid/vue/skeleton'
import type { ProfileErrors, ProfileInput } from '~/utils/settings'

useSeoMeta({ title: `Pengaturan · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.settings } }, { replace: true })
}

const sdk = useSdk()
const { data: customer, status, refresh } = useCustomer()
const { logout } = useAuth()

const form = reactive<ProfileInput>({ firstName: '', lastName: '', phone: '' })
const saved = reactive<ProfileInput>({ firstName: '', lastName: '', phone: '' })
const submitted = ref(false)
const touched = reactive(new Set<keyof ProfileInput>())
const live = computed(() => validateProfile(form))
const errors = computed<ProfileErrors>(() =>
  Object.fromEntries(
    Object.entries(live.value).filter(([field]) => submitted.value || touched.has(field as keyof ProfileInput)),
  ) as ProfileErrors,
)
const saving = ref(false)
const saveMessage = ref('')
const saveFailed = ref(false)
const sendingReset = ref(false)
const resetMessage = ref('')
const resetFailed = ref(false)

watch(
  customer,
  (value) => {
    if (!value) return
    const next = {
      firstName: value.first_name ?? '',
      lastName: value.last_name ?? '',
      phone: value.phone ?? '',
    }
    Object.assign(form, next)
    Object.assign(saved, next)
  },
  { immediate: true },
)

const dirty = computed(
  () =>
    form.firstName.trim() !== saved.firstName ||
    form.lastName.trim() !== saved.lastName ||
    form.phone.trim() !== saved.phone,
)

const pending = computed(() => status.value === 'idle' || status.value === 'pending')

// T-124.5: page-local text colors for the 14 px status messages. #047857 on
// success-soft is 4.84:1, #b91c1c on live-soft is 5.91:1. Green vs red keeps
// success and failure apart by hue, and the shared tokens stay untouched.
const statusClass = (failed: boolean) =>
  failed ? 'bg-live-soft text-[#b91c1c]' : 'bg-success-soft text-[#047857]'

const cancel = () => {
  Object.assign(form, saved)
  touched.clear()
  submitted.value = false
  saveMessage.value = ''
  saveFailed.value = false
}

const save = async () => {
  if (saving.value) return
  submitted.value = true
  saveMessage.value = ''
  saveFailed.value = false
  if (Object.keys(live.value).length) return

  saving.value = true
  try {
    await sdk.store.customers.me.mutate({
      first_name: form.firstName.trim(),
      last_name: form.lastName.trim(),
      phone: form.phone.trim(),
    })
    Object.assign(saved, {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      phone: form.phone.trim(),
    })
    await Promise.all([
      refresh(),
      refreshNuxtData('account-summary'),
      refreshNuxtData('account-addresses'),
      refreshNuxtData('my-bids'),
    ])
    saveMessage.value = 'Data akun diperbarui.'
  } catch {
    saveFailed.value = true
    saveMessage.value = 'Gagal menyimpan data akun. Coba lagi.'
  } finally {
    saving.value = false
  }
}

const sendReset = async () => {
  if (!customer.value || sendingReset.value) return
  sendingReset.value = true
  resetMessage.value = ''
  resetFailed.value = false
  try {
    // The route answers 201 with a text/plain "Created" body. Ask the client for
    // the raw Response so that 201 is read as sent instead of a JSON parse error.
    const response = await sdk.auth.$actorType.$authProvider.resetPassword.mutate({
      $actorType: 'customer',
      $authProvider: 'emailpass',
      identifier: customer.value.email,
      metadata: {},
      fetchOptions: { headers: { Accept: 'text/plain' } },
    })
    if (!(response instanceof Response && response.ok)) throw new Error('reset-password failed')
    resetMessage.value = `Tautan ganti sandi dikirim ke ${customer.value.email}.`
  } catch {
    resetFailed.value = true
    resetMessage.value = 'Gagal mengirim tautan. Coba lagi sebentar lagi.'
  } finally {
    sendingReset.value = false
  }
}
</script>

<template>
  <div :class="CONTAINER" class="pb-10 md:pb-16">
    <div class="grid pt-5 md:grid-cols-[232px_minmax(0,1fr)] md:gap-12 md:pt-8">
      <OrganismsAccountSidebar
        @logout="logout"
      />

      <div class="min-w-0">
        <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Pengaturan</h1>
        <p class="mt-0.5 text-sm text-subtle-foreground">Profil dan keamanan akun.</p>

        <div v-if="pending && !customer" aria-busy="true" aria-label="Memuat pengaturan" class="mt-5 grid gap-3">
          <Skeleton class="h-4 w-24" />
          <Skeleton class="h-[220px] rounded-2xl" />
        </div>

        <MoleculesStatePanel
          v-else-if="!customer"
          error
          class="mt-4"
          message="Data akun belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="refresh()"
        />

        <template v-else>
          <section aria-labelledby="settings-profile" class="mt-5 rounded-2xl border border-border p-4 md:p-6">
            <h2 id="settings-profile" class="text-lg font-extrabold tracking-[-0.02em]">Profil</h2>
            <p class="mt-1 text-sm text-subtle-foreground">
              Nama Anda tampil disamarkan di riwayat bid, misalnya Bud***x7.
            </p>

            <form
              class="mt-4 grid gap-3.5 md:grid-cols-[56px_minmax(0,1fr)] md:items-start md:gap-6"
              novalidate
              @submit.prevent="save"
            >
              <span
                aria-hidden="true"
                class="grid size-14 place-items-center rounded-full bg-brand-soft text-lg font-bold text-primary"
              >
                {{ accountInitials(customer) }}
              </span>

              <div class="grid min-w-0 gap-3.5">
                <div class="grid grid-cols-2 gap-2.5">
                  <MoleculesFormField
                    id="settings-first-name"
                    v-model="form.firstName"
                    label="Nama depan"
                    autocomplete="given-name"
                    :error="errors.firstName"
                    @blur="touched.add('firstName')"
                  />
                  <MoleculesFormField
                    id="settings-last-name"
                    v-model="form.lastName"
                    label="Nama belakang"
                    autocomplete="family-name"
                    :error="errors.lastName"
                    @blur="touched.add('lastName')"
                  />
                </div>

                <div class="grid gap-3.5 md:grid-cols-2 md:items-start">
                  <MoleculesFormField
                    id="settings-phone"
                    v-model="form.phone"
                    label="WhatsApp"
                    type="tel"
                    autocomplete="tel"
                    inputmode="tel"
                    :error="errors.phone"
                    @blur="touched.add('phone')"
                  />

                  <div class="grid gap-1.5">
                    <span class="text-sm font-semibold">Email</span>
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="text-base break-all">{{ customer.email }}</span>
                      <span class="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2 py-0.5 text-xs font-semibold text-primary">
                        <IconsLock class="size-3" />
                        Identitas akun
                      </span>
                    </div>
                    <p class="text-xs text-muted-foreground">Email tidak bisa diubah di sini.</p>
                  </div>
                </div>

                <p
                  v-if="saveMessage"
                  role="status"
                  class="rounded-xl px-3 py-2 text-sm"
                  :class="statusClass(saveFailed)"
                >
                  {{ saveMessage }}
                </p>

                <div class="flex flex-col gap-2 md:flex-row-reverse md:justify-start">
                  <Button
                    type="submit"
                    class="h-11 w-full rounded-full text-sm font-semibold md:w-auto md:px-5"
                    :disabled="saving || !dirty"
                  >
                    {{ saving ? 'Menyimpan…' : 'Simpan perubahan' }}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    class="h-11 w-full rounded-full text-sm font-semibold md:w-auto md:px-5"
                    :disabled="saving || !dirty"
                    @click="cancel"
                  >
                    Batal
                  </Button>
                </div>
              </div>
            </form>
          </section>

          <section aria-labelledby="settings-password" class="mt-4 rounded-2xl border border-border p-4 md:p-6">
            <h2 id="settings-password" class="text-lg font-extrabold tracking-[-0.02em]">Keamanan</h2>
            <div class="mt-3 grid gap-3.5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-6">
              <div class="min-w-0">
                <h3 class="text-sm font-semibold">Kata sandi</h3>
                <p class="mt-1 text-sm text-subtle-foreground">
                  Kami kirim tautan ke <b class="font-semibold text-foreground">{{ customer.email }}</b>. Buka tautan
                  itu untuk memasang sandi baru.
                </p>
              </div>

              <Button
                variant="outline"
                class="h-11 w-full rounded-full text-sm font-semibold md:w-auto md:px-5"
                :disabled="sendingReset"
                @click="sendReset"
              >
                {{ sendingReset ? 'Mengirim…' : 'Kirim tautan ganti sandi' }}
              </Button>
            </div>

            <p
              v-if="resetMessage"
              role="status"
              class="mt-3 rounded-xl px-3 py-2 text-sm"
              :class="statusClass(resetFailed)"
            >
              {{ resetMessage }}
            </p>
          </section>
        </template>
      </div>
    </div>
  </div>
</template>
