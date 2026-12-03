import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { MedusaError } from "@medusajs/framework/utils"
import { submitAuctionWorkflow } from "../../../../../workflows/submit-auction"
import { getVendorAuctionDetail, type VendorAuctionDetailResponse } from "../route"
import "../../../../../types/seller-context"

export const POST = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse<VendorAuctionDetailResponse>
) => {
  const customerId = req.auth_context.app_metadata?.customer_id
  if (typeof customerId !== "string" || !customerId) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Akun petani Anda belum punya profil pelanggan, jadi biaya pasang lelang tidak bisa dibayar."
    )
  }

  await submitAuctionWorkflow(req.scope).run({
    input: {
      seller_id: req.seller_context!.seller_id,
      auction_id: req.params.id,
      customer_id: customerId,
    },
  })

  res.json({
    auction: await getVendorAuctionDetail(
      req.scope,
      req.seller_context!.seller_id,
      req.params.id
    ),
  })
}
