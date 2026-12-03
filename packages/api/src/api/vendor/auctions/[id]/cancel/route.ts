import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { MedusaError } from "@medusajs/framework/utils"
import { cancelAuctionWorkflow } from "../../../../../workflows/cancel-auction"
import { toVendorAuction, type VendorAuction } from "../../route"
import "../../../../../types/seller-context"

export type VendorCancelAuctionResponse = {
  auction: VendorAuction
  refund: { participants: number; total: number }
}

export const POST = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse<VendorCancelAuctionResponse>
) => {
  if (Object.keys((req.body as Record<string, unknown>) ?? {}).length) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Pembatalan tidak memakai body."
    )
  }

  const { result } = await cancelAuctionWorkflow(req.scope).run({
    input: {
      seller_id: req.seller_context!.seller_id,
      auction_id: req.params.id,
    },
  })

  res.json({
    auction: toVendorAuction(result.auction),
    refund: result.refund,
  })
}
