import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { walletBalance } from "../../../../store/wallet/route"
import { createWalletAdjustmentWorkflow } from "../../../../../workflows/create-wallet-adjustment"
import type { AdminCreateWalletAdjustmentType } from "../wallet/validators"

export type AdminCreateWalletAdjustmentResponse = {
  wallet_transaction: {
    id: string
    type: "adjustment"
    amount: number
    reference: string | null
    created_by: string | null
    created_at: string
  }
  balance: number
}

export const POST = async (
  req: AuthenticatedMedusaRequest<AdminCreateWalletAdjustmentType>,
  res: MedusaResponse<AdminCreateWalletAdjustmentResponse>
) => {
  const { result: tx } = await createWalletAdjustmentWorkflow(req.scope).run({
    input: {
      customer_id: req.params.id,
      amount: req.validatedBody.amount,
      reason: req.validatedBody.reason,
      admin_id: req.auth_context.actor_id,
    },
  })

  res.json({
    wallet_transaction: {
      id: tx.id,
      type: "adjustment",
      amount: Number(tx.amount),
      reference: tx.reference ?? null,
      created_by: tx.created_by ?? null,
      created_at: new Date(tx.created_at).toISOString(),
    },
    balance: await walletBalance(req.scope, tx.wallet_id),
  })
}
