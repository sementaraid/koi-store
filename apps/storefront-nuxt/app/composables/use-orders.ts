import type { CatalogOrder } from '~/utils/orders'

export type OrdersData = {
  orders: CatalogOrder[]
  count: number
}

export const useOrders = () => {
  const sdk = useSdk()
  const token = useCustomerToken()

  return useAsyncData<OrdersData | null>(
    'account-orders',
    async () => {
      if (!token.value) return null
      const page = await sdk.store.orders.query({
        limit: 20,
        offset: 0,
        order: '-created_at',
        fields: 'id,display_id,status,payment_status,fulfillment_status,created_at,total,currency_code,*items',
      } as never)
      return { orders: page.orders, count: page.count }
    },
    { watch: [token] },
  )
}
