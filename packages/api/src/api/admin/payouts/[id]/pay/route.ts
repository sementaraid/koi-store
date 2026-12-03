import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { payLotPayoutWorkflow } from "../../../../../workflows/pay-lot-payout"
import {
  ADMIN_PAYOUT_FIELDS,
  toAdminPayoutRow,
  type AdminPayoutResponse,
} from "../../route"
import type { AdminPayPayoutType } from "../../validators"

export const POST = async (
  req: AuthenticatedMedusaRequest<AdminPayPayoutType>,
  res: MedusaResponse<AdminPayoutResponse>
) => {
  const body = req.validatedBody
  await payLotPayoutWorkflow(req.scope).run({
    input: {
      payout_id: req.params.id,
      admin_id: req.auth_context.actor_id,
      bank_fee: body.bank_fee,
      transfer_reference: body.transfer_reference ?? null,
      note: body.note ?? null,
    },
  })

  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const {
    data: [row],
  } = await query.graph({
    entity: "lot_payout",
    fields: ADMIN_PAYOUT_FIELDS,
    filters: { id: req.params.id },
  })

  res.json({
    payout: toAdminPayoutRow(row as unknown as never),
  })
}
