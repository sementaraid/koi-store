import { z } from "@medusajs/framework/zod"

export const FarmUploadPurpose = z.enum(["ktp", "farm"])

export type FarmUploadPurposeType = z.infer<typeof FarmUploadPurpose>

export const FarmUploadBody = z.object({
  purpose: FarmUploadPurpose,
})

export type FarmUploadBodyType = z.infer<typeof FarmUploadBody>

export const FARM_UPLOAD_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"]
export const FARM_UPLOAD_MAX_BYTES = 5 * 1024 * 1024
