import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { setAuctionLiveLinkWorkflow } from "../../../../../workflows/set-auction-live-link"
import { toVendorAuction, type VendorAuctionResponse } from "../../route"
import type { SetAuctionLiveLinkType } from "../../validators"
import "../../../../../types/seller-context"

export const POST = async (
  req: AuthenticatedMedusaRequest<SetAuctionLiveLinkType>,
  res: MedusaResponse<VendorAuctionResponse>
) => {
  const { result } = await setAuctionLiveLinkWorkflow(req.scope).run({
    input: {
      auction_id: req.params.id,
      seller_id: req.seller_context!.seller_id,
      live_stream_url: req.validatedBody.live_stream_url,
    },
  })

  res.json({ auction: toVendorAuction(result) })
}
