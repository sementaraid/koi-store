import { z } from "@medusajs/framework/zod"
import type { AuctionStatus } from "../../../modules/auction/models/auction"
import { KOI_VARIETIES } from "../../../utils/koi-lot-fields"

export const PUBLIC_AUCTION_STATUSES = [
  "scheduled",
  "live",
  "closed",
] as const satisfies readonly AuctionStatus[]

export type PublicAuctionStatus = (typeof PUBLIC_AUCTION_STATUSES)[number]

export const StoreGetLotsParams = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  offset: z.coerce.number().int().min(0).optional().default(0),
  status: z.enum(PUBLIC_AUCTION_STATUSES).optional(),
  variety: z
    .union([z.enum(KOI_VARIETIES), z.array(z.enum(KOI_VARIETIES)).min(1)])
    .optional()
    .transform((value) =>
      value === undefined ? undefined : Array.isArray(value) ? value : [value]
    ),
  size_min: z.coerce.number().int().min(1).max(150).optional(),
  size_max: z.coerce.number().int().min(1).max(150).optional(),
  certificate: z.enum(["true", "false"]).optional(),
  has_video: z.enum(["true", "false"]).optional(),
  joined: z.enum(["true", "false"]).optional(),
})

export type StoreGetLotsParamsType = z.infer<typeof StoreGetLotsParams>
