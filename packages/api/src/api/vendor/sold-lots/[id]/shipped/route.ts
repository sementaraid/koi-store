import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { markLotShippedWorkflow } from "../../../../../workflows/mark-lot-sold-status"
import {
  SOLD_LOT_FIELDS,
  toSoldLots,
  type SoldLot,
} from "../../route"
import type { VendorMarkLotShippedType } from "../../validators"
import "../../../../../types/seller-context"

export type VendorMarkShippedResponse = { lot: SoldLot }

export const POST = async (
  req: AuthenticatedMedusaRequest<VendorMarkLotShippedType>,
  res: MedusaResponse<VendorMarkShippedResponse>
) => {
  await markLotShippedWorkflow(req.scope).run({
    input: {
      seller_id: req.seller_context!.seller_id,
      lot_id: req.params.id,
      tracking_number: req.validatedBody?.tracking_number,
    },
  })

  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const { data } = await query.graph({
    entity: "lot",
    fields: SOLD_LOT_FIELDS,
    filters: { id: req.params.id },
  })

  res.json({ lot: (await toSoldLots(req.scope, data))[0] })
}
