import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { confirmLotPaymentWorkflow } from "../../../../../workflows/confirm-lot-payment"

export type AdminConfirmLotPaymentResponse = {
  lot: {
    id: string
    status: string
    paid_at: string
    paid_confirmed_by: string
  }
}

type LotRow = {
  id: string
  status: string
  paid_at: Date | string
  paid_confirmed_by: string
}

export const POST = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse<AdminConfirmLotPaymentResponse>
) => {
  await confirmLotPaymentWorkflow(req.scope).run({
    input: { lot_id: req.params.id, admin_id: req.auth_context.actor_id },
  })

  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const {
    data: [lot],
  } = await query.graph({
    entity: "lot",
    fields: ["id", "status", "paid_at", "paid_confirmed_by"],
    filters: { id: req.params.id },
  })
  const row = lot as LotRow

  res.json({
    lot: {
      id: row.id,
      status: row.status,
      paid_at: new Date(row.paid_at).toISOString(),
      paid_confirmed_by: row.paid_confirmed_by,
    },
  })
}
