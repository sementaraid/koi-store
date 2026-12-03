import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { PAYOUT_MODULE } from "../../modules/payout"
import type PayoutModuleService from "../../modules/payout/service"
import type { LotPayoutDTO } from "../../modules/payout/service"
import type {
  LotPayoutStatus,
  PayoutDueReason,
  PayoutRefundKind,
} from "../../modules/payout/models/lot-payout"
import { readClaimWindowHours } from "./claim"

const payoutService = (container: { resolve: <T>(key: string) => T }) =>
  container.resolve<PayoutModuleService>(PAYOUT_MODULE)

export const PAYOUT_AUTO_DUE_MS = 3 * 24 * 60 * 60 * 1000

export const OPEN_CLAIM_STATUSES = [
  "open",
  "disputed",
  "approved",
  "resolved",
] as const

export type PayoutFields = Partial<
  Pick<
    LotPayoutDTO,
    | "status"
    | "due_reason"
    | "due_at"
    | "arrival_proof_file_key"
    | "arrival_proof_uploaded_at"
    | "bank_fee"
    | "paid_at"
    | "paid_by"
    | "transfer_reference"
    | "note"
    | "refund_kind"
    | "refund_amount"
    | "refund_reference"
    | "refund_note"
    | "refunded_at"
    | "refunded_by"
  >
>

export const setPayoutFieldsStep = createStep(
  "set-payout-fields",
  async (input: { id: string; update: PayoutFields }, { container }) => {
    const service = payoutService(container)
    const previous = await service.retrieveLotPayout(input.id)
    const [updated] = await service.updateLotPayouts([
      { id: input.id, ...input.update },
    ])
    const restore = Object.fromEntries(
      Object.keys(input.update).map((key) => [
        key,
        previous[key as keyof PayoutFields],
      ])
    ) as PayoutFields
    return new StepResponse(updated, { id: input.id, restore })
  },
  async (
    compensation: { id: string; restore: PayoutFields } | undefined,
    { container }
  ) => {
    if (!compensation) {
      return
    }
    await payoutService(container).updateLotPayouts([
      { id: compensation.id, ...compensation.restore },
    ])
  }
)

export const createLotPayoutStep = createStep(
  "create-lot-payout",
  async (
    input: { lot_id: string; seller_id: string; gross_amount: number },
    { container }
  ) => {
    const [payout] = await payoutService(container).createLotPayouts([
      {
        lot_id: input.lot_id,
        seller_id: input.seller_id,
        gross_amount: input.gross_amount,
        status: "pending",
      },
    ])
    return new StepResponse(payout, { id: payout.id })
  },
  async (compensation: { id: string } | undefined, { container }) => {
    if (!compensation) {
      return
    }
    await payoutService(container).deleteLotPayouts([compensation.id])
  }
)

type ClaimRow = {
  status: string
  remedy: string
  approved_at: Date | string | null
  resolved_at: Date | string | null
  confirmed_at: Date | string | null
}

export type PayoutDueDecision = {
  action: "none" | "due" | "cancel"
  reason: PayoutDueReason | null
}

const time = (value: Date | string | null | undefined): number | null =>
  value ? new Date(value).getTime() : null

export const decidePayoutDue = (input: {
  payout: {
    status: LotPayoutStatus
    arrival_proof_uploaded_at: Date | string | null
  }
  lot: {
    shipped_at: Date | string | null
    delivered_at: Date | string | null
  }
  claim: ClaimRow | null
  claimWindowHours: number
  now: number
}): PayoutDueDecision => {
  const { payout, lot, claim, claimWindowHours, now } = input
  if (payout.status !== "pending") {
    return { action: "none", reason: null }
  }
  const proofAt = time(payout.arrival_proof_uploaded_at)
  const shippedAt = time(lot.shipped_at)
  const deliveredAt = time(lot.delivered_at)

  if (claim) {
    if (
      claim.remedy === "refund" &&
      ["approved", "resolved", "confirmed"].includes(claim.status)
    ) {
      return { action: "cancel", reason: null }
    }
    if ((OPEN_CLAIM_STATUSES as readonly string[]).includes(claim.status)) {
      return { action: "none", reason: null }
    }
    if (claim.remedy === "replacement" && claim.status === "confirmed") {
      const from = time(claim.resolved_at) ?? time(claim.approved_at)
      if (from !== null && proofAt !== null && proofAt > from) {
        return { action: "due", reason: "replacement_arrived" }
      }
      if (from !== null && now >= from + PAYOUT_AUTO_DUE_MS) {
        return { action: "due", reason: "shipped_3_days" }
      }
      return { action: "none", reason: null }
    }
  }

  if (proofAt !== null) {
    if (deliveredAt === null) {
      return { action: "none", reason: null }
    }
    const windowEndsAt = deliveredAt + claimWindowHours * 60 * 60 * 1000
    return now >= windowEndsAt
      ? { action: "due", reason: "arrival_proof" }
      : { action: "none", reason: null }
  }

  if (shippedAt !== null && now >= shippedAt + PAYOUT_AUTO_DUE_MS) {
    return { action: "due", reason: "shipped_3_days" }
  }
  return { action: "none", reason: null }
}

export type ApplyPayoutDueResult = {
  action: PayoutDueDecision["action"]
  status: LotPayoutStatus | null
}

type ApplyPayoutDueCompensation = { id: string; restore: PayoutFields }

export const applyPayoutDueStep = createStep(
  "apply-payout-due",
  async (
    input: { payout_id: string },
    { container }
  ): Promise<
    StepResponse<ApplyPayoutDueResult, ApplyPayoutDueCompensation>
  > => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [raw],
    } = await query.graph({
      entity: "lot_payout",
      fields: [
        "id",
        "lot_id",
        "status",
        "due_reason",
        "due_at",
        "arrival_proof_uploaded_at",
      ],
      filters: { id: input.payout_id },
    })
    const payout = raw as unknown as
      | {
          id: string
          lot_id: string
          status: LotPayoutStatus
          due_reason: PayoutDueReason | null
          due_at: Date | string | null
          arrival_proof_uploaded_at: Date | string | null
        }
      | undefined
    if (!payout) {
      return new StepResponse<
        ApplyPayoutDueResult,
        ApplyPayoutDueCompensation
      >({ action: "none", status: null }, { id: input.payout_id, restore: {} })
    }

    const {
      data: [lot],
    } = await query.graph({
      entity: "lot",
      fields: ["id", "shipped_at", "delivered_at"],
      filters: { id: payout.lot_id },
    })
    const {
      data: [claim],
    } = await query.graph({
      entity: "claim",
      fields: [
        "id",
        "status",
        "remedy",
        "approved_at",
        "resolved_at",
        "confirmed_at",
      ],
      filters: { lot_id: payout.lot_id },
    })

    const decision = decidePayoutDue({
      payout,
      lot: (lot ?? { shipped_at: null, delivered_at: null }) as {
        shipped_at: Date | string | null
        delivered_at: Date | string | null
      },
      claim: (claim as unknown as ClaimRow | undefined) ?? null,
      claimWindowHours: await readClaimWindowHours(query),
      now: Date.now(),
    })
    if (decision.action === "none") {
      return new StepResponse<
        ApplyPayoutDueResult,
        ApplyPayoutDueCompensation
      >({ action: "none", status: payout.status }, { id: payout.id, restore: {} })
    }

    const update: PayoutFields =
      decision.action === "cancel"
        ? { status: "cancelled" }
        : { status: "due", due_reason: decision.reason, due_at: new Date() }
    const [updated] = await payoutService(container).updateLotPayouts([
      { id: payout.id, ...update },
    ])
    const restore = Object.fromEntries(
      Object.keys(update).map((key) => [key, payout[key as keyof typeof payout]])
    ) as PayoutFields
    return new StepResponse<
      ApplyPayoutDueResult,
      ApplyPayoutDueCompensation
    >(
      { action: decision.action, status: updated.status as LotPayoutStatus },
      { id: payout.id, restore }
    )
  },
  async (
    compensation: ApplyPayoutDueCompensation | undefined,
    { container }
  ) => {
    if (!compensation || Object.keys(compensation.restore).length === 0) {
      return
    }
    await payoutService(container).updateLotPayouts([
      { id: compensation.id, ...compensation.restore },
    ])
  }
)

export type ArrivalProofUploadable = {
  lot_id: string
  payout_id: string
  replaces: boolean
}

export const getArrivalProofUploadableStep = createStep(
  "get-arrival-proof-uploadable",
  async (input: { customer_id: string; lot_id: string }, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [rawLot],
    } = await query.graph({
      entity: "lot",
      fields: ["id", "status", "winner_customer_id"],
      filters: { id: input.lot_id },
    })
    const lot = rawLot as unknown as
      | { id: string; status: string; winner_customer_id: string | null }
      | undefined
    if (!lot || lot.winner_customer_id !== input.customer_id) {
      throw new MedusaError(MedusaError.Types.NOT_FOUND, "Lot tidak ditemukan.")
    }
    if (lot.status !== "shipped" && lot.status !== "delivered") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Foto atau video kondisi koi bisa diunggah setelah lot dikirim.",
        "lot_not_shipped"
      )
    }

    const {
      data: [rawPayout],
    } = await query.graph({
      entity: "lot_payout",
      fields: [
        "id",
        "status",
        "arrival_proof_file_key",
        "arrival_proof_uploaded_at",
      ],
      filters: { lot_id: input.lot_id },
    })
    const payout = rawPayout as unknown as
      | {
          id: string
          status: string
          arrival_proof_file_key: string | null
          arrival_proof_uploaded_at: Date | string | null
        }
      | undefined
    if (!payout) {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Payout untuk lot ini belum tersedia.",
        "payout_not_found"
      )
    }
    if (payout.status !== "pending" && payout.status !== "due") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Payout untuk lot ini sudah selesai.",
        "payout_closed"
      )
    }

    let replaces = false
    if (payout.arrival_proof_file_key) {
      const {
        data: [rawClaim],
      } = await query.graph({
        entity: "claim",
        fields: ["id", "status", "remedy", "resolved_at"],
        filters: { lot_id: input.lot_id },
      })
      const claim = rawClaim as unknown as
        | {
            status: string
            remedy: string
            resolved_at: Date | string | null
          }
        | undefined
      const proofAt = time(payout.arrival_proof_uploaded_at)
      const resolvedAt = time(claim?.resolved_at ?? null)
      replaces =
        claim?.remedy === "replacement" &&
        ["resolved", "confirmed"].includes(claim.status) &&
        proofAt !== null &&
        resolvedAt !== null &&
        proofAt < resolvedAt
      if (!replaces) {
        throw new MedusaError(
          MedusaError.Types.CONFLICT,
          "Foto atau video kondisi koi sudah diunggah.",
          "arrival_proof_exists"
        )
      }
    }

    return new StepResponse<ArrivalProofUploadable>({
      lot_id: input.lot_id,
      payout_id: payout.id,
      replaces,
    })
  }
)

export type PayablePayout = {
  id: string
  status: LotPayoutStatus
  gross_amount: number
}

export const getPayablePayoutStep = createStep(
  "get-payable-payout",
  async (input: { payout_id: string }, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [raw],
    } = await query.graph({
      entity: "lot_payout",
      fields: ["id", "lot_id", "status", "gross_amount"],
      filters: { id: input.payout_id },
    })
    const payout = raw as unknown as
      | {
          id: string
          lot_id: string
          status: LotPayoutStatus
          gross_amount: number
        }
      | undefined
    if (!payout) {
      throw new MedusaError(
        MedusaError.Types.NOT_FOUND,
        "Payout tidak ditemukan."
      )
    }
    if (payout.status !== "due") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Payout ini belum bisa dibayar.",
        "payout_not_due"
      )
    }

    const {
      data: [claim],
    } = await query.graph({
      entity: "claim",
      fields: ["id", "status", "remedy"],
      filters: { lot_id: payout.lot_id },
    })
    if (claim) {
      const row = claim as unknown as { status: string; remedy: string }
      const holding =
        (OPEN_CLAIM_STATUSES as readonly string[]).includes(row.status) ||
        (row.remedy === "refund" &&
          ["approved", "resolved", "confirmed"].includes(row.status))
      if (holding) {
        throw new MedusaError(
          MedusaError.Types.CONFLICT,
          "Payout ditahan karena klaim pada lot ini masih berjalan.",
          "payout_on_hold"
        )
      }
    }

    return new StepResponse<PayablePayout>({
      id: payout.id,
      status: payout.status,
      gross_amount: Number(payout.gross_amount),
    })
  }
)

export type RefundablePayout = {
  id: string
  refund_kind: PayoutRefundKind
  gross_amount: number
}

export const payoutRefundKind = (input: {
  lot: { status: string; shipped_at: Date | string | null } | null
  claim: { status: string; remedy: string } | null
}): PayoutRefundKind | null => {
  if (input.lot?.status === "paid" && !input.lot.shipped_at) {
    return "never_shipped"
  }
  if (
    input.claim?.remedy === "refund" &&
    ["approved", "resolved", "confirmed"].includes(input.claim.status)
  ) {
    return "claim_refund"
  }
  return null
}

export const getRefundablePayoutStep = createStep(
  "get-refundable-payout",
  async (input: { payout_id: string }, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [raw],
    } = await query.graph({
      entity: "lot_payout",
      fields: ["id", "lot_id", "status", "gross_amount", "refunded_at"],
      filters: { id: input.payout_id },
    })
    const payout = raw as unknown as
      | {
          id: string
          lot_id: string
          status: LotPayoutStatus
          gross_amount: number
          refunded_at: Date | string | null
        }
      | undefined
    if (!payout) {
      throw new MedusaError(
        MedusaError.Types.NOT_FOUND,
        "Payout tidak ditemukan."
      )
    }
    if (payout.refunded_at) {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Refund untuk lot ini sudah dicatat.",
        "payout_already_refunded"
      )
    }
    if (payout.status === "paid") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Payout sudah dibayar ke farm.",
        "payout_already_paid"
      )
    }

    const {
      data: [rawLot],
    } = await query.graph({
      entity: "lot",
      fields: ["id", "status", "shipped_at"],
      filters: { id: payout.lot_id },
    })
    const lot = rawLot as unknown as
      | { status: string; shipped_at: Date | string | null }
      | undefined

    const {
      data: [rawClaim],
    } = await query.graph({
      entity: "claim",
      fields: ["id", "status", "remedy"],
      filters: { lot_id: payout.lot_id },
    })
    const claim = rawClaim as unknown as
      | { status: string; remedy: string }
      | undefined

    const refund_kind = payoutRefundKind({
      lot: lot ?? null,
      claim: claim ?? null,
    })
    if (refund_kind) {
      return new StepResponse<RefundablePayout>({
        id: payout.id,
        refund_kind,
        gross_amount: Number(payout.gross_amount),
      })
    }

    throw new MedusaError(
      MedusaError.Types.CONFLICT,
      "Refund hanya untuk klaim refund yang disetujui atau lot yang tidak dikirim.",
      "payout_not_refundable"
    )
  }
)
