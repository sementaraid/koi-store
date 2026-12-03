import { model } from "@medusajs/framework/utils"
import { Auction } from "./auction"
import { Bid } from "./bid"
import { LotParticipant } from "./lot-participant"

export const LOT_STATUSES = [
  "open",
  "unsold",
  "won",
  "paid",
  "shipped",
  "delivered",
  "claimed",
  "cancelled",
] as const

export type LotStatus = (typeof LOT_STATUSES)[number]

export const PAYMENT_PROOF_STATUSES = [
  "none",
  "pending",
  "rejected",
  "confirmed",
] as const

export type PaymentProofStatus = (typeof PAYMENT_PROOF_STATUSES)[number]

export const Lot = model
  .define("lot", {
    id: model.id({ prefix: "lot" }).primaryKey(),
    product_id: model.text(),
    ob: model.number(),
    kb: model.number(),
    current_price: model.number(),
    end_time: model.dateTime(),
    winner_customer_id: model.text().nullable(),
    final_price: model.number().nullable(),
    closed_at: model.dateTime().nullable(),
    tracking_number: model.text().nullable(),
    shipped_at: model.dateTime().nullable(),
    delivered_at: model.dateTime().nullable(),
    paid_at: model.dateTime().nullable(),
    paid_confirmed_by: model.text().nullable(),
    payment_proof_file_key: model.text().nullable(),
    payment_proof_status: model
      .enum([...PAYMENT_PROOF_STATUSES])
      .default("none"),
    payment_proof_reason: model.text().nullable(),
    payment_proof_uploaded_at: model.dateTime().nullable(),
    variety: model.text().nullable(),
    size_cm: model.number().nullable(),
    age: model.text().nullable(),
    sex: model.text().nullable(),
    has_certificate: model.boolean().nullable(),
    certificate_issuer: model.text().nullable(),
    pond_origin: model.text().nullable(),
    breeder_notes: model.text().nullable(),
    video_url: model.text().nullable(),
    status: model.enum([...LOT_STATUSES]).default("open"),
    cancel_reason: model.text().nullable(),
    auction: model.belongsTo(() => Auction, { mappedBy: "lots" }),
    bids: model.hasMany(() => Bid, { mappedBy: "lot" }),
    participants: model.hasMany(() => LotParticipant, { mappedBy: "lot" }),
  })
  .indexes([{ on: ["auction_id"] }])
  .checks([
    {
      name: "lot_prices_positive",
      expression: (columns) => `${columns.ob} >= 1 AND ${columns.kb} >= 1`,
    },
    {
      name: "lot_current_price_at_least_ob",
      expression: (columns) => `${columns.current_price} >= ${columns.ob}`,
    },
  ])
