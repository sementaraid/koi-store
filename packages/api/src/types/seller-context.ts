export type SellerContext = {
  seller_id: string
  currency_code: string
  seller_member: {
    id: string
    seller_id: string
    member_id: string
    role_id: string | null
  }
}

declare module "@medusajs/framework/http" {
  interface MedusaRequest {
    seller_context?: SellerContext
  }
}
