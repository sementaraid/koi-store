import {
  createStep,
  createWorkflow,
  StepResponse,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { acquireLockStep, releaseLockStep } from "@medusajs/medusa/core-flows"
import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import { setLotFieldsStep, type LotFields } from "./steps/lot"

export type MarkLotDeliveredInput = {
  customer_id: string
  lot_id: string
}

export type DeliverableLot = { id: string; update: LotFields }

export const getDeliverableLotStep = createStep(
  "get-deliverable-lot",
  async (input: MarkLotDeliveredInput, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [lot],
    } = await query.graph({
      entity: "lot",
      fields: ["id", "status", "winner_customer_id"],
      filters: { id: input.lot_id },
    })
    if (!lot || lot.winner_customer_id !== input.customer_id) {
      throw new MedusaError(MedusaError.Types.NOT_FOUND, "Lot tidak ditemukan.")
    }
    if (lot.status !== "shipped") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Lot ini belum dikirim, jadi belum bisa ditandai diterima.",
        "invalid_lot_status"
      )
    }

    return new StepResponse<DeliverableLot>({
      id: input.lot_id,
      update: {
        status: "delivered",
        delivered_at: new Date(),
      },
    })
  }
)

export const markLotDeliveredWorkflow = createWorkflow(
  "mark-lot-delivered",
  function (input: MarkLotDeliveredInput) {
    const lotLock = transform(input, ({ lot_id }) => `lot:${lot_id}`)
    acquireLockStep({ key: lotLock, timeout: 10, ttl: 30 })

    const deliverable = getDeliverableLotStep(input)

    setLotFieldsStep(
      transform({ deliverable }, ({ deliverable }) => ({
        id: deliverable.id,
        update: deliverable.update,
      }))
    )

    releaseLockStep({ key: lotLock })

    return new WorkflowResponse(
      transform({ deliverable }, ({ deliverable }) => deliverable.update)
    )
  }
)
