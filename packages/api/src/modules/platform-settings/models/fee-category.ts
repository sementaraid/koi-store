import { model } from "@medusajs/framework/utils"

export const FeeCategory = model
  .define("fee_category", {
    id: model.id({ prefix: "feecat" }).primaryKey(),
    name: model.text(),
    listing_fee: model.number(),
    join_fee: model.number(),
  })
  .indexes([{ on: ["name"], unique: true }])
  .checks([
    (columns) => `${columns.listing_fee} >= 0 AND ${columns.join_fee} >= 0`,
  ])
