import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { MedusaError } from "@medusajs/framework/utils"
import { uploadFarmFileWorkflow } from "../../../workflows/upload-farm-file"
import type { FarmUploadBodyType } from "./validators"

type UploadedFile = { mimetype: string; buffer: Buffer }

const EXTENSION: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
}

export type StoreFarmUploadResponse = {
  file_key: string
  url?: string
}

export type StoreFarmUploadInput = FarmUploadBodyType & { file: Blob }

export const POST = async (
  req: AuthenticatedMedusaRequest<FarmUploadBodyType> & {
    file?: UploadedFile
  },
  res: MedusaResponse<StoreFarmUploadResponse>
) => {
  const file = req.file
  if (!file) {
    throw new MedusaError(MedusaError.Types.INVALID_DATA, "file is required")
  }

  const purpose = req.validatedBody.purpose
  const access = purpose === "ktp" ? "private" : "public"
  const prefix = purpose === "ktp" ? "ktp" : "kebun"

  const { result } = await uploadFarmFileWorkflow(req.scope).run({
    input: {
      filename: `${prefix}.${EXTENSION[file.mimetype]}`,
      mimeType: file.mimetype,
      content: file.buffer.toString("base64"),
      access,
    },
  })

  const uploaded = result[0]
  res.json({
    file_key: uploaded.id,
    url: access === "public" ? uploaded.url : undefined,
  })
}
