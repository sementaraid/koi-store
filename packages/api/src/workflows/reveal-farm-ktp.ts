import {
  ContainerRegistrationKeys,
  MedusaError,
  Modules,
} from "@medusajs/framework/utils"
import {
  createStep,
  createWorkflow,
  StepResponse,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { createPiiRevealAuditStep } from "./steps/pii-reveal"

export type RevealFarmKtpWorkflowInput = {
  farm_id: string
  actor_type: string
  actor_id: string
}

const readFarmKtpKeyStep = createStep(
  "read-farm-ktp-key",
  async (input: { farm_id: string }, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [seller],
    } = await query.graph({
      entity: "seller",
      fields: ["id", "custom_fields.ktp_photo_key"],
      filters: { id: input.farm_id },
    })

    const key = (
      seller as
        | { custom_fields?: { ktp_photo_key?: string | null } | null }
        | undefined
    )?.custom_fields?.ktp_photo_key
    if (!key) {
      throw new MedusaError(
        MedusaError.Types.NOT_FOUND,
        `KTP photo for farm ${input.farm_id} not found`
      )
    }

    try {
      await container.resolve(Modules.FILE).getAsBuffer(key)
    } catch {
      throw new MedusaError(
        MedusaError.Types.NOT_FOUND,
        `KTP photo for farm ${input.farm_id} not found`
      )
    }
    return new StepResponse(key)
  }
)

export const revealFarmKtpWorkflow = createWorkflow(
  "reveal-farm-ktp",
  function (input: RevealFarmKtpWorkflowInput) {
    const key = readFarmKtpKeyStep({ farm_id: input.farm_id })

    createPiiRevealAuditStep({
      actor_type: input.actor_type,
      actor_id: input.actor_id,
      record_type: "seller",
      record_id: input.farm_id,
      field: "ktp_photo",
    })

    return new WorkflowResponse(key)
  }
)
