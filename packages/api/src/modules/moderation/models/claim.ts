import { model } from "@medusajs/framework/utils"

export const CLAIM_STATUSES = [
  "open",
  "approved",
  "disputed",
  "rejected",
  "resolved",
  "confirmed",
] as const

export type ClaimStatus = (typeof CLAIM_STATUSES)[number]

export const CLAIM_REMEDIES = ["refund", "replacement"] as const

export type ClaimRemedy = (typeof CLAIM_REMEDIES)[number]

export const Claim = model
  .define("claim", {
    id: model.id({ prefix: "claim" }).primaryKey(),
    lot_id: model.text(),
    customer_id: model.text(),
    seller_id: model.text(),
    remedy: model.enum([...CLAIM_REMEDIES]),
    status: model.enum([...CLAIM_STATUSES]).default("open"),
    video_file_key: model.text(),
    approved_at: model.dateTime().nullable(),
    farmer_decided_at: model.dateTime().nullable(),
    decided_by: model.text().nullable(),
    decided_at: model.dateTime().nullable(),
    decision_reason: model.text().nullable(),
    resolved_at: model.dateTime().nullable(),
    confirmed_at: model.dateTime().nullable(),
    video_deleted_at: model.dateTime().nullable(),
  })
  .indexes([
    { on: ["lot_id"], unique: true },
    { on: ["seller_id", "status"] },
    { on: ["customer_id"] },
  ])
