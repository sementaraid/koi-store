import { z } from "@medusajs/framework/zod"

export const StoreGetWalletParams = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  offset: z.coerce.number().int().min(0).optional().default(0),
  order: z.string().optional(),
})

export type StoreGetWalletParamsType = z.infer<typeof StoreGetWalletParams>
