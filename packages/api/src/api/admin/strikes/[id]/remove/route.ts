import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { removeStrikeWorkflow } from "../../../../../workflows/remove-strike"
import { toAdminStrikeRow, type AdminStrikeResult, type StrikeRecord } from "../../rows"
import type { AdminRemoveStrikeType } from "../../validators"

export const POST = async (
  req: AuthenticatedMedusaRequest<AdminRemoveStrikeType>,
  res: MedusaResponse<AdminStrikeResult>
) => {
  const { result } = await removeStrikeWorkflow(req.scope).run({
    input: {
      strike_id: req.params.id,
      admin_id: req.auth_context.actor_id,
      reason: req.validatedBody.reason,
    },
  })

  res.json({
    strike: toAdminStrikeRow(result.strike as unknown as StrikeRecord),
    ban: result.ban,
  })
}
