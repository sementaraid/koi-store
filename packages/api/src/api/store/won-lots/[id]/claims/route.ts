import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { MedusaError } from "@medusajs/framework/utils"
import { openClaimWorkflow } from "../../../../../workflows/open-claim"
import type { StoreCreateClaimBodyType } from "./validators"
import { CLAIM_VIDEO_EXTENSION } from "./validators"

export type StoreClaim = {
  id: string
  lot_id: string
  status: string
  remedy: "refund" | "replacement"
  opened_at: string
}

export type StoreClaimResponse = { claim: StoreClaim }

type UploadedFile = { mimetype: string; size: number; buffer: Buffer }

export const POST = async (
  req: AuthenticatedMedusaRequest<StoreCreateClaimBodyType> & {
    file?: UploadedFile
  },
  res: MedusaResponse<StoreClaimResponse>
) => {
  const file = req.file
  if (!file || file.size === 0) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Video unboxing wajib diunggah."
    )
  }

  const { result } = await openClaimWorkflow(req.scope).run({
    input: {
      customer_id: req.auth_context.actor_id,
      lot_id: req.params.id,
      remedy: req.validatedBody.remedy,
      video: {
        filename: `unboxing.${CLAIM_VIDEO_EXTENSION[file.mimetype]}`,
        mimeType: file.mimetype,
        content: file.buffer.toString("base64"),
      },
    },
  })

  res.status(201).json({
    claim: {
      id: result.id,
      lot_id: result.lot_id,
      status: result.status,
      remedy: result.remedy as StoreClaim["remedy"],
      opened_at: new Date(result.created_at).toISOString(),
    },
  })
}
