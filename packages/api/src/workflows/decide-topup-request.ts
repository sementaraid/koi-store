import { createWorkflow, transform, when, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import {
  acquireLockStep,
  releaseLockStep,
} from "@medusajs/medusa/core-flows"
import {
  createManualTopupStep,
  decideTopupRequestStep,
} from "./steps/decide-topup-request"

export type DecideTopupRequestWorkflowInput = {
  id: string
  action: "approve" | "reject"
  admin_id: string
  bank_reference?: string
  reason?: string
}

export const decideTopupRequestWorkflow = createWorkflow(
  "decide-topup-request",
  function (input: DecideTopupRequestWorkflowInput) {
    const lockKey = transform(input, ({ id }) => `topup-request:${id}`)
    acquireLockStep({ key: lockKey, timeout: 10, ttl: 30 })

    const decideInput = transform({ input }, ({ input }) => ({
      id: input.id,
      status: input.action === "approve" ? ("approved" as const) : ("rejected" as const),
      reviewed_by: input.admin_id,
      reason: input.action === "reject" ? input.reason ?? null : null,
    }))

    const decided = decideTopupRequestStep(decideInput)

    releaseLockStep({ key: lockKey })

    const shouldCredit = transform(
      { input },
      ({ input }) => input.action === "approve"
    )

    const transaction = when(
      "credit-wallet",
      { shouldCredit },
      ({ shouldCredit }) => shouldCredit
    ).then(() =>
      createManualTopupStep(
        transform({ decided, input }, ({ decided, input }) => ({
          wallet_id: decided.wallet_id,
          amount: Number(decided.amount),
          reference: input.bank_reference ?? "",
          created_by: input.admin_id,
        }))
      )
    )

    const result = transform({ decided, transaction }, ({ decided, transaction }) => ({
      request: decided,
      wallet_transaction: transaction ?? null,
    }))

    return new WorkflowResponse(result)
  }
)
