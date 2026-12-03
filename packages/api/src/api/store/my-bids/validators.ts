import { z } from "@medusajs/framework/zod"

export const StoreGetMyBidsParams = z.object({
  lot_id: z
    .union([z.string().min(1), z.array(z.string().min(1)).min(1)])
    .optional()
    .transform((value) =>
      value === undefined ? undefined : Array.isArray(value) ? value : [value]
    ),
})

export type StoreGetMyBidsParamsType = z.infer<typeof StoreGetMyBidsParams>
