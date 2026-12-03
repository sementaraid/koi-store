import { defineLink } from "@medusajs/framework/utils"
import SellerModule from "@mercurjs/core/modules/seller"
import AuctionModule from "../modules/auction"

export default defineLink(
  { linkable: AuctionModule.linkable.auction, field: "seller_id" },
  SellerModule.linkable.seller,
  { readOnly: true }
)
