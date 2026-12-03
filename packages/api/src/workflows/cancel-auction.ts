import { createWorkflow, transform, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import { acquireLockStep, releaseLockStep } from "@medusajs/medusa/core-flows"
import { getCancellableAuctionStep, setAuctionFieldsStep } from "./steps/auction"
import { getAuctionJoinFeeRefundsStep, refundJoinFeesStep } from "./steps/join-fee"
import { validateSellerOpenStep } from "./steps/validate-seller-open"

export type CancelAuctionWorkflowInput = {
  seller_id: string
  auction_id: string
}

export const cancelAuctionWorkflow = createWorkflow(
  "cancel-auction",
  function (input: CancelAuctionWorkflowInput) {
    const lockKey = transform(input, ({ auction_id }) => `auction:${auction_id}`)
    acquireLockStep({ key: lockKey, timeout: 10, ttl: 30 }).config({
      name: "cancel-auction-lock",
    })

    validateSellerOpenStep({ seller_id: input.seller_id })

    getCancellableAuctionStep({
      auction_id: input.auction_id,
      seller_id: input.seller_id,
    })

    const refunds = getAuctionJoinFeeRefundsStep({ auction_id: input.auction_id })

    const auction = setAuctionFieldsStep(
      transform({ input }, ({ input }) => ({
        id: input.auction_id,
        update: { status: "cancelled" as const },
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
