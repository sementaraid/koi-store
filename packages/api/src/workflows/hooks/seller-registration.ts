import { createSellerAccountWorkflow } from "@mercurjs/core/workflows"
import { MercurModules, SellerStatus } from "@mercurjs/types"
import {
  ContainerRegistrationKeys,
  MedusaError,
} from "@medusajs/framework/utils"
import { StepResponse } from "@medusajs/framework/workflows-sdk"
import {
  assertFarmRegistrationFields,
  FarmRegistrationAdditionalData,
} from "../../api/utils/farm-registration"


type QueryGraph = {
  graph(input: {
    entity: string
    fields: string[]
    filters: Record<string, unknown>
  }): Promise<{ data: Record<string, unknown>[] }>
}

const assertNoRejectedRegistration = async (
  query: QueryGraph,
  memberId: string
) => {
  const { data: links } = await query.graph({
    entity: "seller_member",
    fields: ["seller.id", "seller.status", "seller.approved_at"],
    filters: { member_id: memberId },
  })

  const rejected = links.some((link) => {
    const seller = link.seller as
      | { status?: string; approved_at?: unknown }
      | undefined
    return seller?.status === SellerStatus.SUSPENDED && !seller.approved_at
  })

  if (rejected) {
    throw new MedusaError(
      MedusaError.Types.NOT_ALLOWED,
      "Penolakan bersifat final. Pendaftaran tidak dapat diajukan ulang dengan akun ini."
    )
  }
}

type ProviderIdentity = { provider: string; entity_id: string }

type CustomFieldsService = {
  upsert(
    alias: string,
    data: { id: string } & Record<string, unknown>
  ): Promise<unknown>
  delete(alias: string, ids: string[]): Promise<void>
}

const farmFieldsFrom = (
  additional_data: Record<string, unknown> | undefined
): FarmRegistrationAdditionalData | undefined => {
  if (!additional_data) {
    return undefined
  }
  return {
    ktp_photo_key: additional_data.ktp_photo_key as string,
    ktp_nik: additional_data.ktp_nik as string,
    farm_photo_urls: additional_data.farm_photo_urls as string[],
  }
}

createSellerAccountWorkflow.hooks.validate(
  async ({ input }, { container }) => {
    const query = container.resolve<QueryGraph>(ContainerRegistrationKeys.QUERY)
    const memberEmail = input.member_email
    let emailpassEmail: string | undefined
    if (memberEmail) {
      const {
        data: [identity],
      } = await query.graph({
        entity: "auth_identity",
        fields: [
          "id",
          "provider_identities.provider",
          "provider_identities.entity_id",
        ],
        filters: { id: input.auth_identity_id },
      })

      const identities = (identity?.provider_identities ??
        []) as ProviderIdentity[]
      emailpassEmail = identities.find(
        (pi) => pi.provider === "emailpass"
      )?.entity_id

      if (
        !emailpassEmail ||
        emailpassEmail.toLowerCase() !== memberEmail.toLowerCase()
      ) {
        throw new MedusaError(
          MedusaError.Types.FORBIDDEN,
          "member_email must be the email you are signed in with."
        )
      }
    }

    let memberId = input.member_id as string | undefined
    const lookupEmail = emailpassEmail ?? memberEmail
    if (!memberId && lookupEmail) {
      const {
        data: [member],
      } = await query.graph({
        entity: "member",
        fields: ["id"],
        filters: { email: lookupEmail },
      })
      memberId = member?.id as string | undefined
    }
    if (memberId) {
      await assertNoRejectedRegistration(query, memberId)
    }

    if (input.additional_data) {
      assertFarmRegistrationFields(input as Parameters<typeof assertFarmRegistrationFields>[0])
    }
  }
)

createSellerAccountWorkflow.hooks.sellerAccountCreated(
  async ({ seller, additional_data }, { container }) => {
    const farm = farmFieldsFrom(additional_data)
    if (!farm) {
      return
    }

    const customFields = container.resolve<CustomFieldsService>(
      MercurModules.CUSTOM_FIELDS
    )
    await customFields.upsert("seller", { id: seller.id, ...farm })
    return new StepResponse(undefined, seller.id)
  },
  async (sellerId: string | undefined, { container }) => {
    if (!sellerId) {
      return
    }
    const customFields = container.resolve<CustomFieldsService>(
      MercurModules.CUSTOM_FIELDS
    )
    await customFields.delete("seller", [sellerId])
  }
)
