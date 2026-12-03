import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import {
  revealWinnerAddressWorkflow,
  type RevealWinnerAddressResult,
} from "../../../../../workflows/reveal-winner-address"
import type { VendorRevealSoldLotType } from "../../validators"
import "../../../../../types/seller-context"

export const POST = async (
  req: AuthenticatedMedusaRequest<VendorRevealSoldLotType>,
  res: MedusaResponse<RevealWinnerAddressResult>
) => {
  const { result } = await revealWinnerAddressWorkflow(req.scope).run({
    input: {
      seller_id: req.seller_context!.seller_id,
      lot_id: req.params.id,
      actor_type: req.auth_context.actor_type,
      actor_id: req.auth_context.actor_id,
    },
  })
  res.json(result)
}
