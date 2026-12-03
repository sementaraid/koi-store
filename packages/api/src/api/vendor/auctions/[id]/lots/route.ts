import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { addDraftLotsWorkflow } from "../../../../../workflows/draft-auction-lots"
import { getVendorAuctionDetail, type VendorAuctionDetailResponse } from "../route"
import type { VendorAddDraftLotsType } from "../../validators"
import "../../../../../types/seller-context"

export const POST = async (
  req: AuthenticatedMedusaRequest<VendorAddDraftLotsType>,
  res: MedusaResponse<VendorAuctionDetailResponse>
) => {
  await addDraftLotsWorkflow(req.scope).run({
    input: {
      seller_id: req.seller_context!.seller_id,
      member_id: req.auth_context.actor_id,
      auction_id: req.params.id,
      lots: req.validatedBody.lots,
    },
  })

  res.status(201).json({
    auction: await getVendorAuctionDetail(
      req.scope,
      req.seller_context!.seller_id,
      req.params.id
    ),
  })
}
