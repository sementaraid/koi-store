import { toAuctionLot, type LotsPage } from '~/utils/auction'

const PAGE_SIZE = 12

export const useResultLots = () => {
  const sdk = useSdk()
  const loadingMore = ref(false)
  const moreFailed = ref(false)

  const fetchPage = async (offset: number): Promise<LotsPage> => {
    const page = await sdk.store.lots.query({
      status: 'closed',
      limit: PAGE_SIZE,
      offset,
    } as never)
    return { lots: page.lots.map(toAuctionLot), count: page.count }
  }

  const results = useLazyAsyncData('auction-result-lots', () => fetchPage(0))

  const loadMore = async () => {
    const current = results.data.value
    if (!current || loadingMore.value) return
    loadingMore.value = true
    moreFailed.value = false
    try {
      const next = await fetchPage(current.lots.length)
      results.data.value = { lots: [...current.lots, ...next.lots], count: next.count }
    } catch {
      moreFailed.value = true
    } finally {
      loadingMore.value = false
    }
  }

  return { ...results, loadMore, loadingMore, moreFailed }
}
