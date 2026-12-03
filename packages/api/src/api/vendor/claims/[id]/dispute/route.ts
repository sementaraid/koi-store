import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import {
  disputeClaimWorkflow,
  type DisputeClaimWorkflowInput,
} from "../../../../../workflows/dispute-claim"
import {
  toClaimDecisionRow,
  type VendorClaimDecisionResponse,
} from "../accept/route"
import "../../../../../types/seller-context"

export const POST = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse<VendorClaimDecisionResponse>
) => {
  const input: DisputeClaimWorkflowInput = {
    seller_id: req.seller_context!.seller_id,
    claim_id: req.params.id,
  }
  const { result } = await disputeClaimWorkflow(req.scope).run({ input })

  res.json({ claim: toClaimDecisionRow(result) })
}
