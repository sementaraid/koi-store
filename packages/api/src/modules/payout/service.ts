import { MedusaService } from "@medusajs/framework/utils"
import type { InferEntityType } from "@medusajs/framework/types"
import { LotPayout } from "./models/lot-payout"

export type LotPayoutDTO = InferEntityType<typeof LotPayout>

class PayoutModuleService extends MedusaService({
  LotPayout,
}) {}

export default PayoutModuleService
