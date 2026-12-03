import { model } from "@medusajs/framework/utils"

export const STRIKE_REASON_TYPES = [
  "winner_unpaid",
  "farmer_not_shipped",
  "farmer_claim_refused",
] as const

export type StrikeReasonType = (typeof STRIKE_REASON_TYPES)[number]

export const Strike = model
  .define("strike", {
    id: model.id({ prefix: "strk" }).primaryKey(),
    customer_id: model.text(),
    seller_id: model.text().nullable(),
    lot_id: model.text().nullable(),
    reason_type: model.enum([...STRIKE_REASON_TYPES]),
    reason: model.text(),
    created_by: model.text(),
    removed_at: model.dateTime().nullable(),
    removed_by: model.text().nullable(),
    removed_reason: model.text().nullable(),
  })
  .indexes([
    { on: ["customer_id", "created_at"] },
    { on: ["lot_id"] },
  ])
