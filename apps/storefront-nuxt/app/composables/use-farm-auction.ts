import type { AuctionFields, DeliveryMethod, LotPayload } from '~/utils/auction-form'

export type CreateAuctionInput = {
  fee_category_id: string
  start_at: string
  end_at: string
  delivery_method: DeliveryMethod
  lots: LotPayload[]
}

export type UpdateDraftInput = Partial<Pick<AuctionFields, 'fee_category_id'>> & {
  start_at?: string
  end_at?: string
  delivery_method?: DeliveryMethod
}

export const useFarmAuction = (sellerId: Ref<string | null>) => {
  const sdk = useVendorSdk()
  const member = useMemberToken()

  const headers = () => ({ authorization: `Bearer ${member.value}`, 'x-seller-id': sellerId.value ?? '' })

  const feeCategories = () =>
    sdk.vendor.feeCategories.query({ fetchOptions: { headers: headers() } }).then((res) => res.fee_categories)

  const uploadPhoto = async (file: File) => {
    const res = (await sdk.vendor.uploads.mutate({ files: [file], fetchOptions: { headers: headers() } })) as {
      files: { id: string; url: string }[]
    }
    const url = res.files[0]?.url
    if (!url) throw new Error('Gagal mengunggah foto.')
    return url
  }

  const create = (input: CreateAuctionInput) =>
    sdk.vendor.auctions
      .mutate({
        ...input,
        start_at: new Date(input.start_at),
        end_at: new Date(input.end_at),
        fetchOptions: { headers: headers() },
      })
      .then((res) => res.auction)

  const detail = (id: string) =>
    sdk.vendor.auctions.$id.query({ $id: id, fetchOptions: { headers: headers() } }).then((res) => res.auction)

  const updateDraft = (id: string, input: UpdateDraftInput) =>
    sdk.vendor.auctions.$id
      .mutate({
        $id: id,
        ...(input.fee_category_id ? { fee_category_id: input.fee_category_id } : {}),
        ...(input.start_at ? { start_at: new Date(input.start_at) } : {}),
        ...(input.end_at ? { end_at: new Date(input.end_at) } : {}),
        ...(input.delivery_method ? { delivery_method: input.delivery_method } : {}),
        fetchOptions: { headers: headers() },
      })
      .then((res) => res.auction)

  const addLots = (id: string, lots: LotPayload[]) =>
    sdk.vendor.auctions.$id.lots.mutate({ $id: id, lots, fetchOptions: { headers: headers() } }).then((res) => res.auction)

  const removeLot = (id: string, lotId: string) =>
    sdk.vendor.auctions.$id.lots.$lotId
      .delete({ $id: id, $lotId: lotId, fetchOptions: { headers: headers() } })
      .then((res) => res.auction)

  const submit = (id: string) =>
    sdk.vendor.auctions.$id.submit.mutate({ $id: id, fetchOptions: { headers: headers() } }).then((res) => res.auction)

  const cancel = (id: string) =>
    sdk.vendor.auctions.$id.cancel.mutate({ $id: id, fetchOptions: { headers: headers() } })

  const setLiveLink = (id: string, url: string | null) =>
    sdk.vendor.auctions.$id.liveLink
      .mutate({ $id: id, live_stream_url: url, fetchOptions: { headers: headers() } })
      .then((res) => res.auction)

  const soldLots = (auctionId: string) =>
    sdk.vendor.soldLots
      .query({
        auction_id: auctionId,
        status: ['won', 'paid', 'shipped', 'delivered', 'claimed'],
        limit: 100,
        offset: 0,
        fetchOptions: { headers: headers() },
      })
      .then((res) => res.lots)

  return {
    feeCategories,
    uploadPhoto,
    create,
    detail,
    updateDraft,
    addLots,
    removeLot,
    submit,
    cancel,
    setLiveLink,
    soldLots,
  }
}
