import {
  createWorkflow,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { acquireLockStep, releaseLockStep } from "@medusajs/medusa/core-flows"
import {
  getRejectableProofLotStep,
  setLotFieldsStep,
} from "./steps/lot"

export type RejectLotPaymentProofInput = {
  lot_id: string
  reason: string
}

export const rejectLotPaymentProofWorkflow = createWorkflow(
  "reject-lot-payment-proof",
  function (input: RejectLotPaymentProofInput) {
    const lotLock = transform(input, ({ lot_id }) => `lot:${lot_id}`)
    acquireLockStep({ key: lotLock, timeout: 10, ttl: 30 })

    const rejectable = getRejectableProofLotStep(
      transform(input, ({ lot_id }) => ({ lot_id }))
    )

    const updated = setLotFieldsStep(
      transform({ input, rejectable }, ({ input, rejectable }) => ({
        id: rejectable.id,
        update: {
          payment_proof_status: "rejected" as const,
          payment_proof_reason: input.reason,
        },
      }))
    )

    releaseLockStep({ key: lotLock })

    return new WorkflowResponse(updated)
  }
)
