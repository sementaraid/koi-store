import { MedusaError } from "@medusajs/framework/utils"
import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { PUBLIC_AUCTION_STATUSES } from "../validators"
import {
  getPublicLots,
  toStoreBids,
  type StoreLotDetailResponse,
} from "../route"

export const GET = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse<StoreLotDetailResponse>
) => {
  const { lots, rows } = await getPublicLots(
    req.scope,
    {
      id: req.params.id,
      auction: { status: PUBLIC_AUCTION_STATUSES },
    },
    1,
    0,
    "ASC"
  )
  const lot = lots[0]
  if (!lot) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      `Lot ${req.params.id} was not found`
    )
  }

  const bidRows =
    (rows[0].bids as
      | {
          id: string
          customer_id: string
          amount: number
          created_at: string
          removed_at?: string | null
        }[]
      | undefined) ?? []

  res.json({
    lot: {
      ...lot,
      bids: lot.cancelled ? [] : await toStoreBids(req.scope, bidRows),
    },
  })
}
