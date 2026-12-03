import { MedusaError } from "@medusajs/framework/utils"
import {
  createWorkflow,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import {
  uploadFilesStep,
  useQueryGraphStep,
} from "@medusajs/medusa/core-flows"
import { createTopupRequestStep } from "./steps/create-topup-request"

export type CreateTopupRequestWorkflowInput = {
  customer_id: string
  amount: number
  screenshot: {
    filename: string
    mimeType: string
    content: string
  }
}

export const createTopupRequestWorkflow = createWorkflow(
  "create-topup-request",
  function (input: CreateTopupRequestWorkflowInput) {
    const { data: customers } = useQueryGraphStep({
      entity: "customer",
      fields: ["id", "wallet.id"],
      filters: { id: input.customer_id },
    })

    const walletId = transform({ customers }, ({ customers }) => {
      const id: string | undefined = customers[0]?.wallet?.id
      if (!id) {
        throw new MedusaError(
          MedusaError.Types.NOT_ALLOWED,
          "Lengkapi profil Anda sebelum mengajukan top-up."
        )
      }
      return id
    })

    const files = uploadFilesStep(
      transform({ input, walletId }, ({ input }) => ({
        files: [{ ...input.screenshot, access: "private" as const }],
      }))
    )

    const request = createTopupRequestStep(
      transform({ input, walletId, files }, ({ input, walletId, files }) => ({
        wallet_id: walletId,
        amount: input.amount,
        screenshot_file_key: files[0].id,
      }))
    )

    return new WorkflowResponse(request)
  }
)
