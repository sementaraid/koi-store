import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { revealFarmPiiWorkflow } from "../../../../../workflows/reveal-farm-pii"
import type { AdminRevealFarmPiiType, FarmPiiField } from "../../validators"

export type AdminRevealFarmPiiResponse = { field: FarmPiiField; value: string | null }

export const POST = async (
  req: AuthenticatedMedusaRequest<AdminRevealFarmPiiType>,
  res: MedusaResponse<AdminRevealFarmPiiResponse>
) => {
  const { result } = await revealFarmPiiWorkflow(req.scope).run({
    input: {
      farm_id: req.params.id,
      field: req.validatedBody.field,
      actor_type: req.auth_context.actor_type,
      actor_id: req.auth_context.actor_id,
    },
  })
  res.json(result)
}
