import { createWorkflow, transform, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import { acquireLockStep, releaseLockStep } from "@medusajs/medusa/core-flows"
import { assertNotBannedStep } from "./steps/ban"
import {
  createBidStep,
  extendLotEndTimeStep,
  getBiddableLotStep,
  setLotCurrentPriceStep,
} from "./steps/bid"

export type PlaceBidWorkflowInput = {
  lot_id: string
  customer_id: string
  amount: number
}

export const placeBidWorkflow = createWorkflow(
  "place-bid",
  function (input: PlaceBidWorkflowInput) {
    const lotLock = transform(input, ({ lot_id }) => `lot:${lot_id}`)
    acquireLockStep({ key: lotLock, timeout: 10, ttl: 30 }).config({
      name: "place-bid-lock",
    })

    assertNotBannedStep({
      customer_id: input.customer_id,
      code: "banned_customer",
    })

    const biddable = getBiddableLotStep(input)

    const bid = createBidStep(
      transform({ input }, ({ input }) => ({
        lot_id: input.lot_id,
        customer_id: input.customer_id,
        amount: input.amount,
      }))
    )

    const lot = setLotCurrentPriceStep(
      transform({ input, biddable }, ({ input, biddable }) => ({
        lot_id: input.lot_id,
        amount: input.amount,
        previous_price: biddable.previous_price,
      }))
    )

    const end_time = extendLotEndTimeStep(
      transform({ biddable, bid }, ({ biddable, bid }) => ({
        lot_id: biddable.lot_id,
        end_time: biddable.end_time,
        window_minutes: biddable.extend_window_minutes,
        bid_at: bid.created_at,
      }))
    )

    releaseLockStep({ key: lotLock })

    return new WorkflowResponse({ bid, lot, end_time })
  }
)
