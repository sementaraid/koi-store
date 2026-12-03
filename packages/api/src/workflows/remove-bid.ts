import {
  createWorkflow,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { acquireLockStep, releaseLockStep } from "@medusajs/medusa/core-flows"
import {
  getHighestRemainingBidStep,
  getRemovableBidStep,
  markBidRemovedStep,
  setLotCurrentPriceStep,
} from "./steps/bid"

export type RemoveBidWorkflowInput = {
  bid_id: string
  lot_id: string
  admin_id: string
  reason: string
}

export const removeBidWorkflow = createWorkflow(
  "remove-bid",
  function (input: RemoveBidWorkflowInput) {
    const lotLock = transform(input, ({ lot_id }) => `lot:${lot_id}`)
    acquireLockStep({ key: lotLock, timeout: 10, ttl: 30 })

    const removable = getRemovableBidStep(
      transform({ input }, ({ input }) => ({
        bid_id: input.bid_id,
        lot_id: input.lot_id,
      }))
    )

    const bid = markBidRemovedStep(
      transform({ input }, ({ input }) => ({
        bid_id: input.bid_id,
        admin_id: input.admin_id,
        reason: input.reason,
      }))
    )

    const highest = getHighestRemainingBidStep({ lot_id: input.lot_id })

    const lot = setLotCurrentPriceStep(
      transform(
        { input, removable, highest },
        ({ input, removable, highest }) => ({
          lot_id: input.lot_id,
          amount: highest ?? removable.ob,
          previous_price: removable.current_price,
        })
      )
    )

    releaseLockStep({ key: lotLock })

    return new WorkflowResponse({ bid, lot })
  }
)
