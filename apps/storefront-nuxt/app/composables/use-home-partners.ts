import { SELLER_FIELDS, toHomePartner } from '~/utils/partners'

const PARTNER_LIMIT = 6

export const useHomePartners = () => {
  const sdk = useSdk()

  return useLazyAsyncData('home-partners', async () => {
    const { sellers } = await sdk.store.sellers.query({
      limit: PARTNER_LIMIT,
      order: 'name',
      fields: SELLER_FIELDS,
    } as never)

    return Promise.all(
      sellers.map(async (seller) => {
        const ratings = await sdk.store.ratings
          .query({ seller_id: seller.id, limit: 1 } as never)
          .catch(() => null)
        return toHomePartner(seller, ratings)
      }),
    )
  })
}
