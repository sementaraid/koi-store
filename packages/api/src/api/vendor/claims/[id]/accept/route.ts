import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import {
  acceptClaimWorkflow,
  type AcceptClaimWorkflowInput,
} from "../../../../../workflows/accept-claim"
import "../../../../../types/seller-context"

export type ClaimDecisionRow = {
  id: string
  lot_id: string
  status: string
  remedy: string
  opened_at: string
  approved_at: string | null
  farmer_decided_at: string | null
  decision_reason: string | null
  resolved_at: string | null
  confirmed_at: string | null
}

export type VendorClaimDecisionResponse = { claim: ClaimDecisionRow }

type ClaimRecord = {
  id: string
  lot_id: string
  status: string
  remedy: string
  created_at: Date | string
  approved_at: Date | string | null
  farmer_decided_at: Date | string | null
  decision_reason: string | null
  resolved_at: Date | string | null
  confirmed_at: Date | string | null
}

export const toClaimDecisionRow = (claim: ClaimRecord): ClaimDecisionRow => ({
  id: claim.id,
  lot_id: claim.lot_id,
  status: claim.status,
  remedy: claim.remedy,
  opened_at: new Date(claim.created_at).toISOString(),
  approved_at: claim.approved_at
    ? new Date(claim.approved_at).toISOString()
    : null,
  farmer_decided_at: claim.farmer_decided_at
    ? new Date(claim.farmer_decided_at).toISOString()
    : null,
  decision_reason: claim.decision_reason,
  resolved_at: claim.resolved_at
    ? new Date(claim.resolved_at).toISOString()
    : null,
  confirmed_at: claim.confirmed_at
    ? new Date(claim.confirmed_at).toISOString()
    : null,
})

export const POST = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse<VendorClaimDecisionResponse>
) => {
  const input: AcceptClaimWorkflowInput = {
    seller_id: req.seller_context!.seller_id,
    claim_id: req.params.id,
  }
  const { result } = await acceptClaimWorkflow(req.scope).run({ input })

  res.json({ claim: toClaimDecisionRow(result) })
}
