import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import {
  confirmClaimWorkflow,
  type ConfirmClaimWorkflowInput,
} from "../../../../../../workflows/confirm-claim"

export type StoreClaimConfirmed = {
  id: string
  lot_id: string
  status: string
  confirmed_at: string
}

export type StoreClaimConfirmResponse = { claim: StoreClaimConfirmed }

export const POST = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse<StoreClaimConfirmResponse>
) => {
  const customerId = req.auth_context?.actor_id
  if (!customerId) {
    throw new MedusaError(MedusaError.Types.UNAUTHORIZED, "Unauthorized")
  }
  if (Object.keys((req.body as Record<string, unknown>) ?? {}).length) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Konfirmasi klaim tidak memakai body."
    )
  }

  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const {
    data: [claim],
  } = await query.graph({
    entity: "claim",
    fields: ["id"],
    filters: { lot_id: req.params.id, customer_id: customerId },
  })
  if (!claim) {
    throw new MedusaError(MedusaError.Types.NOT_FOUND, "Klaim tidak ditemukan.")
  }

  const input: ConfirmClaimWorkflowInput = {
    claim_id: claim.id as string,
    winner_customer_id: customerId,
  }
  const { result } = await confirmClaimWorkflow(req.scope).run({ input })

  res.json({
    claim: {
      id: result.id,
      lot_id: result.lot_id,
      status: result.status,
      confirmed_at: new Date(result.confirmed_at as Date).toISOString(),
    },
  })
}
