import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { joinLotWorkflow } from "../../../../../workflows/join-lot"

export type StoreJoinLotResponse = {
  participant: { lot_id: string; joined_at: string }
  wallet_transaction_id: string | null
}

export type StoreJoinLotStateResponse = {
  joined: boolean
  join_fee: number
}

const requireCustomer = (req: AuthenticatedMedusaRequest): string => {
  const id = req.auth_context?.actor_id
  if (!id) {
    throw new MedusaError(MedusaError.Types.UNAUTHORIZED, "Unauthorized")
  }
  return id
}

export const POST = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse<StoreJoinLotResponse>
) => {
  const customerId = requireCustomer(req)
  if (Object.keys((req.body as Record<string, unknown>) ?? {}).length) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Join takes no body."
    )
  }
  const { result } = await joinLotWorkflow(req.scope).run({
    input: {
      lot_id: req.params.id,
      customer_id: customerId,
    },
  })

  res.status(201).json({
    participant: {
      lot_id: req.params.id,
      joined_at: new Date(result.participant.created_at).toISOString(),
    },
    wallet_transaction_id: result.transaction?.id ?? null,
  })
}

export const GET = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse<StoreJoinLotStateResponse>
) => {
  const customerId = requireCustomer(req)
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)

  const {
    data: [lot],
  } = await query.graph({
    entity: "lot",
    fields: [
      "id",
      "auction.id",
      "auction.join_fee",
      "auction.fee_override_join_fee",
    ],
    filters: { id: req.params.id },
  })

  if (!lot) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      `Lot ${req.params.id} was not found`
    )
  }
  const auction = (lot.auction ?? {}) as {
    id?: string
    join_fee?: number
    fee_override_join_fee?: number | null
  }

  const {
    data: [participant],
  } = await query.graph({
    entity: "lot_participant",
    fields: ["id"],
    filters: {
      lot_id: req.params.id,
      customer_id: customerId,
    },
  })
  const {
    data: [legacy],
  } = participant
    ? { data: [] }
    : await query.graph({
        entity: "auction_participant",
        fields: ["id"],
        filters: {
          auction_id: auction.id,
          customer_id: customerId,
        },
      })

  res.json({
    joined: !!(participant || legacy),
    join_fee: (auction.fee_override_join_fee ?? auction.join_fee) as number,
  })
}
