import {
  createWorkflow,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { acquireLockStep, releaseLockStep } from "@medusajs/medusa/core-flows"
import {
  decideClaimAsAdminStep,
  getAdminDecidableClaimStep,
} from "./steps/claim"

export type RejectClaimWorkflowInput = {
  claim_id: string
  admin_id: string
  reason: string
}

export const rejectClaimWorkflow = createWorkflow(
  "reject-claim",
  function (input: RejectClaimWorkflowInput) {
    const lockKey = transform(input, ({ claim_id }) => `claim:${claim_id}`)
    acquireLockStep({ key: lockKey, timeout: 10, ttl: 30 })

    const decidable = getAdminDecidableClaimStep(
      transform({ input }, ({ input }) => ({ claim_id: input.claim_id }))
    )

    const claim = decideClaimAsAdminStep(
      transform({ decidable, input }, ({ decidable, input }) => ({
        claim_id: decidable.id,
        status: "rejected" as const,
        decided_by: input.admin_id,
        reason: input.reason,
      }))
    )

    releaseLockStep({ key: lockKey })

    return new WorkflowResponse(claim)
  }
)
