import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { refundLotPayoutWorkflow } from "../../../../../workflows/refund-lot-payout"
import {
  ADMIN_PAYOUT_FIELDS,
  toAdminPayoutRow,
  type AdminPayoutResponse,
} from "../../route"
import type { AdminRefundPayoutType } from "../../validators"

export const POST = async (
  req: AuthenticatedMedusaRequest<AdminRefundPayoutType>,
  res: MedusaResponse<AdminPayoutResponse>
) => {
  const body = req.validatedBody
  await refundLotPayoutWorkflow(req.scope).run({
    input: {
      payout_id: req.params.id,
      admin_id: req.auth_context.actor_id,
      transfer_reference: body.transfer_reference,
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
