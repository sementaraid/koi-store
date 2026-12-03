import { MedusaError } from "@medusajs/framework/utils"
import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { submitArrivalProofWorkflow } from "../../../../../workflows/submit-arrival-proof"
import {
  ARRIVAL_PROOF_EXTENSION,
  ARRIVAL_PROOF_IMAGE_MAX_BYTES,
} from "./validators"

export type StoreSubmitArrivalProofResponse = {
  arrival_proof: { uploaded_at: string }
}

type UploadedFile = { mimetype: string; size: number; buffer: Buffer }

export const POST = async (
  req: AuthenticatedMedusaRequest & { file?: UploadedFile },
  res: MedusaResponse<StoreSubmitArrivalProofResponse>
) => {
  const file = req.file
  if (!file || file.size === 0) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Foto atau video kondisi koi wajib diunggah."
    )
  }
  if (
    file.mimetype.startsWith("image/") &&
    file.size > ARRIVAL_PROOF_IMAGE_MAX_BYTES
  ) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Ukuran foto maksimal 5 MB."
    )
  }

  const { result } = await submitArrivalProofWorkflow(req.scope).run({
    input: {
      customer_id: req.auth_context.actor_id,
      lot_id: req.params.id,
      proof: {
        filename: `kondisi-koi.${ARRIVAL_PROOF_EXTENSION[file.mimetype]}`,
        mimeType: file.mimetype,
        content: file.buffer.toString("base64"),
      },
    },
  })

  res.status(201).json({
    arrival_proof: {
      uploaded_at: new Date(
        result.uploaded_at as unknown as string
      ).toISOString(),
    },
  })
}
