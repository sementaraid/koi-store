import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import type { RemoteQueryFunction } from "@medusajs/framework/types"
import { createStep } from "@medusajs/framework/workflows-sdk"
import { isBanned, readActiveStrikeCounts } from "../../utils/strike"

type Query = Omit<RemoteQueryFunction, symbol>

export type AssertNotBannedStepInput = {
  customer_id: string
  code: "banned_customer" | "banned_seller"
}

export const assertNotBannedStep = createStep(
  "assert-not-banned",
  async (input: AssertNotBannedStepInput, { container }) => {
    const query = container.resolve<Query>(ContainerRegistrationKeys.QUERY)
    const counts = await readActiveStrikeCounts(query, [input.customer_id])
    const active = counts.get(input.customer_id)?.active_count ?? 0

    if (isBanned(active)) {
      throw new MedusaError(
        MedusaError.Types.FORBIDDEN,
        "Akun Anda diblokir karena memiliki 2 strike aktif.",
        input.code
      )
    }
  }
)
