import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { SellerStatus } from "@mercurjs/types"
import type { StoreGetRatingsParamsType } from "./validators"

export type StoreRatingRow = {
  id: string
  stars: number
  comment: string | null
  created_at: string
  rater: { name: string }
}

export type StoreRatingsResponse = {
  average: number | null
  count: number
  ratings: StoreRatingRow[]
  limit: number
  offset: number
}

type RatingRow = {
  id: string
  stars: number
  comment: string | null
  created_at: Date | string
  customer_id: string
}

const toOneDecimal = (sum: number, count: number) =>
  Math.round((sum / count) * 10) / 10

export const GET = async (
  req: AuthenticatedMedusaRequest<unknown, StoreGetRatingsParamsType>,
  res: MedusaResponse<StoreRatingsResponse>
) => {
  const { seller_id, limit = 10, offset = 0 } = req.validatedQuery
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)

  const {
    data: [seller],
  } = await query.graph({
    entity: "seller",
    fields: ["id", "status"],
    filters: { id: seller_id },
  })
  if (!seller || seller.status !== SellerStatus.OPEN) {
    throw new MedusaError(MedusaError.Types.NOT_FOUND, "Mitra tidak ditemukan.")
  }

  const { data, metadata } = await query.graph({
    entity: "farmer_rating",
    fields: ["id", "stars", "comment", "created_at", "customer_id"],
    filters: { seller_id },
    pagination: { skip: offset, take: limit, order: { created_at: "DESC" } },
  })
  const rows = data as RatingRow[]
  const count = metadata?.count ?? 0

  let average: number | null = null
  if (count > 0) {
    const { data: all } = await query.graph({
      entity: "farmer_rating",
      fields: ["stars"],
      filters: { seller_id },
      pagination: { take: count },
    })
    average = toOneDecimal(
      (all as { stars: number }[]).reduce((sum, row) => sum + Number(row.stars), 0),
      count
    )
  }

  const ids = [...new Set(rows.map((row) => row.customer_id))]
  const { data: customers } = ids.length
    ? await query.graph({
        entity: "customer",
        fields: ["id", "first_name"],
        filters: { id: ids },
      })
    : { data: [] }
  const firstNameById = new Map(
    (customers as { id: string; first_name?: string | null }[]).map((c) => [
      c.id,
      c.first_name?.trim() || "",
    ])
  )

  res.json({
    average,
    count,
    ratings: rows.map((row) => ({
      id: row.id,
      stars: Number(row.stars),
      comment: row.comment ?? null,
      created_at: new Date(row.created_at).toISOString(),
      rater: { name: firstNameById.get(row.customer_id) ?? "" },
    })),
    limit,
    offset,
  })
}
