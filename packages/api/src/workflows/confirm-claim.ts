import {
  createWorkflow,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { acquireLockStep, releaseLockStep } from "@medusajs/medusa/core-flows"
import { confirmClaimStep, getConfirmableClaimStep } from "./steps/claim"

export type ConfirmClaimWorkflowInput = {
  claim_id: string
  winner_customer_id?: string
}

export const confirmClaimWorkflow = createWorkflow(
  "confirm-claim",
  function (input: ConfirmClaimWorkflowInput) {
    const lockKey = transform(input, ({ claim_id }) => `claim:${claim_id}`)
    acquireLockStep({ key: lockKey, timeout: 10, ttl: 30 })

    const confirmable = getConfirmableClaimStep(
      transform({ input }, ({ input }) => ({
        claim_id: input.claim_id,
        winner_customer_id: input.winner_customer_id,
      }))
    )

    const claim = confirmClaimStep(
      transform({ confirmable }, ({ confirmable }) => ({
        claim_id: confirmable.id,
      }))
    )

    releaseLockStep({ key: lockKey })

    return new WorkflowResponse(claim)
  }
)
