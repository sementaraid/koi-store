import { ClientError } from '@mercurjs/client'
import type { FarmAuction, FarmSeller } from '~/utils/farm'

export type FarmData = {
  seller: FarmSeller | null
  auctions: FarmAuction[]
  count: number
}

type SellersPage = {
  seller_members?: { seller?: FarmSeller | null }[] | null
}

const NO_FARM: FarmData = { seller: null, auctions: [], count: 0 }

export const useFarm = () => {
  const sdk = useVendorSdk()
  const member = useMemberToken()

  return useAsyncData<FarmData>(
    'farm',
    async () => {
      if (!member.value) return NO_FARM

      const page = await (sdk.vendor.sellers.query({
        fields: '+seller.payment_details.*',
      } as never) as unknown as Promise<SellersPage>).catch((error: unknown) => {
        if (error instanceof ClientError && error.status === 401) return null
        throw error
      })
      const seller = page?.seller_members?.[0]?.seller ?? null
      if (!seller || seller.status !== 'open') return { ...NO_FARM, seller }

      const headers = { authorization: `Bearer ${member.value}`, 'x-seller-id': seller.id }
      const auctions = (await sdk.vendor.auctions.query({
        limit: 100,
        offset: 0,
        fetchOptions: { headers },
      } as never)) as unknown as { auctions: FarmAuction[]; count: number }

      return { seller, auctions: auctions.auctions, count: auctions.count }
    },
    { watch: [member] },
  )
}
