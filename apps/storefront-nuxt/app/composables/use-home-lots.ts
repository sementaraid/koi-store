import { isOpenLot, toHomeLot } from '~/utils/lots'

export const useHomeLots = () => {
  const sdk = useSdk()

  return useLazyAsyncData('home-lots', async () => {
    const page = await sdk.store.lots.query({ status: 'live', limit: 100 } as never)
    const now = Date.now()

    const lots = page.lots
      .filter((lot) => isOpenLot(lot, now))
      .sort((a, b) => Date.parse(a.end_time) - Date.parse(b.end_time))
      .map((lot) => toHomeLot(lot, now))

    return { lots, count: page.count ?? lots.length }
  })
}
