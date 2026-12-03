import { z } from "@medusajs/framework/zod"

export const StoreGetTopupRequestsParams = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  offset: z.coerce.number().int().min(0).optional().default(0),
})

export type StoreGetTopupRequestsParamsType = z.infer<
  typeof StoreGetTopupRequestsParams
>

export const StoreCreateTopupRequest = z.object({
  amount: z
    .string()
    .regex(/^[1-9]\d*$/, "amount must be a whole number of rupiah, at least 1")
    .transform(Number)
    .pipe(z.number().int().min(1).max(Number.MAX_SAFE_INTEGER)),
})

export type StoreCreateTopupRequestType = z.infer<typeof StoreCreateTopupRequest>

export type StoreCreateTopupRequestInput = StoreCreateTopupRequestType & {
  screenshot: Blob
}

export const SCREENSHOT_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"]
export const SCREENSHOT_MAX_BYTES = 5 * 1024 * 1024
