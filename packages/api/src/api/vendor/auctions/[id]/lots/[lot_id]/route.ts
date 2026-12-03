import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { removeDraftLotWorkflow } from "../../../../../../workflows/draft-auction-lots"
import { getVendorAuctionDetail, type VendorAuctionDetailResponse } from "../../route"
import "../../../../../../types/seller-context"

export const DELETE = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse<VendorAuctionDetailResponse>
) => {
  await removeDraftLotWorkflow(req.scope).run({
    input: {
      seller_id: req.seller_context!.seller_id,
      auction_id: req.params.id,
      lot_id: req.params.lot_id,
    },
  })

  res.json({
    auction: await getVendorAuctionDetail(
      req.scope,
      req.seller_context!.seller_id,
      req.params.id
    ),
  })
}
