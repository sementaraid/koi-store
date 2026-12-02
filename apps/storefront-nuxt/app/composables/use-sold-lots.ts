import type { SoldLotsPage, VendorClaim } from '~/utils/sold-lots'
import { SOLD_PER_PAGE } from '~/utils/sold-lots'

type ClaimsPage = { claims: VendorClaim[] }

const sellerHeaders = (sellerId: Ref<string | null>) => {
  const member = useMemberToken()
  return {
    headers: () => ({ authorization: `Bearer ${member.value}`, 'x-seller-id': sellerId.value ?? '' }),
    ready: () => Boolean(sellerId.value && member.value),
  }
}

// One filtered call per lot group (BE-2). Its `count` is the exact number for
// the matching tab, not just the current page.
export const useSoldLots = (
  sellerId: Ref<string | null>,
  statuses: readonly string[],
  page: Ref<number>,
) => {
  const sdk = useVendorSdk()
  const { headers, ready } = sellerHeaders(sellerId)
  const key = () => `farm-sold-${sellerId.value}-${statuses.join('-')}-${page.value}`

  const data = useAsyncData(
    key,
    async () => {
      if (!ready()) return null
      const result = (await sdk.vendor.soldLots.query({
        limit: SOLD_PER_PAGE,
        offset: (page.value - 1) * SOLD_PER_PAGE,
        status: [...statuses],
        fetchOptions: { headers: headers() },
      } as never)) as unknown as SoldLotsPage
      return { lots: result.lots, count: result.count }
    },
    { watch: [sellerId, page, () => statuses.join(',')] },
  )

  return { data }
}

export const useSoldLotClaims = (sellerId: Ref<string | null>) => {
  const sdk = useVendorSdk()
  const { headers, ready } = sellerHeaders(sellerId)

  const data = useAsyncData(
    () => `farm-sold-claims-${sellerId.value}`,
    async () => {
      if (!ready()) return null
      const result = await (
        sdk.vendor.claims.query({
          limit: 100,
          offset: 0,
          fetchOptions: { headers: headers() },
        } as never) as unknown as Promise<ClaimsPage>
      ).catch(() => null)
      return result ? { claims: result.claims } : null
    },
    { watch: [sellerId] },
  )

  return { data }
}

export const useSoldLotActions = (sellerId: Ref<string | null>) => {
  const sdk = useVendorSdk()
  const { headers } = sellerHeaders(sellerId)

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

  return { reveal, ship, decideClaim, claimVideo }
}
