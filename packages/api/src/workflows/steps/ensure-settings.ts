import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { PLATFORM_SETTINGS_MODULE } from "../../modules/platform-settings"
import type PlatformSettingsModuleService from "../../modules/platform-settings/service"
import type { PlatformSettingDTO } from "../../modules/platform-settings/service"

export const ensureSettingsStep = createStep<
  void,
  PlatformSettingDTO,
  string | null
>(
  "ensure-settings",
  async (_: void, { container }) => {
    const service = container.resolve<PlatformSettingsModuleService>(
      PLATFORM_SETTINGS_MODULE
    )
    const [existing] = await service.listPlatformSettings({}, { take: 1 })
    if (existing) {
      return new StepResponse<PlatformSettingDTO, string | null>(existing, null)
    }
    const [created] = await service.createPlatformSettings([{}])
    return new StepResponse<PlatformSettingDTO, string | null>(
      created,
      created.id
    )
  },
  async (createdId: string | null | undefined, { container }) => {
    if (!createdId) {
      return
    }
    const service = container.resolve<PlatformSettingsModuleService>(
      PLATFORM_SETTINGS_MODULE
    )
    await service.deletePlatformSettings([createdId])
  }
)
