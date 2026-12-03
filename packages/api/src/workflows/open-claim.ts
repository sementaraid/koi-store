import {
  createWorkflow,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import {
  acquireLockStep,
  releaseLockStep,
  uploadFilesStep,
} from "@medusajs/medusa/core-flows"
import type { ClaimRemedy } from "../modules/moderation/models/claim"
import {
  createClaimStep,
  getClaimWindowHoursStep,
  getClaimableLotStep,
} from "./steps/claim"

export type OpenClaimWorkflowInput = {
  customer_id: string
  lot_id: string
  remedy: ClaimRemedy
  video: {
    filename: string
    mimeType: string
    content: string
  }
}

export const openClaimWorkflow = createWorkflow(
  "open-claim",
  function (input: OpenClaimWorkflowInput) {
    const lotLock = transform(input, ({ lot_id }) => `lot:${lot_id}`)
    acquireLockStep({ key: lotLock, timeout: 10, ttl: 30 })

    const windowHours = getClaimWindowHoursStep()

    const claimable = getClaimableLotStep(
      transform({ input, windowHours }, ({ input, windowHours }) => ({
        customer_id: input.customer_id,
        lot_id: input.lot_id,
        window_hours: windowHours,
      }))
    )

    const files = uploadFilesStep(
      transform({ input, claimable }, ({ input }) => ({
        files: [{ ...input.video, access: "private" as const }],
      }))
    )

    const claim = createClaimStep(
      transform({ input, claimable, files }, ({ input, claimable, files }) => ({
        lot_id: input.lot_id,
        customer_id: input.customer_id,
        seller_id: claimable.seller_id,
        remedy: input.remedy,
        video_file_key: files[0].id,
      }))
    )

    releaseLockStep({ key: lotLock })

    return new WorkflowResponse(claim)
  }
)
