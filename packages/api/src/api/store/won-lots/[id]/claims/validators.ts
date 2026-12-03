import { z } from "@medusajs/framework/zod"

export const CLAIM_VIDEO_MIME_TYPES = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
]
export const CLAIM_VIDEO_MAX_BYTES = 100 * 1024 * 1024

export const CLAIM_VIDEO_EXTENSION: Record<string, string> = {
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "mov",
}

export const StoreCreateClaimBody = z.object({
  remedy: z.enum(["refund", "replacement"], {
    message: "Pilih pengembalian dana atau ikan pengganti.",
  }),
})

export type StoreCreateClaimBodyType = z.infer<typeof StoreCreateClaimBody>

export type StoreCreateClaimInput = StoreCreateClaimBodyType & { video: Blob }
