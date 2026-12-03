import { defineLink } from "@medusajs/framework/utils"
import ProductModule from "@medusajs/medusa/product"
import AuctionModule from "../modules/auction"

export default defineLink(
  { linkable: AuctionModule.linkable.lot, field: "product_id" },
  ProductModule.linkable.product,
  { readOnly: true }
)
