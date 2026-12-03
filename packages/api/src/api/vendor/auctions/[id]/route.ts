import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import type { MedusaContainer } from "@medusajs/framework/types"
import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import { updateDraftAuctionWorkflow } from "../../../../workflows/update-draft-auction"
import {
  AUCTION_FIELDS,
  LOT_WITH_PHOTOS_FIELDS,
  type AuctionLotWithPhotos,
  toLotWithPhotos,
  toVendorAuction,
  type VendorAuction,
  type VendorAuctionResponse,
} from "../route"
import type { VendorUpdateAuctionType } from "../validators"
import "../../../../types/seller-context"

export type VendorAuctionDetail = Omit<VendorAuction, "lots"> & {
  lots: AuctionLotWithPhotos[]
}
export type VendorAuctionDetailResponse = { auction: VendorAuctionDetail }

export const getVendorAuctionDetail = async (
  scope: MedusaContainer,
  sellerId: string,
  auctionId: string
): Promise<VendorAuctionDetail> => {
  const query = scope.resolve(ContainerRegistrationKeys.QUERY)
  const {
    data: [auction],
  } = await query.graph({
    entity: "auction",
    fields: [
      ...AUCTION_FIELDS,
      ...LOT_WITH_PHOTOS_FIELDS.map((field) => `lots.${field}`),
    ],
    filters: { id: auctionId, seller_id: sellerId },
  })
  if (!auction) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      `Auction ${auctionId} was not found`
    )
  }
  return {
    ...toVendorAuction(auction),
    lots: ((auction.lots ?? []) as Record<string, unknown>[]).map(toLotWithPhotos),
  }
}

export const GET = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse<VendorAuctionDetailResponse>
) => {
  res.json({
    auction: await getVendorAuctionDetail(
      req.scope,
      req.seller_context!.seller_id,
      req.params.id
    ),
  })
}

export const POST = async (
  req: AuthenticatedMedusaRequest<VendorUpdateAuctionType>,
  res: MedusaResponse<VendorAuctionResponse>
) => {
  const { start_at, end_at, ...rest } = req.validatedBody
  const { result } = await updateDraftAuctionWorkflow(req.scope).run({
    input: {
      seller_id: req.seller_context!.seller_id,
      auction_id: req.params.id,
      update: {
        ...rest,
        ...(start_at ? { start_at: start_at.toISOString() } : {}),
        ...(end_at ? { end_at: end_at.toISOString() } : {}),
      },
    },
  })

  res.json({ auction: toVendorAuction(result) })
}
