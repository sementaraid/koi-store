import type { MyBidRow, WonLotRow } from '~/utils/account'
import type { PlatformBank } from '~/utils/my-bids'

export type MyBidsData = {
  lots: MyBidRow[]
  won: WonLotRow[]
  bank: PlatformBank | null
  balance: number | null
}

export const useMyBids = () => {
  const sdk = useSdk()
  const token = useCustomerToken()

  return useAsyncData<MyBidsData | null>(
    'my-bids',
    async () => {
      if (!token.value) return null

      const [bids, won, bank, wallet] = await Promise.all([
        sdk.store.myBids.query({}).catch(() => ({ lots: [] as never[] })),
        sdk.store.wonLots.query({ limit: 100, offset: 0 } as never).catch(() => ({ lots: [] as never[] })),
        sdk.store.platformBankAccount.query({} as never).catch(() => null),
        sdk.store.wallet.query({ limit: 1, offset: 0 }).catch(() => null),
      ])

      return {
        lots: bids.lots,
        won: won.lots,
        bank,
        balance: wallet?.balance ?? null,
      }
    },
    { watch: [token] },
  )
}
