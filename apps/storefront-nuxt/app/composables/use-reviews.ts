import type { WonLotRow } from '~/utils/account'

export type ReviewsData = { won: WonLotRow[] }

export const useReviews = () => {
  const sdk = useSdk()
  const token = useCustomerToken()

  return useAsyncData<ReviewsData | null>(
    'account-reviews',
    async () => {
      if (!token.value) return null
      const won = await sdk.store.wonLots.query({ limit: 100, offset: 0 } as never).catch(() => ({ lots: [] as never[] }))
      return { won: won.lots }
    },
    { watch: [token] },
  )
}
