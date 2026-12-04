import {
  authenticate,
  defineMiddlewares,
  type MedusaNextFunction,
  type MedusaRequest,
  type MedusaResponse,
  validateAndTransformBody,
  validateAndTransformQuery,
} from "@medusajs/framework/http"
import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import { z } from "@medusajs/framework/zod"
import multer from "multer"
import {
  AdminCreateFeeCategory,
  AdminUpdateFeeCategory,
} from "./admin/fee-categories/validators"
import {
  AdminCreateWalletAdjustment,
  AdminGetCustomerWalletParams,
} from "./admin/customers/[id]/wallet/validators"
import { AdminUpdateSettings } from "./admin/settings/validators"
import {
  AdminApproveTopupRequest,
  AdminGetTopupRequestsParams,
  AdminRejectTopupRequest,
} from "./admin/topup-requests/validators"
import {
  AdminGetPayoutsParams,
  AdminPayPayout,
  AdminRefundPayout,
} from "./admin/payouts/validators"
import {
  AdminGetFarmsParams,
  AdminRevealFarmPii,
  AdminSuspendReason,
} from "./admin/farms/validators"
import {
  SetAuctionLiveLink,
  VendorAddDraftLots,
  VendorCreateAuction,
  VendorGetAuctionsParams,
  VendorUpdateAuction,
} from "./vendor/auctions/validators"
import {
  VendorGetSoldLotsParams,
  VendorMarkLotShipped,
  VendorRevealSoldLot,
} from "./vendor/sold-lots/validators"
import {
  AdminApproveAuction,
  AdminGetAuctionsParams,
  AdminRejectAuction,
} from "./admin/auctions/validators"
import { StorePhone } from "./store/customers/validators"
import { StoreGetWalletParams } from "./store/wallet/validators"
import { StoreGetLotsParams } from "./store/lots/validators"
import { StoreGetRatingsParams } from "./store/ratings/validators"
import { StoreGetWonLotsParams } from "./store/won-lots/validators"
import { StoreRateLot } from "./store/won-lots/[id]/rating/validators"
import { StorePlaceBid } from "./store/bids/validators"
import { StoreGetMyBidsParams } from "./store/my-bids/validators"
import {
  SCREENSHOT_MAX_BYTES,
  SCREENSHOT_MIME_TYPES,
  StoreCreateTopupRequest,
  StoreGetTopupRequestsParams,
} from "./store/topup-requests/validators"
import {
  FARM_UPLOAD_MAX_BYTES,
  FARM_UPLOAD_MIME_TYPES,
  FarmUploadBody,
} from "./store/farm-uploads/validators"
import {
  copyCustomerPhoneToSeller,
  FarmRegistrationAdditionalData,
} from "./utils/farm-registration"
import { SellerPaymentDetailsBody } from "./utils/seller-payment-details"
import {
  CLAIM_VIDEO_MAX_BYTES,
  CLAIM_VIDEO_MIME_TYPES,
  StoreCreateClaimBody,
} from "./store/won-lots/[id]/claims/validators"
import {
  ARRIVAL_PROOF_MAX_BYTES,
  ARRIVAL_PROOF_MIME_TYPES,
} from "./store/won-lots/[id]/arrival-proof/validators"
import {
  captureVendorClaimStatus,
  VendorGetClaimsParams,
} from "./vendor/claims/validators"
import {
  AdminDecideClaimBody,
  AdminGetClaimsParams,
} from "./admin/claims/validators"
import { AdminGetReportsParams } from "./admin/reports/validators"
import { AdminGetAccountsParams } from "./admin/accounts/validators"
import { AdminRevealCustomerPii } from "./admin/customers/[id]/reveal/validators"
import {
  AdminGetStrikesParams,
  AdminGiveStrike,
  AdminRemoveStrike,
} from "./admin/strikes/validators"
import { AdminRemoveBid } from "./admin/bids/validators"
import {
  AdminCancelReason,
  AdminGetLotsParams,
  AdminRejectPaymentProofReason,
} from "./admin/lots/validators"
import { AdminGetLiveAuctionsParams } from "./admin/live-auctions/validators"
import { AdminGetFarmBiddersParams } from "./admin/farms/[id]/bidders/validators"
import {
  adminPiiMask,
  storePiiMask,
  vendorPiiMask,
} from "./utils/mask-response"
import {
  decryptPiiResponse,
  encryptPiiBody,
  encryptFarmCustomFields,
} from "./utils/pii-encryption"

const screenshotUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: SCREENSHOT_MAX_BYTES, files: 1 },
  fileFilter: (_req, file, cb) =>
    SCREENSHOT_MIME_TYPES.includes(file.mimetype)
      ? cb(null, true)
      : cb(
          new MedusaError(
            MedusaError.Types.INVALID_DATA,
            "screenshot must be a JPEG, PNG or WebP image"
          )
        ),
}).single("screenshot")

const clientErrorsAsBadRequest = (
  upload: (
    req: MedusaRequest,
    res: MedusaResponse,
    cb: (err?: unknown) => void
  ) => void,
  message?: (err: multer.MulterError) => string
) =>
  (req: MedusaRequest, res: MedusaResponse, next: MedusaNextFunction) =>
    upload(req, res, (err?: unknown) => {
      if (err instanceof multer.MulterError) {
        return next(
          new MedusaError(
            MedusaError.Types.INVALID_DATA,
            message?.(err) ?? err.message
          )
        )
      }
      next(err)
    })

const parseScreenshot = clientErrorsAsBadRequest(screenshotUpload)

const paymentProofUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: SCREENSHOT_MAX_BYTES, files: 1 },
  fileFilter: (_req, file, cb) =>
    SCREENSHOT_MIME_TYPES.includes(file.mimetype)
      ? cb(null, true)
      : cb(
          new MedusaError(
            MedusaError.Types.INVALID_DATA,
            "Bukti transfer harus berupa gambar JPEG, PNG, atau WebP."
          )
        ),
}).single("proof")

const parsePaymentProof = clientErrorsAsBadRequest(paymentProofUpload, (err) =>
  err.code === "LIMIT_FILE_SIZE"
    ? "Ukuran bukti transfer maksimal 5 MB."
    : "Unggahan bukti transfer tidak valid."
)

const arrivalProofUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: ARRIVAL_PROOF_MAX_BYTES, files: 1 },
  fileFilter: (_req, file, cb) =>
    ARRIVAL_PROOF_MIME_TYPES.includes(file.mimetype)
      ? cb(null, true)
      : cb(
          new MedusaError(
            MedusaError.Types.INVALID_DATA,
            "Foto atau video kondisi koi harus berupa JPEG, PNG, WebP, MP4, WebM, atau QuickTime."
          )
        ),
}).single("file")

const parseArrivalProof = clientErrorsAsBadRequest(
  arrivalProofUpload,
  (err) =>
    err.code === "LIMIT_FILE_SIZE"
      ? "Ukuran video maksimal 100 MB dan foto maksimal 5 MB."
      : "Unggahan kondisi koi tidak valid."
)

const claimVideoUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: CLAIM_VIDEO_MAX_BYTES, files: 1 },
  fileFilter: (_req, file, cb) =>
    CLAIM_VIDEO_MIME_TYPES.includes(file.mimetype)
      ? cb(null, true)
      : cb(
          new MedusaError(
            MedusaError.Types.INVALID_DATA,
            "Video harus berformat MP4, WebM, atau QuickTime."
          )
        ),
}).single("video")

const parseClaimVideo = clientErrorsAsBadRequest(claimVideoUpload, (err) =>
  err.code === "LIMIT_FILE_SIZE"
    ? "Ukuran video maksimal 100 MB."
    : "Unggahan video tidak valid."
)

const farmFileUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: FARM_UPLOAD_MAX_BYTES, files: 1 },
  fileFilter: (_req, file, cb) =>
    FARM_UPLOAD_MIME_TYPES.includes(file.mimetype)
      ? cb(null, true)
      : cb(
          new MedusaError(
            MedusaError.Types.INVALID_DATA,
            "file must be a JPEG, PNG or WebP image"
          )
        ),
}).single("file")

const parseFarmFile = clientErrorsAsBadRequest(farmFileUpload)

const STORE_SELLER_PRIVATE_FIELDS = [
  "payment_details",
  "professional_details",
  "custom_fields",
]
const hideSellerPrivateFields = (
  req: MedusaRequest,
  _res: MedusaResponse,
  next: MedusaNextFunction
) => {
  req.disallowed = STORE_SELLER_PRIVATE_FIELDS
  next()
}

const requirePhone =
  (required: boolean) =>
  (req: MedusaRequest, _res: MedusaResponse, next: MedusaNextFunction) => {
    const body = (req.body ?? {}) as Record<string, unknown>
    if (!required && !("phone" in body)) {
      return next()
    }
    const parsed = StorePhone.safeParse(body.phone)
    if (!parsed.success) {
      return next(
        new MedusaError(
          MedusaError.Types.INVALID_DATA,
          `Invalid phone: ${parsed.error.issues[0]?.message ?? "phone is required"}`
        )
      )
    }
    body.phone = parsed.data
    const validated = req.validatedBody as Record<string, unknown> | undefined
    if (validated) {
      validated.phone = parsed.data
    }
    next()
  }

const requireSuspendReason = (
  req: MedusaRequest,
  _res: MedusaResponse,
  next: MedusaNextFunction
) => {
  const parsed = AdminSuspendReason.safeParse(
    (req.body as Record<string, unknown> | undefined)?.reason
  )
  if (!parsed.success) {
    return next(new MedusaError(MedusaError.Types.INVALID_DATA, "reason is required"))
  }
  next()
}

const refuseUnsuspendOfRejectedFarm = async (
  req: MedusaRequest,
  _res: MedusaResponse,
  next: MedusaNextFunction
) => {
  try {
    const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [seller],
    } = await query.graph({
      entity: "seller",
      fields: ["id", "approved_at"],
      filters: { id: req.params.id },
    })
    if (seller && !seller.approved_at) {
      throw new MedusaError(
        MedusaError.Types.NOT_ALLOWED,
        "A rejected farm registration is final and cannot be unsuspended."
      )
    }
    next()
  } catch (error) {
    next(error)
  }
}

const StoreProductAttributeValueFilters = z.record(
  z.string(),
  z.union([z.string(), z.array(z.string())])
)

const pendingAttributeValueFilters = new WeakMap<
  MedusaRequest,
  Record<string, string | string[]>
>()

const captureAttributeValueFilters = (
  req: MedusaRequest,
  _res: MedusaResponse,
  next: MedusaNextFunction
) => {
  const query = req.query as Record<string, unknown>
  const raw = query.attribute_values
  if (!raw) {
    return next()
  }

  delete query.attribute_values

  const parsed = StoreProductAttributeValueFilters.safeParse(raw)
  if (!parsed.success) {
    return next(
      new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "attribute_values must map attribute handles to one or more values"
      )
    )
  }

  pendingAttributeValueFilters.set(req, parsed.data)
  next()
}

const applyAttributeValueFilters = async (
  req: MedusaRequest,
  _res: MedusaResponse,
  next: MedusaNextFunction
) => {
  const selected = pendingAttributeValueFilters.get(req)
  pendingAttributeValueFilters.delete(req)
  if (!selected) {
    return next()
  }

  const entries = Object.entries(selected)
    .map(([handle, value]) => ({
      handle,
      values: (Array.isArray(value) ? value : value.split(","))
        .map((entry) => entry.trim())
        .filter(Boolean),
    }))
    .filter(({ values }) => values.length > 0)

  if (!entries.length) {
    return next()
  }

  try {
    const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)

    let matched: Set<string> | undefined

    for (const { handle, values } of entries) {
      const { data } = await query.graph({
        entity: "product",
        fields: ["id"],
        filters: {
          product_attribute_values: { attribute: { handle }, name: values },
        } as never,
        pagination: { skip: 0 },
      })

      const ids = new Set((data as { id: string }[]).map((product) => product.id))
      matched = matched
        ? new Set([...matched].filter((id) => ids.has(id)))
        : ids

      if (matched.size === 0) {
        break
      }
    }

    const filters = (req.filterableFields ??= {}) as Record<string, unknown>
    filters.id = matched ? [...matched] : []
  } catch (error) {
    return next(error)
  }

  next()
}

export default defineMiddlewares({
  routes: [
    {
      matcher: "/store",
      middlewares: [storePiiMask, decryptPiiResponse],
    },
    {
      matcher: "/admin",
      middlewares: [adminPiiMask, decryptPiiResponse],
    },
    {
      matcher: "/vendor",
      middlewares: [vendorPiiMask, decryptPiiResponse],
    },
    {
      matcher: "/vendor/claims",
      middlewares: [captureVendorClaimStatus],
    },
    {
      method: ["POST"],
      matcher: "/store/customers",
      middlewares: [requirePhone(true), encryptPiiBody],
    },
    {
      method: ["POST"],
      matcher: "/store/customers/me",
      middlewares: [requirePhone(false), encryptPiiBody],
    },
    {
      method: ["POST"],
      matcher: "/admin/customers",
      middlewares: [encryptPiiBody],
    },
    {
      method: ["POST"],
      matcher: "/admin/customers/:id",
      middlewares: [encryptPiiBody],
    },
    {
      method: ["POST"],
      matcher: "/store/customers/me/addresses",
      middlewares: [encryptPiiBody],
    },
    {
      method: ["POST"],
      matcher: "/store/customers/me/addresses/:addressId",
      middlewares: [encryptPiiBody],
    },
    {
      method: ["POST"],
      matcher: "/admin/customers/:id/addresses",
      middlewares: [encryptPiiBody],
    },
    {
      method: ["POST"],
      matcher: "/admin/customers/:id/addresses/:addressId",
      middlewares: [encryptPiiBody],
    },
    { method: ["POST"], matcher: "/store/carts", middlewares: [encryptPiiBody] },
    { method: ["POST"], matcher: "/store/carts/:id", middlewares: [encryptPiiBody] },
    { method: ["POST"], matcher: "/admin/orders/:id", middlewares: [encryptPiiBody] },
    { method: ["POST"], matcher: "/admin/draft-orders", middlewares: [encryptPiiBody] },
    { method: ["POST"], matcher: "/admin/draft-orders/:id", middlewares: [encryptPiiBody] },
    { method: ["POST"], matcher: "/admin/fulfillments", middlewares: [encryptPiiBody] },
    {
      method: ["POST"],
      matcher: "/admin/orders/:id/fulfillments",
      middlewares: [encryptPiiBody],
    },
    { method: ["POST"], matcher: "/admin/stock-locations", middlewares: [encryptPiiBody] },
    {
      method: ["POST"],
      matcher: "/admin/stock-locations/:id",
      middlewares: [encryptPiiBody],
    },
    { method: ["POST"], matcher: "/vendor/stock-locations", middlewares: [encryptPiiBody] },
    {
      method: ["POST"],
      matcher: "/vendor/stock-locations/:id",
      middlewares: [encryptPiiBody],
    },
    {
      method: ["GET"],
      matcher: "/store/lots",
      middlewares: [
        validateAndTransformQuery(StoreGetLotsParams, {
          defaults: [],
          isList: true,
          defaultLimit: 20,
        }),
      ],
    },
    {
      method: ["GET"],
      matcher: "/store/ratings",
      middlewares: [
        validateAndTransformQuery(StoreGetRatingsParams, {
          defaults: [],
          isList: true,
          defaultLimit: 10,
        }),
      ],
    },
    {
      method: ["POST"],
      matcher: "/store/bids",
      middlewares: [
        authenticate("customer", ["bearer", "session"]),
        validateAndTransformBody(StorePlaceBid),
      ],
    },
    {
      method: ["GET"],
      matcher: "/store/my-bids",
      middlewares: [
        authenticate("customer", ["bearer", "session"]),
        validateAndTransformQuery(StoreGetMyBidsParams, { defaults: [] }),
      ],
    },
    {
      method: ["POST"],
      matcher: "/store/won-lots/:id/delivered",
      middlewares: [authenticate("customer", ["bearer", "session"])],
    },
    {
      method: ["POST"],
      matcher: "/store/won-lots/:id/claims",
      middlewares: [
        authenticate("customer", ["bearer", "session"]),
        parseClaimVideo,
        validateAndTransformBody(StoreCreateClaimBody),
      ],
    },
    {
      method: ["POST"],
      matcher: "/store/won-lots/:id/claims/confirm",
      middlewares: [authenticate("customer", ["bearer", "session"])],
    },
    {
      method: ["POST"],
      matcher: "/store/won-lots/:id/rating",
      middlewares: [
        authenticate("customer", ["bearer", "session"]),
        validateAndTransformBody(StoreRateLot),
      ],
    },
    {
      method: ["POST"],
      matcher: "/store/won-lots/:id/proof",
      middlewares: [
        authenticate("customer", ["bearer", "session"]),
        parsePaymentProof,
      ],
    },
    {
      method: ["POST"],
      matcher: "/store/won-lots/:id/arrival-proof",
      middlewares: [
        authenticate("customer", ["bearer", "session"]),
        parseArrivalProof,
      ],
    },
    {
      method: ["GET"],
      matcher: "/store/won-lots",
      middlewares: [
        authenticate("customer", ["bearer", "session"]),
        validateAndTransformQuery(StoreGetWonLotsParams, {
          defaults: [],
          isList: true,
          defaultLimit: 20,
        }),
      ],
    },
    {
      method: ["GET"],
      matcher: "/store/won-lots/:id",
      middlewares: [authenticate("customer", ["bearer", "session"])],
    },
    {
      method: ["GET"],
      matcher: "/store/wallet",
      middlewares: [
        authenticate("customer", ["bearer", "session"]),
        validateAndTransformQuery(StoreGetWalletParams, {
          defaults: [],
          isList: true,
          defaultLimit: 20,
        }),
      ],
    },
    {
      method: ["GET"],
      matcher: "/store/topup-requests",
      middlewares: [
        authenticate("customer", ["bearer", "session"]),
        validateAndTransformQuery(StoreGetTopupRequestsParams, {
          defaults: [],
          isList: true,
          defaultLimit: 20,
        }),
      ],
    },
    {
      method: ["POST"],
      matcher: "/store/topup-requests",
      middlewares: [
        authenticate("customer", ["bearer", "session"]),
        parseScreenshot,
        validateAndTransformBody(StoreCreateTopupRequest),
      ],
    },
    {
      method: ["GET"],
      matcher: "/store/platform-bank-account",
      middlewares: [authenticate("customer", ["bearer", "session"])],
    },
    {
      method: ["POST"],
      matcher: "/store/farm-uploads",
      middlewares: [
        authenticate("customer", ["bearer", "session"]),
        parseFarmFile,
        validateAndTransformBody(FarmUploadBody),
      ],
    },
    {
      matcher: "/store",
      middlewares: [hideSellerPrivateFields],
    },
    {
      method: ["POST"],
      matcher: "/vendor/sellers",
      additionalDataValidator: FarmRegistrationAdditionalData,
      middlewares: [
        copyCustomerPhoneToSeller,
        encryptPiiBody,
        encryptFarmCustomFields,
      ],
    },
    {
      method: ["POST"],
      matcher: "/vendor/sellers/:id",
      middlewares: [encryptPiiBody],
    },
    {
      method: ["POST"],
      matcher: "/vendor/sellers/me",
      middlewares: [encryptPiiBody],
    },
    {
      method: ["POST"],
      matcher: "/vendor/sellers/:id/payment-details",
      middlewares: [
        validateAndTransformBody(SellerPaymentDetailsBody),
        encryptPiiBody,
      ],
    },
    {
      method: ["POST"],
      matcher: "/vendor/sellers/:id/address",
      middlewares: [encryptPiiBody],
    },
    {
      method: ["POST"],
      matcher: "/admin/sellers/:id",
      middlewares: [encryptPiiBody],
    },
    {
      method: ["POST"],
      matcher: "/admin/sellers/:id/payment-details",
      middlewares: [
        validateAndTransformBody(SellerPaymentDetailsBody),
        encryptPiiBody,
      ],
    },
    {
      method: ["POST"],
      matcher: "/admin/settings",
      middlewares: [validateAndTransformBody(AdminUpdateSettings)],
    },
    {
      method: ["POST"],
      matcher: "/admin/fee-categories",
      middlewares: [validateAndTransformBody(AdminCreateFeeCategory)],
    },
    {
      method: ["POST"],
      matcher: "/admin/fee-categories/:id",
      middlewares: [validateAndTransformBody(AdminUpdateFeeCategory)],
    },
    {
      method: ["GET"],
      matcher: "/admin/topup-requests",
      middlewares: [
        validateAndTransformQuery(AdminGetTopupRequestsParams, {
          defaults: [],
          isList: true,
          defaultLimit: 20,
        }),
      ],
    },
    {
      method: ["POST"],
      matcher: "/admin/topup-requests/:id/approve",
      middlewares: [validateAndTransformBody(AdminApproveTopupRequest)],
    },
    {
      method: ["POST"],
      matcher: "/admin/topup-requests/:id/reject",
      middlewares: [validateAndTransformBody(AdminRejectTopupRequest)],
    },
    {
      method: ["GET"],
      matcher: "/admin/payouts",
      middlewares: [
        validateAndTransformQuery(AdminGetPayoutsParams, {
          defaults: [],
          isList: true,
          defaultLimit: 20,
        }),
      ],
    },
    {
      method: ["POST"],
      matcher: "/admin/payouts/:id/pay",
      middlewares: [validateAndTransformBody(AdminPayPayout)],
    },
    {
      method: ["POST"],
      matcher: "/admin/payouts/:id/refund",
      middlewares: [validateAndTransformBody(AdminRefundPayout)],
    },
    {
      method: ["GET"],
      matcher: "/vendor/auctions",
      middlewares: [validateAndTransformQuery(VendorGetAuctionsParams, {})],
    },
    {
      method: ["POST"],
      matcher: "/vendor/auctions",
      middlewares: [validateAndTransformBody(VendorCreateAuction)],
    },
    {
      method: ["POST"],
      matcher: "/vendor/auctions/:id",
      middlewares: [validateAndTransformBody(VendorUpdateAuction)],
    },
    {
      method: ["POST"],
      matcher: "/vendor/auctions/:id/lots",
      middlewares: [validateAndTransformBody(VendorAddDraftLots)],
    },
    {
      method: ["POST"],
      matcher: "/vendor/auctions/:id/live-link",
      middlewares: [validateAndTransformBody(SetAuctionLiveLink)],
    },
    {
      method: ["GET"],
      matcher: "/vendor/sold-lots",
      middlewares: [validateAndTransformQuery(VendorGetSoldLotsParams, {})],
    },
    {
      method: ["POST"],
      matcher: "/vendor/sold-lots/:id/reveal",
      middlewares: [validateAndTransformBody(VendorRevealSoldLot)],
    },
    {
      method: ["POST"],
      matcher: "/vendor/sold-lots/:id/shipped",
      middlewares: [validateAndTransformBody(VendorMarkLotShipped)],
    },
    {
      method: ["GET"],
      matcher: "/vendor/claims",
      middlewares: [validateAndTransformQuery(VendorGetClaimsParams, {})],
    },
    {
      method: ["GET"],
      matcher: "/admin/auctions",
      middlewares: [
        validateAndTransformQuery(AdminGetAuctionsParams, {
          defaults: [],
          isList: true,
          defaultLimit: 20,
        }),
      ],
    },
    {
      method: ["GET"],
      matcher: "/admin/claims",
      middlewares: [validateAndTransformQuery(AdminGetClaimsParams, {})],
    },
    {
      method: ["GET"],
      matcher: "/admin/reports",
      middlewares: [
        validateAndTransformQuery(AdminGetReportsParams, {
          defaults: [],
          isList: true,
          defaultLimit: 20,
        }),
      ],
    },
    {
      method: ["POST"],
      matcher: "/admin/strikes",
      middlewares: [validateAndTransformBody(AdminGiveStrike)],
    },
    {
      method: ["GET"],
      matcher: "/admin/strikes",
      middlewares: [validateAndTransformQuery(AdminGetStrikesParams, {})],
    },
    {
      method: ["POST"],
      matcher: "/admin/strikes/:id/remove",
      middlewares: [validateAndTransformBody(AdminRemoveStrike)],
    },
    {
      method: ["POST"],
      matcher: "/admin/bids/:id/remove",
      middlewares: [validateAndTransformBody(AdminRemoveBid)],
    },
    {
      method: ["GET"],
      matcher: "/admin/lots",
      middlewares: [
        validateAndTransformQuery(AdminGetLotsParams, {
          defaults: [],
          isList: true,
          defaultLimit: 20,
        }),
      ],
    },
    {
      method: ["POST"],
      matcher: "/admin/lots/:id/cancel",
      middlewares: [validateAndTransformBody(AdminCancelReason)],
    },
    {
      method: ["POST"],
      matcher: "/admin/lots/:id/reject-payment-proof",
      middlewares: [validateAndTransformBody(AdminRejectPaymentProofReason)],
    },
    {
      method: ["GET"],
      matcher: "/admin/live-auctions",
      middlewares: [
        validateAndTransformQuery(AdminGetLiveAuctionsParams, {
          defaults: [],
          isList: true,
          defaultLimit: 20,
        }),
      ],
    },
    {
      method: ["POST"],
      matcher: "/admin/claims/:id/approve",
      middlewares: [validateAndTransformBody(AdminDecideClaimBody)],
    },
    {
      method: ["POST"],
      matcher: "/admin/claims/:id/reject",
      middlewares: [validateAndTransformBody(AdminDecideClaimBody)],
    },
    {
      method: ["POST"],
      matcher: "/admin/auctions/:id/approve",
      middlewares: [validateAndTransformBody(AdminApproveAuction)],
    },
    {
      method: ["POST"],
      matcher: "/admin/auctions/:id/reject",
      middlewares: [validateAndTransformBody(AdminRejectAuction)],
    },
    {
      method: ["POST"],
      matcher: "/admin/auctions/:id/live-link",
      middlewares: [validateAndTransformBody(SetAuctionLiveLink)],
    },
    {
      method: ["POST"],
      matcher: "/admin/auctions/:id/cancel",
      middlewares: [validateAndTransformBody(AdminCancelReason)],
    },
    {
      method: ["GET"],
      matcher: "/admin/farms",
      middlewares: [
        validateAndTransformQuery(AdminGetFarmsParams, {
          defaults: [],
          isList: true,
          defaultLimit: 20,
        }),
      ],
    },
    {
      method: ["GET"],
      matcher: "/admin/farms/:id/bidders",
      middlewares: [
        validateAndTransformQuery(AdminGetFarmBiddersParams, {
          defaults: [],
          isList: true,
          defaultLimit: 50,
        }),
      ],
    },
    {
      method: ["POST"],
      matcher: "/admin/farms/:id/reveal",
      middlewares: [validateAndTransformBody(AdminRevealFarmPii)],
    },
    {
      method: ["POST"],
      matcher: "/admin/sellers/:id/suspend",
      middlewares: [requireSuspendReason],
    },
    {
      method: ["POST"],
      matcher: "/admin/sellers/:id/unsuspend",
      middlewares: [refuseUnsuspendOfRejectedFarm],
    },
    {
      method: ["GET"],
      matcher: "/admin/customers/:id/wallet",
      middlewares: [
        validateAndTransformQuery(AdminGetCustomerWalletParams, {
          defaults: [],
          isList: true,
          defaultLimit: 20,
        }),
      ],
    },
    {
      method: ["GET"],
      matcher: "/admin/accounts",
      middlewares: [
        validateAndTransformQuery(AdminGetAccountsParams, {
          defaults: [],
          isList: true,
          defaultLimit: 20,
        }),
      ],
    },
    {
      method: ["POST"],
      matcher: "/admin/customers/:id/reveal",
      middlewares: [validateAndTransformBody(AdminRevealCustomerPii)],
    },
    {
      method: ["POST"],
      matcher: "/admin/customers/:id/wallet-adjustments",
      middlewares: [validateAndTransformBody(AdminCreateWalletAdjustment)],
    },
    {
      matcher: "/store/products",
      middlewares: [captureAttributeValueFilters],
    },
    {
      method: ["GET"],
      matcher: "/store/products",
      middlewares: [applyAttributeValueFilters],
    },
  ],
})
