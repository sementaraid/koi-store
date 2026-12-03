import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { rejectAuctionWorkflow } from "../../../../../workflows/decide-auction"
import { type AdminAuction, getAdminAuction } from "../../route"
import type { AdminRejectAuctionType } from "../../validators"

export type AdminRejectAuctionResponse = { auction: AdminAuction }

export const POST = async (
  req: AuthenticatedMedusaRequest<AdminRejectAuctionType>,
  res: MedusaResponse<AdminRejectAuctionResponse>
) => {
  await rejectAuctionWorkflow(req.scope).run({
    input: { auction_id: req.params.id, reason: req.validatedBody.reason },
  })

  res.json({ auction: await getAdminAuction(req.scope, req.params.id) })
}
