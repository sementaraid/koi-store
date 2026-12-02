import type { AuctionFields, DeliveryMethod, LotPayload } from '~/utils/auction-form'

export type CreateAuctionInput = {
  fee_category_id: string
  // UTC ISO strings, from `jakartaIso`.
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

// Vendor calls for the farmer's auction form and detail pages (D-003: member token + x-seller-id).
// Every function rejects with the SDK error; map it with `auctionActionError`.
export const useFarmAuction = (sellerId: Ref<string | null>) => {
  const sdk = useVendorSdk()
  const member = useMemberToken()

  const headers = () => ({ authorization: `Bearer ${member.value}`, 'x-seller-id': sellerId.value ?? '' })

  // GET /vendor/fee-categories
  const feeCategories = () =>
    sdk.vendor.feeCategories.query({ fetchOptions: { headers: headers() } }).then((res) => res.fee_categories)

  // POST /vendor/uploads (Mercur). Resolves with the uploaded file URL.
  const uploadPhoto = async (file: File) => {
    const res = (await sdk.vendor.uploads.mutate({ files: [file], fetchOptions: { headers: headers() } })) as {
      files: { id: string; url: string }[]
    }
    const url = res.files[0]?.url
    if (!url) throw new Error('Gagal mengunggah foto.')
    return url
  }

  // POST /vendor/auctions: creates a draft. Resolves with the new auction (no lots in the body).
  const create = (input: CreateAuctionInput) =>
    sdk.vendor.auctions
      .mutate({
        ...input,
        start_at: new Date(input.start_at),
        end_at: new Date(input.end_at),
        fetchOptions: { headers: headers() },
      })
      .then((res) => res.auction)

  // GET /vendor/auctions/:id. A 404 means unknown or another farm's auction.
  const detail = (id: string) =>
    sdk.vendor.auctions.$id.query({ $id: id, fetchOptions: { headers: headers() } }).then((res) => res.auction)

  // POST /vendor/auctions/:id (draft only, else 409).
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

  // POST /vendor/auctions/:id/lots (draft only). Resolves with the refreshed detail.
  const addLots = (id: string, lots: LotPayload[]) =>
    sdk.vendor.auctions.$id.lots.mutate({ $id: id, lots, fetchOptions: { headers: headers() } }).then((res) => res.auction)

  // DELETE /vendor/auctions/:id/lots/:lot_id (draft only, the last lot can't go). Resolves with the refreshed detail.
  const removeLot = (id: string, lotId: string) =>
    sdk.vendor.auctions.$id.lots.$lotId
      .delete({ $id: id, $lotId: lotId, fetchOptions: { headers: headers() } })
      .then((res) => res.auction)

  // POST /vendor/auctions/:id/submit: draft -> pending_approval. Rejects with code `insufficient_balance` on a short saldo.
  const submit = (id: string) =>
    sdk.vendor.auctions.$id.submit.mutate({ $id: id, fetchOptions: { headers: headers() } }).then((res) => res.auction)

  // POST /vendor/auctions/:id/cancel: draft, pending_approval or scheduled -> cancelled (permanent, D-031).
  // Resolves with the auction and the join-fee refund totals.
  const cancel = (id: string) =>
    sdk.vendor.auctions.$id.cancel.mutate({ $id: id, fetchOptions: { headers: headers() } })

  // POST /vendor/auctions/:id/live-link. `null` clears it. Rejected once closed or cancelled.
  const setLiveLink = (id: string, url: string | null) =>
    sdk.vendor.auctions.$id.liveLink
      .mutate({ $id: id, live_stream_url: url, fetchOptions: { headers: headers() } })
      .then((res) => res.auction)

  // GET /vendor/sold-lots?auction_id=... (BE-2), for a closed auction's payout
  // join. One auction is capped at 20 lots, so one page covers it.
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
