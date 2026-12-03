import {
  createWorkflow,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import {
  deleteOrphanKtpFilesStep,
  listOrphanKtpFilesStep,
  ORPHAN_KTP_BATCH_SIZE,
  orphanKtpRetentionMs,
} from "./steps/orphan-ktp"

export type DeleteOrphanKtpResult = {
  deleted: number
}

export const deleteOrphanKtpWorkflow = createWorkflow(
  "delete-orphan-ktp",
  function () {
    const keys = listOrphanKtpFilesStep({
      retention_ms: orphanKtpRetentionMs(),
      batch_size: ORPHAN_KTP_BATCH_SIZE,
    })
    const deleted = deleteOrphanKtpFilesStep(keys)

    return new WorkflowResponse(
      transform({ deleted }, ({ deleted }) => ({
        deleted: deleted.length,
      })) satisfies DeleteOrphanKtpResult
    )
  }
)
