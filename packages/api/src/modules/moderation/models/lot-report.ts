import { model } from "@medusajs/framework/utils"

export const LOT_REPORT_STATUSES = ["open"] as const

export const LotReport = model
  .define("lot_report", {
    id: model.id({ prefix: "lrep" }).primaryKey(),
    lot_id: model.text(),
    seller_id: model.text(),
    winner_customer_id: model.text(),
    status: model.enum([...LOT_REPORT_STATUSES]).default("open"),
  })
  .indexes([
    { on: ["lot_id"], unique: true },
    { on: ["winner_customer_id"] },
    { on: ["seller_id", "status"] },
  ])
