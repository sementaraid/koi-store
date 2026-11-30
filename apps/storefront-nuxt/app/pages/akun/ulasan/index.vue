<script setup lang="ts">
import { Skeleton } from '@sementaraid/vue/skeleton'

useSeoMeta({ title: `Ulasan · ${SITE_NAME}`, robots: 'noindex, nofollow' })

const token = useCustomerToken()

if (!token.value) {
  await navigateTo({ path: ROUTES.login, query: { redirect: ROUTES.reviews } }, { replace: true })
}

const data = useReviews()
const { logout } = useAuth()

const won = computed(() => data.data.value?.won ?? [])
const rateable = computed(() => rateableLots(won.value))
const reviews = computed(() => reviewedLots(won.value))

const pending = computed(() => data.status.value === 'idle' || data.status.value === 'pending')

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
        <h1 class="text-2xl font-extrabold tracking-[-0.03em] md:text-[28px]">Ulasan</h1>
        <p class="mt-0.5 text-[14.5px] text-subtle-foreground">Penilaian Anda untuk farm yang mengirim koi.</p>

        <div v-if="pending && !data.data.value" aria-busy="true" aria-label="Memuat ulasan" class="mt-6">
          <Skeleton class="h-[26px] w-40" />
          <Skeleton class="mt-2.5 h-[247px] rounded-2xl" />
          <Skeleton class="mt-7 h-[26px] w-36" />
          <Skeleton class="mt-2.5 h-[93px] rounded-2xl" />
        </div>

        <MoleculesStatePanel
          v-else-if="!data.data.value"
          error
          class="mt-4"
          message="Ulasan belum bisa dimuat. Periksa koneksi Anda lalu coba lagi."
          @retry="data.refresh()"
        />

        <template v-else>
          <section v-if="rateable.length" aria-labelledby="reviews-pending" class="mt-6">
            <h2 id="reviews-pending" class="text-[17px] font-bold tracking-[-0.01em]">
              Belum dinilai
              <span class="text-[13px] font-semibold text-muted-foreground">{{ rateable.length }}</span>
            </h2>
            <div class="mt-2.5 grid gap-2.5">
              <MoleculesLotRatingForm
                v-for="lot in rateable"
                :key="lot.id"
                :lot
                @done="refreshAll"
              />
            </div>
          </section>

          <section aria-labelledby="reviews-done" class="mt-7">
            <h2 id="reviews-done" class="text-[17px] font-bold tracking-[-0.01em]">Ulasan Anda</h2>

            <div v-if="reviews.length" class="mt-2.5 grid gap-2.5">
              <article v-for="lot in reviews" :key="lot.id" class="min-w-0 rounded-2xl border border-border p-4">
                <div class="flex items-start justify-between gap-3">
                  <div class="min-w-0">
                    <MoleculesStarRating :model-value="lot.rating?.stars ?? 0" size="sm" />
                    <h3 class="mt-1 truncate text-[15px] font-bold">{{ lot.product.title ?? 'Lot' }}</h3>
                    <p class="truncate text-[12.5px] text-muted-foreground">
                      {{ lot.seller.name }}
                      <template v-if="lot.rating?.created_at"> · {{ formatDateTimeShort(lot.rating.created_at) }}</template>
                    </p>
                  </div>
                  <span class="shrink-0 rounded-full bg-success-soft px-2 py-0.5 text-[11.5px] font-semibold text-success">
                    Terkirim
                  </span>
                </div>
                <p v-if="lot.rating?.comment" class="mt-2 text-[13.5px] leading-relaxed whitespace-pre-line text-subtle-foreground">
                  {{ lot.rating.comment }}
                </p>
              </article>
            </div>

            <div
              v-else
              class="mt-2.5 rounded-2xl border border-border px-4 py-6 text-center text-[13.5px] text-subtle-foreground"
            >
              <template v-if="rateable.length">Belum ada ulasan. Nilai farm dari kartu di atas setelah koi tiba.</template>
              <template v-else>
                Belum ada ulasan. Setelah koi tiba, nilai farm dari halaman
                <NuxtLink :to="ROUTES.myBids" class="font-semibold text-primary hover:underline">Bid Saya</NuxtLink>.
              </template>
            </div>
          </section>
        </template>
      </div>
    </div>
  </div>
</template>
