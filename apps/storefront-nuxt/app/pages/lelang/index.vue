<script setup lang="ts">
useSeoMeta({ title: `Lelang · ${SITE_NAME}` })

const route = useRoute()
const tab = computed(() => toAuctionTab(route.query.status))
const query = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))
const now = useNow()

const live = useLiveLots()
const upcoming = useUpcomingAuctions()
const results = useResultLots()

const pending = (status: string) => status === 'idle' || status === 'pending'

const liveLoading = computed(() => pending(live.status.value))
const summary = computed(() => summarizeLive(live.data.value ?? []))
</script>

<template>
  <div :class="CONTAINER">
    <SectionsAuctionHeader
      :summary
      :loading="liveLoading"
      :failed="live.status.value === 'error'"
      :query
    />

    <MoleculesAuctionTabs
      :tab
      :live-count="live.data.value?.length ?? null"
      :upcoming-count="upcoming.data.value?.length ?? null"
      :results-count="results.data.value?.count ?? null"
      :loading="liveLoading || pending(upcoming.status.value) || pending(results.status.value)"
    />

    <SectionsAuctionLive
      v-if="tab === 'live'"
      :lots="live.data.value"
      :loading="liveLoading"
      :failed="live.status.value === 'error'"
      :now
      :initial-query="query"
      @retry="live.refresh()"
    />

    <SectionsAuctionUpcoming
      v-else-if="tab === 'upcoming'"
      :auctions="upcoming.data.value"
      :loading="pending(upcoming.status.value)"
      :failed="upcoming.status.value === 'error'"
      @retry="upcoming.refresh()"
    />

    <SectionsAuctionResults
      v-else
      :page="results.data.value"
      :loading="pending(results.status.value)"
      :failed="results.status.value === 'error'"
      :loading-more="results.loadingMore.value"
      :more-failed="results.moreFailed.value"
      :now
      @retry="results.refresh()"
      @more="results.loadMore()"
    />
  </div>
</template>
