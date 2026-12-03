import { model } from "@medusajs/framework/utils"
import { Auction } from "./auction"

export const AuctionParticipant = model
  .define("auction_participant", {
    id: model.id({ prefix: "apart" }).primaryKey(),
    customer_id: model.text(),
    auction: model.belongsTo(() => Auction, { mappedBy: "participants" }),
  })
  .indexes([{ on: ["auction_id", "customer_id"], unique: true }])
