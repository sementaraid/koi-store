import type { MedusaContainer } from "@medusajs/framework/types"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import {
  deleteOrphanKtpWorkflow,
  DeleteOrphanKtpResult,
} from "../workflows/delete-orphan-ktp"
import { ORPHAN_KTP_BATCH_SIZE } from "../workflows/steps/orphan-ktp"

const MAX_PASSES = 100

export default async function deleteOrphanKtp(container: MedusaContainer) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)

  let deleted = 0
  for (let pass = 0; pass < MAX_PASSES; pass++) {
    const { result } = (await deleteOrphanKtpWorkflow(container).run()) as {
      result: DeleteOrphanKtpResult
    }
    deleted += result.deleted
    if (result.deleted === 0) break
  }

  logger.info(
    `delete-orphan-ktp: deleted ${deleted} in batches of ${ORPHAN_KTP_BATCH_SIZE}`
  )
}

export const config = {
  name: "delete-orphan-ktp",
  schedule: "0 4 * * *",
}
