import CustomerModule from "@medusajs/medusa/customer"
import { defineLink } from "@medusajs/framework/utils"
import WalletModule from "../modules/wallet"

export default defineLink(
  CustomerModule.linkable.customer,
  WalletModule.linkable.wallet
)
