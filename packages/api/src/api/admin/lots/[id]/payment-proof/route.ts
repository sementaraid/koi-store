import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { sendPrivateImage } from "../../../../utils/private-image"

export const GET = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse
) => {
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const {
    data: [raw],
  } = await query.graph({
    entity: "lot",
    fields: ["id", "payment_proof_file_key"],
    filters: { id: req.params.id },
  })
  const lot = raw as unknown as
    | { payment_proof_file_key: string | null }
    | undefined

  if (!lot?.payment_proof_file_key) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      `Payment proof for lot ${req.params.id} not found`
    )
  }

  await sendPrivateImage(
    req,
    res,
    String(lot.payment_proof_file_key),
    `Payment proof for lot ${req.params.id} not found`
  )
}
