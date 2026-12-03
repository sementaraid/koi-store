import { z } from "@medusajs/framework/zod"

export const StoreGetWonLotsParams = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  offset: z.coerce.number().int().min(0).optional().default(0),
})

export type StoreGetWonLotsParamsType = z.infer<typeof StoreGetWonLotsParams>
