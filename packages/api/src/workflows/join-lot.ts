import { createWorkflow, transform, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import { acquireLockStep, releaseLockStep } from "@medusajs/medusa/core-flows"
import { assertNotBannedStep } from "./steps/ban"
import {
  chargeJoinFeeStep,
  checkJoinFeeBalanceStep,
  createLotParticipantStep,
  getJoinableLotStep,
  getLotAuctionIdStep,
} from "./steps/join-fee"

export type JoinLotWorkflowInput = {
  lot_id: string
  customer_id: string
}

export const joinLotWorkflow = createWorkflow(
  "join-lot",
  function (input: JoinLotWorkflowInput) {
    const target = getLotAuctionIdStep({ lot_id: input.lot_id })
    const auctionLock = transform(
      { target },
      ({ target }) => `auction:${target.auction_id}`
    )
    acquireLockStep({ key: auctionLock, timeout: 10, ttl: 30 }).config({
      name: "join-lot-auction-lock",
    })

    const lotLock = transform(input, ({ lot_id }) => `lot:${lot_id}`)
    acquireLockStep({ key: lotLock, timeout: 10, ttl: 30 }).config({
      name: "join-lot-lot-lock",
    })

    const joinLock = transform(
      input,
      ({ lot_id, customer_id }) => `lot-join:${lot_id}:${customer_id}`
    )
    acquireLockStep({ key: joinLock, timeout: 10, ttl: 30 }).config({
      name: "join-lot-lock",
    })

    assertNotBannedStep({
      customer_id: input.customer_id,
      code: "banned_customer",
    })

    const joinable = getJoinableLotStep(input)

    const walletLock = transform({ joinable }, ({ joinable }) =>
      joinable.wallet_id ? [`wallet:${joinable.wallet_id}`] : []
    )
    acquireLockStep({ key: walletLock, timeout: 10, ttl: 30 }).config({
      name: "join-lot-wallet-lock",
    })

    checkJoinFeeBalanceStep(
      transform({ joinable }, ({ joinable }) => ({
        wallet_id: joinable.wallet_id,
        amount: joinable.fee,
      }))
    )

    const participant = createLotParticipantStep(
      transform({ input, joinable }, ({ input, joinable }) => ({
        lot_id: input.lot_id,
        customer_id: input.customer_id,
        paid_join_fee: joinable.fee,
      }))
    )

    const transaction = chargeJoinFeeStep(
      transform({ input, joinable }, ({ input, joinable }) => ({
        wallet_id: joinable.wallet_id,
        amount: joinable.fee,
        lot_id: input.lot_id,
        customer_id: input.customer_id,
      }))
    )

    releaseLockStep({
      key: transform(
        { auctionLock, lotLock, joinLock, walletLock },
        ({ auctionLock, lotLock, joinLock, walletLock }) => [
          auctionLock,
          lotLock,
          joinLock,
          ...walletLock,
        ]
      ),
    })

    return new WorkflowResponse({ participant, transaction })
  }
)
