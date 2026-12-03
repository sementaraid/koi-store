import { MedusaService } from "@medusajs/framework/utils"
import type { InferEntityType } from "@medusajs/framework/types"
import { FeeCategory } from "./models/fee-category"
import { PlatformSetting } from "./models/platform-setting"

export type PlatformSettingDTO = InferEntityType<typeof PlatformSetting>
export type FeeCategoryDTO = InferEntityType<typeof FeeCategory>

class PlatformSettingsModuleService extends MedusaService({
  PlatformSetting,
  FeeCategory,
}) {}

export default PlatformSettingsModuleService
