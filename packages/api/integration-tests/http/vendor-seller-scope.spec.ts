import { medusaIntegrationTestRunner } from "@medusajs/test-utils"
import {
  ContainerRegistrationKeys,
  generateJwtToken,
  Modules,
} from "@medusajs/framework/utils"
import type { MedusaContainer } from "@medusajs/framework/types"
import { createSellerAccountWorkflow } from "@mercurjs/core/workflows"

jest.setTimeout(120 * 1000)


type HttpError = { response: { status: number } }
const statusOf = (p: Promise<unknown>) =>
  p.then(
    () => 200,
    (e: HttpError) => e.response.status
  )

type Farm = {
  sellerId: string
  phone: string
  account: string
  holder: string
  nik: string
  memberAuth: string
  vendor: Record<string, string>
}

const adminJwt = (container: MedusaContainer, userId: string) => {
  const { http } = container.resolve(
    ContainerRegistrationKeys.CONFIG_MODULE
  ).projectConfig
  return generateJwtToken(
    {
      actor_id: userId,
      actor_type: "user",
      auth_identity_id: "",
      app_metadata: {},
      user_metadata: {},
    },
    { secret: http.jwtSecret, expiresIn: "1h" }
  )
}

medusaIntegrationTestRunner({
  inApp: true,
  env: {},
  testSuite: ({ api, getContainer }) => {
    const pg = () => getContainer().resolve(ContainerRegistrationKeys.PG_CONNECTION)

    beforeAll(async () => {
      await pg().raw(`
        CREATE TABLE IF NOT EXISTS "seller_custom_fields" (
          "id" varchar(255) not null,
          "seller_id" varchar(255) not null,
          "ktp_photo_key" varchar(255) null,
          "ktp_nik" varchar(255) null,
          "farm_photo_urls" text[] null,
          "created_at" timestamptz not null default CURRENT_TIMESTAMP,
          "updated_at" timestamptz not null default CURRENT_TIMESTAMP,
          "deleted_at" timestamptz null,
          constraint "seller_custom_fields_pkey" primary key ("id")
        )
      `)
    })

    let admin: Record<string, string>

    beforeEach(async () => {
      const container = getContainer()
      const [user] = await container
        .resolve(Modules.USER)
        .createUsers([
          {
            email: `scope-admin-${Date.now()}-${Math.random()
              .toString(36)
              .slice(2, 6)}@test.dev`,
          },
        ])
      admin = { authorization: `Bearer ${adminJwt(container, user.id)}` }
    })

    let seq = 0
    const createFarm = async (): Promise<Farm> => {
      const container = getContainer()
      seq += 1
      const email = `scope-${Date.now()}-${seq}@test.dev`
      const password = "Rahasia123!"
      const phone = `+6281100000${String(seq).padStart(3, "0")}`
      const account = `98765432${String(seq).padStart(2, "0")}`
      const holder = `Petani ${seq}`
      const nik = `32730123456700${String(seq).padStart(2, "0")}`

      const auth = container.resolve(Modules.AUTH)
      const { authIdentity } = await auth.register("emailpass", {
        body: { email, password },
      })
      const { result: seller } = await createSellerAccountWorkflow(container).run({
        input: {
          auth_identity_id: authIdentity!.id,
          member_email: email,
          seller: { name: `Kebun ${seq}`, email, currency_code: "idr" },
          payment_details: { holder_name: holder, bank_name: "BCA", account_number: account },
        },
      })

      await pg().raw(`UPDATE seller SET phone = ? WHERE id = ?`, [phone, seller.id])
      await pg().raw(
        `INSERT INTO seller_custom_fields (id, seller_id, ktp_nik) VALUES (?, ?, ?)`,
        [`selcf_${Date.now()}_${seq}`, seller.id, nik]
      )

      const signIn = await api.post("/auth/member/emailpass", { email, password })
      const memberAuth = `Bearer ${signIn.data.token}`
      return {
        sellerId: seller.id,
        phone,
        account,
        holder,
        nik,
        memberAuth,
        vendor: { authorization: memberAuth, "x-seller-id": seller.id },
      }
    }

    const expectNoPii = (body: unknown, farm: Farm) => {
      const json = JSON.stringify(body)
      for (const full of [farm.phone, farm.account, farm.holder, farm.nik]) {
        expect(json).not.toContain(full)
      }
      expect(json).not.toContain("enc:v1:")
    }

    const detailsOf = async (farm: Farm) => {
      const result = await pg().raw(
        `SELECT holder_name, bank_name, account_number FROM payment_details WHERE seller_id = ?`,
        [farm.sellerId]
      )
      const [row] = (result.rows ?? result) as {
        holder_name: string
        bank_name: string
        account_number: string
      }[]
      return row as {
        holder_name: string
        bank_name: string
        account_number: string
      }
    }

    const validBody = () => ({
      holder_name: "Budi Santoso",
      bank_name: "BCA",
      account_number: "1234567890",
    })

    const invalidBodies: Array<[string, Record<string, unknown>]> = [
      ["missing holder_name", { bank_name: "BCA", account_number: "1234567890" }],
      ["blank holder_name", { holder_name: "   ", bank_name: "BCA", account_number: "1234567890" }],
      [
        "101-char holder_name",
        { holder_name: "a".repeat(101), bank_name: "BCA", account_number: "1234567890" },
      ],
      ["missing bank_name", { holder_name: "Budi", account_number: "1234567890" }],
      ["blank bank_name", { holder_name: "Budi", bank_name: "  ", account_number: "1234567890" }],
      [
        "101-char bank_name",
        { holder_name: "Budi", bank_name: "b".repeat(101), account_number: "1234567890" },
      ],
      ["missing account_number", { holder_name: "Budi", bank_name: "BCA" }],
      [
        "blank account_number",
        { holder_name: "Budi", bank_name: "BCA", account_number: "" },
      ],
      [
        "non-digit account_number",
        { holder_name: "Budi", bank_name: "BCA", account_number: "12345abc" },
      ],
      [
        "31-digit account_number",
        { holder_name: "Budi", bank_name: "BCA", account_number: "1".repeat(31) },
      ],
    ]

    it("refuses another farmer's seller id and returns none of their PII", async () => {
      const a = await createFarm()
      const b = await createFarm()

      const crossOwnHeader = await api
        .get(`/vendor/sellers/${b.sellerId}?fields=id,phone,*payment_details`, {
          headers: a.vendor,
        })
        .then(
          (r) => r,
          (e) => e
        )
      expect(crossOwnHeader.response.status).toEqual(404)
      expectNoPii(crossOwnHeader.response.data ?? {}, b)

      const crossHeader = await api
        .get(`/vendor/sellers/${b.sellerId}`, {
          headers: { authorization: a.memberAuth, "x-seller-id": b.sellerId },
        })
        .then(
          (r) => r,
          (e) => e
        )
      expect(crossHeader.response.status).toEqual(400)
      expectNoPii(crossHeader.response.data ?? {}, b)

      expect(
        await statusOf(
          api.get(`/vendor/sellers/${a.sellerId}`, { headers: a.vendor })
        )
      ).toEqual(200)
      const own = await api.get(`/vendor/sellers/${a.sellerId}`, { headers: a.vendor })
      expect(own.data.seller).toMatchObject({
        id: a.sellerId,
        phone: a.phone,
        payment_details: { holder_name: a.holder, account_number: a.account },
      })
    })

    it("keeps the farmer's own /vendor/sellers/me record full (self-view, D-045)", async () => {
      const a = await createFarm()

      const me = await api.get("/vendor/sellers/me", { headers: a.vendor })
      expect(me.data.seller).toMatchObject({
        id: a.sellerId,
        phone: a.phone,
        payment_details: { holder_name: a.holder, account_number: a.account },
      })

      const b = await createFarm()
      const list = await api.get("/vendor/sellers", {
        headers: { authorization: a.memberAuth },
      })
      expect(list.data.seller_members).toHaveLength(1)
      expect(list.data.seller_members[0].seller).toMatchObject({ id: a.sellerId })
      expect(JSON.stringify(list.data)).not.toContain(b.phone)
    })

    it("rejects a member token with no x-seller-id (Mercur behaviour, documented)", async () => {
      const a = await createFarm()

      const status = await statusOf(
        api.get(`/vendor/sellers/${a.sellerId}`, {
          headers: { authorization: a.memberAuth },
        })
      )
      expect(status).toEqual(400)
    })

    it("rejects every invalid vendor payment-details body with 400 and stores nothing (T-123.3)", async () => {
      const farm = await createFarm()
      const url = `/vendor/sellers/${farm.sellerId}/payment-details`

      for (const [name, body] of invalidBodies) {
        const before = await detailsOf(farm)
        expect({
          name,
          status: await statusOf(api.post(url, body, { headers: farm.vendor })),
        }).toEqual({ name, status: 400 })
        expect({ name, details: await detailsOf(farm) }).toEqual({
          name,
          details: before,
        })
      }
    })

    it("rejects every invalid admin payment-details body with 400 and stores nothing (T-123.3)", async () => {
      const farm = await createFarm()
      const url = `/admin/sellers/${farm.sellerId}/payment-details`

      for (const [name, body] of invalidBodies) {
        const before = await detailsOf(farm)
        expect({
          name,
          status: await statusOf(api.post(url, body, { headers: admin })),
        }).toEqual({ name, status: 400 })
        expect({ name, details: await detailsOf(farm) }).toEqual({
          name,
          details: before,
        })
      }
    })

    it("accepts a valid vendor body, passes Mercur's other fields, and still encrypts at rest (T-123.3)", async () => {
      const farm = await createFarm()
      const body = {
        ...validBody(),
        country_code: "ID",
        iban: null,
        bic: null,
        routing_number: null,
        additional_data: { source: "spec" },
      }

      const res = await api.post(
        `/vendor/sellers/${farm.sellerId}/payment-details`,
        body,
        { headers: farm.vendor }
      )
      expect(res.status).toEqual(200)
      expect(res.data.seller).toMatchObject({
        id: farm.sellerId,
        payment_details: validBody(),
      })

      const stored = await detailsOf(farm)
      expect(stored.bank_name).toEqual("BCA")
      expect(stored.holder_name.startsWith("enc:v1:")).toBe(true)
      expect(stored.account_number.startsWith("enc:v1:")).toBe(true)
    })

    it("accepts a valid admin body with Mercur's other fields and still encrypts at rest (T-123.3)", async () => {
      const farm = await createFarm()
      const body = {
        ...validBody(),
        country_code: "ID",
        iban: "ID0000000000000000000000",
        bic: "BRINIDJA",
        routing_number: "123456789",
        additional_data: {},
      }

      const res = await api.post(
        `/admin/sellers/${farm.sellerId}/payment-details`,
        body,
        { headers: admin }
      )
      expect(res.status).toEqual(200)

      const stored = await detailsOf(farm)
      expect(stored.holder_name.startsWith("enc:v1:")).toBe(true)
      expect(stored.account_number.startsWith("enc:v1:")).toBe(true)
    })

    it("requires the vendor member token plus x-seller-id and an admin token (T-123.3, D-002, D-003)", async () => {
      const farm = await createFarm()
      const body = validBody()

      expect(
        await statusOf(
          api.post(`/vendor/sellers/${farm.sellerId}/payment-details`, body)
        )
      ).toEqual(401)
      expect(
        await statusOf(
          api.post(`/vendor/sellers/${farm.sellerId}/payment-details`, body, {
            headers: { authorization: farm.memberAuth },
          })
        )
      ).toEqual(400)
      expect(
        await statusOf(
          api.post(`/admin/sellers/${farm.sellerId}/payment-details`, body)
        )
      ).toEqual(401)
    })
  },
})
