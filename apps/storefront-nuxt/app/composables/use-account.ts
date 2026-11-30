import type { AccountData, MyBidRow } from '~/utils/account'

export const useActiveBidCount = () => {
  const sdk = useSdk()
  const token = useCustomerToken()
  const now = useNow()
  const { data } = useAsyncData<MyBidRow[]>(
    'active-bids',
    () => (token.value ? sdk.store.myBids.query({}).then((res) => res.lots).catch(() => []) : Promise.resolve([])),
    { watch: [token], default: () => [] },
  )
  return computed(() => activeBids(data.value, now.value).length)
}

export const useAccount = () => {
  const sdk = useSdk()
  const token = useCustomerToken()

  return useAsyncData<AccountData | null>(
    'account-summary',
    async () => {
      if (!token.value) return null

      const [customer, wallet, myBids, won] = await Promise.all([
        sdk.store.customers.me.query({ fields: 'id,email,first_name,last_name,phone,*addresses' } as never),
        sdk.store.wallet.query({ limit: 1, offset: 0 }).catch(() => null),
        sdk.store.myBids.query({}).catch(() => ({ lots: [] as never[] })),
        sdk.store.wonLots.query({ limit: 100, offset: 0 } as never).catch(() => ({ lots: [] as never[], count: 0 })),
      ])

      return {
        customer: customer.customer,
        balance: wallet?.balance ?? null,
        myBids: myBids.lots,
        wonLots: won.lots,
      }
    },
    { watch: [token] },
  )
}
