import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { approveAuctionWorkflow } from "../../../../../workflows/decide-auction"
import { type AdminAuction, getAdminAuction } from "../../route"
import type { AdminApproveAuctionType } from "../../validators"

export type AdminApproveAuctionResponse = {
  auction: AdminAuction
  wallet_transaction: {
    id: string
    type: "listing_fee"
    amount: number
    reference: string | null
    created_by: string | null
    created_at: string
  }
}

export const POST = async (
  req: AuthenticatedMedusaRequest<AdminApproveAuctionType>,
  res: MedusaResponse<AdminApproveAuctionResponse>
) => {
  const { listing_fee, join_fee, reason } = req.validatedBody
  const { result } = await approveAuctionWorkflow(req.scope).run({
    input: {
      auction_id: req.params.id,
      admin_id: req.auth_context.actor_id,
      ...(reason ? { fee_override: { listing_fee, join_fee, reason } } : {}),
    },
  })
  const tx = result.wallet_transaction

  res.json({
    auction: await getAdminAuction(req.scope, req.params.id),
    wallet_transaction: {
      id: tx.id,
      type: "listing_fee",
      amount: Number(tx.amount),
      reference: tx.reference ?? null,
      created_by: tx.created_by ?? null,
      created_at: new Date(tx.created_at).toISOString(),
    },
  })
}
