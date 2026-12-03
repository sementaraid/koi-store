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
  getProofUploadableLotStep,
  setLotFieldsStep,
} from "./steps/lot"

export type SubmitLotPaymentProofInput = {
  customer_id: string
  lot_id: string
  proof: {
    filename: string
    mimeType: string
    content: string
  }
}

export const submitLotPaymentProofWorkflow = createWorkflow(
  "submit-lot-payment-proof",
  function (input: SubmitLotPaymentProofInput) {
    const lotLock = transform(input, ({ lot_id }) => `lot:${lot_id}`)
    acquireLockStep({ key: lotLock, timeout: 10, ttl: 30 })

    const uploadable = getProofUploadableLotStep(input)

    const files = uploadFilesStep(
      transform({ input, uploadable }, ({ input }) => ({
        files: [{ ...input.proof, access: "private" as const }],
      }))
    )

    const updated = setLotFieldsStep(
      transform({ uploadable, files }, ({ uploadable, files }) => ({
        id: uploadable.id,
        update: {
          payment_proof_file_key: files[0].id,
          payment_proof_status: "pending" as const,
          payment_proof_reason: null,
          payment_proof_uploaded_at: new Date(),
        },
      }))
    )

    releaseLockStep({ key: lotLock })

    return new WorkflowResponse(updated)
  }
)
