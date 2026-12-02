import { ClientError } from '@mercurjs/client'
import type { FarmAuction, FarmRatings, FarmSeller, FarmSoldLots, FarmSummary } from '~/utils/farm'
import { farmSummary } from '~/utils/farm'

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
        fields:
          '+seller.payment_details.*,+seller.address.*,+seller.custom_fields.farm_photo_urls',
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

const EMPTY_SUMMARY = (now: number): FarmSummary => farmSummary(null, null, now)

// Header stats for the Farmer area (rating, lots sold, payouts this month).
// Best-effort: a failed source sets `error` and the page shows "—" rather than
// blocking the auction list. Sold lots are read one page of 100, the list max;
// a farm with more sold lots sees this month's payouts from the first page only.
export const useFarmSummary = (sellerId: Ref<string | null>) => {
  const sdk = useSdk()
  const vendorSdk = useVendorSdk()
  const member = useMemberToken()

  return useAsyncData<FarmSummary>(
    () => `farm-summary-${sellerId.value ?? 'none'}`,
    async () => {
      if (!sellerId.value || !member.value) return EMPTY_SUMMARY(Date.now())

      const headers = { authorization: `Bearer ${member.value}`, 'x-seller-id': sellerId.value }
      const [ratings, sold] = await Promise.all([
        (sdk.store.ratings.query({ seller_id: sellerId.value, limit: 1 } as never) as unknown as Promise<FarmRatings>)
          .catch(() => null),
        (vendorSdk.vendor.soldLots.query({
          limit: 100,
          offset: 0,
          fetchOptions: { headers },
        } as never) as unknown as Promise<FarmSoldLots>).catch(() => null),
      ])

      return farmSummary(ratings, sold, Date.now())
    },
    { watch: [sellerId] },
  )
}
