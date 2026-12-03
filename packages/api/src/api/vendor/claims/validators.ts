import { MedusaError } from "@medusajs/framework/utils"
import { z } from "@medusajs/framework/zod"
import { CLAIM_STATUSES, type ClaimStatus } from "../../../modules/moderation/models/claim"

export const VendorGetClaimsParams = z.object({
  status: z.enum(CLAIM_STATUSES).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  offset: z.coerce.number().int().min(0).optional().default(0),
})

export type VendorGetClaimsParamsType = z.infer<typeof VendorGetClaimsParams>

const vendorClaimStatus = new WeakMap<object, ClaimStatus>()

export const captureVendorClaimStatus = (
  req: { query: Record<string, unknown> },
  _res: unknown,
  next: (err?: unknown) => void
) => {
  if (req.query.status === undefined) return next()
  const parsed = z.enum(CLAIM_STATUSES).safeParse(req.query.status)
  if (!parsed.success) {
    return next(new MedusaError(MedusaError.Types.INVALID_DATA, "Status klaim tidak valid."))
  }
  vendorClaimStatus.set(req, parsed.data)
  delete req.query.status
  next()
}

export const readVendorClaimStatus = (req: object): ClaimStatus | undefined =>
  vendorClaimStatus.get(req)
