import type { SoldLotsPage, VendorClaim } from '~/utils/sold-lots'
import { SOLD_PER_PAGE } from '~/utils/sold-lots'

type ClaimsPage = { claims: VendorClaim[] }

export const useSoldLots = (sellerId: Ref<string | null>, page: Ref<number>) => {
  const sdk = useVendorSdk()
  const member = useMemberToken()

  const headers = () => ({ authorization: `Bearer ${member.value}`, 'x-seller-id': sellerId.value ?? '' })

  const data = useAsyncData(
    () => `farm-sold-${sellerId.value}-${page.value}`,
    async () => {
      if (!sellerId.value || !member.value) return null
      const [lots, claims] = await Promise.all([
        sdk.vendor.soldLots.query({
          limit: SOLD_PER_PAGE,
          offset: (page.value - 1) * SOLD_PER_PAGE,
          fetchOptions: { headers: headers() },
        } as never) as unknown as Promise<SoldLotsPage>,
        (sdk.vendor.claims.query({ limit: 100, offset: 0, fetchOptions: { headers: headers() } } as never) as unknown as Promise<ClaimsPage>)
          .then((res) => res.claims)
          .catch(() => null),
      ])
      return { lots: lots.lots, count: lots.count, claims }
    },
    { watch: [sellerId, page] },
  )

  const reveal = (id: string) =>
    sdk.vendor.soldLots.$id.reveal
      .mutate({ $id: id, field: 'shipping_address', fetchOptions: { headers: headers() } } as never)
      .then((res) => res.value)

  const ship = (id: string, trackingNumber?: string) =>
    sdk.vendor.soldLots.$id.shipped.mutate({
      $id: id,
      ...(trackingNumber ? { tracking_number: trackingNumber } : {}),
      fetchOptions: { headers: headers() },
    } as never)

  const decideClaim = (id: string, action: 'accept' | 'dispute' | 'resolve') =>
    sdk.vendor.claims.$id[action].mutate({ $id: id, fetchOptions: { headers: headers() } } as never)

  const claimVideo = async (id: string) => {
    const response = (await sdk.vendor.claims.$id.video.query({
      $id: id,
      fetchOptions: { headers: { ...headers(), Accept: 'video/*' } },
    } as never)) as unknown
    if (!(response instanceof Response)) throw new Error('Video unboxing tidak dapat dimuat.')
    return URL.createObjectURL(await response.blob())
  }

  return { data, reveal, ship, decideClaim, claimVideo }
}
