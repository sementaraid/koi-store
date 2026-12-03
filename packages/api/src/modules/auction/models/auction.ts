import { model } from "@medusajs/framework/utils"
import { AuctionParticipant } from "./auction-participant"
import { Lot } from "./lot"

export const AUCTION_STATUSES = [
  "draft",
  "pending_approval",
  "scheduled",
  "live",
  "closed",
  "cancelled",
] as const

export type AuctionStatus = (typeof AUCTION_STATUSES)[number]

export const AUCTION_DELIVERY_METHODS = ["self_delivery", "courier"] as const

export type AuctionDeliveryMethod = (typeof AUCTION_DELIVERY_METHODS)[number]

export const Auction = model
  .define("auction", {
    id: model.id({ prefix: "auct" }).primaryKey(),
    seller_id: model.text(),
    fee_category_id: model.text(),
    start_at: model.dateTime(),
    end_at: model.dateTime(),
    delivery_method: model.enum([...AUCTION_DELIVERY_METHODS]),
    status: model.enum([...AUCTION_STATUSES]).default("draft"),
    listing_fee: model.number(),
    join_fee: model.number(),
    extend_window_minutes: model.number(),
    payer_customer_id: model.text().nullable(),
    fee_override_listing_fee: model.number().nullable(),
    fee_override_join_fee: model.number().nullable(),
    fee_override_reason: model.text().nullable(),
    rejection_reason: model.text().nullable(),
    cancel_reason: model.text().nullable(),
    live_stream_url: model.text().nullable(),
    lots: model.hasMany(() => Lot, { mappedBy: "auction" }),
    participants: model.hasMany(() => AuctionParticipant, {
      mappedBy: "auction",
    }),
  })
  .indexes([{ on: ["seller_id"] }, { on: ["status"] }])
  .checks([
    {
      name: "auction_fees_non_negative",
      expression: (columns) =>
        `${columns.listing_fee} >= 0 AND ${columns.join_fee} >= 0`,
    },
    {
      name: "auction_extend_window_positive",
      expression: (columns) => `${columns.extend_window_minutes} > 0`,
    },
    {
      name: "auction_dates_ordered",
      expression: (columns) => `${columns.start_at} < ${columns.end_at}`,
    },
  ])
