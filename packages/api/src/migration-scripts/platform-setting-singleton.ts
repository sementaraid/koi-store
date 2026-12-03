import type { ExecArgs } from "@medusajs/framework/types"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"

export default async function platformSettingSingleton({ container }: ExecArgs) {
  const pg = container.resolve(ContainerRegistrationKeys.PG_CONNECTION)
  await pg.raw(
    `CREATE UNIQUE INDEX IF NOT EXISTS "UQ_platform_setting_singleton"
       ON "platform_setting" ("singleton")
       WHERE "deleted_at" IS NULL AND "singleton" = true`
  )
}
