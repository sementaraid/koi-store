import { z } from "@medusajs/framework/zod"

export const SOLD_LOT_STATUSES = [
  "won",
  "paid",
  "shipped",
  "delivered",
  "claimed",
] as const

export const VendorGetSoldLotsParams = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  offset: z.coerce.number().int().min(0).optional().default(0),
  status: z
    .union([z.enum(SOLD_LOT_STATUSES), z.array(z.enum(SOLD_LOT_STATUSES)).min(1)])
    .optional()
    .transform((value) =>
      value === undefined ? undefined : Array.isArray(value) ? value : [value]
    ),
  auction_id: z.string().min(1).optional(),
})

export type VendorGetSoldLotsParamsType = z.infer<
  typeof VendorGetSoldLotsParams
>

export const SOLD_LOT_REVEAL_FIELDS = ["shipping_address"] as const

export type SoldLotRevealField = (typeof SOLD_LOT_REVEAL_FIELDS)[number]

export const VendorRevealSoldLot = z.object({
  field: z.enum(SOLD_LOT_REVEAL_FIELDS),
})

export type VendorRevealSoldLotType = z.infer<typeof VendorRevealSoldLot>

export const VendorMarkLotShipped = z.object({
  tracking_number: z.string().trim().max(100).optional(),
})

export type VendorMarkLotShippedType = z.infer<typeof VendorMarkLotShipped>
