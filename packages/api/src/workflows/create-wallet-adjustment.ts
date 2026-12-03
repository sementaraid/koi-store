import {
  createWorkflow,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import {
  acquireLockStep,
  releaseLockStep,
  useQueryGraphStep,
} from "@medusajs/medusa/core-flows"
import { createWalletAdjustmentStep } from "./steps/create-wallet-adjustment"

export type CreateWalletAdjustmentWorkflowInput = {
  customer_id: string
  amount: number
  reason: string
  admin_id: string
}

export const createWalletAdjustmentWorkflow = createWorkflow(
  "create-wallet-adjustment",
  function (input: CreateWalletAdjustmentWorkflowInput) {
    const { data: customers } = useQueryGraphStep({
      entity: "customer",
      fields: ["id", "wallet.id"],
      filters: { id: input.customer_id },
    })

    const stepInput = transform({ customers, input }, ({ customers, input }) => ({
      customer_id: input.customer_id,
      customer_found: !!customers[0],
      wallet_id: (customers[0]?.wallet?.id as string | undefined) ?? null,
      amount: input.amount,
      reason: input.reason,
      created_by: input.admin_id,
    }))

    const lockKey = transform({ stepInput }, ({ stepInput }) =>
      stepInput.wallet_id ? [`wallet:${stepInput.wallet_id}`] : []
    )
    acquireLockStep({ key: lockKey, timeout: 10, ttl: 30 })

    const transaction = createWalletAdjustmentStep(stepInput)

    releaseLockStep({ key: lockKey })

    return new WorkflowResponse(transaction)
  }
)
