import { toUpcomingAuctions } from '~/utils/lots'

export const useUpcomingAuctions = () => {
  const sdk = useSdk()

  return useLazyAsyncData('upcoming-auctions', async () => {
    const page = await sdk.store.lots.query({ status: 'scheduled', limit: 100 } as never)
    return toUpcomingAuctions(page.lots, Date.now())
  })
}
