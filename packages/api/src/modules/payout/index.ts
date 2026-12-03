import { Module } from "@medusajs/framework/utils"
import PayoutModuleService from "./service"

export const PAYOUT_MODULE = "farmer_payout"

export default Module(PAYOUT_MODULE, {
  service: PayoutModuleService,
})
