import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { AUCTION_MODULE } from "../../modules/auction"
import type AuctionModuleService from "../../modules/auction/service"
import { bidTooLowMessage } from "../../utils/bid"

class BidTooLowError extends MedusaError {
  current_price: number
  minimum: number
  constructor(message: string, current_price: number, minimum: number) {
    super(MedusaError.Types.INVALID_DATA, message, "bid_too_low")
    this.current_price = current_price
    this.minimum = minimum
  }
}

export type BiddableLot = {
  lot_id: string
  minimum: number
  previous_price: number
  ob: number
  kb: number
  end_time: string
  auction_id: string
  extend_window_minutes: number
}

export const getBiddableLotStep = createStep(
  "get-biddable-lot",
  async (
    input: { lot_id: string; customer_id: string; amount: number },
    { container }
  ) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [lot],
    } = await query.graph({
      entity: "lot",
      fields: [
        "id",
        "ob",
        "kb",
        "current_price",
        "end_time",
        "status",
        "auction.id",
        "auction.status",
        "auction.payer_customer_id",
        "auction.extend_window_minutes",
      ],
      filters: { id: input.lot_id },
    })

    if (!lot) {
      throw new MedusaError(
        MedusaError.Types.NOT_FOUND,
        `Lot ${input.lot_id} was not found`
      )
    }
    const auction = (lot.auction ?? {}) as {
      id?: string
      status?: string
      payer_customer_id?: string | null
      extend_window_minutes?: number
    }

    if (auction.payer_customer_id === input.customer_id) {
      throw new MedusaError(
        MedusaError.Types.FORBIDDEN,
        "Anda tidak bisa bid di lelang milik kebun Anda.",
        "own_auction"
      )
    }
    const {
      data: [lotParticipant],
    } = await query.graph({
      entity: "lot_participant",
      fields: ["id"],
      filters: {
        lot_id: input.lot_id,
        customer_id: input.customer_id,
      },
    })
    const {
      data: [auctionParticipant],
    } = lotParticipant
      ? { data: [] }
      : await query.graph({
          entity: "auction_participant",
          fields: ["id"],
          filters: {
            auction_id: auction.id,
            customer_id: input.customer_id,
          },
        })
    if (!lotParticipant && !auctionParticipant) {
      throw new MedusaError(
        MedusaError.Types.FORBIDDEN,
        "Anda belum ikut lot ini.",
        "not_participant"
      )
    }
    if (auction.status !== "live") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "This auction is not live, so it isn't taking bids.",
        "auction_not_live"
      )
    }
    if (lot.status !== "open") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "This lot is not open for bids.",
        "lot_not_open"
      )
    }
    if (Date.now() >= new Date(lot.end_time as string).getTime()) {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Lot ini sudah selesai.",
        "lot_ended"
      )
    }

    const {
      data: [lastBid],
    } = await query.graph({
      entity: "bid",
      fields: ["id"],
      filters: { lot_id: input.lot_id, removed_at: null },
      pagination: { take: 1, order: { created_at: "DESC" } },
    })

    const ob = Number(lot.ob)
    const kb = Number(lot.kb)
    const previousPrice = Number(lot.current_price)
    const minimum = lastBid ? previousPrice + kb : ob

    if (!Number.isSafeInteger(input.amount) || input.amount < 1) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Bid harus berupa rupiah bulat, minimal Rp1.",
        "invalid_amount"
      )
    }
    if (input.amount < minimum) {
      throw new BidTooLowError(
        bidTooLowMessage({
          minimum,
          current_price: previousPrice,
          has_bid: Boolean(lastBid),
        }),
        previousPrice,
        minimum
      )
    }

    const biddable: BiddableLot = {
      lot_id: input.lot_id,
      minimum,
      previous_price: previousPrice,
      ob,
      kb,
      end_time: new Date(lot.end_time as string).toISOString(),
      auction_id: auction.id as string,
      extend_window_minutes: Number(auction.extend_window_minutes),
    }
    return new StepResponse(biddable)
  }
)

export type CreateBidStepInput = {
  lot_id: string
  customer_id: string
  amount: number
}

export const createBidStep = createStep(
  "create-bid",
  async (input: CreateBidStepInput, { container }) => {
    const service = container.resolve<AuctionModuleService>(AUCTION_MODULE)
    const [bid] = await service.createBids([
      {
        lot_id: input.lot_id,
        customer_id: input.customer_id,
        amount: input.amount,
        source: "web",
      },
    ])
    return new StepResponse(bid, bid.id)
  },
  async (id: string | undefined, { container }) => {
    if (!id) {
      return
    }
    await container
      .resolve<AuctionModuleService>(AUCTION_MODULE)
      .deleteBids([id])
  }
)

export const setLotCurrentPriceStep = createStep(
  "set-lot-current-price",
  async (
    input: { lot_id: string; amount: number; previous_price: number },
    { container }
  ) => {
    const service = container.resolve<AuctionModuleService>(AUCTION_MODULE)
    const [lot] = await service.updateLots([
      { id: input.lot_id, current_price: input.amount },
    ])
    return new StepResponse(lot, {
      lot_id: input.lot_id,
      previous_price: input.previous_price,
    })
  },
  async (
    restore: { lot_id: string; previous_price: number } | undefined,
    { container }
  ) => {
    if (!restore) {
      return
    }
    await container.resolve<AuctionModuleService>(AUCTION_MODULE).updateLots([
      { id: restore.lot_id, current_price: restore.previous_price },
    ])
  }
)

export type RemovableBid = { lot_id: string; ob: number; current_price: number }

export const getRemovableBidStep = createStep(
  "get-removable-bid",
  async (input: { bid_id: string; lot_id: string }, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [bid],
    } = await query.graph({
      entity: "bid",
      fields: ["id", "lot_id", "removed_at"],
      filters: { id: input.bid_id },
    })
    if (!bid || bid.lot_id !== input.lot_id) {
      throw new MedusaError(
        MedusaError.Types.NOT_FOUND,
        "Bid tidak ditemukan."
      )
    }
    if (bid.removed_at) {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Bid ini sudah dihapus.",
        "bid_already_removed"
      )
    }

    const {
      data: [lot],
    } = await query.graph({
      entity: "lot",
      fields: ["id", "ob", "current_price", "status"],
      filters: { id: input.lot_id },
    })
    if (!lot) {
      throw new MedusaError(MedusaError.Types.NOT_FOUND, "Lot tidak ditemukan.")
    }
    if (lot.status !== "open") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Bid hanya bisa dihapus saat lot masih terbuka.",
        "lot_not_open"
      )
    }

    const removable: RemovableBid = {
      lot_id: input.lot_id,
      ob: Number(lot.ob),
      current_price: Number(lot.current_price),
    }
    return new StepResponse(removable)
  }
)

export type MarkBidRemovedStepInput = {
  bid_id: string
  admin_id: string
  reason: string
}

export const markBidRemovedStep = createStep(
  "mark-bid-removed",
  async (input: MarkBidRemovedStepInput, { container }) => {
    const service = container.resolve<AuctionModuleService>(AUCTION_MODULE)
    const [updated] = await service.updateBids([
      {
        id: input.bid_id,
        removed_at: new Date(),
        removed_by: input.admin_id,
        removed_reason: input.reason,
      },
    ])
    return new StepResponse(updated, input.bid_id)
  },
  async (id: string | undefined, { container }) => {
    if (!id) {
      return
    }
    await container.resolve<AuctionModuleService>(AUCTION_MODULE).updateBids([
      { id, removed_at: null, removed_by: null, removed_reason: null },
    ])
  }
)

export const getHighestRemainingBidStep = createStep(
  "get-highest-remaining-bid",
  async (input: { lot_id: string }, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [top],
    } = await query.graph({
      entity: "bid",
      fields: ["amount"],
      filters: { lot_id: input.lot_id, removed_at: null },
      pagination: { take: 1, order: { amount: "DESC", created_at: "ASC" } },
    })
    return new StepResponse<number | null>(top ? Number(top.amount) : null)
  }
)

export type ExtendLotEndTimeStepInput = {
  lot_id: string
  end_time: string
  window_minutes: number
  bid_at: string | Date
}

type ExtendRestore = { lot_id: string; end_time: string }

export const extendLotEndTimeStep = createStep(
  "extend-lot-end-time",
  async (input: ExtendLotEndTimeStepInput, { container }) => {
    const restore: ExtendRestore = { lot_id: input.lot_id, end_time: input.end_time }
    const end = new Date(input.end_time).getTime()
    const window = input.window_minutes * 60 * 1000
    const extended = new Date(input.bid_at).getTime() + window
    if (extended <= end) {
      return new StepResponse(new Date(end).toISOString(), restore)
    }
    await container.resolve<AuctionModuleService>(AUCTION_MODULE).updateLots([
      { id: input.lot_id, end_time: new Date(extended) },
    ])
    return new StepResponse(new Date(extended).toISOString(), restore)
  },
  async (
    restore: ExtendRestore | undefined,
    { container }
  ) => {
    if (!restore) {
      return
    }
    await container.resolve<AuctionModuleService>(AUCTION_MODULE).updateLots([
      { id: restore.lot_id, end_time: new Date(restore.end_time) },
    ])
  }
)
