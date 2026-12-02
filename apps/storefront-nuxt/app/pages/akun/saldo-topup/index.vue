<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Skeleton } from '@sementaraid/vue/skeleton'
import {
  TOPUP_PRESETS,
  formatTopupInput,
  mergeWalletHistory,
  parseTopupInput,
  pendingTopupTotal,
} from '~/utils/topup'

useSeoMeta({ title: `Saldo & top-up · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.topup } }, { replace: true })
}

const sdk = useSdk()
const data = useWallet()
const { logout } = useAuth()

const amountInput = ref<HTMLInputElement | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)
const dragging = ref(false)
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
const processing = computed(() => pendingTopupTotal(data.data.value?.requests ?? []))
const history = computed(() =>
  mergeWalletHistory(
    data.data.value?.transactions ?? [],
    data.data.value?.requests ?? [],
    bank.value?.bank_name ?? null,
  ),
)
const balanceAfter = computed(() =>
  amount.value && data.data.value ? data.data.value.balance + amount.value : null,
)

const choose = (value: number) => {
  custom.value = false
  amountText.value = formatTopupInput(String(value))
  successMessage.value = ''
}

const chooseCustom = () => {
  custom.value = true
  amountText.value = ''
  successMessage.value = ''
  nextTick(() => amountInput.value?.focus())
}

const onAmount = (event: Event) => {
  const input = event.target as HTMLInputElement
  custom.value = true
  amountText.value = formatTopupInput(input.value)
  input.value = amountText.value
  successMessage.value = ''
}

const setFile = (next: File | undefined) => {
  fileError.value = ''
  if (!next) {
    file.value = null
    return
  }
  const invalid = proofFileError(next)
  if (invalid) {
    fileError.value = invalid
    file.value = null
    if (fileInput.value) fileInput.value.value = ''
    return
  }
  file.value = next
}

const pick = (event: Event) => setFile((event.target as HTMLInputElement).files?.[0])

const drop = (event: DragEvent) => {
  dragging.value = false
  setFile(event.dataTransfer?.files?.[0])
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
    if (fileInput.value) fileInput.value.value = ''
    amountText.value = ''
    custom.value = false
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
      <OrganismsAccountSidebar @logout="logout" />

      <div class="min-w-0">
        <NuxtLink
          :to="ROUTES.account"
          class="mb-2 flex min-h-11 w-fit items-center gap-2 text-sm text-subtle-foreground md:hidden"
        >
          <IconsArrowLeft class="size-4" />
          Akun
        </NuxtLink>
        <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Saldo & top-up</h1>
        <p class="mt-0.5 text-sm text-subtle-foreground">
          Saldo dipakai untuk biaya ikut lelang dan biaya listing farm.
        </p>

        <template v-if="pending && !data.data.value">
          <div aria-busy="true" aria-label="Memuat saldo" class="mt-4">
            <Skeleton class="h-[96px] rounded-2xl" />
            <div class="mt-4 grid gap-3 lg:grid-cols-[minmax(0,1fr)_340px]">
              <Skeleton class="h-[240px] rounded-2xl" />
              <Skeleton class="h-[200px] rounded-2xl" />
            </div>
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
          <MoleculesTopupSummary class="mt-4" :balance="data.data.value.balance" :processing />

          <div class="mt-4 grid gap-3 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
            <section aria-labelledby="topup-step-1" class="rounded-2xl border border-border p-4 md:p-5">
              <h2 id="topup-step-1" class="flex items-center gap-2.5 text-base font-bold">
                <span class="grid size-6 place-items-center rounded-full bg-primary text-xs text-primary-foreground" aria-hidden="true">1</span>
                Pilih nominal
              </h2>
              <div class="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Pilihan nominal">
                <button
                  v-for="preset in TOPUP_PRESETS"
                  :key="preset"
                  type="button"
                  class="h-11 rounded-full border text-sm font-semibold tabular-nums focus-visible:outline-2 focus-visible:outline-primary"
                  :class="!custom && amount === preset ? 'border-primary bg-brand-soft text-primary' : 'border-border'"
                  :aria-pressed="!custom && amount === preset"
                  @click="choose(preset)"
                >
                  {{ formatShortPrice(preset) }}
                </button>
                <button
                  type="button"
                  class="h-11 rounded-full border text-sm font-semibold focus-visible:outline-2 focus-visible:outline-primary"
                  :class="custom ? 'border-primary bg-brand-soft text-primary' : 'border-border'"
                  :aria-pressed="custom"
                  @click="chooseCustom"
                >
                  Lainnya
                </button>
              </div>

              <label for="topup-amount" class="mt-4 block text-sm font-semibold">Nominal top-up</label>
              <div class="mt-1.5 flex h-12 items-center rounded-xl border border-border px-3.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-brand-soft">
                <span class="mr-2 text-base font-semibold text-subtle-foreground">Rp</span>
                <input
                  id="topup-amount"
                  ref="amountInput"
                  :value="amountText"
                  inputmode="numeric"
                  autocomplete="off"
                  placeholder="Isi nominal"
                  class="h-full min-w-0 flex-1 bg-transparent text-lg font-bold tabular-nums outline-none placeholder:text-base placeholder:font-normal placeholder:text-muted-foreground"
                  @input="onAmount"
                />
              </div>
              <p class="mt-1.5 text-xs text-subtle-foreground tabular-nums">
                <template v-if="balanceAfter !== null">Saldo setelah top-up: {{ formatPrice(balanceAfter) }}</template>
                <template v-else>Pilih nominal atau isi sendiri.</template>
              </p>
            </section>

            <div class="grid gap-3 lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <MoleculesPaymentBank
                :bank
                :amount
                title="Rekening tujuan"
                note="Transfer tepat sesuai nominal, lalu unggah buktinya."
              />
              <p v-if="bank" class="flex items-start gap-2 rounded-xl bg-brand-soft px-3.5 py-3 text-sm text-primary">
                <IconsClock class="mt-0.5 size-4 shrink-0" />
                Admin mencocokkan mutasi, biasanya kurang dari 60 menit.
              </p>
            </div>

            <section aria-labelledby="topup-step-2" class="rounded-2xl border border-border p-4 md:p-5 lg:col-start-1 lg:row-start-2">
              <h2 id="topup-step-2" class="flex items-center gap-2.5 text-base font-bold">
                <span class="grid size-6 place-items-center rounded-full bg-primary text-xs text-primary-foreground" aria-hidden="true">2</span>
                Transfer, lalu unggah bukti
              </h2>
              <label
                class="mt-3 flex min-h-[64px] cursor-pointer items-center gap-3 rounded-xl border border-dashed px-3.5 py-3 text-sm focus-within:outline-2 focus-within:outline-primary hover:border-primary"
                :class="dragging ? 'border-primary bg-brand-soft' : 'border-border'"
                @dragover.prevent="dragging = true"
                @dragleave="dragging = false"
                @drop.prevent="drop"
              >
                <IconsUpload class="size-5 shrink-0 text-primary" />
                <span class="min-w-0 flex-1">
                  <b class="block truncate font-semibold">{{ file ? file.name : 'Pilih file atau tarik ke sini' }}</b>
                  <span class="text-xs text-muted-foreground">JPG, PNG, atau WEBP · maks 5 MB</span>
                </span>
                <input
                  ref="fileInput"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  class="sr-only"
                  aria-label="Bukti transfer"
                  @change="pick"
                />
              </label>
              <p v-if="fileError" role="alert" class="mt-1 text-xs text-live">{{ fileError }}</p>

              <p v-if="failure" role="alert" class="mt-3 rounded-xl bg-live-soft px-3 py-2 text-sm text-live">
                {{ failure }}
              </p>
              <p v-if="successMessage" role="status" class="mt-3 rounded-xl bg-success-soft px-3 py-2 text-sm text-success">
                {{ successMessage }}
              </p>

              <Button
                class="mt-4 h-12 w-full rounded-full text-sm font-semibold"
                :disabled="submitting || !bank"
                @click="submit"
              >
                {{ submitting ? 'Mengirim…' : amount ? `Kirim permintaan top-up ${formatPrice(amount)}` : 'Kirim permintaan top-up' }}
              </Button>
            </section>
          </div>

          <section aria-labelledby="topup-history" class="mt-7">
            <h2 id="topup-history" class="text-lg font-bold tracking-[-0.01em]">Riwayat saldo</h2>
            <MoleculesTopupHistory :rows="history" />
          </section>
        </template>
      </div>
    </div>
  </div>
</template>
