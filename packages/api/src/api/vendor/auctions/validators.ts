import { z } from "@medusajs/framework/zod"
import { isLiveStreamUrl } from "../../../utils/live-stream"
import {
  isYouTubeVideoUrl,
  KOI_AGES,
  KOI_SEXES,
  KOI_VARIETIES,
} from "../../../utils/koi-lot-fields"

const rupiah = z.number().int().min(1).max(2_147_483_647)

const isoDate = z.string().pipe(z.coerce.date())

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => (value ? value : undefined))

export const VendorCreateAuctionLot = z
  .object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1).optional(),
    photos: z.array(z.string().url()).min(1),
    ob: rupiah,
    kb: rupiah,
    variety: z.enum(KOI_VARIETIES),
    size_cm: z.number().int().min(1).max(150),
    age: z.enum(KOI_AGES).optional(),
    sex: z.enum(KOI_SEXES).optional(),
    has_certificate: z.boolean().optional(),
    certificate_issuer: optionalText(200),
    pond_origin: optionalText(200),
    breeder_notes: optionalText(1000),
    video_url: z
      .string()
      .trim()
      .max(2048)
      .optional()
      .transform((value) => (value ? value : undefined)),
  })
  .strict()
  .refine((lot) => !lot.video_url || isYouTubeVideoUrl(lot.video_url), {
    message:
      "Tautan video harus dari YouTube (tautan tonton, youtu.be, atau Shorts).",
    path: ["video_url"],
  })
  .transform((lot) =>
    lot.has_certificate === false
      ? { ...lot, certificate_issuer: undefined }
      : lot
  )

export type VendorCreateAuctionLotType = z.infer<typeof VendorCreateAuctionLot>

export const VendorCreateAuction = z
  .object({
    fee_category_id: z.string().min(1),
    start_at: isoDate,
    end_at: isoDate,
    delivery_method: z.enum(["self_delivery", "courier"]),
    lots: z.array(VendorCreateAuctionLot).min(1),
  })
  .strict()

export type VendorCreateAuctionType = z.infer<typeof VendorCreateAuction>

export const VendorUpdateAuction = z
  .object({
    fee_category_id: z.string().min(1).optional(),
    start_at: isoDate.optional(),
    end_at: isoDate.optional(),
    delivery_method: z.enum(["self_delivery", "courier"]).optional(),
  })
  .strict()

export type VendorUpdateAuctionType = z.infer<typeof VendorUpdateAuction>

export const VendorAddDraftLots = z
  .object({ lots: z.array(VendorCreateAuctionLot).min(1) })
  .strict()

export type VendorAddDraftLotsType = z.infer<typeof VendorAddDraftLots>

export const SetAuctionLiveLink = z
  .object({
    live_stream_url: z.string().trim().max(2048).nullable(),
  })
  .strict()
  .refine(
    (body) =>
      body.live_stream_url === null || isLiveStreamUrl(body.live_stream_url),
    { message: "Tautan siaran harus dari YouTube atau Instagram (https)." }
  )

export type SetAuctionLiveLinkType = z.infer<typeof SetAuctionLiveLink>

export const VendorGetAuctionsParams = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  offset: z.coerce.number().int().min(0).optional().default(0),
  status: z
    .enum([
      "draft",
      "pending_approval",
      "scheduled",
      "live",
      "closed",
      "cancelled",
    ])
    .optional(),
})

export type VendorGetAuctionsParamsType = z.infer<
  typeof VendorGetAuctionsParams
>
