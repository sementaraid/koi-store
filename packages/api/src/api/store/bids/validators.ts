import { z } from "@medusajs/framework/zod"

export const StorePlaceBid = z.object({
  lot_id: z.string().min(1),
  amount: z.number().int().min(1).max(Number.MAX_SAFE_INTEGER),
})

export type StorePlaceBidType = z.infer<typeof StorePlaceBid>
