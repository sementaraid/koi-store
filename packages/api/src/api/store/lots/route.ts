import {
  ContainerRegistrationKeys,
  MedusaError,
} from "@medusajs/framework/utils"
import type { MedusaContainer } from "@medusajs/framework/types"
import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import {
  PUBLIC_AUCTION_STATUSES,
  type StoreGetLotsParamsType,
} from "./validators"
import { maskBidder } from "../../../utils/mask"
import { NO_CERTIFICATE_ISSUER } from "../../../utils/koi-lot-fields"


export type StoreLot = {
  id: string
  lot_number: number
  title: string | null
  description: string | null
  photos: string[]
  ob: number
  kb: number
  current_price: number | null
  end_time: string
  final_price: number | null
  sold: boolean | null
  cancelled: boolean
  bid_count: number
  variety: string | null
  size_cm: number | null
  age: string | null
  sex: string | null
  has_certificate: boolean | null
  certificate_issuer: string | null
  pond_origin: string | null
  breeder_notes: string | null
  video_url: string | null
  auction: {
    id: string
    status: string
    start_at: string
    end_at: string
    join_fee: number
    extend_window_minutes: number
    delivery_method: string
    category: { id: string; name: string } | null
    seller: { id: string; name: string; handle: string } | null
    live_stream_url: string | null
  }
}

export type StoreLotListItem = StoreLot & { joined: boolean }

export type StoreLotsResponse = {
  lots: StoreLotListItem[]
  count: number
  limit: number
  offset: number
}

export type StoreBid = { bidder: string; amount: number; created_at: string }

export type StoreLotDetail = StoreLot & { bids: StoreBid[] }

export type StoreLotDetailResponse = { lot: StoreLotDetail }

export const STORE_LOT_FIELDS = [
  "id",
  "bids.id",
  "bids.customer_id",
  "bids.amount",
  "bids.created_at",
  "bids.removed_at",
  "ob",
  "kb",
  "current_price",
  "end_time",
  "final_price",
  "status",
  "variety",
  "size_cm",
  "age",
  "sex",
  "has_certificate",
  "certificate_issuer",
  "pond_origin",
  "breeder_notes",
  "video_url",
  "auction.id",
  "auction.status",
  "auction.start_at",
  "auction.end_at",
  "auction.join_fee",
  "auction.fee_override_join_fee",
  "auction.extend_window_minutes",
  "auction.delivery_method",
  "auction.fee_category_id",
  "auction.seller.id",
  "auction.seller.name",
  "auction.seller.handle",
  "auction.live_stream_url",
  "product.title",
  "product.description",
  "product.images.url",
]

const SOLD_STATUSES = ["won", "paid", "shipped", "delivered", "claimed"]

type StoreLotRow = Record<string, unknown>

const toStoreLot = (
  row: StoreLotRow,
  categories: Map<string, { id: string; name: string }>,
  lotNumbers: Map<string, number>
): StoreLot => {
  const auction = (row.auction ?? {}) as Record<string, unknown>
  const seller = auction.seller as
    | { id: string; name: string; handle: string }
    | null
    | undefined
  const product = row.product as
    | {
        title?: string | null
        description?: string | null
        images?: { url: string }[] | null
      }
    | null
    | undefined
  const status = row.status as string
  const cancelled = status === "cancelled"
  const bids = (row.bids ?? []) as { id: string; removed_at: string | null }[]

  return {
    id: row.id as string,
    lot_number: lotNumbers.get(row.id as string) as number,
    title: product?.title ?? null,
    description: product?.description ?? null,
    photos: (product?.images ?? []).map((image) => image.url),
    ob: Number(row.ob),
    kb: Number(row.kb),
    current_price: cancelled ? null : Number(row.current_price),
    end_time: new Date(row.end_time as string).toISOString(),
    final_price: cancelled ? null : ((row.final_price as number | null) ?? null),
    sold: cancelled
      ? null
      : SOLD_STATUSES.includes(status)
        ? true
        : status === "unsold"
          ? false
          : null,
    cancelled,
    bid_count: cancelled
      ? 0
      : bids.filter((bid) => bid.removed_at == null).length,
    variety: (row.variety as string | null) ?? null,
    size_cm: (row.size_cm as number | null) ?? null,
    age: (row.age as string | null) ?? null,
    sex: (row.sex as string | null) ?? null,
    has_certificate: (row.has_certificate as boolean | null) ?? null,
    certificate_issuer:
      row.has_certificate === false
        ? NO_CERTIFICATE_ISSUER
        : ((row.certificate_issuer as string | null) ?? null),
    pond_origin: (row.pond_origin as string | null) ?? null,
    breeder_notes: (row.breeder_notes as string | null) ?? null,
    video_url: (row.video_url as string | null) ?? null,
    auction: {
      id: auction.id as string,
      status: auction.status as string,
      start_at: new Date(auction.start_at as string).toISOString(),
      end_at: new Date(auction.end_at as string).toISOString(),
      join_fee: (auction.fee_override_join_fee as number | null) ?? Number(auction.join_fee),
      extend_window_minutes: Number(auction.extend_window_minutes),
      delivery_method: auction.delivery_method as string,
      category: categories.get(auction.fee_category_id as string) ?? null,
      seller: seller
        ? { id: seller.id, name: seller.name, handle: seller.handle }
        : null,
      live_stream_url: (auction.live_stream_url as string | null) ?? null,
    },
  }
}

export const toStoreLots = async (
  scope: MedusaContainer,
  rows: StoreLotRow[]
): Promise<StoreLot[]> => {
  const query = scope.resolve(ContainerRegistrationKeys.QUERY)
  const ids = [
    ...new Set(
      rows
        .map((row) => (row.auction as Record<string, unknown>)?.fee_category_id)
        .filter((id): id is string => typeof id === "string")
    ),
  ]
  const { data: categories } = ids.length
    ? await query.graph({
        entity: "fee_category",
        fields: ["id", "name"],
        filters: { id: ids },
      })
    : { data: [] }
  const byId = new Map(categories.map((c) => [c.id, { id: c.id, name: c.name }]))
  const numbers = await lotNumbers(scope, rows)
  return rows.map((row) => toStoreLot(row, byId, numbers))
}

export const lotNumbers = async (
  scope: MedusaContainer,
  rows: StoreLotRow[]
): Promise<Map<string, number>> => {
  const auctionIds = [
    ...new Set(
      rows.map((row) => (row.auction as Record<string, unknown>)?.id as string)
    ),
  ]
  if (!auctionIds.length) return new Map()
  const query = scope.resolve(ContainerRegistrationKeys.QUERY)
  const { data } = await query.graph({
    entity: "lot",
    fields: ["id", "created_at", "auction.id"],
    filters: { auction: { id: auctionIds } },
  })
  const siblings = (
    data as { id: string; created_at: string | Date; auction: { id: string } }[]
  ).sort(
    (a, b) =>
      new Date(a.created_at).getTime() - new Date(b.created_at).getTime() ||
      (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)
  )
  const next = new Map<string, number>()
  const numbers = new Map<string, number>()
  for (const lot of siblings) {
    const n = (next.get(lot.auction.id) ?? 0) + 1
    next.set(lot.auction.id, n)
    numbers.set(lot.id, n)
  }
  return numbers
}

export const getPublicLots = async (
  scope: MedusaContainer,
  filters: Record<string, unknown>,
  limit: number,
  offset: number,
  order: "ASC" | "DESC"
): Promise<{ lots: StoreLot[]; count: number; rows: StoreLotRow[] }> => {
  const query = scope.resolve(ContainerRegistrationKeys.QUERY)
  const { data, metadata } = await query.graph({
    entity: "lot",
    fields: STORE_LOT_FIELDS,
    filters,
    pagination: { skip: offset, take: limit, order: { end_time: order } },
  })
  return {
    lots: await toStoreLots(scope, data),
    count: metadata?.count ?? 0,
    rows: data,
  }
}

const joinedLotIds = async (
  scope: MedusaContainer,
  customerId: string
): Promise<string[]> => {
  const query = scope.resolve(ContainerRegistrationKeys.QUERY)
  const [{ data: lotRows }, { data: auctionRows }] = await Promise.all([
    query.graph({
      entity: "lot_participant",
      fields: ["lot_id"],
      filters: { customer_id: customerId },
    }),
    query.graph({
      entity: "auction_participant",
      fields: ["auction_id"],
      filters: { customer_id: customerId },
    }),
  ])
  const auctionIds = [
    ...new Set(
      (auctionRows as { auction_id: string }[]).map((row) => row.auction_id)
    ),
  ]
  const { data: legacyLots } = auctionIds.length
    ? await query.graph({
        entity: "lot",
        fields: ["id"],
        filters: { auction: { id: auctionIds } },
      })
    : { data: [] }
  return [
    ...new Set([
      ...(lotRows as { lot_id: string }[]).map((row) => row.lot_id),
      ...(legacyLots as { id: string }[]).map((row) => row.id),
    ]),
  ]
}

const withJoined = async (
  scope: MedusaContainer,
  lots: StoreLot[],
  customerId: string | undefined
): Promise<StoreLotListItem[]> => {
  if (!customerId) return lots.map((lot) => ({ ...lot, joined: false }))
  const query = scope.resolve(ContainerRegistrationKeys.QUERY)
  const lotIds = lots.map((lot) => lot.id)
  const auctionIds = [...new Set(lots.map((lot) => lot.auction.id))]
  const [{ data: lotRows }, { data: auctionRows }] = lotIds.length
    ? await Promise.all([
        query.graph({
          entity: "lot_participant",
          fields: ["lot_id"],
          filters: { lot_id: lotIds, customer_id: customerId },
        }),
        query.graph({
          entity: "auction_participant",
          fields: ["auction_id"],
          filters: { auction_id: auctionIds, customer_id: customerId },
        }),
      ])
    : [{ data: [] }, { data: [] }]
  const joinedLots = new Set(
    (lotRows as { lot_id: string }[]).map((row) => row.lot_id)
  )
  const joinedAuctions = new Set(
    (auctionRows as { auction_id: string }[]).map((row) => row.auction_id)
  )
  return lots.map((lot) => ({
    ...lot,
    joined: joinedLots.has(lot.id) || joinedAuctions.has(lot.auction.id),
  }))
}

export const toStoreBids = async (
  scope: MedusaContainer,
  rows: {
    id: string
    customer_id: string
    amount: number
    created_at: string
    removed_at?: string | null
  }[]
): Promise<StoreBid[]> => {
  const visible = rows.filter((bid) => bid.removed_at == null)
  const ids = [...new Set(visible.map((b) => b.customer_id))]
  const query = scope.resolve(ContainerRegistrationKeys.QUERY)
  const { data: customers } = ids.length
    ? await query.graph({
        entity: "customer",
        fields: ["id", "first_name"],
        filters: { id: ids },
      })
    : { data: [] }
  const names = new Map(
    (customers as { id: string; first_name?: string | null }[]).map((c) => [
      c.id,
      c.first_name,
    ])
  )

  return [...visible]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() -
          new Date(a.created_at).getTime() || b.id.localeCompare(a.id)
    )
    .map((bid) => ({
      bidder: maskBidder(names.get(bid.customer_id), bid.customer_id),
      amount: Number(bid.amount),
      created_at: new Date(bid.created_at).toISOString(),
    }))
}

export const GET = async (
  req: AuthenticatedMedusaRequest<unknown, StoreGetLotsParamsType>,
  res: MedusaResponse<StoreLotsResponse>
) => {
  const {
    limit = 20,
    offset = 0,
    status,
    variety,
    size_min,
    size_max,
    certificate,
    has_video,
    joined,
  } = req.validatedQuery
  const openStatuses = PUBLIC_AUCTION_STATUSES.filter((s) => s !== "closed")
  const customerId = req.auth_context?.actor_id as string | undefined

  const filters: Record<string, unknown> = {
    auction: { status: status ?? openStatuses },
  }
  if (variety?.length) filters.variety = variety
  if (size_min !== undefined || size_max !== undefined) {
    filters.size_cm = {
      ...(size_min !== undefined ? { $gte: size_min } : {}),
      ...(size_max !== undefined ? { $lte: size_max } : {}),
    }
  }
  if (certificate !== undefined) filters.has_certificate = certificate === "true"
  if (has_video !== undefined) {
    filters.video_url = has_video === "true" ? { $ne: null } : null
  }

  if (joined === "true") {
    if (!customerId) {
      throw new MedusaError(MedusaError.Types.UNAUTHORIZED, "Unauthorized")
    }
    filters.id = { $in: await joinedLotIds(req.scope, customerId) }
  }

  const { lots, count } = await getPublicLots(
    req.scope,
    filters,
    limit,
    offset,
    status === "closed" ? "DESC" : "ASC"
  )

  res.json({
    lots: await withJoined(req.scope, lots, customerId),
    count,
    limit,
    offset,
  })
}
