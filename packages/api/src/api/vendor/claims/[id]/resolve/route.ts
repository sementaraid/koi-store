import { MedusaError } from "@medusajs/framework/utils"
import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import {
  resolveClaimWorkflow,
  type ResolveClaimWorkflowInput,
} from "../../../../../workflows/resolve-claim"
import {
  toClaimDecisionRow,
  type VendorClaimDecisionResponse,
} from "../accept/route"
import "../../../../../types/seller-context"

export const POST = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse<VendorClaimDecisionResponse>
) => {
  if (Object.keys((req.body as Record<string, unknown>) ?? {}).length) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Tandai selesai tidak memakai body."
    )
  }

  const input: ResolveClaimWorkflowInput = {
    seller_id: req.seller_context!.seller_id,
    claim_id: req.params.id,
  }
  const { result } = await resolveClaimWorkflow(req.scope).run({ input })

  res.json({ claim: toClaimDecisionRow(result) })
}
