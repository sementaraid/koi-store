import {
  ContainerRegistrationKeys,
  MedusaError,
  Modules,
} from "@medusajs/framework/utils"
import type { RemoteQueryFunction } from "@medusajs/framework/types"
import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { MODERATION_MODULE } from "../../modules/moderation"
import type ModerationModuleService from "../../modules/moderation/service"
import type {
  ClaimRemedy,
  ClaimStatus,
} from "../../modules/moderation/models/claim"
import { PLATFORM_SETTING_DEFAULTS } from "../../modules/platform-settings/defaults"

type Query = Omit<RemoteQueryFunction, symbol>

export const readClaimWindowHours = async (query: Query): Promise<number> => {
  const {
    data: [row],
  } = await query.graph({
    entity: "platform_setting",
    fields: ["claim_window_hours"],
    pagination: { take: 1 },
  })
  return (
    (row?.claim_window_hours as number | undefined) ??
    PLATFORM_SETTING_DEFAULTS.claim_window_hours
  )
}

export const getClaimWindowHoursStep = createStep(
  "get-claim-window-hours",
  async (_: void, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    return new StepResponse(await readClaimWindowHours(query))
  }
)

export type ClaimableLot = { id: string; seller_id: string }

export type GetClaimableLotInput = {
  customer_id: string
  lot_id: string
  window_hours: number
}

export const getClaimableLotStep = createStep(
  "get-claimable-lot",
  async (input: GetClaimableLotInput, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [lot],
    } = await query.graph({
      entity: "lot",
      fields: [
        "id",
        "status",
        "delivered_at",
        "winner_customer_id",
        "auction.seller_id",
      ],
      filters: { id: input.lot_id },
    })
    if (!lot || lot.winner_customer_id !== input.customer_id) {
      throw new MedusaError(MedusaError.Types.NOT_FOUND, "Lot tidak ditemukan.")
    }
    const deliveredAt = lot.delivered_at
      ? new Date(lot.delivered_at as string)
      : null
    if (lot.status !== "delivered" || !deliveredAt) {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Klaim hanya untuk lot yang sudah diterima.",
        "invalid_lot_status"
      )
    }

    const windowEndsAt =
      deliveredAt.getTime() + input.window_hours * 60 * 60 * 1000
    if (Date.now() > windowEndsAt) {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Batas waktu klaim sudah lewat.",
        "claim_window_closed"
      )
    }

    const {
      data: [existing],
    } = await query.graph({
      entity: "claim",
      fields: ["id"],
      filters: { lot_id: input.lot_id },
    })
    if (existing) {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Lot ini sudah punya klaim.",
        "claim_exists"
      )
    }

    return new StepResponse<ClaimableLot>({
      id: lot.id,
      seller_id: (lot.auction as { seller_id: string }).seller_id,
    })
  }
)

export type GetDecidableClaimInput = {
  seller_id: string
  claim_id: string
}

export type DecidableClaim = { id: string }

export const getDecidableClaimStep = createStep(
  "get-decidable-claim",
  async (input: GetDecidableClaimInput, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [claim],
    } = await query.graph({
      entity: "claim",
      fields: ["id", "seller_id", "status"],
      filters: { id: input.claim_id },
    })
    if (!claim || claim.seller_id !== input.seller_id) {
      throw new MedusaError(MedusaError.Types.NOT_FOUND, "Klaim tidak ditemukan.")
    }
    if (claim.status !== "open") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Klaim ini sudah diputuskan.",
        "claim_already_decided"
      )
    }
    return new StepResponse<DecidableClaim>({ id: claim.id })
  }
)

export type DecideClaimStepInput = {
  claim_id: string
  status: "approved" | "disputed"
}

export const decideClaimStep = createStep(
  "decide-claim",
  async (input: DecideClaimStepInput, { container }) => {
    const service = container.resolve<ModerationModuleService>(MODERATION_MODULE)
    const previous = await service.retrieveClaim(input.claim_id)
    const now = new Date()
    const [updated] = await service.updateClaims([
      {
        id: input.claim_id,
        status: input.status,
        farmer_decided_at: now,
        ...(input.status === "approved" ? { approved_at: now } : {}),
      },
    ])
    return new StepResponse(updated, {
      id: input.claim_id,
      previous: {
        status: previous.status,
        approved_at: previous.approved_at,
        farmer_decided_at: previous.farmer_decided_at,
      },
    })
  },
  async (
    compensation:
      | {
          id: string
          previous: {
            status: ClaimStatus
            approved_at: Date | null
            farmer_decided_at: Date | null
          }
        }
      | undefined,
    { container }
  ) => {
    if (!compensation) {
      return
    }
    const service = container.resolve<ModerationModuleService>(MODERATION_MODULE)
    await service.updateClaims([
      { id: compensation.id, ...compensation.previous },
    ])
  }
)

export type GetAdminDecidableClaimInput = {
  claim_id: string
}

export const getAdminDecidableClaimStep = createStep(
  "get-admin-decidable-claim",
  async (input: GetAdminDecidableClaimInput, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [claim],
    } = await query.graph({
      entity: "claim",
      fields: ["id", "status"],
      filters: { id: input.claim_id },
    })
    if (!claim) {
      throw new MedusaError(MedusaError.Types.NOT_FOUND, "Klaim tidak ditemukan.")
    }
    if (claim.status !== "disputed") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Klaim ini tidak sedang disengketakan.",
        "claim_not_disputed"
      )
    }
    return new StepResponse<DecidableClaim>({ id: claim.id })
  }
)

export type DecideClaimAsAdminStepInput = {
  claim_id: string
  status: "approved" | "rejected"
  decided_by: string
  reason: string
}

export const decideClaimAsAdminStep = createStep(
  "decide-claim-as-admin",
  async (input: DecideClaimAsAdminStepInput, { container }) => {
    const service = container.resolve<ModerationModuleService>(MODERATION_MODULE)
    const previous = await service.retrieveClaim(input.claim_id)
    const now = new Date()
    const [updated] = await service.updateClaims([
      {
        id: input.claim_id,
        status: input.status,
        ...(input.status === "approved" ? { approved_at: now } : {}),
        decided_by: input.decided_by,
        decided_at: now,
        decision_reason: input.reason,
      },
    ])
    return new StepResponse(updated, {
      id: input.claim_id,
      previous: {
        status: previous.status,
        approved_at: previous.approved_at,
        decided_by: previous.decided_by,
        decided_at: previous.decided_at,
        decision_reason: previous.decision_reason,
      },
    })
  },
  async (
    compensation:
      | {
          id: string
          previous: {
            status: ClaimStatus
            approved_at: Date | null
            decided_by: string | null
            decided_at: Date | null
            decision_reason: string | null
          }
        }
      | undefined,
    { container }
  ) => {
    if (!compensation) {
      return
    }
    const service = container.resolve<ModerationModuleService>(MODERATION_MODULE)
    await service.updateClaims([
      { id: compensation.id, ...compensation.previous },
    ])
  }
)

export const CLAIM_CONFIRM_WINDOW_MS = 3 * 24 * 60 * 60 * 1000

export type GetResolvableClaimInput = {
  seller_id: string
  claim_id: string
}

export const getResolvableClaimStep = createStep(
  "get-resolvable-claim",
  async (input: GetResolvableClaimInput, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [claim],
    } = await query.graph({
      entity: "claim",
      fields: ["id", "seller_id", "status"],
      filters: { id: input.claim_id },
    })
    if (!claim || claim.seller_id !== input.seller_id) {
      throw new MedusaError(MedusaError.Types.NOT_FOUND, "Klaim tidak ditemukan.")
    }
    if (claim.status !== "approved") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Klaim ini belum disetujui.",
        "claim_not_approved"
      )
    }
    return new StepResponse<DecidableClaim>({ id: claim.id })
  }
)

export type ResolveClaimStepInput = { claim_id: string }

export const resolveClaimStep = createStep(
  "resolve-claim",
  async (input: ResolveClaimStepInput, { container }) => {
    const service = container.resolve<ModerationModuleService>(MODERATION_MODULE)
    const previous = await service.retrieveClaim(input.claim_id)
    const now = new Date()
    const [updated] = await service.updateClaims([
      { id: input.claim_id, status: "resolved", resolved_at: now },
    ])
    return new StepResponse(updated, {
      id: input.claim_id,
      previous: { status: previous.status, resolved_at: previous.resolved_at },
    })
  },
  async (
    compensation:
      | {
          id: string
          previous: { status: ClaimStatus; resolved_at: Date | null }
        }
      | undefined,
    { container }
  ) => {
    if (!compensation) {
      return
    }
    const service = container.resolve<ModerationModuleService>(MODERATION_MODULE)
    await service.updateClaims([
      { id: compensation.id, ...compensation.previous },
    ])
  }
)

export type GetConfirmableClaimInput = {
  claim_id: string
  winner_customer_id?: string
}

export const getConfirmableClaimStep = createStep(
  "get-confirmable-claim",
  async (input: GetConfirmableClaimInput, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [claim],
    } = await query.graph({
      entity: "claim",
      fields: ["id", "customer_id", "status"],
      filters: { id: input.claim_id },
    })
    if (
      !claim ||
      (input.winner_customer_id !== undefined &&
        claim.customer_id !== input.winner_customer_id)
    ) {
      throw new MedusaError(MedusaError.Types.NOT_FOUND, "Klaim tidak ditemukan.")
    }
    if (claim.status !== "resolved") {
      throw new MedusaError(
        MedusaError.Types.CONFLICT,
        "Klaim ini belum ditandai selesai.",
        "claim_not_resolved"
      )
    }
    return new StepResponse<DecidableClaim>({ id: claim.id })
  }
)

export type ConfirmClaimStepInput = { claim_id: string }

export const confirmClaimStep = createStep(
  "confirm-claim",
  async (input: ConfirmClaimStepInput, { container }) => {
    const service = container.resolve<ModerationModuleService>(MODERATION_MODULE)
    const previous = await service.retrieveClaim(input.claim_id)
    const now = new Date()
    const [updated] = await service.updateClaims([
      { id: input.claim_id, status: "confirmed", confirmed_at: now },
    ])
    return new StepResponse(updated, {
      id: input.claim_id,
      previous: { status: previous.status, confirmed_at: previous.confirmed_at },
    })
  },
  async (
    compensation:
      | {
          id: string
          previous: { status: ClaimStatus; confirmed_at: Date | null }
        }
      | undefined,
    { container }
  ) => {
    if (!compensation) {
      return
    }
    const service = container.resolve<ModerationModuleService>(MODERATION_MODULE)
    await service.updateClaims([
      { id: compensation.id, ...compensation.previous },
    ])
  }
)

export const CLAIM_VIDEO_RETENTION_MS = 30 * 24 * 60 * 60 * 1000

export type DeletableClaim = {
  skip: boolean
  reason: string | null
  file_key: string | null
}

export const getDeletableClaimStep = createStep(
  "get-deletable-claim",
  async (
    input: { claim_id: string },
    { container }
  ): Promise<StepResponse<DeletableClaim>> => {
    const skip = (reason: string): StepResponse<DeletableClaim> =>
      new StepResponse({ skip: true, reason, file_key: null })
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [claim],
    } = await query.graph({
      entity: "claim",
      fields: [
        "id",
        "status",
        "video_file_key",
        "video_deleted_at",
        "confirmed_at",
        "decided_at",
      ],
      filters: { id: input.claim_id },
    })
    if (!claim) {
      return skip("not_found")
    }
    if (claim.video_deleted_at != null) {
      return skip("already_deleted")
    }
    const closedAt =
      claim.status === "confirmed"
        ? claim.confirmed_at
        : claim.status === "rejected"
          ? claim.decided_at
          : null
    if (!closedAt) {
      return skip("not_closed")
    }
    if (
      new Date(closedAt as string).getTime() >=
      Date.now() - CLAIM_VIDEO_RETENTION_MS
    ) {
      return skip("inside_window")
    }
    return new StepResponse({
      skip: false,
      reason: null,
      file_key: claim.video_file_key as string,
    })
  }
)

export const deleteClaimVideoFileStep = createStep(
  "delete-claim-video-file",
  async (input: { file_key: string }, { container }) => {
    const fileModule = container.resolve(Modules.FILE)
    await fileModule.deleteFiles(input.file_key)
    return new StepResponse(void 0)
  }
)

export const markClaimVideoDeletedStep = createStep(
  "mark-claim-video-deleted",
  async (input: { claim_id: string }, { container }) => {
    const service = container.resolve<ModerationModuleService>(MODERATION_MODULE)
    const previous = await service.retrieveClaim(input.claim_id)
    const [updated] = await service.updateClaims([
      { id: input.claim_id, video_deleted_at: new Date() },
    ])
    return new StepResponse(updated, {
      id: input.claim_id,
      previous: { video_deleted_at: previous.video_deleted_at },
    })
  },
  async (
    compensation:
      | { id: string; previous: { video_deleted_at: Date | null } }
      | undefined,
    { container }
  ) => {
    if (!compensation) {
      return
    }
    const service = container.resolve<ModerationModuleService>(MODERATION_MODULE)
    await service.updateClaims([
      { id: compensation.id, ...compensation.previous },
    ])
  }
)

export type CreateClaimStepInput = {
  lot_id: string
  customer_id: string
  seller_id: string
  remedy: ClaimRemedy
  video_file_key: string
}

export const createClaimStep = createStep(
  "create-claim",
  async (input: CreateClaimStepInput, { container }) => {
    const service = container.resolve<ModerationModuleService>(MODERATION_MODULE)
    const [claim] = await service.createClaims([input]).catch((error) => {
      if ((error as { code?: string }).code === "23505") {
        throw new MedusaError(
          MedusaError.Types.CONFLICT,
          "Lot ini sudah punya klaim.",
          "claim_exists"
        )
      }
      throw error
    })
    return new StepResponse(claim, claim.id)
  },
  async (id: string | undefined, { container }) => {
    if (!id) {
      return
    }
    const service = container.resolve<ModerationModuleService>(MODERATION_MODULE)
    await service.deleteClaims([id])
  }
)
