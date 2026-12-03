import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import type { MedusaContainer } from "@medusajs/framework/types"
import { assertSellerNotTerminated } from "../../../workflows/steps/sold-lot"
import type { VendorGetClaimsParamsType } from "./validators"
import { readVendorClaimStatus } from "./validators"
import "../../../types/seller-context"

export type ClaimListRow = {
  id: string
  lot_id: string
  status: string
  remedy: string
  opened_at: string
  has_video: boolean
  winner: { name: string }
  product: { title: string | null; thumbnail: string | null }
  resolved_at: string | null
  confirmed_at: string | null
}

export type VendorClaimsResponse = {
  claims: ClaimListRow[]
  count: number
  limit: number
  offset: number
}

type ClaimRecord = {
  id: string
  lot_id: string
  status: string
  remedy: string
  created_at: Date | string
  resolved_at: Date | string | null
  confirmed_at: Date | string | null
  video_deleted_at: Date | string | null
}

export const winnersById = async (
  scope: MedusaContainer,
  ids: string[]
): Promise<Map<string, { name: string }>> => {
  const byId = new Map<string, { name: string }>()
  if (!ids.length) return byId
  const query = scope.resolve(ContainerRegistrationKeys.QUERY)
  const { data } = await query.graph({
    entity: "customer",
    fields: ["id", "first_name", "last_name"],
    filters: { id: ids },
  })
  for (const customer of data as {
    id: string
    first_name?: string | null
    last_name?: string | null
  }[]) {
    byId.set(customer.id, {
      name: [customer.first_name, customer.last_name].filter(Boolean).join(" "),
    })
  }
  return byId
}

type LotInfo = {
  winner_customer_id?: string | null
  product?: { title?: string | null; thumbnail?: string | null } | null
  auction?: { seller?: { name?: string | null } | null } | null
}

export const readClaimLotInfo = async (
  scope: MedusaContainer,
  lotIds: string[]
): Promise<Map<string, LotInfo>> => {
  const byId = new Map<string, LotInfo>()
  if (!lotIds.length) return byId
  const query = scope.resolve(ContainerRegistrationKeys.QUERY)
  const { data } = await query.graph({
    entity: "lot",
    fields: [
      "id",
      "winner_customer_id",
      "product.title",
      "product.thumbnail",
      "auction.seller.name",
    ],
    filters: { id: lotIds },
  })
  for (const lot of data as (LotInfo & { id: string })[]) {
    byId.set(lot.id, lot)
  }
  return byId
}

export const toClaimListRows = (
  claims: ClaimRecord[],
  lots: Map<string, LotInfo>,
  winners: Map<string, { name: string }>
): ClaimListRow[] =>
  claims.map((claim) => {
    const lot = lots.get(claim.lot_id)
    const winnerId = lot?.winner_customer_id
    return {
      id: claim.id,
      lot_id: claim.lot_id,
      status: claim.status,
      remedy: claim.remedy,
      opened_at: new Date(claim.created_at).toISOString(),
      has_video: claim.video_deleted_at === null,
      winner: (winnerId && winners.get(winnerId)) || { name: "" },
      product: {
        title: lot?.product?.title ?? null,
        thumbnail: lot?.product?.thumbnail ?? null,
      },
      resolved_at: claim.resolved_at
        ? new Date(claim.resolved_at).toISOString()
        : null,
      confirmed_at: claim.confirmed_at
        ? new Date(claim.confirmed_at).toISOString()
        : null,
    }
  })

export const GET = async (
  req: AuthenticatedMedusaRequest<unknown, VendorGetClaimsParamsType>,
  res: MedusaResponse<VendorClaimsResponse>
) => {
  const sellerId = req.seller_context!.seller_id
  await assertSellerNotTerminated(req.scope, sellerId)

  const status = readVendorClaimStatus(req)
  const { limit = 20, offset = 0 } = req.validatedQuery
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)

  const { data, metadata } = await query.graph({
    entity: "claim",
    fields: [
      "id",
      "lot_id",
      "status",
      "remedy",
      "created_at",
      "resolved_at",
      "confirmed_at",
      "video_deleted_at",
    ],
    filters: { seller_id: sellerId, ...(status ? { status } : {}) },
    pagination: { skip: offset, take: limit, order: { created_at: "DESC" } },
  })
  const claims = data as ClaimRecord[]

  const lots = await readClaimLotInfo(
    req.scope,
    [...new Set(claims.map((claim) => claim.lot_id))]
  )
  const winners = await winnersById(req.scope, [
    ...new Set(
      [...lots.values()]
        .map((lot) => lot.winner_customer_id)
        .filter((id): id is string => typeof id === "string")
    ),
  ])

  res.json({
    claims: toClaimListRows(claims, lots, winners),
    count: metadata?.count ?? 0,
    limit,
    offset,
  })
}
