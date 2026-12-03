import { model } from "@medusajs/framework/utils"
import { Lot } from "./lot"

export const BID_SOURCES = ["web", "whatsapp"] as const

export type BidSource = (typeof BID_SOURCES)[number]

export const Bid = model
  .define("bid", {
    id: model.id({ prefix: "bid" }).primaryKey(),
    customer_id: model.text(),
    amount: model.number(),
    source: model.enum([...BID_SOURCES]).default("web"),
    removed_at: model.dateTime().nullable(),
    removed_by: model.text().nullable(),
    removed_reason: model.text().nullable(),
    lot: model.belongsTo(() => Lot, { mappedBy: "bids" }),
  })
  .indexes([{ on: ["lot_id"] }])
  .checks([
    {
      name: "bid_amount_positive",
      expression: (columns) => `${columns.amount} >= 1`,
    },
  ])
