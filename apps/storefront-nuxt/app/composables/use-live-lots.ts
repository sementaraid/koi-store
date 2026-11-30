import { toAuctionLot } from '~/utils/auction'
import { isOpenLot, type StoreLot } from '~/utils/lots'

const PAGE_LIMIT = 100

export const useLiveLots = ({ immediate = true }: { immediate?: boolean } = {}) => {
  const sdk = useSdk()

  return useLazyAsyncData('auction-live-lots', async () => {
    const lots: StoreLot[] = []
    let count = 0
    do {
      const page = await sdk.store.lots.query({
        status: 'live',
        limit: PAGE_LIMIT,
        offset: lots.length,
      } as never)
      lots.push(...page.lots)
      count = page.count
      if (!page.lots.length) break
    } while (lots.length < count)

    const now = Date.now()
    return lots.filter((lot) => isOpenLot(lot, now)).map(toAuctionLot)
  }, { immediate })
}
