import {
  createStep,
  createWorkflow,
  StepResponse,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { acquireLockStep, releaseLockStep } from "@medusajs/medusa/core-flows"
import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import { assertSellerNotTerminated } from "./steps/sold-lot"
import { setLotFieldsStep, type LotFields } from "./steps/lot"

export type MarkLotShippedInput = {
  seller_id: string
  lot_id: string
  tracking_number?: string
}

export type ShippableLot = { id: string; update: LotFields }

export const getShippableLotStep = createStep(
  "get-shippable-lot",
  async (input: MarkLotShippedInput, { container }) => {
    await assertSellerNotTerminated(container, input.seller_id)

    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [lot],
    } = await query.graph({
      entity: "lot",
      fields: ["id", "status", "auction.seller_id", "auction.delivery_method"],
      filters: { id: input.lot_id },
    })
    if (!lot || lot.auction?.seller_id !== input.seller_id) {
      throw new MedusaError(MedusaError.Types.NOT_FOUND, "Lot tidak ditemukan.")
    }
    if (lot.status !== "paid") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Lot ini belum dibayar, jadi belum bisa dikirim.",
        "invalid_lot_status"
      )
    }

    const tracking = input.tracking_number?.trim() || null
    if (lot.auction?.delivery_method === "courier" && !tracking) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Nomor resi wajib diisi untuk pengiriman kurir.",
        "tracking_number_required"
      )
    }

    return new StepResponse<ShippableLot>({
      id: input.lot_id,
      update: {
        status: "shipped",
        tracking_number: tracking,
        shipped_at: new Date(),
      },
    })
  }
)

export const markLotShippedWorkflow = createWorkflow(
  "mark-lot-shipped",
  function (input: MarkLotShippedInput) {
    const lotLock = transform(input, ({ lot_id }) => `lot:${lot_id}`)
    acquireLockStep({ key: lotLock, timeout: 10, ttl: 30 })

    const shippable = getShippableLotStep(input)

    setLotFieldsStep(
      transform({ shippable }, ({ shippable }) => ({
        id: shippable.id,
        update: shippable.update,
      }))
    )

    releaseLockStep({ key: lotLock })

    return new WorkflowResponse(
      transform({ shippable }, ({ shippable }) => shippable.update)
    )
  }
)
