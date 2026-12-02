<script setup lang="ts">
import { Button } from '@sementaraid/vue/button'
import { Skeleton } from '@sementaraid/vue/skeleton'
import type { ReviewTab } from '~/utils/reviews'

useSeoMeta({ title: `Ulasan · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.reviews } }, { replace: true })
}

const data = useReviews()
const { logout } = useAuth()

const tab = ref<ReviewTab>('pending')
// "Nanti saja" hides the form for this session only; nothing is stored.
const dismissed = ref<string[]>([])

const won = computed(() => data.data.value?.won ?? [])
const pendingLots = computed(() => rateableLots(won.value).filter((lot) => !dismissed.value.includes(lot.id)))
const reviews = computed(() => reviewedLots(won.value))
const counts = computed(() => ({ pending: pendingLots.value.length, done: reviews.value.length }))

const pending = computed(() => data.status.value === 'idle' || data.status.value === 'pending')

const dismiss = (id: string) => {
  if (!dismissed.value.includes(id)) dismissed.value.push(id)
}

const refreshAll = async () => {
  await Promise.all([data.refresh(), refreshNuxtData('my-bids'), refreshNuxtData('account-summary')])
}
</script>

<template>
  <div :class="CONTAINER" class="pb-10 md:pb-16">
    <div class="grid pt-5 md:grid-cols-[232px_minmax(0,1fr)] md:gap-12 md:pt-8">
      <OrganismsAccountSidebar
        @logout="logout"
      />

      <div class="min-w-0">
        <NuxtLink
          :to="ROUTES.account"
          class="-ml-2 mb-1 inline-flex h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-subtle-foreground md:hidden"
        >
          <IconsArrowLeft class="size-4" />
          Akun
        </NuxtLink>
        <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Ulasan</h1>
        <p class="mt-0.5 text-[14.5px] text-subtle-foreground">Ulasan Anda membantu pembeli lain memilih farm terpercaya.</p>

        <MoleculesReviewTabs :tab :counts @select="tab = $event" />

        <div v-if="pending && !data.data.value" aria-busy="true" aria-label="Memuat ulasan" class="mt-4 grid gap-2.5">
          <Skeleton v-for="n in 2" :key="n" class="h-[247px] rounded-2xl" />
        </div>

        <MoleculesStatePanel
          v-else-if="!data.data.value"
          error
          class="mt-4"
          message="Ulasan belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="data.refresh()"
        />

        <template v-else-if="tab === 'pending'">
          <div v-if="pendingLots.length" class="mt-4 grid gap-2.5">
            <MoleculesLotRatingForm
              v-for="lot in pendingLots"
              :key="lot.id"
              :lot
              @done="refreshAll"
            >
              <template #cancel>
                <Button
                  type="button"
                  variant="outline"
                  class="h-11 flex-1 rounded-full text-sm font-semibold md:flex-none md:px-4"
                  @click="dismiss(lot.id)"
                >
                  Nanti saja
                </Button>
              </template>
            </MoleculesLotRatingForm>
          </div>

          <div
            v-else
            class="mt-4 rounded-2xl border border-dashed border-border px-4 py-8 text-center"
          >
            <b class="block text-[15px]">Tidak ada lot menunggu ulasan</b>
            <p class="mt-1 text-[13px] text-subtle-foreground">
              Lot yang sudah dikirim atau diterima muncul di sini untuk dinilai.
            </p>
            <NuxtLink
              :to="ROUTES.myBids"
              class="mt-3 inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              Ke Bid Saya
            </NuxtLink>
          </div>

          <div
            v-if="pendingLots.length"
            class="mt-4 flex gap-2.5 rounded-xl bg-brand-soft px-3.5 py-3 text-[12.5px] leading-relaxed text-subtle-foreground"
          >
            <IconsInfo class="mt-0.5 size-4 shrink-0 text-primary" />
            <p>
              Klaim DOA tidak memengaruhi hak Anda menulis ulasan.
              Ulasan tampil dengan nama depan Anda.
            </p>
          </div>
        </template>

        <template v-else>
          <div v-if="reviews.length" class="mt-4 grid gap-2.5">
            <article
              v-for="lot in reviews"
              :key="lot.id"
              class="flex items-start gap-3 rounded-2xl border border-border p-4"
            >
              <span class="size-14 shrink-0 overflow-hidden rounded-xl bg-pond">
                <AtomsKoiThumb :src="lot.product.thumbnail ?? undefined" :alt="wonLotTitle(lot)" />
              </span>
              <div class="min-w-0 flex-1">
                <div class="flex items-start justify-between gap-3">
                  <div class="min-w-0">
                    <h3 class="truncate text-[15px] font-bold">{{ wonLotTitle(lot) }}</h3>
                    <p class="truncate text-[12.5px] text-muted-foreground">
                      {{ lot.seller.name }}
                      <template v-if="lot.rating?.created_at"> · {{ formatDateTimeShort(lot.rating.created_at) }}</template>
                    </p>
                  </div>
                  <span class="shrink-0 rounded-full bg-success-soft px-2 py-0.5 text-[11.5px] font-semibold text-success">
                    Terkirim
                  </span>
                </div>
                <div class="mt-2">
                  <MoleculesStarRating :model-value="lot.rating?.stars ?? 0" size="sm" />
                </div>
                <p
                  v-if="lot.rating?.comment"
                  class="mt-2 text-[13.5px] leading-relaxed whitespace-pre-line text-subtle-foreground"
                >
                  {{ lot.rating.comment }}
                </p>
              </div>
            </article>
          </div>

          <div
            v-else
            class="mt-4 rounded-2xl border border-dashed border-border px-4 py-8 text-center"
          >
            <b class="block text-[15px]">Belum ada ulasan</b>
            <p class="mt-1 text-[13px] text-subtle-foreground">
              Setelah koi tiba, nilai farm dari halaman Bid Saya.
            </p>
            <NuxtLink
              :to="ROUTES.myBids"
              class="mt-3 inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              Ke Bid Saya
            </NuxtLink>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
