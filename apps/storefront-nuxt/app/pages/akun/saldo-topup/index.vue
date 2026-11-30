<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Skeleton } from '@sementaraid/vue/skeleton'
import {
  TOPUP_PRESETS,
  TOPUP_STATUS_LABELS,
  TOPUP_STATUS_TONES,
  formatTopupInput,
  parseTopupInput,
  transactionLabel,
} from '~/utils/topup'

useSeoMeta({ title: `Saldo & top-up · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.topup } }, { replace: true })
}

const sdk = useSdk()
const data = useWallet()
const { logout } = useAuth()

const amountText = ref('')
const custom = ref(false)
const file = ref<File | null>(null)
const fileError = ref('')
const failure = ref('')
const successMessage = ref('')
const submitting = ref(false)

const amount = computed(() => parseTopupInput(amountText.value))
const bank = computed(() => data.data.value?.bank ?? null)
const pending = computed(() => data.status.value === 'idle' || data.status.value === 'pending')


const requests = computed(() =>
  [...(data.data.value?.requests ?? [])].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)),
)
const transactions = computed(() => data.data.value?.transactions ?? [])

const choose = (value: number) => {
  custom.value = false
  amountText.value = formatTopupInput(String(value))
  successMessage.value = ''
}

const chooseCustom = () => {
  custom.value = true
  amountText.value = ''
}

const onAmount = (event: Event) => {
  const input = event.target as HTMLInputElement
  amountText.value = formatTopupInput(input.value)
  input.value = amountText.value
  successMessage.value = ''
}

const pick = (event: Event) => {
  const input = event.target as HTMLInputElement
  const next = input.files?.[0]
  fileError.value = ''
  if (!next) {
    file.value = null
    return
  }
  const invalid = proofFileError(next)
  if (invalid) {
    fileError.value = invalid
    file.value = null
    input.value = ''
    return
  }
  file.value = next
}

const submit = async () => {
  if (submitting.value) return
  failure.value = ''
  successMessage.value = ''
  if (!amount.value) {
    failure.value = 'Isi nominal top-up dulu.'
    return
  }
  if (!file.value) {
    failure.value = 'Unggah bukti transfer dulu untuk mengirim.'
    return
  }

  submitting.value = true
  try {
    await sdk.store.topupRequests.mutate({ amount: amount.value, screenshot: file.value } as never)
    successMessage.value = 'Permintaan top-up terkirim. Admin akan memeriksa bukti transfer Anda.'
    file.value = null
    await Promise.all([data.refresh(), refreshNuxtData('account-summary')])
  } catch {
    failure.value = 'Gagal mengirim permintaan top-up. Coba lagi.'
  } finally {
    submitting.value = false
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
        <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Saldo & top-up</h1>
        <p class="mt-0.5 text-[14.5px] text-subtle-foreground">
          Isi saldo untuk biaya ikut lelang. Admin memeriksa bukti transfer Anda.
        </p>

        <template v-if="pending && !data.data.value">
          <div aria-busy="true" aria-label="Memuat saldo" class="mt-4 rounded-2xl bg-brand-soft p-4">
            <p class="text-[12.5px] font-semibold text-primary">Saldo tersedia</p>
            <Skeleton class="mt-1 h-[42px] w-52" />
            <p class="mt-1 text-[12.5px] text-primary">Dipakai untuk biaya ikut lelang. Sisa saldo tidak hangus.</p>
          </div>
          <div class="mt-4 grid gap-3" style="max-width: 48rem">
            <Skeleton class="h-[186px] rounded-2xl md:h-[138px]" />
            <Skeleton class="h-[285px] rounded-2xl md:h-[266px]" />
            <Skeleton class="h-[189px] rounded-2xl md:h-[183px]" />
          </div>
        </template>

        <MoleculesStatePanel
          v-else-if="!data.data.value"
          error
          class="mt-4"
          message="Saldo belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="data.refresh()"
        />

        <template v-else>
          <div class="mt-4 rounded-2xl bg-brand-soft p-4">
            <p class="text-[12.5px] font-semibold text-primary">Saldo tersedia</p>
            <p class="mt-1 text-[28px] font-extrabold tracking-[-0.02em] text-primary tabular-nums">
              {{ formatPrice(data.data.value.balance) }}
            </p>
            <p class="mt-1 text-[12.5px] text-primary">
              Dipakai untuk biaya ikut lelang. Sisa saldo tidak hangus.
            </p>
          </div>

          <div class="mt-4 grid gap-3" style="max-width: 48rem">
            <section aria-labelledby="topup-amount" class="rounded-2xl border border-border p-4">
              <h2 id="topup-amount" class="text-[16px] font-bold">Top-up saldo</h2>
              <fieldset class="mt-3">
                <legend class="text-[13px] font-semibold">1. Pilih nominal</legend>
                <div class="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <button
                    v-for="preset in TOPUP_PRESETS"
                    :key="preset"
                    type="button"
                    class="h-10 rounded-full border text-[13px] font-semibold tabular-nums"
                    :class="!custom && amount === preset ? 'border-primary bg-brand-soft text-primary' : 'border-border'"
                    @click="choose(preset)"
                  >
                    {{ formatShortPrice(preset) }}
                  </button>
                  <button
                    type="button"
                    class="h-10 rounded-full border text-[13px] font-semibold"
                    :class="custom ? 'border-primary bg-brand-soft text-primary' : 'border-border'"
                    @click="chooseCustom"
                  >
                    Lainnya
                  </button>
                </div>

                <div v-if="custom" class="mt-2 flex h-[50px] items-center rounded-xl border border-border px-3.5 focus-within:border-primary">
                  <span class="mr-2 text-[15px] font-semibold text-subtle-foreground">Rp</span>
                  <input
                    id="topup-amount"
                    :value="amountText"
                    inputmode="numeric"
                    autocomplete="off"
                    placeholder="1.000.000"
                    class="h-full min-w-0 flex-1 bg-transparent text-[15px] font-semibold outline-none placeholder:font-normal placeholder:text-muted-foreground"
                    aria-label="Nominal top-up"
                    @input="onAmount"
                  />
                </div>
                <p v-if="amount" class="mt-2 text-[12.5px] text-subtle-foreground">
                  Nominal top-up <b class="font-semibold text-foreground tabular-nums">{{ formatPrice(amount) }}</b>
                </p>
              </fieldset>
            </section>

            <MoleculesPaymentBank
              :bank
              title="2. Transfer ke rekening ini"
              note="Transfer sebesar nominal top-up, lalu unggah buktinya di bawah."
            />

            <section aria-labelledby="topup-proof" class="rounded-2xl border border-border p-4">
              <fieldset>
                <legend id="topup-proof" class="text-[13px] font-semibold">3. Unggah bukti transfer</legend>
                <label class="mt-2 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border px-3.5 py-3 text-[13px] hover:border-primary">
                  <IconsUpload class="size-5 shrink-0 text-primary" />
                  <span class="min-w-0 flex-1">
                    <b class="block truncate font-semibold">{{ file ? file.name : 'Pilih file bukti transfer' }}</b>
                    <span class="text-[12px] text-muted-foreground">JPG, PNG, atau WEBP · maks 5 MB</span>
                  </span>
                  <input type="file" accept="image/jpeg,image/png,image/webp" class="sr-only" @change="pick" />
                </label>
                <p v-if="fileError" role="alert" class="mt-1 text-[12.5px] text-live">{{ fileError }}</p>
              </fieldset>

              <p v-if="failure" role="alert" class="mt-3 rounded-xl bg-live-soft px-3 py-2 text-[13px] text-live">
                {{ failure }}
              </p>
              <p v-if="successMessage" role="status" class="mt-3 rounded-xl bg-success-soft px-3 py-2 text-[13px] text-success">
                {{ successMessage }}
              </p>

              <Button
                class="mt-4 h-[46px] w-full rounded-full text-sm font-semibold md:h-10"
                :disabled="submitting || !bank"
                @click="submit"
              >
                {{ submitting ? 'Mengirim…' : 'Kirim permintaan top-up' }}
              </Button>
            </section>
          </div>

          <section aria-labelledby="topup-history" class="mt-7">
            <h2 id="topup-history" class="text-[17px] font-bold tracking-[-0.01em]">Riwayat saldo</h2>

            <div v-if="requests.length" class="mt-2.5 grid gap-2">
              <div
                v-for="request in requests"
                :key="request.id"
                class="flex items-center gap-3 rounded-2xl border border-border px-3.5 py-2.5"
              >
                <div class="min-w-0 flex-1">
                  <b class="block text-[13.5px] tabular-nums">Top-up {{ formatPrice(request.amount) }}</b>
                  <p class="text-[12px] text-muted-foreground">{{ formatDateTimeShort(request.created_at) }}</p>
                  <p v-if="request.reason" class="text-[12px] text-live">{{ request.reason }}</p>
                </div>
                <span
                  class="shrink-0 rounded-full px-2 py-0.5 text-[11.5px] font-semibold"
                  :class="TOPUP_STATUS_TONES[request.status]"
                >
                  {{ TOPUP_STATUS_LABELS[request.status] }}
                </span>
              </div>
            </div>

            <div v-if="transactions.length" class="mt-2.5 overflow-hidden rounded-2xl border border-border">
              <div
                v-for="transaction in transactions"
                :key="transaction.id"
                class="flex items-center gap-3 border-t border-border px-3.5 py-2.5 first:border-t-0"
              >
                <div class="min-w-0 flex-1">
                  <b class="block truncate text-[13.5px]">{{ transactionLabel(transaction.type) }}</b>
                  <p class="truncate text-[12px] text-muted-foreground">
                    {{ transaction.description ?? '—' }} · {{ formatDateTimeShort(transaction.created_at) }}
                  </p>
                </div>
                <b
                  class="shrink-0 text-[13.5px] tabular-nums"
                  :class="transaction.amount >= 0 ? 'text-success' : 'text-foreground'"
                >
                  {{ transaction.amount >= 0 ? '+' : '-' }}{{ formatPrice(Math.abs(transaction.amount)) }}
                </b>
              </div>
            </div>

            <div v-if="!requests.length && !transactions.length" class="mt-2.5 rounded-2xl border border-border px-4 py-6 text-center text-[13.5px] text-subtle-foreground">
              Belum ada riwayat saldo.
            </div>
          </section>
        </template>
      </div>
    </div>
  </div>
</template>
