import { MedusaError } from "@medusajs/framework/utils"
import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { submitLotPaymentProofWorkflow } from "../../../../../workflows/submit-lot-payment-proof"
import {
  toWonLotPaymentProof,
  type WonLotPaymentProof,
} from "../../route"

export type StoreSubmitLotPaymentProofResponse = {
  proof: WonLotPaymentProof
}

type UploadedFile = { mimetype: string; size: number; buffer: Buffer }

const EXTENSION: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
}

export const POST = async (
  req: AuthenticatedMedusaRequest & { file?: UploadedFile },
  res: MedusaResponse<StoreSubmitLotPaymentProofResponse>
) => {
  const file = req.file
  if (!file || file.size === 0) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Bukti transfer wajib diunggah."
    )
  }

  const { result } = await submitLotPaymentProofWorkflow(req.scope).run({
    input: {
      customer_id: req.auth_context.actor_id,
      lot_id: req.params.id,
      proof: {
        filename: `bukti-transfer.${EXTENSION[file.mimetype]}`,
        mimeType: file.mimetype,
        content: file.buffer.toString("base64"),
      },
    },
  })

  res.status(201).json({
    proof: toWonLotPaymentProof(result as unknown as Record<string, unknown>),
  })
}
