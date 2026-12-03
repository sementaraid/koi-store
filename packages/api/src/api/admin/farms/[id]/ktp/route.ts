import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { sendPrivateImage } from "../../../../utils/private-image"
import { revealFarmKtpWorkflow } from "../../../../../workflows/reveal-farm-ktp"

export const GET = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse
) => {
  const { result: key } = await revealFarmKtpWorkflow(req.scope).run({
    input: {
      farm_id: req.params.id,
      actor_type: req.auth_context.actor_type,
      actor_id: req.auth_context.actor_id,
    },
  })

  await sendPrivateImage(
    req,
    res,
    key,
    `KTP photo for farm ${req.params.id} not found`
  )
}
