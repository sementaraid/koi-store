import { model } from "@medusajs/framework/utils"
import { Lot } from "./lot"

export const LotParticipant = model
  .define("lot_participant", {
    id: model.id({ prefix: "lpart" }).primaryKey(),
    customer_id: model.text(),
    paid_join_fee: model.number(),
    lot: model.belongsTo(() => Lot, { mappedBy: "participants" }),
  })
  .indexes([{ on: ["lot_id", "customer_id"], unique: true }])
