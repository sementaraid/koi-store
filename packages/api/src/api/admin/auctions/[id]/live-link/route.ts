import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { setAuctionLiveLinkWorkflow } from "../../../../../workflows/set-auction-live-link"
import { getAdminAuction, type AdminAuction } from "../../route"
import type { SetAuctionLiveLinkType } from "../../../../vendor/auctions/validators"

export const POST = async (
  req: AuthenticatedMedusaRequest<SetAuctionLiveLinkType>,
  res: MedusaResponse<{ auction: AdminAuction }>
) => {
  await setAuctionLiveLinkWorkflow(req.scope).run({
    input: {
      auction_id: req.params.id,
      live_stream_url: req.validatedBody.live_stream_url,
    },
  })

  res.json({ auction: await getAdminAuction(req.scope, req.params.id) })
}
