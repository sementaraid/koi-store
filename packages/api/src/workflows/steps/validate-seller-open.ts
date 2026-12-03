import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import { createStep } from "@medusajs/framework/workflows-sdk"
import { SellerStatus } from "@mercurjs/types"

export type ValidateSellerOpenStepInput = {
  seller_id: string
}

export const validateSellerOpenStep = createStep(
  "validate-seller-open",
  async (input: ValidateSellerOpenStepInput, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const {
      data: [seller],
    } = await query.graph({
      entity: "seller",
      fields: ["id", "status"],
      filters: { id: input.seller_id },
    })

    if (seller?.status !== SellerStatus.OPEN) {
      throw new MedusaError(
        MedusaError.Types.FORBIDDEN,
        "Kebun Anda belum disetujui, jadi area petani belum terbuka."
      )
    }
  }
)
