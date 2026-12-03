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
import { createLotPayoutStep } from "./steps/payout"

export type ConfirmLotPaymentInput = {
  admin_id: string
  lot_id: string
}

export type ConfirmableLot = {
  id: string
  update: LotFields
  seller_id: string
  gross_amount: number
}

export const getConfirmableLotStep = createStep(
  "get-confirmable-lot",
  async (input: ConfirmLotPaymentInput, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [raw],
    } = await query.graph({
      entity: "lot",
      fields: [
        "id",
        "status",
        "payment_proof_file_key",
        "final_price",
        "auction.seller_id",
      ],
      filters: { id: input.lot_id },
    })
    const lot = raw as unknown as
      | {
          status: string
          payment_proof_file_key: string | null
          final_price: number | null
          auction?: { seller_id?: string | null } | null
        }
      | undefined
    if (!lot) {
      throw new MedusaError(MedusaError.Types.NOT_FOUND, "Lot tidak ditemukan.")
    }
    if (lot.status !== "won") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Pembayaran hanya bisa dikonfirmasi untuk lot yang dimenangkan dan belum dibayar.",
        "invalid_lot_status"
      )
    }
    if (lot.final_price === null || !lot.auction?.seller_id) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Lot tidak punya harga akhir atau farm."
      )
    }

    return new StepResponse<ConfirmableLot>({
      id: input.lot_id,
      seller_id: lot.auction.seller_id,
      gross_amount: Number(lot.final_price),
      update: {
        status: "paid",
        paid_at: new Date(),
        paid_confirmed_by: input.admin_id,
        ...(lot.payment_proof_file_key
          ? { payment_proof_status: "confirmed" as const }
          : {}),
      },
    })
  }
)

export const confirmLotPaymentWorkflow = createWorkflow(
  "confirm-lot-payment",
  function (input: ConfirmLotPaymentInput) {
    const lotLock = transform(input, ({ lot_id }) => `lot:${lot_id}`)
    acquireLockStep({ key: lotLock, timeout: 10, ttl: 30 })

    const confirmable = getConfirmableLotStep(input)

    setLotFieldsStep(confirmable)

    createLotPayoutStep(
      transform({ confirmable }, ({ confirmable }) => ({
        lot_id: confirmable.id,
        seller_id: confirmable.seller_id,
        gross_amount: confirmable.gross_amount,
      }))
    )

    releaseLockStep({ key: lotLock })

    return new WorkflowResponse(confirmable)
  }
)
