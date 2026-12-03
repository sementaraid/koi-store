import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { rateFarmerWorkflow } from "../../../../../workflows/rate-farmer"
import type { StoreRateLotType } from "./validators"

export type StoreLotRating = {
  id: string
  lot_id: string
  stars: number
  comment: string | null
  created_at: string
}

export type StoreRateLotResponse = { rating: StoreLotRating }

export const POST = async (
  req: AuthenticatedMedusaRequest<StoreRateLotType>,
  res: MedusaResponse<StoreRateLotResponse>
) => {
  const { result } = await rateFarmerWorkflow(req.scope).run({
    input: {
      customer_id: req.auth_context.actor_id,
      lot_id: req.params.id,
      stars: req.validatedBody.stars,
      comment: req.validatedBody.comment,
    },
  })

  res.status(201).json({
    rating: {
      id: result.id,
      lot_id: result.lot_id,
      stars: result.stars,
      comment: result.comment ?? null,
      created_at: new Date(result.created_at).toISOString(),
    },
  })
}
