import { createWorkflow, transform, when, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import { createProductsWorkflow } from "@mercurjs/core/workflows"
import { ProductStatus } from "@mercurjs/types"
import { validateSellerOpenStep } from "./steps/validate-seller-open"
import { assertNotBannedStep } from "./steps/ban"
import {
  createAuctionStep,
  createLotsStep,
  getAuctionSettingsStep,
  getFeeCategoryFeesStep,
  validateNewAuctionStep,
} from "./steps/auction"
import type { AuctionDeliveryMethod } from "../modules/auction/models/auction"

export type CreateAuctionLotInput = {
  title: string
  description?: string
  photos: string[]
  ob: number
  kb: number
  variety: string
  size_cm: number
  age?: string
  sex?: string
  has_certificate?: boolean
  certificate_issuer?: string
  pond_origin?: string
  breeder_notes?: string
  video_url?: string
}

export type CreateAuctionWorkflowInput = {
  seller_id: string
  member_id: string
  customer_id?: string
  fee_category_id: string
  start_at: string
  end_at: string
  delivery_method: AuctionDeliveryMethod
  lots: CreateAuctionLotInput[]
}

export const createAuctionWorkflow = createWorkflow(
  "create-auction",
  function (input: CreateAuctionWorkflowInput) {
    when({ input }, ({ input }) => Boolean(input.customer_id)).then(() => {
      assertNotBannedStep(
        transform({ input }, ({ input }) => ({
          customer_id: input.customer_id as string,
          code: "banned_seller" as const,
        }))
      )
    })

    validateSellerOpenStep({ seller_id: input.seller_id })

    const settings = getAuctionSettingsStep()
    const fees = getFeeCategoryFeesStep({ fee_category_id: input.fee_category_id })

    validateNewAuctionStep(
      transform({ input, settings }, ({ input, settings }) => ({
        settings,
        start_ms: Date.parse(input.start_at),
        end_ms: Date.parse(input.end_at),
        lot_count: input.lots.length,
      }))
    )

    const auction = createAuctionStep(
      transform({ input, settings, fees }, ({ input, settings, fees }) => ({
        seller_id: input.seller_id,
        fee_category_id: input.fee_category_id,
        start_ms: Date.parse(input.start_at),
        end_ms: Date.parse(input.end_at),
        delivery_method: input.delivery_method,
        listing_fee: fees.listing_fee * input.lots.length,
        join_fee: fees.join_fee,
        extend_window_minutes: settings.extend_window_minutes,
      }))
    )

    const products = createProductsWorkflow.runAsStep({
      input: transform({ input }, ({ input }) => ({
        created_by: input.member_id,
        products: input.lots.map((lot) => ({
          title: lot.title,
          description: lot.description,
          status: ProductStatus.DRAFT,
          images: lot.photos.map((url) => ({ url })),
          thumbnail: lot.photos[0],
          seller_ids: [input.seller_id],
        })),
      })),
    })

    const lots = createLotsStep(
      transform(
        { input, auction, products },
        ({ input, auction, products }) => ({
          auction_id: auction.id,
          lots: input.lots.map((lot, index) => ({
            product_id: products[index].id,
            ob: lot.ob,
            kb: lot.kb,
            end_ms: Date.parse(input.end_at),
            variety: lot.variety,
            size_cm: lot.size_cm,
            age: lot.age ?? null,
            sex: lot.sex ?? null,
            has_certificate: lot.has_certificate ?? null,
            certificate_issuer: lot.certificate_issuer ?? null,
            pond_origin: lot.pond_origin ?? null,
            breeder_notes: lot.breeder_notes ?? null,
            video_url: lot.video_url ?? null,
          })),
        })
      )
    )

    return new WorkflowResponse({ auction, lots })
  }
)
