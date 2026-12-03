import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { rejectLotPaymentProofWorkflow } from "../../../../../workflows/reject-lot-payment-proof"
import type { AdminRejectPaymentProofReasonType } from "../../validators"
import {
  toWonLotPaymentProof,
  type WonLotPaymentProof,
} from "../../../../store/won-lots/route"

export type AdminRejectLotPaymentProofResponse = {
  proof: WonLotPaymentProof
}

export const POST = async (
  req: AuthenticatedMedusaRequest<AdminRejectPaymentProofReasonType>,
  res: MedusaResponse<AdminRejectLotPaymentProofResponse>
) => {
  await rejectLotPaymentProofWorkflow(req.scope).run({
    input: {
      lot_id: req.params.id,
      reason: req.validatedBody.reason,
    },
  })

  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const {
    data: [lot],
  } = await query.graph({
    entity: "lot",
    fields: [
      "payment_proof_file_key",
      "payment_proof_status",
      "payment_proof_reason",
      "payment_proof_uploaded_at",
    ],
    filters: { id: req.params.id },
  })

  res.json({
    proof: toWonLotPaymentProof(lot as unknown as Record<string, unknown>),
  })
}
