import { z } from "@medusajs/framework/zod"

export const StoreGetRatingsParams = z.object({
  seller_id: z.string().min(1),
  limit: z.coerce.number().int().min(1).max(50).optional().default(10),
  offset: z.coerce.number().int().min(0).optional().default(0),
})

export type StoreGetRatingsParamsType = z.infer<typeof StoreGetRatingsParams>
