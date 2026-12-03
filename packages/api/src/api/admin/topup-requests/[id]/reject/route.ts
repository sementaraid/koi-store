import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { decideTopupRequestWorkflow } from "../../../../../workflows/decide-topup-request"
import {
  ADMIN_TOPUP_REQUEST_FIELDS,
  type AdminTopupRequest,
  toAdminTopupRequest,
} from "../../route"
import type { AdminRejectTopupRequestType } from "../../validators"

export type AdminRejectTopupRequestResponse = { request: AdminTopupRequest }

export const POST = async (
  req: AuthenticatedMedusaRequest<AdminRejectTopupRequestType>,
  res: MedusaResponse<AdminRejectTopupRequestResponse>
) => {
  const { result } = await decideTopupRequestWorkflow(req.scope).run({
    input: {
      id: req.params.id,
      action: "reject",
      admin_id: req.auth_context.actor_id,
      reason: req.validatedBody.reason,
    },
  })

  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const {
    data: [row],
  } = await query.graph({
    entity: "topup_request",
    fields: ADMIN_TOPUP_REQUEST_FIELDS,
    filters: { id: result.request.id },
  })

  res.json({ request: toAdminTopupRequest(row) })
}
