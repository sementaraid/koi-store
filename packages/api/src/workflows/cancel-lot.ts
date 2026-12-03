import { createWorkflow, transform, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import { acquireLockStep, releaseLockStep } from "@medusajs/medusa/core-flows"
import { getCancellableLotStep, setLotFieldsStep } from "./steps/lot"
import {
  getLotAuctionIdStep,
  getLotJoinFeeRefundsStep,
  refundJoinFeesStep,
} from "./steps/join-fee"

export type CancelLotWorkflowInput = {
  lot_id: string
  reason: string
}

export const cancelLotWorkflow = createWorkflow(
  "cancel-lot",
  function (input: CancelLotWorkflowInput) {
    const target = getLotAuctionIdStep({ lot_id: input.lot_id })
    const auctionLock = transform(
      { target },
      ({ target }) => `auction:${target.auction_id}`
    )
    acquireLockStep({ key: auctionLock, timeout: 10, ttl: 30 }).config({
      name: "cancel-lot-auction-lock",
    })

    const lotLock = transform(input, ({ lot_id }) => `lot:${lot_id}`)
    acquireLockStep({ key: lotLock, timeout: 10, ttl: 30 }).config({
      name: "cancel-lot-lot-lock",
    })

    getCancellableLotStep({ lot_id: input.lot_id })

    const refunds = getLotJoinFeeRefundsStep({ lot_id: input.lot_id })

    const lot = setLotFieldsStep(
      transform({ input }, ({ input }) => ({
        id: input.lot_id,
        update: { status: "cancelled" as const, cancel_reason: input.reason },
      }))
    )

    refundJoinFeesStep(
      transform({ refunds }, ({ refunds }) => ({ rows: refunds.rows }))
    )

    releaseLockStep({
      key: transform(
        { auctionLock, lotLock },
        ({ auctionLock, lotLock }) => [auctionLock, lotLock]
      ),
    })

    return new WorkflowResponse({
      lot: transform({ lot }, ({ lot }) => lot),
      refund: transform({ refunds }, ({ refunds }) => ({
        participants: refunds.rows.length,
        total: refunds.total,
      })),
    })
  }
)
