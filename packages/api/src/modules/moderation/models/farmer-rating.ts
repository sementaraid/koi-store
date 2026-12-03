import { model } from "@medusajs/framework/utils"

export const FarmerRating = model
  .define("farmer_rating", {
    id: model.id({ prefix: "frat" }).primaryKey(),
    lot_id: model.text(),
    customer_id: model.text(),
    seller_id: model.text(),
    stars: model.number(),
    comment: model.text().nullable(),
  })
  .indexes([
    { on: ["lot_id"], unique: true },
    { on: ["seller_id", "created_at"] },
  ])
  .checks([
    {
      name: "farmer_rating_stars_range",
      expression: (columns) => `${columns.stars} >= 1 AND ${columns.stars} <= 5`,
    },
    {
      name: "farmer_rating_comment_length",
      expression: (columns) =>
        `${columns.comment} IS NULL OR char_length(${columns.comment}) <= 300`,
    },
  ])
