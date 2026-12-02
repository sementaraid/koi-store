import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { createAuctionWorkflow } from "../../../workflows/create-auction"
import { NO_CERTIFICATE_ISSUER } from "../../../utils/koi-lot-fields"
import { SOLD_LOT_STATUSES } from "../sold-lots/validators"
import type {
  VendorCreateAuctionType,
  VendorGetAuctionsParamsType,
} from "./validators"
// Brings the `seller_context` request augmentation into this module's program.
// The Koi apps type-check these routes through `.mercur/routes.d.ts`, whose
// import graph would otherwise never reach `src/types/`.
import "../../../types/seller-context"

export type VendorAuctionLot = {
  id: string
  product_id: string
  ob: number
  kb: number
  current_price: number
  end_time: string
  status: string
  winner_customer_id: string | null
  final_price: number | null
  cancel_reason: string | null
  // US-105 AC4 (D-081): the koi's fields as saved, null when unset.
  variety: string | null
  size_cm: number | null
  age: string | null
  sex: string | null
  has_certificate: boolean | null
  certificate_issuer: string | null
  pond_origin: string | null
  breeder_notes: string | null
  video_url: string | null
}

export type VendorAuction = {
  id: string
  seller_id: string
  fee_category_id: string
  status: string
  start_at: string
  end_at: string
  delivery_method: string
  listing_fee: number
  join_fee: number
  extend_window_minutes: number
  payer_customer_id: string | null
  fee_override_listing_fee: number | null
  fee_override_join_fee: number | null
  fee_override_reason: string | null
  rejection_reason: string | null
  // D-061: the farmer's YouTube/Instagram live link, null when unset.
  live_stream_url: string | null
  lots?: VendorAuctionLot[]
}

export type VendorAuctionResponse = { auction: VendorAuction }

// v5 BE-1: one lot as the list row shows it (variety chip, thumbnail).
export type VendorAuctionLotPreview = {
  id: string
  variety: string | null
  thumbnail: string | null
}

// v5 BE-1: per-auction summary for the Farmer area list. Cancelled lots are
// left out of the price and the bid count, as on the public lot page (D-050);
// removed bids never count (US-072).
export type VendorAuctionListSummary = {
  lot_count: number
  // Every lot, oldest first.
  lot_previews: VendorAuctionLotPreview[]
  // Highest current_price over the non-cancelled lots; null with none.
  max_current_price: number | null
  // Lots won and later (D-035) / lots closed without a winner.
  sold_lot_count: number
  unsold_lot_count: number
  bid_count: number
}

export type VendorAuctionsResponse = {
  auctions: (VendorAuction & VendorAuctionListSummary)[]
  count: number
  limit: number
  offset: number
}

export const AUCTION_FIELDS = [
  "id",
  "seller_id",
  "fee_category_id",
  "status",
  "start_at",
  "end_at",
  "delivery_method",
  "listing_fee",
  "join_fee",
  "extend_window_minutes",
  "payer_customer_id",
  "fee_override_listing_fee",
  "fee_override_join_fee",
  "fee_override_reason",
  "rejection_reason",
  "live_stream_url",
]

export const LOT_FIELDS = [
  "id",
  "product_id",
  "ob",
  "kb",
  "current_price",
  "end_time",
  "status",
  "winner_customer_id",
  "final_price",
  "cancel_reason",
  // US-105 AC4 (D-081).
  "variety",
  "size_cm",
  "age",
  "sex",
  "has_certificate",
  "certificate_issuer",
  "pond_origin",
  "breeder_notes",
  "video_url",
]

export const toVendorLot = (lot: Record<string, unknown>): VendorAuctionLot => ({
  id: lot.id as string,
  product_id: lot.product_id as string,
  ob: lot.ob as number,
  kb: lot.kb as number,
  current_price: lot.current_price as number,
  end_time: new Date(lot.end_time as string).toISOString(),
  status: lot.status as string,
  winner_customer_id: (lot.winner_customer_id as string | null) ?? null,
  final_price: (lot.final_price as number | null) ?? null,
  cancel_reason: (lot.cancel_reason as string | null) ?? null,
  variety: (lot.variety as string | null) ?? null,
  size_cm: (lot.size_cm as number | null) ?? null,
  age: (lot.age as string | null) ?? null,
  sex: (lot.sex as string | null) ?? null,
  has_certificate: (lot.has_certificate as boolean | null) ?? null,
  // D-081: the issuer reads this label when there is no certificate.
  certificate_issuer:
    lot.has_certificate === false
      ? NO_CERTIFICATE_ISSUER
      : ((lot.certificate_issuer as string | null) ?? null),
  pond_origin: (lot.pond_origin as string | null) ?? null,
  breeder_notes: (lot.breeder_notes as string | null) ?? null,
  video_url: (lot.video_url as string | null) ?? null,
})

// A lot with the koi listing it points at (title, photos), for the farmer's
// draft view and the admin queue (US-032 AC1).
export type AuctionLotWithPhotos = VendorAuctionLot & {
  title: string | null
  photos: string[]
}

export const LOT_WITH_PHOTOS_FIELDS = [
  ...LOT_FIELDS,
  "product.title",
  "product.images.url",
]

export const toLotWithPhotos = (
  lot: Record<string, unknown>
): AuctionLotWithPhotos => {
  const product = lot.product as
    | { title?: string | null; images?: { url: string }[] | null }
    | null
    | undefined
  return {
    ...toVendorLot(lot),
    title: product?.title ?? null,
    photos: (product?.images ?? []).map((image) => image.url),
  }
}

export const toVendorAuction = (
  auction: Record<string, unknown>
): VendorAuction => ({
  id: auction.id as string,
  seller_id: auction.seller_id as string,
  fee_category_id: auction.fee_category_id as string,
  status: auction.status as string,
  start_at: new Date(auction.start_at as string).toISOString(),
  end_at: new Date(auction.end_at as string).toISOString(),
  delivery_method: auction.delivery_method as string,
  listing_fee: auction.listing_fee as number,
  join_fee: auction.join_fee as number,
  extend_window_minutes: auction.extend_window_minutes as number,
  payer_customer_id: (auction.payer_customer_id as string | null) ?? null,
  fee_override_listing_fee:
    (auction.fee_override_listing_fee as number | null) ?? null,
  fee_override_join_fee:
    (auction.fee_override_join_fee as number | null) ?? null,
  fee_override_reason: (auction.fee_override_reason as string | null) ?? null,
  rejection_reason: (auction.rejection_reason as string | null) ?? null,
  live_stream_url: (auction.live_stream_url as string | null) ?? null,
})

type ListLot = {
  id: string
  created_at: Date | string
  status: string
  variety?: string | null
  current_price: number
  product?: { thumbnail?: string | null } | null
  bids?: { removed_at: Date | string | null }[] | null
}

const SOLD = new Set<string>(SOLD_LOT_STATUSES)

const toListSummary = (rows: unknown[]): VendorAuctionListSummary => {
  const lots = (rows as ListLot[])
    .slice()
    .sort(
      (a, b) =>
        new Date(a.created_at).getTime() - new Date(b.created_at).getTime() ||
        a.id.localeCompare(b.id)
    )
  const live = lots.filter((lot) => lot.status !== "cancelled")
  return {
    lot_count: lots.length,
    lot_previews: lots.map((lot) => ({
      id: lot.id,
      variety: lot.variety ?? null,
      thumbnail: lot.product?.thumbnail ?? null,
    })),
    max_current_price: live.length
      ? Math.max(...live.map((lot) => Number(lot.current_price)))
      : null,
    sold_lot_count: lots.filter((lot) => SOLD.has(lot.status)).length,
    unsold_lot_count: lots.filter((lot) => lot.status === "unsold").length,
    bid_count: live.reduce(
      (sum, lot) =>
        sum + (lot.bids ?? []).filter((bid) => bid.removed_at == null).length,
      0
    ),
  }
}

// AC6/AC7: the list carries the stored fee and extend-window snapshots so the
// Farmer area shows what each auction was priced at. Scoped to the caller's
// seller from `req.seller_context` (D-003).
export const GET = async (
  req: AuthenticatedMedusaRequest<VendorGetAuctionsParamsType>,
  res: MedusaResponse<VendorAuctionsResponse>
) => {
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const limit = req.validatedQuery.limit ?? 20
  const offset = req.validatedQuery.offset ?? 0
  const status = req.validatedQuery.status

  const { data, metadata } = await query.graph({
    entity: "auction",
    // One query for the page: lots, their product thumbnail and bids ride
    // along, no call per auction.
    fields: [
      ...AUCTION_FIELDS,
      "lots.id",
      "lots.created_at",
      "lots.status",
      "lots.variety",
      "lots.current_price",
      "lots.product.thumbnail",
      "lots.bids.id",
      "lots.bids.removed_at",
    ],
    filters: {
      seller_id: req.seller_context!.seller_id,
      ...(status ? { status } : {}),
    },
    pagination: { skip: offset, take: limit, order: { created_at: "DESC" } },
  })

  res.json({
    auctions: data.map((auction) => ({
      ...toVendorAuction(auction),
      ...toListSummary(auction.lots ?? []),
    })),
    count: metadata?.count ?? 0,
    limit,
    offset,
  })
}

// T-030.2. Identity is `req.seller_context` (D-003); the body carries no
// seller and no fees (AC4, AC5). Fees and the extend window are snapshotted
// from the fee table and the settings (AC6, AC7); the auction is `draft`
// (AC8).
export const POST = async (
  req: AuthenticatedMedusaRequest<VendorCreateAuctionType>,
  res: MedusaResponse<VendorAuctionResponse>
) => {
  // US-059 AC2 (D-003): the farmer's customer id, as submit reads it. Absent
  // on an incomplete profile → the ban check is skipped (submit refuses then).
  const customerId = req.auth_context.app_metadata?.customer_id

  const { result } = await createAuctionWorkflow(req.scope).run({
    input: {
      seller_id: req.seller_context!.seller_id,
      member_id: req.auth_context.actor_id,
      customer_id: typeof customerId === "string" ? customerId : undefined,
      fee_category_id: req.validatedBody.fee_category_id,
      // Workflow input crosses steps as JSON, so dates go as ISO strings.
      start_at: req.validatedBody.start_at.toISOString(),
      end_at: req.validatedBody.end_at.toISOString(),
      delivery_method: req.validatedBody.delivery_method,
      lots: req.validatedBody.lots,
    },
  })

  res.status(201).json({
    auction: {
      ...toVendorAuction(result.auction),
      lots: result.lots.map((lot: Record<string, unknown>) => toVendorLot(lot)),
    },
  })
}
