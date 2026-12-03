import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { revealCustomerPiiWorkflow } from "../../../../../workflows/reveal-customer-pii"
import type { AdminRevealCustomerPiiType } from "./validators"

export type AdminRevealCustomerPiiResponse = {
  field: "phone"
  value: string | null
}

export const POST = async (
  req: AuthenticatedMedusaRequest<AdminRevealCustomerPiiType>,
  res: MedusaResponse<AdminRevealCustomerPiiResponse>
) => {
  const { result } = await revealCustomerPiiWorkflow(req.scope).run({
    input: {
      customer_id: req.params.id,
      actor_type: req.auth_context.actor_type,
      actor_id: req.auth_context.actor_id,
    },
  })
  res.json(result)
}
