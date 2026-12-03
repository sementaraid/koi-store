import { createWorkflow, transform, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import { acquireLockStep, releaseLockStep } from "@medusajs/medusa/core-flows"
import { setAuctionFieldsStep } from "./steps/auction"
import {
  cancelOpenLotsStep,
  getCancellableLiveAuctionStep,
} from "./steps/auction-cancel"
import { getAuctionJoinFeeRefundsStep, refundJoinFeesStep } from "./steps/join-fee"

export type CancelLiveAuctionWorkflowInput = {
  auction_id: string
  reason: string
}

export const cancelLiveAuctionWorkflow = createWorkflow(
  "cancel-live-auction",
  function (input: CancelLiveAuctionWorkflowInput) {
    const lockKey = transform(input, ({ auction_id }) => `auction:${auction_id}`)
    acquireLockStep({ key: lockKey, timeout: 10, ttl: 30 }).config({
      name: "cancel-live-auction-lock",
    })

    getCancellableLiveAuctionStep({ auction_id: input.auction_id })

    const refunds = getAuctionJoinFeeRefundsStep({ auction_id: input.auction_id })

    cancelOpenLotsStep({
      auction_id: input.auction_id,
      reason: input.reason,
    })

    const auction = setAuctionFieldsStep(
      transform({ input }, ({ input }) => ({
        id: input.auction_id,
        update: {
          status: "cancelled" as const,
          cancel_reason: input.reason,
        },
      }))
    )

    refundJoinFeesStep(
      transform({ refunds }, ({ refunds }) => ({ rows: refunds.rows }))
    )

    releaseLockStep({ key: lockKey })

    return new WorkflowResponse({
      auction,
      refund: transform({ refunds }, ({ refunds }) => ({
        participants: refunds.rows.length,
        total: refunds.total,
      })),
    })
  }
)
