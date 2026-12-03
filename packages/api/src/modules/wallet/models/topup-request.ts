import { model } from "@medusajs/framework/utils"
import { Wallet } from "./wallet"

export const TOPUP_REQUEST_STATUSES = ["pending", "approved", "rejected"] as const

export const TopupRequest = model
  .define("topup_request", {
    id: model.id({ prefix: "topup" }).primaryKey(),
    amount: model.bigNumber(),
    status: model.enum([...TOPUP_REQUEST_STATUSES]).default("pending"),
    screenshot_file_key: model.text(),
    reviewed_by: model.text().nullable(),
    reason: model.text().nullable(),
    decided_at: model.dateTime().nullable(),
    wallet: model.belongsTo(() => Wallet, { mappedBy: "topup_requests" }),
  })
  .indexes([{ on: ["wallet_id", "created_at"] }])
  .checks([
    (columns) =>
      `${columns.amount} = trunc(${columns.amount}) AND ${columns.amount} >= 1`,
  ])
