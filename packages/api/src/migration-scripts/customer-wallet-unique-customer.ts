import type { ExecArgs } from "@medusajs/framework/types"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"

export default async function customerWalletUniqueCustomer({ container }: ExecArgs) {
  const pg = container.resolve(ContainerRegistrationKeys.PG_CONNECTION)
  await pg.raw(
    `CREATE UNIQUE INDEX IF NOT EXISTS "UQ_customer_wallet_customer_id"
       ON "customer_customer_wallet_wallet" ("customer_id")
       WHERE "deleted_at" IS NULL`
  )
}
