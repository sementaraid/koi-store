import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import {
  type AdminFeeCategory,
  toFeeCategory,
} from "../../admin/fee-categories/route"

export type VendorFeeCategoriesResponse = { fee_categories: AdminFeeCategory[] }

export const GET = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse<VendorFeeCategoriesResponse>
) => {
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const { data } = await query.graph({
    entity: "fee_category",
    fields: ["id", "name", "listing_fee", "join_fee"],
    pagination: { order: { listing_fee: "ASC", name: "ASC" } },
  })

  res.json({ fee_categories: data.map(toFeeCategory) })
}
