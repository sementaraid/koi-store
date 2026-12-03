import {
  ContainerRegistrationKeys,
  MedusaError,
} from "@medusajs/framework/utils"
import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { AUCTION_MODULE } from "../../modules/auction"
import type AuctionModuleService from "../../modules/auction/service"
import type { LotDTO } from "../../modules/auction/service"

const auctionService = (container: { resolve: <T>(key: string) => T }) =>
  container.resolve<AuctionModuleService>(AUCTION_MODULE)

export type LotFields = Partial<
  Pick<
    LotDTO,
    | "status"
    | "winner_customer_id"
    | "final_price"
    | "closed_at"
    | "tracking_number"
    | "shipped_at"
    | "delivered_at"
    | "cancel_reason"
    | "paid_at"
    | "paid_confirmed_by"
    | "payment_proof_file_key"
    | "payment_proof_status"
    | "payment_proof_reason"
    | "payment_proof_uploaded_at"
  >
>

export const setLotFieldsStep = createStep(
  "set-lot-fields",
  async (input: { id: string; update: LotFields }, { container }) => {
    const service = auctionService(container)
    const previous = await service.retrieveLot(input.id)
    const [updated] = await service.updateLots([{ id: input.id, ...input.update }])
    const restore = Object.fromEntries(
      Object.keys(input.update).map((key) => [key, previous[key as keyof LotFields]])
    ) as LotFields
    return new StepResponse(updated, { id: input.id, restore })
  },
  async (
    compensation: { id: string; restore: LotFields } | undefined,
    { container }
  ) => {
    if (!compensation) {
      return
    }
    await auctionService(container).updateLots([
      { id: compensation.id, ...compensation.restore },
    ])
  }
)

export type ClosableLot = { close: boolean; update: LotFields }

export const getClosableLotStep = createStep(
  "get-closable-lot",
  async (input: { lot_id: string }, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const now = new Date()
    const {
      data: [lot],
    } = await query.graph({
      entity: "lot",
      fields: ["id", "status", "end_time", "auction.status"],
      filters: { id: input.lot_id },
    })
    const due =
      lot?.status === "open" &&
      (lot.auction?.status === "live" ||
        lot.auction?.status === "closed") &&
      new Date(lot.end_time as string).getTime() <= now.getTime()
    if (!due) {
      return new StepResponse<ClosableLot>({ close: false, update: {} })
    }

    const {
      data: [top],
    } = await query.graph({
      entity: "bid",
      fields: ["customer_id", "amount"],
      filters: { lot_id: input.lot_id, removed_at: null },
      pagination: { take: 1, order: { amount: "DESC", created_at: "ASC" } },
    })

    const update: LotFields = top
      ? {
          status: "won",
          winner_customer_id: top.customer_id,
          final_price: Number(top.amount),
          closed_at: now,
        }
      : { status: "unsold", closed_at: now }
    return new StepResponse<ClosableLot>({ close: true, update })
  }
)

export type CancellableLot = { id: string; auction_id: string; status: string }

export const getCancellableLotStep = createStep(
  "get-cancellable-lot",
  async (input: { lot_id: string }, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [lot],
    } = await query.graph({
      entity: "lot",
      fields: ["id", "status", "auction_id"],
      filters: { id: input.lot_id },
    })
    if (!lot) {
      throw new MedusaError(MedusaError.Types.NOT_FOUND, "Lot tidak ditemukan.")
    }
    if (lot.status !== "open") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Hanya lot yang masih terbuka yang bisa dibatalkan.",
        "lot_not_cancellable"
      )
    }

    return new StepResponse<CancellableLot>({
      id: lot.id as string,
      auction_id: lot.auction_id as string,
      status: lot.status as string,
    })
  }
)

export type ProofUploadableLot = { id: string }

export const getProofUploadableLotStep = createStep(
  "get-proof-uploadable-lot",
  async (
    input: { customer_id: string; lot_id: string },
    { container }
  ) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [lot],
    } = await query.graph({
      entity: "lot",
      fields: ["id", "status", "winner_customer_id"],
      filters: { id: input.lot_id },
    })
    if (!lot || lot.winner_customer_id !== input.customer_id) {
      throw new MedusaError(
        MedusaError.Types.NOT_FOUND,
        `Lot ${input.lot_id} was not found`
      )
    }
    if (lot.status !== "won") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Bukti transfer hanya bisa diunggah untuk lot yang menunggu pembayaran.",
        "lot_not_awaiting_payment"
      )
    }

    return new StepResponse<ProofUploadableLot>({ id: lot.id as string })
  }
)

export type RejectableProofLot = { id: string }

export const getRejectableProofLotStep = createStep(
  "get-rejectable-proof-lot",
  async (input: { lot_id: string }, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [raw],
    } = await query.graph({
      entity: "lot",
      fields: [
        "id",
        "status",
        "payment_proof_status",
        "payment_proof_file_key",
      ],
      filters: { id: input.lot_id },
    })
    const lot = raw as unknown as
      | {
          id: string
          status: string
          payment_proof_status: string
          payment_proof_file_key: string | null
        }
      | undefined
    if (!lot) {
      throw new MedusaError(
        MedusaError.Types.NOT_FOUND,
        `Lot ${input.lot_id} was not found`
      )
    }
    if (
      lot.status !== "won" ||
      lot.payment_proof_status !== "pending" ||
      !lot.payment_proof_file_key
    ) {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Tidak ada bukti transfer yang menunggu pemeriksaan.",
        "no_pending_payment_proof"
      )
    }

    return new StepResponse<RejectableProofLot>({ id: lot.id as string })
  }
)

