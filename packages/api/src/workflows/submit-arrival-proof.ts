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
import {
  applyPayoutDueStep,
  getArrivalProofUploadableStep,
  setPayoutFieldsStep,
} from "./steps/payout"

export type SubmitArrivalProofInput = {
  customer_id: string
  lot_id: string
  proof: {
    filename: string
    mimeType: string
    content: string
  }
}

export const submitArrivalProofWorkflow = createWorkflow(
  "submit-arrival-proof",
  function (input: SubmitArrivalProofInput) {
    const lotLock = transform(input, ({ lot_id }) => `lot:${lot_id}`)
    acquireLockStep({ key: lotLock, timeout: 10, ttl: 30 }).config({
      name: "arrival-proof-lot-lock",
    })

    const uploadable = getArrivalProofUploadableStep(input)

    const payoutLock = transform(
      uploadable,
      ({ payout_id }) => `payout:${payout_id}`
    )
    acquireLockStep({ key: payoutLock, timeout: 10, ttl: 30 }).config({
      name: "arrival-proof-payout-lock",
    })

    const locked = getArrivalProofUploadableStep(input).config({
      name: "get-arrival-proof-uploadable-locked",
    })

    const files = uploadFilesStep(
      transform({ input }, ({ input }) => ({
        files: [{ ...input.proof, access: "private" as const }],
      }))
    )

    const saved = setPayoutFieldsStep(
      transform({ locked, files }, ({ locked, files }) => ({
        id: locked.payout_id,
        update: {
          arrival_proof_file_key: files[0].id,
          arrival_proof_uploaded_at: new Date(),
        },
      }))
    )

    const due = applyPayoutDueStep(
      transform({ locked }, ({ locked }) => ({
        payout_id: locked.payout_id,
      }))
    )

    releaseLockStep({ key: payoutLock }).config({
      name: "arrival-proof-payout-unlock",
    })
    releaseLockStep({ key: lotLock }).config({
      name: "arrival-proof-lot-unlock",
    })

    return new WorkflowResponse(
      transform({ saved, due }, ({ saved, due }) => ({
        uploaded_at: saved.arrival_proof_uploaded_at,
        payout_status: due.status ?? saved.status,
      }))
    )
  }
)
