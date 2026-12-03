import {
  createWorkflow,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { acquireLockStep, releaseLockStep } from "@medusajs/medusa/core-flows"
import { validateSellerOpenStep } from "./steps/validate-seller-open"
import { getResolvableClaimStep, resolveClaimStep } from "./steps/claim"

export type ResolveClaimWorkflowInput = {
  seller_id: string
  claim_id: string
}

export const resolveClaimWorkflow = createWorkflow(
  "resolve-claim",
  function (input: ResolveClaimWorkflowInput) {
    const lockKey = transform(input, ({ claim_id }) => `claim:${claim_id}`)
    acquireLockStep({ key: lockKey, timeout: 10, ttl: 30 })

    validateSellerOpenStep({ seller_id: input.seller_id })

    const resolvable = getResolvableClaimStep(
      transform({ input }, ({ input }) => ({
        seller_id: input.seller_id,
        claim_id: input.claim_id,
      }))
    )

    const claim = resolveClaimStep(
      transform({ resolvable }, ({ resolvable }) => ({
        claim_id: resolvable.id,
      }))
    )

    releaseLockStep({ key: lockKey })

    return new WorkflowResponse(claim)
  }
)
