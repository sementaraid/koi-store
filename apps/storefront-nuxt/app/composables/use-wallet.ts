import type { PlatformBank } from '~/utils/my-bids'
import type { TopupRequest, WalletTransaction } from '~/utils/topup'

export type WalletData = {
  balance: number
  transactions: WalletTransaction[]
  requests: TopupRequest[]
  bank: PlatformBank | null
}

export const useWallet = () => {
  const sdk = useSdk()
  const token = useCustomerToken()

  return useAsyncData<WalletData | null>(
    'account-wallet',
    async () => {
      if (!token.value) return null

      const [wallet, topups, bank] = await Promise.all([
        sdk.store.wallet.query({ limit: 20, offset: 0 }),
        sdk.store.topupRequests.query({ limit: 20, offset: 0 } as never).catch(() => ({ requests: [] as never[] })),
        sdk.store.platformBankAccount.query({} as never).catch(() => null),
      ])

      return {
        balance: wallet.balance,
        transactions: wallet.transactions,
        requests: topups.requests,
        bank,
      }
    },
    { watch: [token] },
  )
}
